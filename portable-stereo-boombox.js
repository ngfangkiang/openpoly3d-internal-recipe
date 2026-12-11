// Asset: portable_stereo_boombox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'portable_stereo_boombox',
  name: 'Portable Stereo Boombox',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['retro', 'boombox', 'stereo', 'cassette', 'audio', 'music', 'tech', '80s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette deck bay for mixtape pickups or glowing audio cores',
    top_stack: 'Flat top deck center for stacking headphones, cassette cases, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_classic',
      options: ['chrome_classic', 'street_crimson', 'cyber_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.92,
      step: 0.02
    },
    hasMixtapeAndAntenna: {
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
      label: 'Classic Chrome Boombox',
      values: { colorway: 'chrome_classic', accentColor: '', bodyWidth: 0.74, hasMixtapeAndAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Mini',
      values: { colorway: 'street_crimson', accentColor: '', bodyWidth: 0.58, hasMixtapeAndAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ghettoblaster Open',
      values: { colorway: 'chrome_classic', accentColor: '#FF9E2C', bodyWidth: 0.92, hasMixtapeAndAntenna: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Synthwave Night Deck',
      values: { colorway: 'cyber_midnight', accentColor: '#00E5FF', bodyWidth: 0.78, hasMixtapeAndAntenna: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Crimson Studio Deck',
      values: { colorway: 'street_crimson', accentColor: '#00E5FF', bodyWidth: 0.84, hasMixtapeAndAntenna: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_cassette_mixtape',
    'vintage_over_ear_headphones',
    'crt_portable_television',
    'vinyl_turntable_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_classic', 'street_crimson', 'cyber_midnight'], 'chrome_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.58, 0.92, 0.74);
  const hasMixtapeAndAntenna = options.hasMixtapeAndAntenna !== undefined ? Boolean(options.hasMixtapeAndAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasMixtapeAndAntenna, openAmount, nightMode, scale: scaleVal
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
    chrome_classic: {
      body: '#B8C2CC', trim: '#2E343E', grill: '#222730',
      chrome: '#D2DCE6', darkMetal: '#3E4652', accent: '#C93B4B',
      emissive: '#00E5FF', tape: '#F2B83B'
    },
    street_crimson: {
      body: '#C93B4B', trim: '#282D36', grill: '#1C2028',
      chrome: '#D8E0E8', darkMetal: '#383F4B', accent: '#FF9E2C',
      emissive: '#FF9E2C', tape: '#FFF6E5'
    },
    cyber_midnight: {
      body: '#343B46', trim: '#1E222A', grill: '#171B22',
      chrome: '#D4A24C', darkMetal: '#48505E', accent: '#FF3B6B',
      emissive: '#FF3B6B', tape: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_classic;
  const emissiveHex = resolveHex(accentColor, pal.emissive);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.21 * S;
  const footH = 0.024 * S;
  const crownH = 0.036 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const topDeckY = footH + bodyH + crownH;
  const chassisFrontZ = bodyD * 0.5;
  const chassisBackZ = -bodyD * 0.5;

  const rWoofer = Math.min(0.105 * S, bodyW * 0.165);
  const wooferX = bodyW * 0.5 - rWoofer - 0.032 * S;
  const wooferY = footH + bodyH * 0.44;
  const rTweeter = 0.028 * S;
  const tweeterX = wooferX + rWoofer * 0.52;
  const tweeterY = footH + bodyH * 0.80;

  const centerSpanW = Math.max(0.16 * S, (wooferX - rWoofer) * 2 - 0.028 * S);
  const deckW = Math.min(0.21 * S, centerSpanW * 0.94);
  const deckH = 0.145 * S;
  const deckD = 0.044 * S;
  const deckRecess = 0.030 * S;
  const deckCenterY = footH + bodyH * 0.36;
  const deckBotY = deckCenterY - deckH * 0.5;
  const deckFrontZ = chassisFrontZ + deckD - 0.006 * S;

  const tunerW = Math.min(0.24 * S, centerSpanW * 0.98);
  const tunerH = 0.068 * S;
  const tunerD = 0.024 * S;
  const tunerCenterY = footH + bodyH * 0.77;

  const handleHalfW = bodyW * 0.36;
  const handleH = 0.105 * S;
  const handleZ = -0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, crownH, bodyCenterY, topDeckY,
    chassisFrontZ, chassisBackZ,
    rWoofer, wooferX, wooferY, rTweeter, tweeterX, tweeterY,
    deckW, deckH, deckD, deckRecess, deckCenterY, deckBotY, deckFrontZ,
    tunerW, tunerH, tunerD, tunerCenterY,
    handleHalfW, handleH, handleZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_boombox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18
  });
  const matTrim = makeMat('mat_boombox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matGrill = makeMat('mat_boombox_grill', 'secondary_trim', {
    color: pal.grill, roughness: 0.74, metalness: 0.14,
    microTexture: true, microKind: 'carbon_weave', normalScale: 0.34
  });
  const matChrome = makeMat('mat_boombox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_boombox_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.24
  });
  const matAccent = makeMat('mat_boombox_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.34, metalness: 0.06
  });
  const matTape = makeMat('mat_boombox_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_boombox_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_boombox_led', 'emissive_core', {
    color: emissiveHex, roughness: 0.14, metalness: 0.10,
    emissive: emissiveHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: emissiveHex, dayEmissiveIntensity: 0.26,
    nightEmissive: emissiveHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTunerDial = makeCanvasDecal('mat_boombox_tuner_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4658';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.strokeStyle = '#7CE8FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.44);
    ctx2d.lineTo(w - 28, h * 0.44);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.72);
    ctx2d.lineTo(w - 28, h * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    const fmTicks = ['88', '92', '96', '100', '104', '108'];
    for (let i = 0; i < fmTicks.length; i++) {
      const tx = 44 + i * ((w - 88) / (fmTicks.length - 1));
      ctx2d.fillRect(tx - 1, h * 0.34, 2, 14);
      ctx2d.fillText(fmTicks[i], tx, h * 0.29, 44);
    }

    ctx2d.fillStyle = '#FFB85C';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM STEREO · MHz', 28, h * 0.89, w * 0.45);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('AM · kHz', w - 28, h * 0.89, w * 0.32);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(w * 0.62 - 3, 14, 6, h - 28);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.08,
    emissive: emissiveHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: emissiveHex, dayEmissiveIntensity: 0.08,
    nightEmissive: emissiveHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_boombox_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPENPOLY OP-880 STEREO', 22, 42, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DC 12V (8x D-CELL) · 40W RMS', 22, 76, w - 44);
    ctx2d.fillText('FREQ: 45Hz - 18kHz · CE / FCC', 22, 104, w - 44);
  }, { width: 384, height: 128, transparent: false, roughness: 0.48, metalness: 0.16 });

  const matTapeDecal = makeCanvasDecal('mat_boombox_tape_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h * 0.28, w, h * 0.14);
    ctx2d.fillStyle = '#222730';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIDE A · MIX 88', w * 0.5, h * 0.78, w - 24);
  }, { width: 256, height: 96, transparent: false, roughness: 0.52, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_classic;
    const eHex = rHex(applied.accentColor, p.emissive);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_boombox_body) matByName.mat_boombox_body.color.set(p.body);
    if (matByName.mat_boombox_trim) matByName.mat_boombox_trim.color.set(p.trim);
    if (matByName.mat_boombox_grill) matByName.mat_boombox_grill.color.set(p.grill);
    if (matByName.mat_boombox_chrome) matByName.mat_boombox_chrome.color.set(p.chrome);
    if (matByName.mat_boombox_dark_metal) matByName.mat_boombox_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_boombox_accent) matByName.mat_boombox_accent.color.set(aHex);
    if (matByName.mat_boombox_tape) matByName.mat_boombox_tape.color.set(p.tape);
    if (matByName.mat_boombox_led) {
      matByName.mat_boombox_led.color.set(eHex);
      setDayEmissive(matByName.mat_boombox_led, eHex, 0.26);
      setNightEmissive(matByName.mat_boombox_led, eHex, 1.45);
    }
    if (matByName.mat_boombox_tuner_dial) {
      setDayEmissive(matByName.mat_boombox_tuner_dial, eHex, 0.08);
      setNightEmissive(matByName.mat_boombox_tuner_dial, eHex, 0.55);
    }
  });

  // ---- Primary Chassis, Top Crown & Rubber Feet ----
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, smoothVal, 0.97));
  const chassisMesh = markNamedPart(makeMesh('boombox_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.crownH + 0.010 * S, L.bodyD - 0.024 * S, 0.012 * S, 2, 2.5));
  const crownMesh = markNamedPart(makeMesh('boombox_top_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.footH + L.bodyH + L.crownH * 0.5 - 0.005 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.006 * S],
    [0.026 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, L.bodyD + 0.016 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`boombox_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
    const bumperBot = makeMesh(`boombox_bumper_bot_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumperBot.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + 0.038 * S, 0);
    animGroup.add(bumperBot);
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // ---- Twin Stereo Woofers & Piezo Tweeters (Front +Z) ----
  const wooferBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rWoofer * 1.08, 0],
    [L.rWoofer * 1.12, 0.010 * S],
    [L.rWoofer * 1.04, 0.022 * S],
    [L.rWoofer * 0.90, 0.022 * S],
    [L.rWoofer * 0.86, 0.006 * S],
    [0, 0.006 * S]
  ], 20);
  const wooferConeGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rWoofer * 0.24, 0.008 * S],
    [L.rWoofer * 0.84, 0.018 * S],
    [L.rWoofer * 0.91, 0.022 * S],
    [L.rWoofer * 0.92, 0.012 * S],
    [0, 0.002 * S]
  ], 18);
  const wooferDomeGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rWoofer * 0.26, 0.004 * S],
    [L.rWoofer * 0.24, 0.016 * S],
    [L.rWoofer * 0.14, 0.026 * S],
    [0, 0.030 * S]
  ], 14);
  const tweeterGeo = makeLatheProfile([
    [0, 0],
    [L.rTweeter * 1.15, 0],
    [L.rTweeter * 1.05, 0.014 * S],
    [L.rTweeter * 0.65, 0.010 * S],
    [L.rTweeter * 0.38, 0.018 * S],
    [0, 0.021 * S]
  ], 14);
  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bezel = markNamedPart(makeMesh(`boombox_woofer_bezel_${sideTag}`, wooferBezelGeo, matChrome));
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(sx * L.wooferX, L.wooferY, L.chassisFrontZ - 0.004 * S);
    animGroup.add(bezel);

    const cone = makeMesh(`boombox_woofer_cone_${sideTag}`, wooferConeGeo, matGrill);
    cone.rotation.x = Math.PI * 0.5;
    cone.position.set(sx * L.wooferX, L.wooferY, L.chassisFrontZ - 0.002 * S);
    animGroup.add(cone);

    const dome = makeMesh(`boombox_woofer_dome_${sideTag}`, wooferDomeGeo, matChrome);
    dome.rotation.x = Math.PI * 0.5;
    dome.position.set(sx * L.wooferX, L.wooferY, L.chassisFrontZ + 0.002 * S);
    animGroup.add(dome);

    const tweeter = markNamedPart(makeMesh(`boombox_tweeter_${sideTag}`, tweeterGeo, matChrome));
    tweeter.rotation.x = Math.PI * 0.5;
    tweeter.position.set(sx * L.tweeterX, L.tweeterY, L.chassisFrontZ - 0.003 * S);
    animGroup.add(tweeter);

    for (let si = 0; si < 4; si++) {
      const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
      const screw = makeMesh(`boombox_woofer_screw_${sideTag}_${si + 1}`, screwGeo, matDarkMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(
        sx * L.wooferX + Math.cos(ang) * L.rWoofer * 1.02,
        L.wooferY + Math.sin(ang) * L.rWoofer * 1.02,
        L.chassisFrontZ + 0.014 * S
      );
      animGroup.add(screw);
    }
  }
  wooferBezelGeo.dispose();
  wooferConeGeo.dispose();
  wooferDomeGeo.dispose();
  tweeterGeo.dispose();
  screwGeo.dispose();

  // ---- Center Recessed Cassette Deck Bay & Optional Mixtape ----
  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.016 * S, L.deckRecess, 0.005 * S, { face: '+z' });
  const deckMesh = markNamedPart(makeMesh('boombox_cassette_bay', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckCenterY, L.chassisFrontZ + L.deckD * 0.5 - 0.006 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const spindleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 10);
  const bayBackInnerZ = L.chassisFrontZ + (L.deckD - L.deckRecess) - 0.006 * S;
  for (const [spTag, sx] of [['l', 1], ['r', -1]]) {
    const spindle = makeMesh(`boombox_tape_spindle_${spTag}`, spindleGeo, matChrome);
    spindle.rotation.x = Math.PI * 0.5;
    spindle.position.set(sx * 0.032 * S, L.deckCenterY + 0.008 * S, bayBackInnerZ + 0.008 * S);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  const headBlockGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const headBlock = makeMesh('boombox_tape_head', headBlockGeo, matDarkMetal);
  headBlock.position.set(0, L.deckBotY + 0.026 * S, bayBackInnerZ + 0.008 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  if (hasMixtapeAndAntenna) {
    const tapeW = Math.min(0.118 * S, L.deckW - 0.044 * S);
    const tapeH = 0.076 * S;
    const tapeD = 0.014 * S;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.5));
    const tapeMesh = markNamedPart(makeMesh('boombox_mixtape', tapeGeo, matTape));
    tapeMesh.position.set(0, L.deckCenterY + 0.004 * S, bayBackInnerZ + tapeD * 0.5 + 0.006 * S);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('boombox_mixtape_label', tapeMesh, matTapeDecal, [tapeW * 0.84, tapeH * 0.52], {
      face: '+z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const reelGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.006 * S, 10);
    for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
      const reel = makeMesh(`boombox_mixtape_reel_${rTag}`, reelGeo, matTrim);
      reel.rotation.x = Math.PI * 0.5;
      reel.position.set(sx * 0.028 * S, L.deckCenterY - 0.012 * S, bayBackInnerZ + tapeD + 0.007 * S);
      animGroup.add(reel);
    }
    reelGeo.dispose();
  }

  // ---- Articulated Front Cassette Door (cassette_door_pivot) ----
  const cassetteDoorPivot = markNamedPart(mountPivotAtLocal('cassette_door_pivot', animGroup, [0, L.deckBotY + 0.008 * S, L.deckFrontZ], {
    role: 'cassette_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 44] },
    defaultOpenRatio: openAmount
  }));
  const cassetteDoorOffset = makeOffsetGroup(cassetteDoorPivot, 'cassette_door_offset', { rot: [openAmount * 0.68, 0, 0] });

  const doorFrameW = L.deckW - 0.014 * S;
  const doorFrameH = L.deckH - 0.014 * S;
  const doorRailT = 0.015 * S;
  const doorThick = 0.012 * S;
  const doorTopBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameW, doorRailT, doorThick, 0.003 * S, 1, 2.5));
  const doorSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorRailT, doorFrameH - doorRailT * 2 + 0.004 * S, doorThick, 0.003 * S, 1, 2.5));

  const doorBotBar = makeMesh('boombox_door_bar_bot', doorTopBotGeo, matChrome);
  doorBotBar.position.set(0, doorRailT * 0.5, doorThick * 0.5);
  cassetteDoorOffset.add(doorBotBar);

  const doorTopBar = makeMesh('boombox_door_bar_top', doorTopBotGeo, matChrome);
  doorTopBar.position.set(0, doorFrameH - doorRailT * 0.5, doorThick * 0.5);
  cassetteDoorOffset.add(doorTopBar);

  for (const [dTag, sx] of [['l', 1], ['r', -1]]) {
    const doorSide = makeMesh(`boombox_door_bar_${dTag}`, doorSideGeo, matChrome);
    doorSide.position.set(sx * (doorFrameW * 0.5 - doorRailT * 0.5), doorFrameH * 0.5, doorThick * 0.5);
    cassetteDoorOffset.add(doorSide);
  }
  doorTopBotGeo.dispose();
  doorSideGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorFrameW - doorRailT * 1.8, doorFrameH - doorRailT * 1.8, 0.004 * S, 0.001 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('boombox_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(0, doorFrameH * 0.5, doorThick * 0.55);
  cassetteDoorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  // ---- Upper-Center Tuner Dial, Glass & LED VU Equalizer Bars ----
  const tunerGeo = makeRecessedPanel(L.tunerW, L.tunerH, L.tunerD, 0.010 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const tunerMesh = markNamedPart(makeMesh('boombox_tuner_bezel', tunerGeo, matDarkMetal));
  tunerMesh.position.set(0, L.tunerCenterY, L.chassisFrontZ + L.tunerD * 0.5 - 0.005 * S);
  animGroup.add(tunerMesh);
  tunerGeo.dispose();

  mountSurfaceDecal('boombox_tuner_dial_face', tunerMesh, matTunerDial, [L.tunerW - 0.024 * S, L.tunerH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const tunerGlassGeo = makeRoundedBox(L.tunerW - 0.018 * S, L.tunerH - 0.016 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const tunerGlass = makeMesh('boombox_tuner_glass', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(0, L.tunerCenterY, L.chassisFrontZ + L.tunerD - 0.007 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.016 * S, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const vuY = L.deckCenterY + L.deckH * 0.5 + 0.022 * S;
  const vuStepX = Math.min(0.028 * S, (L.tunerW - 0.04 * S) / 5);
  for (let i = 0; i < 6; i++) {
    const lx = -vuStepX * 2.5 + i * vuStepX;
    const ledBar = makeMesh(`boombox_vu_led_${i + 1}`, ledBarGeo, matEmissive, false);
    ledBar.position.set(lx, vuY, L.chassisFrontZ + 0.004 * S);
    animGroup.add(ledBar);
  }
  ledBarGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const powerLed = markNamedPart(makeMesh('boombox_power_led', powerLedGeo, matEmissive, false));
  powerLed.position.set(-L.tweeterX, L.tweeterY + 0.014 * S, L.chassisFrontZ + 0.004 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  // ---- Top-Deck Piano Keys, Articulated Eject Lever (lever_pivot) & Knobs ----
  const keyW = 0.024 * S;
  const keyH = 0.016 * S;
  const keyD = 0.036 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.003 * S, 1, 2.5));
  for (let ki = 0; ki < 5; ki++) {
    const kx = -0.072 * S + ki * 0.029 * S;
    const keyMesh = makeMesh(`boombox_piano_key_${ki + 1}`, keyGeo, matDarkMetal);
    keyMesh.position.set(kx, L.topDeckY + keyH * 0.35, 0.028 * S);
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.082 * S, L.topDeckY + 0.004 * S, 0.012 * S], {
    role: 'eject_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [-openAmount * 0.42, 0, 0] });
  const leverCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.042 * S, 0.004 * S, 1, 2.5));
  const leverCap = markNamedPart(makeMesh('boombox_eject_lever', leverCapGeo, matAccent));
  leverCap.position.set(0, 0.008 * S, 0.016 * S);
  leverOffset.add(leverCap);
  leverCapGeo.dispose();

  const rKnob = 0.022 * S;
  const knobGeo = makeLatheProfile([
    [0, 0],
    [rKnob * 1.05, 0],
    [rKnob, 0.018 * S],
    [rKnob * 0.88, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  for (const [kTag, kx] of [['vol', -L.bodyW * 0.25], ['tune', -L.bodyW * 0.16]]) {
    const knob = markNamedPart(makeMesh(`boombox_knob_${kTag}`, knobGeo, matChrome));
    knob.position.set(kx, L.topDeckY - 0.004 * S, 0.028 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // ---- Articulated Carrying Handle (handle_pivot) ----
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5));
  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const bracket = makeMesh(`boombox_handle_bracket_${bTag}`, handleBracketGeo, matChrome);
    bracket.position.set(sx * L.handleHalfW, L.topDeckY + 0.008 * S, L.handleZ);
    animGroup.add(bracket);
  }
  handleBracketGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.topDeckY + 0.016 * S, L.handleZ], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: 0
  }));

  for (const [hTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `boombox_handle_arm_${hTag}`,
      [sx * L.handleHalfW, -0.006 * S, 0],
      [sx * (L.handleHalfW - 0.014 * S), L.handleH, 0],
      [0.010 * S, 0.010 * S],
      matChrome,
      { embed: 0.008 * S, radialSeg: 10, parent: handlePivot }
    );
  }
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleHalfW * 2 - 0.014 * S, 0.022 * S, 0.026 * S, 0.009 * S, 2, 2.6));
  const handleBar = markNamedPart(makeMesh('boombox_handle_bar', handleBarGeo, matChrome));
  handleBar.position.set(0, L.handleH, 0);
  handlePivot.add(handleBar);
  handleBarGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleHalfW * 0.92, 0.028 * S, 0.032 * S, 0.011 * S, 2, 2.5));
  const handleGrip = makeMesh('boombox_handle_grip', handleGripGeo, matTrim);
  handleGrip.position.set(0, L.handleH, 0);
  handlePivot.add(handleGrip);
  handleGripGeo.dispose();

  // ---- Telescoping Whip Antenna (Asymmetric Hero Silhouette) ----
  if (hasMixtapeAndAntenna) {
    const antBasePos = [-L.bodyW * 0.39, L.topDeckY - 0.004 * S, -L.bodyD * 0.30];
    const antBaseGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.013 * S, 0.020 * S],
      [0.009 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 10);
    const antBase = makeMesh('boombox_antenna_base', antBaseGeo, matChrome);
    antBase.position.set(antBasePos[0], antBasePos[1], antBasePos[2]);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0],
      [0.0065 * S, 0],
      [0.0060 * S, 0.14 * S],
      [0.0045 * S, 0.142 * S],
      [0.0042 * S, 0.27 * S],
      [0.0028 * S, 0.272 * S],
      [0.0026 * S, 0.36 * S],
      [0.0075 * S, 0.368 * S],
      [0.0075 * S, 0.376 * S],
      [0, 0.382 * S]
    ], 10);
    const antenna = markNamedPart(makeMesh('boombox_antenna_whip', antGeo, matChrome));
    antenna.position.set(antBasePos[0], antBasePos[1] + 0.016 * S, antBasePos[2]);
    antenna.rotation.set(-0.14, 0, 0.22);
    animGroup.add(antenna);
    antGeo.dispose();
  }

  // ---- Back Panel Polish (Battery Door, Cooling Vents, RCA Jacks & Spec Plate) ----
  const battW = L.bodyW * 0.42;
  const battH = L.bodyH * 0.44;
  const battGeo = makeRecessedPanel(battW, battH, 0.018 * S, 0.014 * S, 0.007 * S, 0.004 * S, { face: '-z' });
  const battDoor = markNamedPart(makeMesh('boombox_battery_door', battGeo, matTrim));
  battDoor.position.set(L.bodyW * 0.16, L.footH + L.bodyH * 0.36, L.chassisBackZ - 0.005 * S);
  animGroup.add(battDoor);
  battGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.34, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let vi = 0; vi < 5; vi++) {
    const vent = makeMesh(`boombox_rear_vent_${vi + 1}`, ventGeo, matDarkMetal);
    vent.position.set(-L.bodyW * 0.22, L.footH + L.bodyH * (0.28 + vi * 0.075), L.chassisBackZ - 0.004 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const jackGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 10);
  const jackMats = [matAccent, matChrome, matTape];
  for (let ji = 0; ji < 3; ji++) {
    const jack = makeMesh(`boombox_rear_jack_${ji + 1}`, jackGeo, jackMats[ji]);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(-L.bodyW * 0.30 + ji * 0.032 * S, L.footH + L.bodyH * 0.78, L.chassisBackZ - 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  mountSurfaceDecal('boombox_rear_spec_plate', chassisMesh, matRearSpecDecal, [0.19 * S, 0.064 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.16, L.bodyH * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckCenterY, bayBackInnerZ + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_boombox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(handlePivot, {
    name: 'col_boombox_handle',
    type: 'box',
    parentNode: handlePivot,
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