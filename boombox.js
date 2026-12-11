// Asset: boombox | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'boombox',
  name: 'Retro Boombox',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio', 'customizable_colorway'],
  sceneTags: ['retro', 'boombox', 'stereo', 'cassette', 'music', '80s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette deck bay for mixtape pickups or status VFX',
    top_stack: 'Top center deck surface for stacking small props, stickers, or audio pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'street_obsidian', 'synth_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasCassetteAndAntenna: {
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
      label: 'Classic Silver Blaster',
      values: { colorway: 'classic_silver', accentColor: '', bodyWidth: 0.68, hasCassetteAndAntenna: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Deck',
      values: { colorway: 'street_obsidian', accentColor: '', bodyWidth: 0.54, hasCassetteAndAntenna: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Synthwave Blaster',
      values: { colorway: 'synth_coral', accentColor: '', bodyWidth: 0.86, hasCassetteAndAntenna: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Session',
      values: { colorway: 'street_obsidian', accentColor: '#00E5FF', bodyWidth: 0.72, hasCassetteAndAntenna: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Unit',
      values: { colorway: 'synth_coral', accentColor: '#FF9E2C', bodyWidth: 0.80, hasCassetteAndAntenna: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cassette_mixtape',
    'retro_headphones',
    'vinyl_turntable',
    'arcade_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'street_obsidian', 'synth_coral'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.54, 0.86, 0.68);
  const hasCassetteAndAntenna = options.hasCassetteAndAntenna !== undefined ? Boolean(options.hasCassetteAndAntenna) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasCassetteAndAntenna, openAmount, nightMode, scale: scaleVal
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
    classic_silver:  { body: '#B8C4D0', trim: '#2E333B', chrome: '#DCE4EC', cone: '#343A44', accent: '#C93B4B', tape: '#F2B83B', led: '#00E5FF' },
    street_obsidian: { body: '#363C46', trim: '#1F232A', chrome: '#B8C4D0', cone: '#282D35', accent: '#FF9E2C', tape: '#3B8C5A', led: '#FF3B6B' },
    synth_coral:     { body: '#D95B66', trim: '#2B2E38', chrome: '#E6EEF5', cone: '#323742', accent: '#2F6FD6', tape: '#FFF6E5', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.21 * S;
  const footH = 0.022 * S;
  const bodyCenterY = footH + bodyH * 0.5 - 0.004 * S;
  const bodyTopY = footH + bodyH - 0.004 * S;
  const bezelThick = 0.014 * S;
  const frontZ = bodyD * 0.5 + bezelThick;
  const rearZ = -bodyD * 0.5;
  const wooferX = bodyW * 0.325;
  const wooferY = footH + bodyH * 0.44;
  const rWoofer = Math.min(bodyW * 0.145, bodyH * 0.30);
  const rTweeter = rWoofer * 0.34;
  const tweeterY = footH + bodyH * 0.80;
  const deckW = Math.max(0.15 * S, bodyW - (wooferX - rWoofer) * 0.0 - bodyW * 0.66);
  const deckH = bodyH * 0.44;
  const deckRecessD = 0.044 * S;
  const deckCenterY = footH + bodyH * 0.34;
  const deckBotY = deckCenterY - deckH * 0.5;
  const tunerW = Math.max(0.24 * S, bodyW * 0.44);
  const tunerH = bodyH * 0.21;
  const tunerY = footH + bodyH * 0.77;
  const handleSpanHalf = bodyW * 0.34;
  const handleRise = 0.088 * S;
  const rFoot = 0.024 * S;
  const rKnob = 0.021 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, bodyCenterY, bodyTopY, bezelThick, frontZ, rearZ,
    wooferX, wooferY, rWoofer, rTweeter, tweeterY,
    deckW, deckH, deckRecessD, deckCenterY, deckBotY,
    tunerW, tunerH, tunerY, handleSpanHalf, handleRise, rFoot, rKnob,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35),
    hasCassetteAndAntenna
  });

  const matBody = makeMat('mat_boombox_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_boombox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_boombox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnurled = makeMat('mat_boombox_knurled', 'metal_hardware', {
    color: pal.chrome, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matCone = makeMat('mat_boombox_cone', 'cloth_accent', {
    color: pal.cone, roughness: 0.86, metalness: 0.02
  });
  const matAccent = makeMat('mat_boombox_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.05
  });
  const matTape = makeMat('mat_boombox_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_boombox_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_boombox_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_boombox_led_amber', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_boombox_body) matByName.mat_boombox_body.color.set(p.body);
    if (matByName.mat_boombox_trim) matByName.mat_boombox_trim.color.set(p.trim);
    if (matByName.mat_boombox_chrome) matByName.mat_boombox_chrome.color.set(p.chrome);
    if (matByName.mat_boombox_knurled) matByName.mat_boombox_knurled.color.set(p.chrome);
    if (matByName.mat_boombox_cone) matByName.mat_boombox_cone.color.set(p.cone);
    if (matByName.mat_boombox_accent) matByName.mat_boombox_accent.color.set(p.accent);
    if (matByName.mat_boombox_tape) matByName.mat_boombox_tape.color.set(p.tape);
    if (matByName.mat_boombox_led) {
      matByName.mat_boombox_led.color.set(lHex);
      setDayEmissive(matByName.mat_boombox_led, lHex, 0.22);
      setNightEmissive(matByName.mat_boombox_led, lHex, 1.45);
    }
    if (matByName.mat_boombox_led_amber) {
      setDayEmissive(matByName.mat_boombox_led_amber, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_boombox_led_amber, '#FF9E2C', 1.35);
    }
  });

  const chassisGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  });
  const chassisMesh = markNamedPart(makeMesh('boombox_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.024 * S, L.bodyH - 0.024 * S, L.bezelThick * 2.0, 0.014 * S,
    { segments: 2, smoothness: 2.5, taper: 0.97 }
  ));
  const frontBezel = markNamedPart(makeMesh('boombox_front_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.bodyCenterY, L.bodyD * 0.5);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.95, L.footH * 0.35],
    [L.rFoot * 0.78, L.footH],
    [0, L.footH]
  ], lodSeg(12, 8));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH * 0.86, 0.036 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`boombox_foot_${tagX}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.062 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }

    const bumper = makeMesh(`boombox_bumper_${tagX}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);

    for (const ry of [L.footH + L.bodyH * 0.14, L.footH + L.bodyH * 0.86]) {
      const rivet = makeMesh(`boombox_rivet_${tagX}_${ry > L.bodyCenterY ? 't' : 'b'}`, rivetGeo, matChrome);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), ry, L.frontZ + 0.003 * S);
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); rivetGeo.dispose();

  const wooferRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWoofer * 0.84, 0],
    [L.rWoofer * 1.04, 0],
    [L.rWoofer * 1.06, 0.014 * S],
    [L.rWoofer * 0.96, 0.022 * S],
    [L.rWoofer * 0.86, 0.018 * S],
    [L.rWoofer * 0.84, 0]
  ], lodSeg(22, 14)));
  const wooferConeGeo = makeLatheProfile([
    [0, 0.011 * S],
    [L.rWoofer * 0.28, 0.012 * S],
    [L.rWoofer * 0.34, 0.004 * S],
    [L.rWoofer * 0.78, 0.016 * S],
    [L.rWoofer * 0.86, 0.019 * S],
    [L.rWoofer * 0.86, 0.002 * S],
    [0, 0.002 * S]
  ], lodSeg(20, 12));
  const dustCapGeo = makeLatheProfile([
    [0, 0.011 * S],
    [L.rWoofer * 0.27, 0.011 * S],
    [L.rWoofer * 0.22, 0.020 * S],
    [L.rWoofer * 0.10, 0.025 * S],
    [0, 0.026 * S]
  ], lodSeg(16, 10));
  const tweeterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.002 * S],
    [L.rTweeter * 1.05, 0.002 * S],
    [L.rTweeter * 1.05, 0.014 * S],
    [L.rTweeter * 0.76, 0.016 * S],
    [L.rTweeter * 0.42, 0.007 * S],
    [0, 0.013 * S]
  ], lodSeg(14, 10)));
  const grilleBarGeo = makeRoundedBox(L.rWoofer * 1.82, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wRing = markNamedPart(makeMesh(`woofer_bezel_${tag}`, wooferRingGeo, matChrome));
    wRing.rotation.x = Math.PI * 0.5;
    wRing.position.set(sx * L.wooferX, L.wooferY, L.frontZ - 0.002 * S);
    animGroup.add(wRing);

    const wCone = markNamedPart(makeMesh(`woofer_cone_${tag}`, wooferConeGeo, matCone));
    wCone.rotation.x = Math.PI * 0.5;
    wCone.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.002 * S);
    animGroup.add(wCone);

    const dCap = makeMesh(`woofer_dustcap_${tag}`, dustCapGeo, matChrome);
    dCap.rotation.x = Math.PI * 0.5;
    dCap.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.004 * S);
    animGroup.add(dCap);

    for (const [bIdx, ang] of [[1, 0], [2, Math.PI * 0.5]]) {
      const bar = makeMesh(`woofer_bar_${tag}_${bIdx}`, grilleBarGeo, matTrim);
      bar.position.set(sx * L.wooferX, L.wooferY, L.frontZ + 0.023 * S + bIdx * 0.001 * S);
      bar.rotation.z = ang;
      animGroup.add(bar);
    }

    const tw = makeMesh(`tweeter_${tag}`, tweeterRingGeo, matChrome);
    tw.rotation.x = Math.PI * 0.5;
    tw.position.set(sx * L.wooferX, L.tweeterY, L.frontZ - 0.001 * S);
    animGroup.add(tw);
  }
  wooferRingGeo.dispose(); wooferConeGeo.dispose(); dustCapGeo.dispose(); tweeterRingGeo.dispose(); grilleBarGeo.dispose();

  const bayGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckRecessD, 0.015 * S, L.deckRecessD * 0.76, 0.005 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('cassette_deck_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.deckCenterY, L.frontZ + L.deckRecessD * 0.5 - 0.003 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.012 * S],
    [0.007 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(10, 6));
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`cassette_spindle_${sx > 0 ? 'l' : 'r'}`, spindleGeo, matChrome);
    sp.rotation.x = Math.PI * 0.5;
    sp.position.set(sx * L.deckW * 0.22, L.deckCenterY + 0.006 * S, L.frontZ + 0.009 * S);
    animGroup.add(sp);
  }
  spindleGeo.dispose();

  if (L.hasCassetteAndAntenna) {
    const tapeW = L.deckW * 0.74;
    const tapeH = L.deckH * 0.64;
    const tapeD = 0.014 * S;
    const tapeGeo = makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.6);
    const tapeMesh = markNamedPart(makeMesh('cassette_mixtape', tapeGeo, matTape));
    tapeMesh.position.set(0, L.deckCenterY + 0.004 * S, L.frontZ + 0.022 * S);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const matTapeLabel = makeCanvasDecal('mat_mixtape_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(0, 0, w, Math.round(h * 0.34));
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(0, Math.round(h * 0.34), w, Math.round(h * 0.14));
      ctx2d.fillStyle = '#1F232A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MIX 88', w * 0.5, h * 0.72, w - 24);
    }, { width: 256, height: 128, transparent: false, roughness: 0.55, metalness: 0.02 });
    mountSurfaceDecal('mixtape_label_decal', tapeMesh, matTapeLabel, [tapeW * 0.84, tapeH * 0.68], {
      face: '+z',
      offsetUV: [0, 0.004 * S],
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }

  const cassetteDoorPivot = markNamedPart(mountPivotAtLocal(
    'cassette_door_pivot', animGroup, [0, L.deckBotY, L.frontZ + L.deckRecessD - 0.002 * S], {
      role: 'cassette_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 52] },
      defaultOpenRatio: openAmount
    }
  ));
  const cassetteDoorOffset = makeOffsetGroup(cassetteDoorPivot, 'cassette_door_offset', {
    rot: [openAmount * 0.78, 0, 0]
  });

  const doorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.deckW * 0.96, L.deckH * 0.96, 0.012 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '+z', omitBack: true }
  ));
  const doorFrame = markNamedPart(makeMesh('cassette_door_frame', doorFrameGeo, matChrome));
  doorFrame.position.set(0, L.deckH * 0.48, 0.006 * S);
  cassetteDoorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.deckW * 0.78, L.deckH * 0.72, 0.004 * S, 0.001 * S, 1, 2.2);
  const doorGlass = makeMesh('cassette_door_glass', doorGlassGeo, matGlass, false);
  doorGlass.position.set(0, L.deckH * 0.48, 0.007 * S);
  cassetteDoorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.42, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const doorLip = makeMesh('cassette_door_lip', doorLipGeo, matChrome);
  doorLip.position.set(0, L.deckH * 0.94, 0.012 * S);
  cassetteDoorOffset.add(doorLip);
  doorLipGeo.dispose();

  const tunerRecessD = 0.024 * S;
  const tunerFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.tunerW, L.tunerH, tunerRecessD, 0.010 * S, tunerRecessD * 0.65, 0.004 * S, { upAxis: '+z' }
  ));
  const tunerFrame = markNamedPart(makeMesh('tuner_panel_frame', tunerFrameGeo, matChrome));
  tunerFrame.position.set(0, L.tunerY, L.frontZ + tunerRecessD * 0.5 - 0.003 * S);
  animGroup.add(tunerFrame);
  tunerFrameGeo.dispose();

  const dialBackGeo = makeRoundedBox(L.tunerW - 0.022 * S, L.tunerH - 0.020 * S, 0.006 * S, 0.001 * S, 1, 2.2);
  const dialBack = makeMesh('tuner_dial_backing', dialBackGeo, matTrim, false);
  dialBack.position.set(0, L.tunerY, L.frontZ + 0.009 * S);
  animGroup.add(dialBack);
  dialBackGeo.dispose();

  const matTunerDecal = makeCanvasDecal('mat_tuner_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4556';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FM 88  92  96  100  104  108 MHz', 22, 38, w - 44);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(22, 58);
    ctx2d.lineTo(w - 22, 58);
    ctx2d.stroke();
    for (let i = 0; i <= 20; i++) {
      const tx = 22 + (i / 20) * (w - 44);
      ctx2d.strokeStyle = i % 5 === 0 ? '#FFFFFF' : '#7A8899';
      ctx2d.lineWidth = i % 5 === 0 ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 58);
      ctx2d.lineTo(tx, i % 5 === 0 ? 74 : 68);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(Math.round(w * 0.62), 20, 6, 78);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('STEREO HI-FI · OP-88', 22, 106, w * 0.55);
    ctx2d.fillStyle = '#56A846';
    ctx2d.fillRect(Math.round(w * 0.68), 92, 42, 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(Math.round(w * 0.78), 92, 28, 16);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.fillRect(Math.round(w * 0.86), 92, 18, 16);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.25, metalness: 0.05,
    dayEmissive: '#102030', dayEmissiveIntensity: 0.14,
    nightEmissive: '#224466', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('tuner_dial_decal', dialBack, matTunerDecal, [L.tunerW - 0.026 * S, L.tunerH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const tunerGlassGeo = makeRoundedBox(L.tunerW - 0.018 * S, L.tunerH - 0.016 * S, 0.003 * S, 0.001 * S, 1, 2.2);
  const tunerGlass = makeMesh('tuner_glass_lens', tunerGlassGeo, matGlass, false);
  tunerGlass.position.set(0, L.tunerY, L.frontZ + tunerRecessD - 0.005 * S);
  animGroup.add(tunerGlass);
  tunerGlassGeo.dispose();

  const ledGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const lx = (i - 2) * 0.024 * S;
    const ledMat = i >= 3 ? matLedAmber : matLed;
    const led = makeMesh(`vu_led_${i + 1}`, ledGeo, ledMat, false);
    led.position.set(lx, L.deckCenterY + L.deckH * 0.5 + 0.022 * S, L.frontZ + 0.004 * S);
    animGroup.add(led);
  }
  const pwrLed = makeMesh('power_status_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matLed, false);
  pwrLed.position.set(-L.tunerW * 0.5 - 0.022 * S, L.tunerY, L.frontZ + 0.005 * S);
  animGroup.add(pwrLed);
  ledGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.030 * S, 0.004 * S, 1, 2.6));
  const btnNames = ['btn_rew', 'btn_play', 'btn_ff', 'btn_stop', 'btn_pause', 'btn_rec'];
  for (let i = 0; i < btnNames.length; i++) {
    const bx = -L.bodyW * 0.24 + i * 0.030 * S;
    const bMat = i === 5 ? matAccent : matChrome;
    const btn = makeMesh(btnNames[i], btnGeo, bMat);
    btn.position.set(bx, L.bodyTopY + 0.005 * S, L.bodyD * 0.22);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.08, L.bodyTopY - 0.002 * S, L.bodyD * 0.22], {
    role: 'eject_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.52, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.6));
  const leverMesh = markNamedPart(makeMesh('deck_eject_lever', leverGeo, matAccent));
  leverMesh.position.set(0, 0.010 * S, 0);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.06, 0],
    [L.rKnob * 1.06, 0.006 * S],
    [L.rKnob * 0.94, 0.008 * S],
    [L.rKnob * 0.92, 0.030 * S],
    [L.rKnob * 0.78, 0.034 * S],
    [0, 0.034 * S]
  ], lodSeg(16, 10));
  const knobPositions = [
    ['knob_volume', L.bodyW * 0.34, L.bodyD * 0.12],
    ['knob_tuning', L.bodyW * 0.22, L.bodyD * 0.12]
  ];
  for (const [kName, kx, kz] of knobPositions) {
    const knob = markNamedPart(makeMesh(kName, knobGeo, matKnurled));
    knob.position.set(kx, L.bodyTopY - 0.004 * S, kz);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const eqTrackGeo = makeRoundedBox(0.009 * S, 0.006 * S, 0.056 * S, 0.002 * S, 1, 2.2);
  const eqCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  const eqOffsets = [-0.012, 0.014, -0.004];
  for (let i = 0; i < 3; i++) {
    const ex = -L.bodyW * 0.36 + i * 0.026 * S;
    const track = makeMesh(`eq_track_${i + 1}`, eqTrackGeo, matTrim);
    track.position.set(ex, L.bodyTopY + 0.001 * S, -L.bodyD * 0.10);
    animGroup.add(track);

    const cap = makeMesh(`eq_slider_${i + 1}`, eqCapGeo, matChrome);
    cap.position.set(ex, L.bodyTopY + 0.008 * S, -L.bodyD * 0.10 + eqOffsets[i] * S);
    animGroup.add(cap);
  }
  eqTrackGeo.dispose(); eqCapGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matChrome);
    brk.position.set(sx * (L.handleSpanHalf + 0.012 * S), L.bodyTopY + 0.008 * S, -0.012 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bodyTopY + 0.014 * S, -0.012 * S], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0, 0, 0] });
  const handlePts = [
    [-L.handleSpanHalf, 0, 0],
    [-L.handleSpanHalf, L.handleRise * 0.85, 0],
    [-L.handleSpanHalf * 0.86, L.handleRise, 0],
    [0, L.handleRise, 0],
    [L.handleSpanHalf * 0.86, L.handleRise, 0],
    [L.handleSpanHalf, L.handleRise * 0.85, 0],
    [L.handleSpanHalf, 0, 0]
  ];
  const handleTubeGeo = makeTaperedTube(handlePts, 0.013 * S, lodSeg(26, 16), lodSeg(10, 8), {
    profile: 'round', capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('carry_handle_bar', handleTubeGeo, matChrome));
  handleOffset.add(handleMesh);
  handleTubeGeo.dispose();

  const gripGeo = makeRoundedBox(L.handleSpanHalf * 0.92, 0.034 * S, 0.034 * S, 0.012 * S, 1, 2.4);
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matTrim);
  gripMesh.position.set(0, L.handleRise, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  if (L.hasCassetteAndAntenna) {
    const antBasePos = [L.bodyW * 0.42, L.bodyTopY - 0.004 * S, L.rearZ + 0.032 * S];
    const antTipPos = [L.bodyW * 0.56, L.bodyTopY + 0.28 * S, L.rearZ - 0.045 * S];
    const antBase = makeMesh('antenna_mount_base', new THREE.CylinderGeometry(0.013 * S, 0.016 * S, 0.022 * S, 8), matChrome);
    antBase.position.set(antBasePos[0], antBasePos[1] + 0.008 * S, antBasePos[2]);
    animGroup.add(antBase);

    makeStrutBetween('telescoping_antenna', antBasePos, antTipPos, [0.0065 * S, 0.0032 * S], matChrome, {
      embedA: 0.010 * S, embedB: 0.002 * S, radialSeg: 8, parent: animGroup
    });

    const antTip = makeMesh('antenna_tip_bead', new THREE.SphereGeometry(0.0085 * S, 8, 6), matChrome);
    antTip.position.set(antTipPos[0], antTipPos[1], antTipPos[2]);
    animGroup.add(antTip);
  }

  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.34, 0.016 * S, 0.006 * S, 1, 2.6));
  const batteryHatch = markNamedPart(makeMesh('rear_battery_hatch', batteryGeo, matTrim));
  batteryHatch.position.set(0, L.footH + L.bodyH * 0.28, L.rearZ - 0.004 * S);
  animGroup.add(batteryHatch);
  batteryGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.46, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const vent = makeMesh(`rear_vent_fin_${i + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.footH + L.bodyH * 0.62 + i * 0.020 * S, L.rearZ - 0.003 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const jackGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 8);
  for (const [jIdx, jx, jMat] of [[1, -L.bodyW * 0.36, matAccent], [2, -L.bodyW * 0.31, matChrome]]) {
    const jack = makeMesh(`rear_aux_jack_${jIdx}`, jackGeo, jMat);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(jx, L.footH + L.bodyH * 0.24, L.rearZ - 0.004 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OP-88 STEREO', w * 0.5, 38, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('DC 12V · 8x D-CELL · 40W', w * 0.5, 76, w - 28);
  }, { width: 256, height: 112, transparent: false, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('rear_spec_plate', batteryHatch, matSpecDecal, [L.bodyW * 0.34, L.bodyH * 0.22], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  addSocket('interior_socket', animGroup, [0, L.deckCenterY, L.frontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], {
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