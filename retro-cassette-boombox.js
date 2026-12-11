// Asset: retro_cassette_boombox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized 80s stereo boombox with hinged cassette deck, eject lever, handle & whip antenna

export const meta = {
  id: 'retro_cassette_boombox',
  name: 'Retro Cassette Boombox',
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
  affordances: ['placeable_floor', 'openable_container', 'emissive_signifier', 'customizable_colorway'],
  sceneTags: ['retro', 'boombox', 'cassette', 'music', '80s', 'audio', 'tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside front cassette deck bay for loading collectible mixtapes or pickups',
    top_stack: 'Top center deck between handle stanchions for small props or stickers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'midnight_boom', 'synthwave_coral']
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
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasAntennaAndTweeters: {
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
      label: 'Classic Silver 80s Boombox',
      values: { colorway: 'classic_silver', accentColor: '', bodyWidth: 0.78, hasAntennaAndTweeters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Mini-Deck',
      values: { colorway: 'midnight_boom', accentColor: '', bodyWidth: 0.62, hasAntennaAndTweeters: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open-Deck Blaster',
      values: { colorway: 'classic_silver', accentColor: '#FF9E2C', bodyWidth: 0.98, hasAntennaAndTweeters: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Synthwave Night EQ Mode',
      values: { colorway: 'synthwave_coral', accentColor: '#00E5FF', bodyWidth: 0.82, hasAntennaAndTweeters: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Cassette Deck',
      values: { colorway: 'midnight_boom', accentColor: '#FF3B6B', bodyWidth: 0.90, hasAntennaAndTweeters: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_cassette_tape',
    'crt_arcade_monitor',
    'vinyl_turntable_deck',
    'studio_headphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'midnight_boom', 'synthwave_coral'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.62, 0.98, 0.78);
  const hasAntennaAndTweeters = options.hasAntennaAndTweeters !== undefined ? Boolean(options.hasAntennaAndTweeters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasAntennaAndTweeters, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_silver:  { body: '#A8B2BC', fascia: '#2C313A', rubber: '#1F2329', chrome: '#CFD8E2', grill: '#3A404A', accent: '#E64545', led: '#00E5FF', dialGlow: '#FF9E2C' },
    midnight_boom:   { body: '#363D48', fascia: '#21262E', rubber: '#181B20', chrome: '#B8C4D0', grill: '#2B303A', accent: '#F2B83B', led: '#3FB950', dialGlow: '#00E5FF' },
    synthwave_coral: { body: '#D95B66', fascia: '#2B2438', rubber: '#1E1A28', chrome: '#E2E7EE', grill: '#3B324A', accent: '#3EC9C9', led: '#FF3B6B', dialGlow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.led);
  const dialHex = resolveHex(accentColor, pal.dialGlow);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.36 * S;
  const bodyD = 0.22 * S;
  const footH = 0.024 * S;
  const bodyBotY = footH;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const fasciaDepth = 0.012 * S;
  const fasciaFrontZ = frontZ + fasciaDepth * 0.5;

  const spkCenterX = bodyW * 0.32;
  const spkCenterY = bodyBotY + bodyH * 0.44;
  const rWoofer = Math.min(bodyW * 0.145, bodyH * 0.31);
  const rTweeter = rWoofer * 0.35;

  const centerColW = bodyW * 0.30;
  const deckW = centerColW * 0.88;
  const deckH = bodyH * 0.38;
  const deckDepth = 0.036 * S;
  const deckCenterY = bodyBotY + bodyH * 0.285;
  const deckBotY = deckCenterY - deckH * 0.5;
  const deckCenterZ = fasciaFrontZ + 0.014 * S;
  const deckFrontZ = deckCenterZ + deckDepth * 0.5;

  const tunerW = centerColW * 0.94;
  const tunerH = bodyH * 0.20;
  const tunerDepth = 0.026 * S;
  const tunerCenterY = bodyBotY + bodyH * 0.78;
  const tunerCenterZ = fasciaFrontZ + 0.010 * S;

  const handleSpan = bodyW * 0.58;
  const handleH = 0.088 * S;
  const handleHingeY = bodyTopY + 0.014 * S;
  const handleHingeZ = -0.016 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyBotY, bodyCenterY, bodyTopY,
    frontZ, backZ, fasciaDepth, fasciaFrontZ,
    spkCenterX, spkCenterY, rWoofer, rTweeter,
    centerColW, deckW, deckH, deckDepth, deckCenterY, deckBotY, deckCenterZ, deckFrontZ,
    tunerW, tunerH, tunerDepth, tunerCenterY, tunerCenterZ,
    handleSpan, handleH, handleHingeY, handleHingeZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matBody = makeMat('mat_boombox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matFascia = makeMat('mat_boombox_fascia', 'secondary_trim', {
    color: pal.fascia, roughness: 0.62, metalness: 0.08
  });
  const matRubber = makeMat('mat_boombox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_boombox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGrill = makeMat('mat_boombox_grill', 'metal_hardware', {
    color: pal.grill, roughness: 0.48, metalness: 0.40, hdrMetalness: 0.76
  });
  const matAccent = makeMat('mat_boombox_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_boombox_glass', 'glass_clear', {
    color: '#D4EEFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_boombox_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTunerDecal = makeCanvasDecal('mat_boombox_tuner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4658';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#FFB347';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FM', 18, 38, 56);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.fillText('AM', 18, 92, 56);

    const fmNums = ['88', '92', '96', '100', '104', '108'];
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillStyle = '#E8F2FF';
    for (let i = 0; i < fmNums.length; i++) {
      const tx = 86 + i * 74;
      ctx2d.fillText(fmNums[i], tx - 14, 38, 48);
      ctx2d.fillStyle = '#FFB347';
      ctx2d.fillRect(tx, 46, 3, 18);
      ctx2d.fillStyle = '#E8F2FF';
    }
    for (let j = 0; j < 26; j++) {
      const tx = 86 + j * 15;
      ctx2d.fillStyle = j % 5 === 0 ? '#6CE5FF' : '#55657D';
      ctx2d.fillRect(tx, 70, 2, j % 5 === 0 ? 14 : 8);
    }
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.fillRect(298, 12, 6, h - 24);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('STEREO', w - 92, 110, 78);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: dialHex, dayEmissiveIntensity: 0.16,
    nightEmissive: dialHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecPlateDecal = makeCanvasDecal('mat_boombox_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('RX-88 STEREO SYSTEM', 24, 44, w - 48);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('DC 12V (8x D-CELL) • 2x25W RMS', 24, 76, w - 48);
    ctx2d.fillText('AUTO-REVERSE CASSETTE DECK', 24, 102, w - 48);
  }, { width: 384, height: 128, roughness: 0.36, metalness: 0.32, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextDial = rHex(applied.accentColor, p.dialGlow);
    if (matByName.mat_boombox_body) matByName.mat_boombox_body.color.set(p.body);
    if (matByName.mat_boombox_fascia) matByName.mat_boombox_fascia.color.set(p.fascia);
    if (matByName.mat_boombox_rubber) matByName.mat_boombox_rubber.color.set(p.rubber);
    if (matByName.mat_boombox_chrome) matByName.mat_boombox_chrome.color.set(p.chrome);
    if (matByName.mat_boombox_grill) matByName.mat_boombox_grill.color.set(p.grill);
    if (matByName.mat_boombox_accent) matByName.mat_boombox_accent.color.set(p.accent);
    if (matByName.mat_boombox_led) {
      matByName.mat_boombox_led.color.set(nextLed);
      setDayEmissive(matByName.mat_boombox_led, nextLed, 0.24);
      setNightEmissive(matByName.mat_boombox_led, nextLed, 1.45);
    }
    if (matByName.mat_boombox_tuner_decal) {
      setDayEmissive(matByName.mat_boombox_tuner_decal, nextDial, 0.16);
      setNightEmissive(matByName.mat_boombox_tuner_decal, nextDial, 1.15);
    }
  });

  // 1. Primary Chassis, Rubber Feet & Side Bumpers
  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, { segments: 2, smoothness: smoothVal });
  const chassisMesh = markNamedPart(makeMesh('boombox_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, L.footH * 0.35],
    [0.030 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`boombox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.41), 0, sz * (L.bodyD * 0.33));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bumperGeo = makeRoundedBox(0.024 * S, L.bodyH * 0.84, L.bodyD * 0.88, 0.010 * S, { segments: 2, smoothness: 2.3 });
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`boombox_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Front Fascia & Horizontal Chrome Trim Rails
  const fasciaGeo = makeRoundedBox(L.bodyW * 0.93, L.bodyH * 0.88, L.fasciaDepth, 0.012 * S, { segments: 2, smoothness: 2.4 });
  const fasciaMesh = markNamedPart(makeMesh('boombox_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.bodyCenterY, L.frontZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.91, 0.014 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.4 }));
  for (const [tag, ry] of [['top', L.bodyBotY + L.bodyH * 0.91], ['bot', L.bodyBotY + L.bodyH * 0.075]]) {
    const rail = makeMesh(`boombox_trim_rail_${tag}`, railGeo, matChrome);
    rail.position.set(0, ry, L.fasciaFrontZ + 0.002 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 2. Twin Sculpted Speakers (Woofers + Optional Tweeters)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rWoofer * 1.12, 0],
    [L.rWoofer * 1.14, 0.014 * S],
    [L.rWoofer * 1.05, 0.022 * S],
    [L.rWoofer * 0.96, 0.018 * S],
    [L.rWoofer * 0.92, 0.006 * S],
    [0, 0.006 * S]
  ], 24));
  const coneGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rWoofer * 0.34, 0.008 * S],
    [L.rWoofer * 0.80, 0.024 * S],
    [L.rWoofer * 0.92, 0.027 * S],
    [L.rWoofer * 0.95, 0.016 * S],
    [0, 0.004 * S]
  ], 24);
  const dustCapGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rWoofer * 0.34, 0.008 * S],
    [L.rWoofer * 0.28, 0.020 * S],
    [L.rWoofer * 0.14, 0.028 * S],
    [0, 0.030 * S]
  ], 18);
  const screwGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cx = sx * L.spkCenterX;
    const cy = L.spkCenterY;

    const bezel = markNamedPart(makeMesh(`speaker_bezel_${side}`, bezelGeo, matChrome));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(cx, cy, L.fasciaFrontZ - 0.002 * S);
    animGroup.add(bezel);

    const cone = makeMesh(`speaker_cone_${side}`, coneGeo, matGrill);
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(cx, cy, L.fasciaFrontZ - 0.002 * S);
    animGroup.add(cone);

    const cap = makeMesh(`speaker_dustcap_${side}`, dustCapGeo, matRubber);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(cx, cy, L.fasciaFrontZ);
    animGroup.add(cap);

    for (let k = 0; k < 4; k++) {
      const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
      const sc = makeMesh(`speaker_screw_${side}_${k + 1}`, screwGeo, matChrome);
      sc.position.set(
        cx + Math.cos(ang) * L.rWoofer * 1.07,
        cy + Math.sin(ang) * L.rWoofer * 1.07,
        L.fasciaFrontZ + 0.018 * S
      );
      animGroup.add(sc);
    }
  }
  bezelGeo.dispose(); coneGeo.dispose(); dustCapGeo.dispose(); screwGeo.dispose();

  if (hasAntennaAndTweeters) {
    const twBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rTweeter * 1.15, 0], [L.rTweeter * 1.15, 0.012 * S],
      [L.rTweeter * 0.85, 0.016 * S], [L.rTweeter * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 18));
    const twPlugGeo = makeLatheProfile([
      [0, 0.006 * S], [L.rTweeter * 0.55, 0.006 * S], [L.rTweeter * 0.25, 0.018 * S], [0, 0.021 * S]
    ], 14);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const tx = sx * (L.spkCenterX - L.rWoofer * 0.18);
      const ty = L.bodyBotY + L.bodyH * 0.81;
      const tw = markNamedPart(makeMesh(`tweeter_bezel_${side}`, twBezelGeo, matChrome));
      tw.rotation.x = Math.PI * 0.5;
      tw.position.set(tx, ty, L.fasciaFrontZ - 0.002 * S);
      animGroup.add(tw);

      const plug = makeMesh(`tweeter_plug_${side}`, twPlugGeo, matAccent);
      plug.rotation.x = Math.PI * 0.5;
      plug.position.set(tx, ty, L.fasciaFrontZ);
      animGroup.add(plug);
    }
    twBezelGeo.dispose(); twPlugGeo.dispose();
  }

  // 3. Upper Center FM/AM Tuner Display & 5-Segment LED Equalizer
  const tunerFrameGeo = makeRecessedPanel(L.tunerW, L.tunerH, L.tunerDepth, 0.011 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const tunerFrame = markNamedPart(makeMesh('tuner_housing', tunerFrameGeo, matBody));
  tunerFrame.position.set(0, L.tunerCenterY, L.tunerCenterZ);
  animGroup.add(tunerFrame);
  tunerFrameGeo.dispose();

  const tunerBackGeo = makeRoundedBox(L.tunerW - 0.026 * S, L.tunerH - 0.024 * S, 0.006 * S, 0.002 * S, { segments: 1 });
  const tunerBack = makeMesh('tuner_dial_plate', tunerBackGeo, matRubber);
  tunerBack.position.set(0, L.tunerCenterY, L.tunerCenterZ + 0.001 * S);
  animGroup.add(tunerBack);
  tunerBackGeo.dispose();

  mountSurfaceDecal('tuner_scale_decal', tunerBack, matTunerDecal, [L.tunerW - 0.030 * S, L.tunerH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tunerGlassGeo = makeRoundedBox(L.tunerW - 0.022 * S, L.tunerH - 0.020 * S, 0.005 * S, 0.002 * S, { segments: 1 });
  const tunerGlass = makeMesh('tuner_lens_glass', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(0, L.tunerCenterY, L.tunerCenterZ + L.tunerDepth * 0.5 - 0.002 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  const eqBarW = L.centerColW * 0.88;
  const eqStripGeo = makeRoundedBox(eqBarW, 0.028 * S, 0.012 * S, 0.004 * S, { segments: 1 });
  const eqStrip = makeMesh('eq_bezel_strip', eqStripGeo, matRubber);
  eqStrip.position.set(0, L.bodyBotY + L.bodyH * 0.59, L.fasciaFrontZ + 0.004 * S);
  animGroup.add(eqStrip);
  eqStripGeo.dispose();

  const eqSegGeo = makeRoundedBox(eqBarW * 0.13, 0.013 * S, 0.008 * S, 0.002 * S, { segments: 1 });
  for (let i = 0; i < 5; i++) {
    const seg = makeMesh(`eq_led_seg_${i + 1}`, eqSegGeo, matLed, false);
    const sx = (i - 2) * (eqBarW * 0.175);
    seg.position.set(sx, L.bodyBotY + L.bodyH * 0.59, L.fasciaFrontZ + 0.010 * S);
    animGroup.add(seg);
  }
  eqSegGeo.dispose();

  // 4. Recessed Cassette Deck Bay, Mixtape & Hinged Front Door
  const deckBayGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckDepth, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' });
  const deckBay = markNamedPart(makeMesh('cassette_deck_bay', deckBayGeo, matFascia));
  deckBay.position.set(0, L.deckCenterY, L.deckCenterZ);
  animGroup.add(deckBay);
  deckBayGeo.dispose();

  const rReel = 0.015 * S;
  const spindleGeo = makeLatheProfile([
    [0, 0], [rReel, 0], [rReel, 0.010 * S], [rReel * 0.55, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`cassette_spindle_${sx > 0 ? 'l' : 'r'}`, spindleGeo, matChrome);
    sp.rotation.x = Math.PI * 0.5;
    sp.position.set(sx * L.deckW * 0.21, L.deckCenterY + 0.004 * S, L.deckFrontZ - 0.020 * S);
    animGroup.add(sp);
  }
  spindleGeo.dispose();

  if (hasAntennaAndTweeters) {
    const tapeGeo = makeRoundedBox(L.deckW * 0.76, L.deckH * 0.64, 0.012 * S, 0.003 * S, { segments: 1 });
    const tapeMesh = markNamedPart(makeMesh('cassette_mixtape', tapeGeo, matAccent));
    tapeMesh.position.set(0, L.deckCenterY, L.deckFrontZ - 0.013 * S);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const tapeLabelGeo = makeRoundedBox(L.deckW * 0.62, L.deckH * 0.34, 0.004 * S, 0.001 * S, { segments: 1 });
    const tapeLabel = makeMesh('cassette_mixtape_stripe', tapeLabelGeo, matBody);
    tapeLabel.position.set(0, L.deckCenterY + L.deckH * 0.08, L.deckFrontZ - 0.006 * S);
    animGroup.add(tapeLabel);
    tapeLabelGeo.dispose();
  }

  const deckDoorPivot = markNamedPart(mountPivotAtLocal('deck_door_pivot', animGroup, [0, L.deckBotY, L.deckFrontZ], {
    role: 'cassette_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const deckDoorOffset = makeOffsetGroup(deckDoorPivot, 'deck_door_offset', { rot: [openAmount * 0.74, 0, 0] });

  const doorFrameGeo = makeRecessedPanel(L.deckW * 0.96, L.deckH * 0.95, 0.014 * S, 0.013 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('cassette_door_frame', doorFrameGeo, matBody));
  doorFrame.position.set(0, L.deckH * 0.48, 0.007 * S);
  deckDoorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.deckW * 0.76, L.deckH * 0.62, 0.004 * S, 0.002 * S, { segments: 1 });
  const doorGlass = makeMesh('cassette_door_window', doorGlassGeo, matGlass, false);
  doorGlass.position.set(0, L.deckH * 0.50, 0.011 * S);
  deckDoorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.46, 0.014 * S, 0.008 * S, 0.003 * S, { segments: 1 }));
  const doorBadge = makeMesh('cassette_door_badge', doorBadgeGeo, matChrome);
  doorBadge.position.set(0, L.deckH * 0.10, 0.015 * S);
  deckDoorOffset.add(doorBadge);
  doorBadgeGeo.dispose();

  // 5. Top Control Deck, Transport Keys, Eject Lever & Carry Handle
  const topTrayGeo = makeRoundedBox(L.bodyW * 0.62, 0.014 * S, L.bodyD * 0.54, 0.006 * S, { segments: 1 });
  const topTray = makeMesh('top_control_tray', topTrayGeo, matFascia);
  topTray.position.set(0, L.bodyTopY, 0.022 * S);
  animGroup.add(topTray);
  topTrayGeo.dispose();

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.036 * S, 0.004 * S, { segments: 1 }));
  for (let k = 0; k < 5; k++) {
    const keyMesh = makeMesh(`transport_key_${k + 1}`, keyGeo, k === 1 ? matAccent : matChrome);
    keyMesh.position.set(-0.088 * S + k * 0.033 * S, L.bodyTopY + 0.012 * S, 0.038 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.095 * S, L.bodyTopY + 0.008 * S, 0.020 * S], {
    role: 'eject_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-15, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.34, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.044 * S, 0.005 * S, { segments: 1 }));
  const leverMesh = markNamedPart(makeMesh('eject_lever_key', leverGeo, matAccent));
  leverMesh.position.set(0, 0.008 * S, 0.016 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const rKnob = 0.022 * S;
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rKnob * 1.05, 0], [rKnob, 0.026 * S], [rKnob * 0.85, 0.030 * S], [0, 0.030 * S]
  ], 16));
  for (const [idx, kx] of [[1, L.bodyW * 0.37], [2, L.bodyW * 0.25]]) {
    const knob = makeMesh(`top_rotary_knob_${idx}`, knobGeo, matChrome);
    knob.position.set(kx, L.bodyTopY - 0.002 * S, 0.022 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // Carry Handle Stanchions + Hinged U-Handle
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.038 * S, 0.006 * S, { segments: 1 }));
  for (const sx of [-1, 1]) {
    const st = makeMesh(`handle_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matChrome);
    st.position.set(sx * L.handleSpan * 0.5, L.bodyTopY + 0.008 * S, L.handleHingeZ);
    animGroup.add(st);
  }
  stanchionGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleHingeY, L.handleHingeZ], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] }
  }));
  const handlePts = [
    [-L.handleSpan * 0.5, 0, 0],
    [-L.handleSpan * 0.5, L.handleH * 0.78, 0],
    [-L.handleSpan * 0.44, L.handleH, 0],
    [L.handleSpan * 0.44, L.handleH, 0],
    [L.handleSpan * 0.5, L.handleH * 0.78, 0],
    [L.handleSpan * 0.5, 0, 0]
  ];
  const handleTubeGeo = makeTaperedTube(handlePts, 0.011 * S, 24, 10, { profile: 'round' });
  const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleTubeGeo, matChrome));
  handlePivot.add(handleBar);
  handleTubeGeo.dispose();

  const gripGeo = makeRoundedBox(L.handleSpan * 0.56, 0.028 * S, 0.030 * S, 0.011 * S, { segments: 2, smoothness: 2.3 });
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matRubber);
  gripMesh.position.set(0, L.handleH, 0);
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  // 6. Asymmetric Telescoping Whip Antenna (when enabled)
  if (hasAntennaAndTweeters) {
    const antBaseGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const antBase = makeMesh('antenna_mount_base', antBaseGeo, matChrome);
    antBase.position.set(-L.bodyW * 0.40, L.bodyTopY - 0.004 * S, -L.bodyD * 0.34);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [-L.bodyW * 0.40, L.bodyTopY + 0.012 * S, -L.bodyD * 0.34], {
      role: 'telescoping_antenna',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-40, 15], z: [-35, 35] }
    }));
    const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_tilt_offset', { rot: [-0.14, 0, -0.22] });

    const antLen = 0.34 * S;
    const antRodGeo = makeLatheProfile([
      [0, 0], [0.007 * S, 0], [0.0065 * S, antLen * 0.42],
      [0.0048 * S, antLen * 0.43], [0.0045 * S, antLen * 0.78],
      [0.0030 * S, antLen * 0.79], [0.0028 * S, antLen], [0, antLen]
    ], 10);
    const antRod = markNamedPart(makeMesh('antenna_whip_rod', antRodGeo, matChrome));
    antennaOffset.add(antRod);
    antRodGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const antTip = makeMesh('antenna_tip_ball', antTipGeo, matAccent);
    antTip.position.set(0, antLen, 0);
    antennaOffset.add(antTip);
    antTipGeo.dispose();
  }

  // 7. Back-3/4 Polish: Battery Cover, Rear Acoustic Vents, Spec Plate & RCA Jacks
  const batCoverGeo = makeRoundedBox(L.bodyW * 0.50, L.bodyH * 0.36, 0.014 * S, 0.005 * S, { segments: 1 });
  const batCover = markNamedPart(makeMesh('rear_battery_cover', batCoverGeo, matFascia));
  batCover.position.set(0, L.bodyBotY + L.bodyH * 0.27, L.backZ - 0.004 * S);
  animGroup.add(batCover);
  batCoverGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.17, 0.012 * S, 0.010 * S, 0.003 * S, { segments: 1 });
  for (const sx of [-1, 1]) {
    for (let v = 0; v < 4; v++) {
      const vent = makeMesh(`rear_vent_${sx > 0 ? 'l' : 'r'}_${v + 1}`, ventGeo, matGrill);
      vent.position.set(sx * L.bodyW * 0.35, L.bodyBotY + L.bodyH * (0.28 + v * 0.13), L.backZ - 0.003 * S);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', chassisMesh, matSpecPlateDecal, [L.bodyW * 0.42, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0.005 * S, 0.012 * S], [0, 0.008 * S]
  ], 10);
  for (let j = 0; j < 3; j++) {
    const jack = makeMesh(`rear_jack_${j + 1}`, jackGeo, j === 0 ? matAccent : matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(L.bodyW * 0.32 + (j - 1) * 0.026 * S, L.bodyBotY + L.bodyH * 0.14, L.backZ - 0.002 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckCenterY, L.deckFrontZ - 0.014 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY + 0.008 * S, 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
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