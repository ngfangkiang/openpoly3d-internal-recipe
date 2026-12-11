// Asset: personal_cassette_walkman | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic 1980s portable cassette deck with recessed tape bay, side-hinged acrylic door, spinning reels & retro foam headphones.
// Rig: hinge_mechanism (door_l_pivot, reel_top_pivot, reel_bot_pivot, volume_wheel_pivot) | Align: bottom-only.

export const meta = {
  id: 'personal_cassette_walkman',
  name: 'Personal Cassette Walkman',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_audio_player', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'walkman', 'cassette', 'audio', '80s', 'prop', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cassette bay for swapping mixtape cassettes or glowing audio cores',
    top_stack: 'Top metallic control deck for stacking miniature accessories or props',
    slot_1: 'Top 3.5mm stereo jack port for plugging in headphones or audio cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cobalt',
      options: ['classic_cobalt', 'sport_solar', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.115,
      min: 0.090,
      max: 0.150,
      step: 0.005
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
      label: 'Classic Cobalt Walkman',
      values: { colorway: 'classic_cobalt', accentColor: '', bodyThickness: 0.115, hasHeadphones: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Slim Deck',
      values: { colorway: 'studio_graphite', accentColor: '', bodyThickness: 0.090, hasHeadphones: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Sport Boom-Deck',
      values: { colorway: 'sport_solar', accentColor: '', bodyThickness: 0.145, hasHeadphones: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Mixtape Glow',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', bodyThickness: 0.120, hasHeadphones: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bay Solo Deck',
      values: { colorway: 'sport_solar', accentColor: '#FF9E2C', bodyThickness: 0.130, hasHeadphones: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'portable_boombox_radio',
    'crt_desktop_monitor',
    'vintage_polaroid_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cobalt', 'sport_solar', 'studio_graphite'], 'classic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyThickness = clamp(options.bodyThickness, 0.090, 0.150, 0.115);
  const hasHeadphones = options.hasHeadphones !== undefined ? Boolean(options.hasHeadphones) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyThickness, hasHeadphones, openAmount, nightMode, scale: scaleVal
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
    classic_cobalt:  { body: '#2B5EA8', trim: '#C6D0DA', dark: '#2A3038', accent: '#F26419', cass: '#232830', led: '#FF3B30', labelStripe: '#F26419' },
    sport_solar:     { body: '#EAB82A', trim: '#B8C2CC', dark: '#262B32', accent: '#1F9D8B', cass: '#1E242B', led: '#00E5FF', labelStripe: '#1F9D8B' },
    studio_graphite: { body: '#3B424D', trim: '#D4B06A', dark: '#1E2228', accent: '#E04F5F', cass: '#2B2F36', led: '#FF9E2C', labelStripe: '#D4B06A' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.016 * S;
  const bodyW = 0.28 * S;
  const bodyH = 0.40 * S;
  const bodyD = bodyThickness * S;
  const bodyMidY = footH + bodyH * 0.5;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const bayBorder = 0.028 * S;
  const bayW = bodyW - bayBorder * 2;
  const bayH = bodyH - bayBorder * 2;
  const bayDepth = bodyD * 0.46;
  const bayBackZ = frontZ - bayDepth;
  const doorW = bayW + 0.016 * S;
  const doorH = bayH + 0.016 * S;
  const doorThick = 0.016 * S;
  const doorFrameW = 0.022 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = frontZ + 0.004 * S;
  const cassW = bayW - 0.020 * S;
  const cassH = bayH - 0.032 * S;
  const cassD = bayDepth * 0.52;
  const cassCenterZ = bayBackZ + 0.008 * S + cassD * 0.5;
  const cassFrontZ = cassCenterZ + cassD * 0.5;
  const rReel = 0.026 * S;
  const rTapeWind = 0.042 * S;
  const reelOffsetY = 0.056 * S;
  const rWheel = 0.024 * S;
  const rJack = 0.012 * S;
  const rCup = 0.068 * S;
  const rCable = 0.0048 * S;
  const hpCenterX = bodyW * 0.5 + 0.175 * S;
  const hpCenterZ = -0.005 * S;
  const hpSpreadX = 0.068 * S;
  const hpArchTopY = rCup * 2.0 + 0.145 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, bodyMidY, frontZ, backZ,
    bayBorder, bayW, bayH, bayDepth, bayBackZ,
    doorW, doorH, doorThick, doorFrameW, doorHingeX, doorHingeZ,
    cassW, cassH, cassD, cassCenterZ, cassFrontZ,
    rReel, rTapeWind, reelOffsetY, rWheel, rJack, rCup, rCable,
    hpCenterX, hpCenterZ, hpSpreadX, hpArchTopY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const matBody = makeMat('mat_walkman_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matTrim = makeMat('mat_walkman_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_walkman_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.40
  });
  const matAccent = makeMat('mat_walkman_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.55
  });
  const matButtonAccent = makeMat('mat_walkman_btn_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.38, metalness: 0.08
  });
  const matCassette = makeMat('mat_walkman_cassette', 'secondary_trim', {
    color: pal.cass, roughness: 0.52, metalness: 0.04
  });
  const matReel = makeMat('mat_walkman_reel', 'primary_surface', {
    color: '#F2EFE6', roughness: 0.46, metalness: 0.02
  });
  const matTape = makeMat('mat_walkman_tape', 'secondary_trim', {
    color: '#3A2A22', roughness: 0.36, metalness: 0.12
  });
  const matGold = makeMat('mat_walkman_gold', 'metal_hardware', {
    color: '#D8A94B', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_walkman_glass', 'glass_clear', {
    color: '#BCE6F8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_walkman_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matVuBar = makeMat('mat_walkman_vu_bar', 'emissive_core', {
    color: '#3FB950', roughness: 0.18, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.12,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_walkman_body) matByName.mat_walkman_body.color.set(p.body);
    if (matByName.mat_walkman_trim) matByName.mat_walkman_trim.color.set(p.trim);
    if (matByName.mat_walkman_dark) matByName.mat_walkman_dark.color.set(p.dark);
    if (matByName.mat_walkman_accent) matByName.mat_walkman_accent.color.set(aHex);
    if (matByName.mat_walkman_btn_accent) matByName.mat_walkman_btn_accent.color.set(aHex);
    if (matByName.mat_walkman_cassette) matByName.mat_walkman_cassette.color.set(p.cass);
    if (matByName.mat_walkman_led) {
      matByName.mat_walkman_led.color.set(lHex);
      setDayEmissive(matByName.mat_walkman_led, lHex, 0.26);
      setNightEmissive(matByName.mat_walkman_led, lHex, 1.55);
    }
    if (matByName.mat_walkman_vu_bar) {
      setDayEmissive(matByName.mat_walkman_vu_bar, '#3FB950', 0.12);
      setNightEmissive(matByName.mat_walkman_vu_bar, '#3FB950', 1.25);
    }
  });

  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.bayBorder, L.bayDepth, 0.012 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('walkman_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.014 * S, 0.022 * S, L.bodyD - 0.014 * S, 0.006 * S, 2, smooth));
  const topCap = markNamedPart(makeMesh('walkman_top_cap', topCapGeo, matTrim));
  topCap.position.set(0, L.footH + L.bodyH + 0.005 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH - 0.044 * S, L.bodyD - 0.024 * S, 0.005 * S, 2, smooth));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const rail = makeMesh(`walkman_side_rail_${sideTag}`, sideRailGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.001 * S), L.bodyMidY, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const footGeo = makeRoundedBox(0.048 * S, L.footH, 0.048 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`walkman_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.bodyD * 0.5 - 0.030 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const battDoorGeo = makeRoundedBox(L.bodyW * 0.68, L.bodyH * 0.34, 0.012 * S, 0.004 * S, 1, 2.4);
  const battDoor = markNamedPart(makeMesh('walkman_battery_door', battDoorGeo, matDark));
  battDoor.position.set(0, L.footH + L.bodyH * 0.24, L.backZ - 0.003 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.064 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`walkman_batt_rib_${ri + 1}`, gripRibGeo, matTrim);
    rib.position.set(0, L.footH + L.bodyH * 0.36 - ri * 0.012 * S, L.backZ - 0.009 * S);
    animGroup.add(rib);
  }
  gripRibGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_walkman_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEREO CASSETTE PLAYER', w * 0.5, 38, w - 28);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('MODEL WM-84 · DC 3V (AA x2)', w * 0.5, 68, w - 28);
    ctx2d.fillText('OPENPOLY AUDIO · STEREO', w * 0.5, 96, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });
  mountSurfaceDecal('walkman_rear_spec_plate', battDoor, matRearSpecDecal, [L.bodyW * 0.58, L.bodyH * 0.20], {
    face: '-z',
    offsetUV: [0, -0.020 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const clipPts = [
    [0, L.footH + L.bodyH * 0.78, L.backZ + 0.004 * S],
    [0, L.footH + L.bodyH * 0.79, L.backZ - 0.022 * S],
    [0, L.footH + L.bodyH * 0.62, L.backZ - 0.028 * S],
    [0, L.footH + L.bodyH * 0.48, L.backZ - 0.016 * S],
    [0, L.footH + L.bodyH * 0.44, L.backZ - 0.024 * S]
  ];
  const beltClipGeo = makeTaperedTube(clipPts, 0.018 * S, lodSeg(14, 10), 8, {
    profile: 'strap', aspect: 0.22, normalHint: [0, 0, -1], widthHint: [1, 0, 0]
  });
  const beltClip = markNamedPart(makeMesh('walkman_belt_clip', beltClipGeo, matTrim));
  animGroup.add(beltClip);
  beltClipGeo.dispose();

  const clipBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const clipBase = makeMesh('walkman_clip_anchor', clipBaseGeo, matTrim);
  clipBase.position.set(0, L.footH + L.bodyH * 0.78, L.backZ - 0.002 * S);
  animGroup.add(clipBase);
  clipBaseGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`walkman_clip_rivet_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matGold);
    rv.position.set(sx * 0.016 * S, L.footH + L.bodyH * 0.78, L.backZ - 0.009 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const topDeckY = L.footH + L.bodyH + 0.016 * S;
  const hotlineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.042 * S, 0.007 * S, 2, 2.4));
  const hotlineBtn = markNamedPart(makeMesh('btn_hotline', hotlineGeo, matButtonAccent));
  hotlineBtn.position.set(-L.bodyW * 0.34, topDeckY + 0.006 * S, 0);
  animGroup.add(hotlineBtn);
  hotlineGeo.dispose();

  const transportSpecs = [
    ['btn_play', -0.024 * S, 0.036 * S, 0.024 * S, matTrim],
    ['btn_stop',  0.014 * S, 0.026 * S, 0.018 * S, matButtonAccent],
    ['btn_ff',    0.044 * S, 0.022 * S, 0.020 * S, matTrim],
    ['btn_rew',   0.070 * S, 0.022 * S, 0.020 * S, matTrim]
  ];
  for (const [bName, bx, bw, bh, bMat] of transportSpecs) {
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, bh, 0.034 * S, 0.004 * S, 1, 2.5));
    const bMesh = markNamedPart(makeMesh(bName, bGeo, bMat));
    bMesh.position.set(bx, topDeckY + bh * 0.42, -0.006 * S);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const jackProfile = [
    [0, 0], [L.rJack, 0], [L.rJack, 0.010 * S],
    [L.rJack * 0.72, 0.012 * S], [L.rJack * 0.72, 0.006 * S], [0, 0.006 * S]
  ];
  const jackGeo = makeLatheProfile(jackProfile, lodSeg(14, 10));
  for (const [jName, jx] of [['jack_phones_a', L.bodyW * 0.34], ['jack_phones_b', L.bodyW * 0.34]]) {
    const jz = jName === 'jack_phones_a' ? 0.014 * S : -0.018 * S;
    const jack = makeMesh(jName, jackGeo, matGold);
    jack.position.set(jx, topDeckY - 0.002 * S, jz);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.008 * S], [0.007 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const ledBezel = makeMesh('walkman_led_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.bodyW * 0.42, L.footH + L.bodyH - 0.016 * S, L.frontZ - 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = markNamedPart(makeMesh('walkman_led_lens', new THREE.SphereGeometry(0.0062 * S, 10, 8), matLed, false));
  ledLens.position.set(L.bodyW * 0.42, L.footH + L.bodyH - 0.016 * S, L.frontZ + 0.006 * S);
  animGroup.add(ledLens);

  const vuBarGeo = makeRoundedBox(0.008 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const vuBar = makeMesh('walkman_vu_bar', vuBarGeo, matVuBar, false);
  vuBar.position.set(L.bodyW * 0.44, L.bodyMidY - 0.11 * S, L.frontZ + 0.001 * S);
  animGroup.add(vuBar);
  vuBarGeo.dispose();

  const volPivot = markNamedPart(mountPivotAtLocal('volume_wheel_pivot', animGroup, [L.bodyW * 0.5 + 0.002 * S, L.bodyMidY + 0.08 * S, 0], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const volPts = makeCogPoints(16, L.rWheel, L.rWheel * 0.86, 0.55);
  const volGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volPts, 0.016 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 }));
  const volWheel = makeMesh('walkman_volume_wheel', volGeo, matTrim);
  volPivot.add(volWheel);
  volGeo.dispose();

  const switchTrackGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.022 * S, 0.003 * S, 1, 2.3);
  const switchTrack = makeMesh('walkman_tone_track', switchTrackGeo, matDark);
  switchTrack.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyMidY - 0.02 * S, 0);
  animGroup.add(switchTrack);
  switchTrackGeo.dispose();

  const switchKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.3));
  const switchKnob = makeMesh('walkman_tone_knob', switchKnobGeo, matButtonAccent);
  switchKnob.position.set(L.bodyW * 0.5 + 0.011 * S, L.bodyMidY - 0.01 * S, 0);
  animGroup.add(switchKnob);
  switchKnobGeo.dispose();

  const mechPlateGeo = makeRoundedBox(L.bayW - 0.014 * S, L.bayH - 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const mechPlate = makeMesh('bay_mech_plate', mechPlateGeo, matDark);
  mechPlate.position.set(0, L.bodyMidY, L.bayBackZ + 0.003 * S);
  animGroup.add(mechPlate);
  mechPlateGeo.dispose();

  const readHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const readHead = makeMesh('bay_read_head', readHeadGeo, matTrim);
  readHead.position.set(-0.022 * S, L.bodyMidY - L.bayH * 0.41, L.bayBackZ + 0.014 * S);
  animGroup.add(readHead);
  readHeadGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -0.010 * S], [0.012 * S, -0.010 * S], [0.012 * S, 0.010 * S], [0, 0.010 * S]
  ], 12);
  const pinchRoller = makeMesh('bay_pinch_roller', rollerGeo, matDark);
  pinchRoller.rotation.x = Math.PI * 0.5;
  pinchRoller.position.set(0.036 * S, L.bodyMidY - L.bayH * 0.41, L.bayBackZ + 0.014 * S);
  animGroup.add(pinchRoller);
  rollerGeo.dispose();

  const cassGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassW, L.cassH, L.cassD, 0.007 * S, 2, 2.4));
  const cassMesh = markNamedPart(makeMesh('cassette_shell', cassGeo, matCassette));
  cassMesh.position.set(0, L.bodyMidY + 0.008 * S, L.cassCenterZ);
  animGroup.add(cassMesh);
  cassGeo.dispose();

  const cassBridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.cassW * 0.36, 0], [L.cassW * 0.36, 0], [L.cassW * 0.30, -0.026 * S], [-L.cassW * 0.30, -0.026 * S]],
    L.cassD + 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const cassBridge = makeMesh('cassette_head_bridge', cassBridgeGeo, matDark);
  cassBridge.position.set(0, L.bodyMidY + 0.008 * S - L.cassH * 0.5 + 0.022 * S, L.cassCenterZ);
  animGroup.add(cassBridge);
  cassBridgeGeo.dispose();

  const matMixtapeDecal = makeCanvasDecal('mat_cassette_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.labelStripe;
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#EAB82A';
    ctx2d.fillRect(0, 58, w, 18);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 76, w, 10);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText("MIXTAPE '84", w * 0.5, 40, w - 24);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SIDE A · C-90', w * 0.5, 118, w - 24);
    ctx2d.fillStyle = '#1B2026';
    ctx2d.fillRect(w * 0.16, h * 0.30, w * 0.68, h * 0.48);
    ctx2d.strokeStyle = '#C6D0DA';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16, h * 0.30, w * 0.68, h * 0.48);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('HIGH BIAS CrO2 · STEREO', w * 0.5, h - 22, w - 24);
  }, { width: 256, height: 384, roughness: 0.58, metalness: 0.02, transparent: false });
  mountSurfaceDecal('cassette_label_front', cassMesh, matMixtapeDecal, [L.cassW * 0.86, L.cassH * 0.82], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const reelCogPts = makeCogPoints(6, L.rReel, L.rReel * 0.68, 0.48);
  const reelCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(reelCogPts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const tapeWindGeo = makeLatheProfile([
    [L.rReel * 0.92, -0.003 * S], [L.rTapeWind, -0.003 * S], [L.rTapeWind, 0.003 * S], [L.rReel * 0.92, 0.003 * S]
  ], lodSeg(18, 12));

  for (const [pName, ry, windScale] of [
    ['reel_top_pivot', L.bodyMidY + L.reelOffsetY, 1.0],
    ['reel_bot_pivot', L.bodyMidY - L.reelOffsetY + 0.010 * S, 0.78]
  ]) {
    const rPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [0, ry, L.cassFrontZ + 0.005 * S], {
      role: 'rotary_hub',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 22, spinAxis: 'z' }
    }));
    const hub = makeMesh(`${pName}_hub`, reelCogGeo, matReel);
    rPivot.add(hub);
    const wind = makeMesh(`${pName}_tape`, tapeWindGeo, matTape);
    wind.rotation.x = Math.PI * 0.5;
    wind.scale.set(windScale, 1, windScale);
    wind.position.set(0, 0, -0.001 * S);
    rPivot.add(wind);
  }
  reelCogGeo.dispose();
  tapeWindGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyMidY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const innerWinW = L.doorW - L.doorFrameW * 2;
  const innerWinH = L.doorH - L.doorFrameW * 2 - 0.022 * S;
  const topHeaderH = L.doorFrameW + 0.022 * S;

  const sideStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, L.doorH, L.doorThick, 0.004 * S, 1, smooth));
  const doorStileL = makeMesh('door_stile_l', sideStileGeo, matBody);
  doorStileL.position.set(L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorStileL);
  const doorStileR = makeMesh('door_stile_r', sideStileGeo, matBody);
  doorStileR.position.set(L.doorW - L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorStileR);
  sideStileGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerWinW, topHeaderH, L.doorThick - 0.002 * S, 0.003 * S, 1, smooth));
  const doorTopRail = markNamedPart(makeMesh('walkman_door_header', topRailGeo, matTrim));
  doorTopRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - topHeaderH * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorTopRail);
  topRailGeo.dispose();

  const botRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerWinW, L.doorFrameW, L.doorThick - 0.002 * S, 0.003 * S, 1, smooth));
  const doorBotRail = makeMesh('door_rail_bot', botRailGeo, matBody);
  doorBotRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorBotRail);
  botRailGeo.dispose();

  const winCenterY = -0.011 * S;
  const glassGeo = makeRoundedBox(innerWinW + 0.006 * S, innerWinH + 0.006 * S, 0.005 * S, 0.0015 * S, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('walkman_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, winCenterY, L.doorThick * 0.52);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  const matFrontBrandDecal = makeCanvasDecal('mat_walkman_front_brand', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WALKMAN', w * 0.5, 36, w - 24);
    ctx2d.fillStyle = '#F26419';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('STEREO CASSETTE · AUTO-REV', w * 0.5, 58, w - 24);
  }, { width: 256, height: 72, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('walkman_front_brand', doorTopRail, matFrontBrandDecal, [innerWinW * 0.90, topHeaderH * 0.74], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const doorLatch = markNamedPart(makeMesh('walkman_door_latch', latchGeo, matButtonAccent));
  doorLatch.position.set(L.doorW + 0.004 * S, 0.03 * S, L.doorThick * 0.55);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.018 * S], [0.0075 * S, -0.018 * S], [0.0075 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const [hTag, hy] of [['top', L.doorH * 0.32], ['bot', -L.doorH * 0.32]]) {
    const hPin = makeMesh(`walkman_hinge_${hTag}`, hingePinGeo, matGold);
    hPin.position.set(0, hy, 0);
    doorOffset.add(hPin);
  }
  hingePinGeo.dispose();

  let headphonesGroup = null;
  if (hasHeadphones) {
    headphonesGroup = makeGroup('retro_headphones_group');
    animGroup.add(headphonesGroup);

    const cupHousingGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rCup * 0.72, -0.014 * S], [L.rCup * 0.86, -0.004 * S],
      [L.rCup * 0.86, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(18, 12));
    const foamPadGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rCup * 0.94, -0.014 * S], [L.rCup, -0.004 * S],
      [L.rCup, 0.006 * S], [L.rCup * 0.88, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(18, 12));

    for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
      const cx = L.hpCenterX + sx * L.hpSpreadX;
      const cupHousing = markNamedPart(makeMesh(`hp_cup_${cTag}`, cupHousingGeo, matTrim));
      cupHousing.rotation.z = sx * -Math.PI * 0.5;
      cupHousing.position.set(cx + sx * 0.012 * S, L.rCup, L.hpCenterZ);
      headphonesGroup.add(cupHousing);

      const foamPad = markNamedPart(makeMesh(`hp_foam_${cTag}`, foamPadGeo, matAccent));
      foamPad.rotation.z = sx * -Math.PI * 0.5;
      foamPad.position.set(cx - sx * 0.004 * S, L.rCup, L.hpCenterZ);
      headphonesGroup.add(foamPad);
    }
    cupHousingGeo.dispose();
    foamPadGeo.dispose();

    const bandPts = [
      [L.hpCenterX - L.hpSpreadX - 0.016 * S, L.rCup, L.hpCenterZ],
      [L.hpCenterX - L.hpSpreadX - 0.024 * S, L.rCup + 0.085 * S, L.hpCenterZ],
      [L.hpCenterX - L.hpSpreadX * 0.58, L.hpArchTopY - 0.015 * S, L.hpCenterZ],
      [L.hpCenterX, L.hpArchTopY, L.hpCenterZ],
      [L.hpCenterX + L.hpSpreadX * 0.58, L.hpArchTopY - 0.015 * S, L.hpCenterZ],
      [L.hpCenterX + L.hpSpreadX + 0.024 * S, L.rCup + 0.085 * S, L.hpCenterZ],
      [L.hpCenterX + L.hpSpreadX + 0.016 * S, L.rCup, L.hpCenterZ]
    ];
    const bandGeo = makeTaperedTube(bandPts, 0.012 * S, lodSeg(22, 14), 8, {
      profile: 'strap', aspect: 0.24, normalHint: [0, 0, 1], widthHint: [0, 0, 1]
    });
    const headband = markNamedPart(makeMesh('hp_headband', bandGeo, matTrim));
    headphonesGroup.add(headband);
    bandGeo.dispose();

    const padPts = [
      [L.hpCenterX - L.hpSpreadX * 0.52, L.hpArchTopY - 0.012 * S, L.hpCenterZ],
      [L.hpCenterX, L.hpArchTopY + 0.003 * S, L.hpCenterZ],
      [L.hpCenterX + L.hpSpreadX * 0.52, L.hpArchTopY - 0.012 * S, L.hpCenterZ]
    ];
    const bandPadGeo = makeTaperedTube(padPts, 0.016 * S, 10, 8, {
      profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1], widthHint: [0, 0, 1]
    });
    const bandPad = makeMesh('hp_headband_pad', bandPadGeo, matDark);
    headphonesGroup.add(bandPad);
    bandPadGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.028 * S], [0.0045 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const jackPlug = markNamedPart(makeMesh('hp_jack_plug', plugGeo, matDark));
    jackPlug.position.set(L.bodyW * 0.34, topDeckY + 0.006 * S, 0.014 * S);
    headphonesGroup.add(jackPlug);
    plugGeo.dispose();

    const cablePts = [
      [L.bodyW * 0.34, topDeckY + 0.038 * S, 0.014 * S],
      [L.bodyW * 0.48, topDeckY + 0.048 * S, 0.016 * S],
      [L.bodyW * 0.5 + 0.055 * S, L.bodyMidY + 0.06 * S, 0.018 * S],
      [L.bodyW * 0.5 + 0.068 * S, L.rCup * 0.72, 0.008 * S],
      [L.hpCenterX - L.hpSpreadX - 0.008 * S, L.rCup * 0.55, L.hpCenterZ]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(18, 12), 8, { profile: 'round' });
    const audioCable = markNamedPart(makeMesh('hp_audio_cable', cableGeo, matDark));
    headphonesGroup.add(audioCable);
    cableGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.bodyMidY, L.bayBackZ + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topDeckY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.34, topDeckY + 0.010 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_walkman_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (headphonesGroup) {
    addAutoCollider(headphonesGroup, {
      name: 'col_walkman_headphones',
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