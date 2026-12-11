// Asset: retro_beat_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi retro boombox & top-deck beat sampler with hinged deck lid, front cassette door, twin woofers, 512px EQ screen, rear I/O bay, and telescopic antenna.
export const meta = {
  id: 'retro_beat_box',
  name: 'Retro Beat Box',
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
  affordances: ['placeable_floor', 'openable_container', 'audio_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'boombox', 'beatbox', 'music', 'stereo', 'cassette', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Inside the cassette and beat-deck cavity for cassette tapes or glowing sound relics',
    top_stack: 'Top center of the hinged beat-deck cover for stacking small collectibles or stickers',
    slot_1: 'Upper-left speaker shoulder mount for mini microphone or decorative charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_chrome',
      options: ['classic_chrome', 'street_graffiti', 'cyber_neon']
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
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasProDeck: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Chrome Beat Box',
      values: { colorway: 'classic_chrome', accentColor: '', bodyWidth: 0.72, hasProDeck: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Mini',
      values: { colorway: 'street_graffiti', accentColor: '', bodyWidth: 0.56, hasProDeck: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Ghetto Blaster',
      values: { colorway: 'classic_chrome', accentColor: '#FF9E2C', bodyWidth: 0.88, hasProDeck: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Neon Night Session',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', bodyWidth: 0.76, hasProDeck: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Retro Cruiser',
      values: { colorway: 'street_graffiti', accentColor: '#FF3B6B', bodyWidth: 0.80, hasProDeck: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_cassette_tape',
    'studio_dj_headphones',
    'vinyl_turntable_deck',
    'portable_stage_amp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_chrome', 'street_graffiti', 'cyber_neon'], 'classic_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.56, 0.88, 0.72);
  const hasProDeck = options.hasProDeck !== undefined ? Boolean(options.hasProDeck) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasProDeck, openAmount, nightMode, scale: scaleVal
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
    classic_chrome: {
      body: '#48505C',
      trim: '#2B3038',
      panel: '#232830',
      chrome: '#C8D3DF',
      brass: '#D4A24C',
      pad: '#3B424E',
      tape: '#E85D3F',
      accent: '#FF9E2C'
    },
    street_graffiti: {
      body: '#C93B4B',
      trim: '#292D36',
      panel: '#1F232B',
      chrome: '#DCE4EC',
      brass: '#F2B83B',
      pad: '#2F6FD6',
      tape: '#FFCA3A',
      accent: '#FF3B6B'
    },
    cyber_neon: {
      body: '#2C3142',
      trim: '#1B1E29',
      panel: '#141722',
      chrome: '#A6B5C8',
      brass: '#7B61FF',
      pad: '#272D42',
      tape: '#00C2D6',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_chrome;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.28 * S;
  const footH = 0.028 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;

  const rWoofer = Math.min(bodyW * 0.165, bodyH * 0.34);
  const wooferX = bodyW * 0.32;
  const wooferY = bodyCenterY - 0.015 * S;
  const rTweeter = rWoofer * 0.34;
  const tweeterX = bodyW * 0.37;
  const tweeterY = bodyCenterY + bodyH * 0.29;

  const centerW = Math.max(0.18 * S, bodyW - 2 * (bodyW * 0.5 - wooferX + rWoofer) - 0.04 * S);
  const eqW = Math.min(centerW * 0.94, 0.26 * S);
  const eqH = 0.078 * S;
  const eqY = bodyCenterY + bodyH * 0.26;

  const deckW = Math.min(centerW * 0.88, 0.22 * S);
  const deckH = 0.125 * S;
  const deckY = bodyCenterY - 0.025 * S;
  const rReel = Math.min(deckW * 0.13, 0.024 * S);

  const topBayW = Math.min(bodyW * 0.44, 0.32 * S);
  const topBayD = 0.12 * S;
  const lidThick = 0.018 * S;
  const lidHingeZ = -0.02 * S;
  const lidHingeY = bodyTopY + 0.008 * S;

  const handleSpanX = bodyW * 0.39;
  const handleZ = -0.102 * S;
  const handleTopY = bodyTopY + 0.115 * S;
  const rHandle = 0.014 * S;
  const rKnob = 0.020 * S;
  const rAntenna = 0.006 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, frontZ, backZ,
    rWoofer, wooferX, wooferY, rTweeter, tweeterX, tweeterY,
    centerW, eqW, eqH, eqY, deckW, deckH, deckY, rReel,
    topBayW, topBayD, lidThick, lidHingeZ, lidHingeY,
    handleSpanX, handleZ, handleTopY, rHandle, rKnob, rAntenna,
    hasProDeck
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_bb_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_bb_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPanel = makeMat('mat_bb_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.62, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_bb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPad = makeMat('mat_bb_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matTape = makeMat('mat_bb_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_bb_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_bb_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matEqScreen = makeCanvasDecal('mat_bb_eq_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);

    const bars = [0.35, 0.72, 0.92, 0.58, 0.84, 0.46, 0.78, 0.95, 0.64, 0.42, 0.70, 0.52];
    const barW = (w - 48) / bars.length;
    for (let i = 0; i < bars.length; i++) {
      const bx = 24 + i * barW;
      const segs = Math.round(bars[i] * 7);
      for (let s = 0; s < segs; s++) {
        const sy = h - 22 - s * 10;
        ctx2d.fillStyle = s >= 5 ? '#FF3B6B' : s >= 3 ? '#FF9E2C' : '#00E5FF';
        ctx2d.fillRect(bx + 2, sy, barW - 6, 7);
      }
    }

    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM 98.4  STEREO', 22, 30, w * 0.52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BEAT BOX', w - 22, 30, w * 0.36);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08,
    transparent: false,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#78F0FF', nightEmissiveIntensity: 0.95
  });

  const matRearPlate = makeCanvasDecal('mat_bb_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL BB-808 PRO', w * 0.5, 44, w - 36);
    ctx2d.fillStyle = '#9BA8B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DC 12V // 8x D-CELL // STEREO', w * 0.5, 82, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('OPENPOLY AUDIO LAB', w * 0.5, 110, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bb_body) matByName.mat_bb_body.color.set(p.body);
    if (matByName.mat_bb_rubber) matByName.mat_bb_rubber.color.set(p.trim);
    if (matByName.mat_bb_panel) matByName.mat_bb_panel.color.set(p.panel);
    if (matByName.mat_bb_chrome) matByName.mat_bb_chrome.color.set(p.chrome);
    if (matByName.mat_bb_brass) matByName.mat_bb_brass.color.set(p.brass);
    if (matByName.mat_bb_pad) matByName.mat_bb_pad.color.set(p.pad);
    if (matByName.mat_bb_tape) matByName.mat_bb_tape.color.set(p.tape);
    if (matByName.mat_bb_emissive) {
      matByName.mat_bb_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_bb_emissive, aHex, 0.22);
      setNightEmissive(matByName.mat_bb_emissive, aHex, 1.40);
    }
    if (matByName.mat_bb_eq_screen) {
      setDayEmissive(matByName.mat_bb_eq_screen, '#4CE8FF', 0.16);
      setNightEmissive(matByName.mat_bb_eq_screen, aHex, 0.95);
    }
  });

  // 1. Primary Chassis & Protective Corner Bumpers + Rubber Feet
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96, taperAnchor: 'bottom'
  });
  const chassisMesh = markNamedPart(makeMesh('beatbox_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.034 * S, L.footH * 0.45],
    [0.028 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.41), 0, sz * (L.bodyD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.86, L.bodyD * 0.92, 0.016 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const lugRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`side_bumper_${tag}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);

    const lug = makeMesh(`strap_lug_${tag}`, lugRingGeo, matChrome);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * (L.bodyW * 0.5 + 0.014 * S), L.bodyCenterY + L.bodyH * 0.24, 0);
    animGroup.add(lug);
  }
  bumperGeo.dispose();
  lugRingGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.92, 0.018 * S, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const topTrim = makeMesh('front_top_trim', trimBandGeo, matChrome);
  topTrim.position.set(0, L.bodyTopY - 0.022 * S, L.frontZ + 0.004 * S);
  animGroup.add(topTrim);
  const botTrim = makeMesh('front_bot_trim', trimBandGeo, matChrome);
  botTrim.position.set(0, L.footH + 0.022 * S, L.frontZ + 0.004 * S);
  animGroup.add(botTrim);
  trimBandGeo.dispose();

  // 2. Twin Hero Woofers & Upper Tweeters
  const wooferRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rWoofer * 1.06, -0.012 * S],
    [L.rWoofer * 1.08, 0.008 * S],
    [L.rWoofer * 0.94, 0.016 * S],
    [L.rWoofer * 0.80, 0.006 * S],
    [L.rWoofer * 0.34, -0.018 * S],
    [0, -0.018 * S]
  ], lodSeg(22, 14)));
  const wooferSurroundGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rWoofer * 0.92, -0.004 * S],
    [L.rWoofer * 0.86, 0.014 * S],
    [L.rWoofer * 0.74, 0.004 * S],
    [L.rWoofer * 0.32, -0.016 * S],
    [0, -0.016 * S]
  ], lodSeg(20, 12));
  const dustCapGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rWoofer * 0.31, -0.006 * S],
    [L.rWoofer * 0.26, 0.012 * S],
    [L.rWoofer * 0.12, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(16, 10));
  const wooferLedGeo = new THREE.TorusGeometry(L.rWoofer * 0.97, 0.0042 * S, 8, lodSeg(24, 14));
  const screwGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.010 * S, 6);

  const tweeterHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rTweeter * 1.12, -0.008 * S],
    [L.rTweeter * 1.08, 0.010 * S],
    [L.rTweeter * 0.78, 0.012 * S],
    [L.rTweeter * 0.52, -0.002 * S],
    [0, -0.002 * S]
  ], lodSeg(16, 10)));
  const tweeterDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rTweeter * 0.54, -0.004 * S],
    [L.rTweeter * 0.38, 0.010 * S],
    [0, 0.014 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wRing = markNamedPart(makeMesh(`speaker_woofer_bezel_${tag}`, wooferRingGeo, matChrome));
    wRing.rotation.x = Math.PI * 0.5;
    wRing.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.002 * S);
    animGroup.add(wRing);

    const wCone = makeMesh(`speaker_woofer_cone_${tag}`, wooferSurroundGeo, matRubber);
    wCone.rotation.x = Math.PI * 0.5;
    wCone.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.006 * S);
    animGroup.add(wCone);

    const dCap = makeMesh(`speaker_dustcap_${tag}`, dustCapGeo, matBrass);
    dCap.rotation.x = Math.PI * 0.5;
    dCap.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.004 * S);
    animGroup.add(dCap);

    const wLed = makeMesh(`speaker_led_ring_${tag}`, wooferLedGeo, matEmissive, false);
    wLed.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.017 * S);
    animGroup.add(wLed);

    for (let si = 0; si < 4; si++) {
      const ang = Math.PI * 0.25 + si * Math.PI * 0.5;
      const screw = makeMesh(`woofer_screw_${tag}_${si + 1}`, screwGeo, matChrome);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(
        sx * L.wooferX + Math.cos(ang) * L.rWoofer * 1.03,
        L.wooferY + Math.sin(ang) * L.rWoofer * 1.03,
        L.frontZ + 0.012 * S
      );
      animGroup.add(screw);
    }

    const twBezel = markNamedPart(makeMesh(`speaker_tweeter_${tag}`, tweeterHousingGeo, matPanel));
    twBezel.rotation.x = Math.PI * 0.5;
    twBezel.position.set(sx * L.tweeterX, L.tweeterY, L.frontZ + 0.002 * S);
    animGroup.add(twBezel);

    const twDome = makeMesh(`speaker_tweeter_dome_${tag}`, tweeterDomeGeo, matChrome);
    twDome.rotation.x = Math.PI * 0.5;
    twDome.position.set(sx * L.tweeterX, L.tweeterY, L.frontZ + 0.008 * S);
    animGroup.add(twDome);
  }
  wooferRingGeo.dispose();
  wooferSurroundGeo.dispose();
  dustCapGeo.dispose();
  wooferLedGeo.dispose();
  screwGeo.dispose();
  tweeterHousingGeo.dispose();
  tweeterDomeGeo.dispose();

  // 3. Center EQ Spectrum Display & Recessed Glass
  const eqFrameGeo = makeRecessedPanel(L.eqW, L.eqH, 0.024 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const eqFrame = markNamedPart(makeMesh('eq_display_frame', eqFrameGeo, matPanel));
  eqFrame.position.set(0, L.eqY, L.frontZ + 0.004 * S);
  animGroup.add(eqFrame);
  eqFrameGeo.dispose();

  const eqBackGeo = makeRoundedBox(L.eqW - 0.024 * S, L.eqH - 0.024 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const eqBack = makeMesh('eq_display_backing', eqBackGeo, matPanel);
  eqBack.position.set(0, L.eqY, L.frontZ + 0.006 * S);
  animGroup.add(eqBack);
  eqBackGeo.dispose();

  mountSurfaceDecal('eq_screen_decal', eqBack, matEqScreen, [L.eqW - 0.028 * S, L.eqH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const eqGlassGeo = makeRoundedBox(L.eqW - 0.022 * S, L.eqH - 0.022 * S, 0.004 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const eqGlass = makeMesh('eq_display_glass', eqGlassGeo, matGlass, false);
  eqGlass.position.set(0, L.eqY, L.frontZ + 0.015 * S);
  animGroup.add(eqGlass);
  eqGlassGeo.dispose();

  // 4. Center Cassette Deck Cavity, Tape Spools & Hinged Front Cassette Door
  const deckBayGeo = makeRecessedPanel(L.deckW, L.deckH, 0.044 * S, 0.012 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' });
  const deckBay = markNamedPart(makeMesh('cassette_deck_bay', deckBayGeo, matPanel));
  deckBay.userData.aoOccluder = false;
  deckBay.position.set(0, L.deckY, L.frontZ - 0.004 * S);
  animGroup.add(deckBay);
  deckBayGeo.dispose();

  const tapeBodyGeo = makeRoundedBox(L.deckW * 0.78, L.deckH * 0.64, 0.016 * S, 0.005 * S, { segments: 1, smoothness: 2.5 });
  const tapeBody = markNamedPart(makeMesh('cassette_tape_shell', tapeBodyGeo, matTape));
  tapeBody.position.set(0, L.deckY, L.frontZ - 0.006 * S);
  animGroup.add(tapeBody);
  tapeBodyGeo.dispose();

  const reelGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rReel, -0.008 * S],
    [L.rReel, 0.008 * S],
    [L.rReel * 0.45, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const reel = makeMesh(`cassette_reel_${sx > 0 ? 'l' : 'r'}`, reelGeo, matChrome);
    reel.rotation.x = Math.PI * 0.5;
    reel.position.set(sx * L.deckW * 0.19, L.deckY + 0.004 * S, L.frontZ + 0.002 * S);
    animGroup.add(reel);
  }
  reelGeo.dispose();

  const cassetteDoorPivot = markNamedPart(mountPivotAtLocal(
    'cassette_door_pivot',
    animGroup,
    [0, L.deckY - L.deckH * 0.48, L.frontZ + 0.018 * S],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 38] },
      defaultOpenRatio: openAmount
    }
  ));
  const cassetteDoorOffset = makeOffsetGroup(cassetteDoorPivot, 'cassette_door_offset', {
    rot: [openAmount * 0.56, 0, 0]
  });

  const cDoorFrameGeo = makeRecessedPanel(L.deckW * 0.94, L.deckH * 0.92, 0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const cDoorFrame = markNamedPart(makeMesh('cassette_door_frame', cDoorFrameGeo, matChrome));
  cDoorFrame.position.set(0, L.deckH * 0.46, 0.004 * S);
  cassetteDoorOffset.add(cDoorFrame);
  cDoorFrameGeo.dispose();

  const cDoorGlassGeo = makeRoundedBox(L.deckW * 0.72, L.deckH * 0.66, 0.005 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const cDoorGlass = makeMesh('cassette_door_window', cDoorGlassGeo, matGlass, false);
  cDoorGlass.position.set(0, L.deckH * 0.46, 0.008 * S);
  cassetteDoorOffset.add(cDoorGlass);
  cDoorGlassGeo.dispose();

  // 5. Tactile Transport Keys & Knurled Volume/Bass Knobs
  const keyW = Math.min(L.deckW * 0.16, 0.030 * S);
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.022 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: 2.6 }));
  for (let ki = 0; ki < 5; ki++) {
    const kx = (ki - 2) * (keyW + 0.007 * S);
    const keyMat = ki === 2 ? matBrass : matChrome;
    const keyMesh = makeMesh(`transport_key_${ki + 1}`, keyGeo, keyMat);
    keyMesh.position.set(kx, L.deckY - L.deckH * 0.5 - 0.024 * S, L.frontZ + 0.008 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [L.rKnob * 1.05, -0.010 * S],
    [L.rKnob, 0.020 * S],
    [L.rKnob * 0.85, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(16, 10)));
  const knobIndicatorGeo = makeRoundedBox(0.004 * S, L.rKnob * 0.65, 0.005 * S, 0.0015 * S, { segments: 1, smoothness: 2.4 });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knob = markNamedPart(makeMesh(`rotary_knob_${tag}`, knobGeo, matChrome));
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(sx * (L.deckW * 0.5 + 0.036 * S), L.eqY - 0.006 * S, L.frontZ + 0.008 * S);
    animGroup.add(knob);

    const tick = makeMesh(`knob_tick_${tag}`, knobIndicatorGeo, matEmissive, false);
    tick.position.set(sx * (L.deckW * 0.5 + 0.036 * S), L.eqY + 0.002 * S, L.frontZ + 0.035 * S);
    animGroup.add(tick);
  }
  knobGeo.dispose();
  knobIndicatorGeo.dispose();

  const powerLed = makeMesh('power_status_led', new THREE.SphereGeometry(0.0075 * S, 8, 6), matEmissive, false);
  powerLed.position.set(-L.eqW * 0.44, L.eqY + L.eqH * 0.5 + 0.014 * S, L.frontZ + 0.008 * S);
  animGroup.add(powerLed);

  // 6. Top Beat-Sequencer Bay & Hinged Deck Cover (lid_pivot at Z <= baseCenter.z)
  const topBayGeo = makeRecessedPanel(L.topBayW, 0.026 * S, L.topBayD, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('top_beat_deck_bay', topBayGeo, matPanel));
  topBay.userData.aoOccluder = false;
  topBay.position.set(0, L.bodyTopY - 0.004 * S, L.lidHingeZ + L.topBayD * 0.5);
  animGroup.add(topBay);
  topBayGeo.dispose();

  if (L.hasProDeck) {
    const padCols = 4;
    const padRows = 2;
    const padW = (L.topBayW - 0.056 * S) / padCols;
    const padD = (L.topBayD - 0.044 * S) / padRows;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW * 0.84, 0.014 * S, padD * 0.80, 0.004 * S, { segments: 1, smoothness: 2.5 }));
    const padLedGeo = makeRoundedBox(padW * 0.54, 0.004 * S, 0.005 * S, 0.0015 * S, { segments: 1, smoothness: 2.4 });
    let padIdx = 0;
    for (let r = 0; r < padRows; r++) {
      for (let c = 0; c < padCols; c++) {
        padIdx++;
        const px = (c - (padCols - 1) * 0.5) * padW;
        const pz = L.lidHingeZ + L.topBayD * 0.5 + (r - 0.5) * padD;
        const padMesh = makeMesh(`beat_pad_${padIdx}`, padGeo, matPad);
        padMesh.position.set(px, L.bodyTopY + 0.002 * S, pz);
        animGroup.add(padMesh);

        if (padIdx % 2 === 1) {
          const pLed = makeMesh(`beat_pad_led_${padIdx}`, padLedGeo, matEmissive, false);
          pLed.position.set(px, L.bodyTopY + 0.010 * S, pz - padD * 0.24);
          animGroup.add(pLed);
        }
      }
    }
    padGeo.dispose();
    padLedGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.25, 0, 0]
  });

  const lidFrameGeo = makeRecessedPanel(L.topBayW + 0.012 * S, L.lidThick, L.topBayD + 0.012 * S, 0.018 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('deck_lid_frame', lidFrameGeo, matChrome));
  lidFrame.position.set(0, L.lidThick * 0.5, L.topBayD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.topBayW - 0.026 * S, 0.005 * S, L.topBayD - 0.026 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const lidGlass = makeMesh('deck_lid_glass', lidGlassGeo, matGlass, false);
  lidGlass.position.set(0, L.lidThick * 0.55, L.topBayD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.018 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
  const lidTab = makeMesh('deck_lid_latch', lidTabGeo, matBrass);
  lidTab.position.set(0, L.lidThick * 0.5, L.topBayD + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 7. Rear-Offset Tubular Carry Handle (Guaranteed Clearance from lid_pivot 0..80 deg Sweep)
  const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.042 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lugBase = makeMesh(`handle_mount_${tag}`, postBaseGeo, matRubber);
    lugBase.position.set(sx * L.handleSpanX, L.bodyTopY + 0.004 * S, L.handleZ);
    animGroup.add(lugBase);

    makeStrutBetween(
      `handle_post_${tag}`,
      [sx * L.handleSpanX, L.bodyTopY - 0.010 * S, L.handleZ],
      [sx * L.handleSpanX, L.handleTopY, L.handleZ],
      L.rHandle,
      matChrome,
      { embed: 0.008 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
    );
  }
  postBaseGeo.dispose();

  makeStrutBetween(
    'carry_handle_bar',
    [-L.handleSpanX, L.handleTopY, L.handleZ],
    [L.handleSpanX, L.handleTopY, L.handleZ],
    L.rHandle,
    matChrome,
    { embed: 0.014 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
  );

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanX * 0.92, L.rHandle * 2.55, L.rHandle * 2.55, 0.010 * S, {
    segments: 2, smoothness: smoothVal
  }));
  const handleGrip = markNamedPart(makeMesh('carry_handle_grip', gripGeo, matRubber));
  handleGrip.position.set(0, L.handleTopY, L.handleZ);
  animGroup.add(handleGrip);
  gripGeo.dispose();

  // 8. Hero Asymmetry: Telescopic Chrome Antenna (when hasProDeck)
  if (L.hasProDeck) {
    const antBaseX = -L.bodyW * 0.34;
    const antBaseZ = L.backZ + 0.036 * S;
    const antPivot = markNamedPart(makeMesh('antenna_mount_swivel', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 10), matChrome));
    antPivot.position.set(antBaseX, L.bodyTopY + 0.004 * S, antBaseZ);
    animGroup.add(antPivot);

    const antTipX = antBaseX - 0.068 * S;
    const antTipY = L.bodyTopY + 0.28 * S;
    const antTipZ = antBaseZ - 0.024 * S;
    makeStrutBetween(
      'antenna_telescopic_mast',
      [antBaseX, L.bodyTopY + 0.002 * S, antBaseZ],
      [antTipX, antTipY, antTipZ],
      [L.rAntenna, L.rAntenna * 0.48],
      matChrome,
      { embedA: 0.012 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup }
    );

    const antTip = makeMesh('antenna_tip_ball', new THREE.SphereGeometry(0.011 * S, 10, 8), matBrass);
    antTip.position.set(antTipX, antTipY, antTipZ);
    animGroup.add(antTip);
  }

  // 9. Back-3/4 Polish: Battery Bay, Spec Plate Decal, Rear I/O Jacks & Bass-Reflex Vents
  const battDoorGeo = makeRecessedPanel(L.bodyW * 0.36, L.bodyH * 0.44, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const battDoor = markNamedPart(makeMesh('rear_battery_door', battDoorGeo, matPanel));
  battDoor.position.set(0, L.bodyCenterY - L.bodyH * 0.14, L.backZ - 0.002 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', chassisMesh, matRearPlate, [L.bodyW * 0.32, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackPortGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.012 * S, -0.008 * S],
    [0.012 * S, 0.008 * S],
    [0.007 * S, 0.008 * S],
    [0.007 * S, -0.002 * S],
    [0, -0.002 * S]
  ], 10);
  const ioPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const ioPanel = markNamedPart(makeMesh('rear_io_jack_panel', ioPanelGeo, matRubber));
  ioPanel.position.set(L.bodyW * 0.31, L.bodyCenterY - L.bodyH * 0.22, L.backZ - 0.003 * S);
  animGroup.add(ioPanel);
  ioPanelGeo.dispose();

  for (let ji = 0; ji < 3; ji++) {
    const jx = L.bodyW * 0.31 + (ji - 1) * 0.032 * S;
    const jack = makeMesh(`rear_audio_jack_${ji + 1}`, jackPortGeo, ji === 1 ? matBrass : matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.bodyCenterY - L.bodyH * 0.22, L.backZ - 0.010 * S);
    animGroup.add(jack);
  }
  jackPortGeo.dispose();

  if (L.hasProDeck) {
    const ventSlatGeo = makeBeveledExtrude(
      [[-0.055 * S, -0.005 * S], [0.055 * S, -0.005 * S], [0.050 * S, 0.005 * S], [-0.050 * S, 0.005 * S]],
      0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      for (let vi = 0; vi < 3; vi++) {
        const slat = makeMesh(`rear_bass_vent_${tag}_${vi + 1}`, ventSlatGeo, matRubber);
        slat.position.set(sx * L.bodyW * 0.31, L.bodyCenterY + (0.045 + vi * 0.022) * S, L.backZ - 0.004 * S);
        animGroup.add(slat);
      }
    }
    ventSlatGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.deckY, L.frontZ - 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.topBayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.32, L.bodyTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_beat_box_body',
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