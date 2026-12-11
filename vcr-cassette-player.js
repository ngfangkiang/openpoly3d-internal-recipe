// Asset: vcr_cassette_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vcr_cassette_player',
  name: 'Retro VCR Cassette Player',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'vcr', 'vhs', 'cassette', 'electronics', 'vintage', '80s', '90s', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside motorized VHS tape cradle for cassette or collectible pickups',
    top_stack: 'Top center deck surface for stacking a CRT TV, remote control, or VHS tape stack',
    slot_1: 'Rear AV/RF output port panel for connecting coaxial or RCA cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charcoal_hifi',
      options: ['charcoal_hifi', 'silver_80s', 'woodgrain_classic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.76,
      step: 0.04
    },
    hasVhsTape: {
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
      label: 'Charcoal Hi-Fi Deck',
      values: { colorway: 'charcoal_hifi', accentColor: '', deckWidth: 0.64, hasVhsTape: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 80s Silver Deck',
      values: { colorway: 'silver_80s', accentColor: '', deckWidth: 0.52, hasVhsTape: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Woodgrain Eject',
      values: { colorway: 'woodgrain_classic', accentColor: '', deckWidth: 0.76, hasVhsTape: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Tape Glow',
      values: { colorway: 'charcoal_hifi', accentColor: '#00E5FF', deckWidth: 0.68, hasVhsTape: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Bay',
      values: { colorway: 'woodgrain_classic', accentColor: '#FF9E2C', deckWidth: 0.72, hasVhsTape: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vhs_cassette_tape',
    'retro_crt_television',
    'vintage_tv_remote',
    'boombox_cassette_deck'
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

  const colorway = pick(options.colorway, ['charcoal_hifi', 'silver_80s', 'woodgrain_classic'], 'charcoal_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.52, 0.76, 0.64);
  const hasVhsTape = options.hasVhsTape !== undefined ? Boolean(options.hasVhsTape) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasVhsTape, openAmount, nightMode, scale: scaleVal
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
    charcoal_hifi: {
      body: '#3A404A',
      fascia: '#262B33',
      side: '#2F353F',
      metal: '#B8C4D0',
      button: '#4A5260',
      accent: '#00E5FF',
      vhsShell: '#252930',
      vhsLabel: '#F2E8D5'
    },
    silver_80s: {
      body: '#A9B3BE',
      fascia: '#343B46',
      side: '#69727E',
      metal: '#CFD8E2',
      button: '#C4CDD6',
      accent: '#3DF5A8',
      vhsShell: '#2B3038',
      vhsLabel: '#FFF6E5'
    },
    woodgrain_classic: {
      body: '#444850',
      fascia: '#2A2D33',
      side: '#8B5A32',
      metal: '#D4A24C',
      button: '#525864',
      accent: '#FF9E2C',
      vhsShell: '#2D2926',
      vhsLabel: '#F6E7C8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.charcoal_hifi;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = deckWidth * S;
  const bodyH = 0.142 * S;
  const bodyD = 0.40 * S;
  const footH = 0.022 * S;
  const fasciaD = 0.132 * S;
  const rearD = bodyD - fasciaD;
  const rearFrontZ = -bodyD * 0.5 + rearD;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const bodyMidY = footH + bodyH * 0.5;
  const topCapH = 0.014 * S;
  const topDeckTopY = footH + bodyH + topCapH * 0.65;
  const bayRatio = 0.53;
  const splitX = -bodyW * 0.5 + bodyW * bayRatio;
  const bayOuterW = bodyW * bayRatio - 0.012 * S;
  const ctrlOuterW = bodyW * (1 - bayRatio) - 0.014 * S;
  const bayX = -bodyW * 0.5 + 0.006 * S + bayOuterW * 0.5;
  const ctrlX = splitX + 0.008 * S + ctrlOuterW * 0.5;
  const bayBorder = 0.020 * S;
  const bayInnerW = bayOuterW - bayBorder * 2;
  const bayInnerH = (bodyH - 0.010 * S) - bayBorder * 2;
  const bayRecessD = fasciaD - 0.018 * S;
  const flapH = bayInnerH * 0.88;
  const flapW = bayInnerW * 0.94;
  const traySlideMax = 0.135 * S;
  const vfdW = ctrlOuterW * 0.84;
  const vfdH = bodyH * 0.36;
  const vfdY = footH + bodyH * 0.69;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, fasciaD, rearD, rearFrontZ, frontZ, backZ,
    bodyMidY, topCapH, topDeckTopY, splitX, bayOuterW, ctrlOuterW, bayX, ctrlX,
    bayBorder, bayInnerW, bayInnerH, bayRecessD, flapH, flapW, traySlideMax,
    vfdW, vfdH, vfdY
  });

  const matBody = makeMat('mat_vcr_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.28,
    hdrMetalness: 0.68,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFascia = makeMat('mat_vcr_fascia', 'secondary_trim', {
    color: pal.fascia,
    roughness: 0.64,
    metalness: 0.14,
    hdrMetalness: 0.36
  });
  const matSide = makeMat('mat_vcr_side_trim', 'wood_natural', {
    color: pal.side,
    roughness: 0.72,
    metalness: 0.04,
    microKind: colorway === 'woodgrain_classic' ? 'wood' : 'metal'
  });
  const matMetal = makeMat('mat_vcr_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matButton = makeMat('mat_vcr_button', 'secondary_trim', {
    color: pal.button,
    roughness: 0.48,
    metalness: 0.22,
    hdrMetalness: 0.52
  });
  const matRubber = makeMat('mat_vcr_rubber', 'secondary_trim', {
    color: pal.vhsShell,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLabel = makeMat('mat_vhs_label', 'cloth_accent', {
    color: pal.vhsLabel,
    roughness: 0.80,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_vcr_glass', 'glass_clear', {
    color: '#1A242E',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLedMain = makeMat('mat_vcr_led_main', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedRec = makeMat('mat_vcr_led_rec', 'emissive_core', {
    color: '#FF3B4E',
    roughness: 0.14,
    metalness: 0.10,
    emissive: '#FF3B4E',
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: '#FF3B4E',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF3B4E',
    nightEmissiveIntensity: 1.40
  });
  const matRcaYellow = makeMat('mat_rca_yellow', 'cloth_accent', { color: '#F2C94C', roughness: 0.42, metalness: 0.06 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#EDF2F7', roughness: 0.42, metalness: 0.06 });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#E5484D', roughness: 0.42, metalness: 0.06 });

  const matVfdDecal = makeCanvasDecal('mat_vfd_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071419';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#153844';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12:00', 24, h * 0.46, w * 0.50);

    ctx2d.fillStyle = '#3DF5A8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PLAY  SP  Hi-Fi', 26, h * 0.82, w * 0.52);

    const barCount = 10;
    const barStartX = w * 0.56;
    const barW = (w * 0.38) / barCount;
    for (let i = 0; i < barCount; i++) {
      ctx2d.fillStyle = i >= 8 ? '#FF5252' : i >= 6 ? '#FFB74D' : '#00E5FF';
      const bhTop = i < 8 ? 18 : 10;
      const bhBot = i < 7 ? 18 : 10;
      ctx2d.fillRect(barStartX + i * barW, h * 0.30, barW - 5, bhTop);
      ctx2d.fillRect(barStartX + i * barW, h * 0.56, barW - 5, bhBot);
    }
    ctx2d.fillStyle = '#8FE9FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('STEREO  CH 03', barStartX, h * 0.84, w * 0.38);
  }, {
    width: 512,
    height: 128,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.15 : 0.42,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matFlapDecal = makeCanvasDecal('mat_flap_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D94141';
    ctx2d.fillRect(18, 18, w - 36, 8);
    ctx2d.fillStyle = '#F2A93B';
    ctx2d.fillRect(18, 30, w - 36, 5);
    ctx2d.fillStyle = '#2EA8D9';
    ctx2d.fillRect(18, 39, w - 36, 5);

    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VHS', 24, h * 0.72, w * 0.34);

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('4-HEAD Hi-Fi STEREO', w - 24, h * 0.72, w * 0.56);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });

  const matRearDecal = makeCanvasDecal('mat_rear_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7887';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VIDEO   AUDIO L/R   RF IN/OUT', 20, h * 0.34, w - 40);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MODEL VR-8800 · AC 240V 50Hz', 20, h * 0.72, w - 40);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.12 });

  const matVhsDecal = makeCanvasDecal('mat_vhs_tape_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EBDC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D94141';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#2B323D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOME VIDEO T-120', 14, h * 0.52, w - 28);
    ctx2d.fillStyle = '#5D6775';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SP 120 MIN · STEREO', 14, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charcoal_hifi;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vcr_body) matByName.mat_vcr_body.color.set(p.body);
    if (matByName.mat_vcr_fascia) matByName.mat_vcr_fascia.color.set(p.fascia);
    if (matByName.mat_vcr_side_trim) matByName.mat_vcr_side_trim.color.set(p.side);
    if (matByName.mat_vcr_metal) matByName.mat_vcr_metal.color.set(p.metal);
    if (matByName.mat_vcr_button) matByName.mat_vcr_button.color.set(p.button);
    if (matByName.mat_vcr_rubber) matByName.mat_vcr_rubber.color.set(p.vhsShell);
    if (matByName.mat_vhs_label) matByName.mat_vhs_label.color.set(p.vhsLabel);
    if (matByName.mat_vcr_led_main) {
      matByName.mat_vcr_led_main.color.set(lHex);
      setDayEmissive(matByName.mat_vcr_led_main, lHex, 0.32);
      setNightEmissive(matByName.mat_vcr_led_main, lHex, 1.45);
    }
    if (matByName.mat_vcr_led_rec) {
      setDayEmissive(matByName.mat_vcr_led_rec, '#FF3B4E', 0.28);
      setNightEmissive(matByName.mat_vcr_led_rec, '#FF3B4E', 1.40);
    }
    if (matByName.mat_vfd_screen_decal) {
      setDayEmissive(matByName.mat_vfd_screen_decal, lHex, 0.42);
      setNightEmissive(matByName.mat_vfd_screen_decal, lHex, 1.15);
    }
  });

  // 1. Primary Chassis: Rear Core + Hollow Front Cassette Bay + Right Control Housing
  const rearChassisGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW, L.bodyH, L.rearD, 0.012 * S, 2, roleProfile.smoothness)
  );
  const rearChassis = markNamedPart(makeMesh('vcr_chassis_rear', rearChassisGeo, matBody));
  rearChassis.position.set(0, L.bodyMidY, L.backZ + L.rearD * 0.5);
  animGroup.add(rearChassis);
  rearChassisGeo.dispose();

  const bayGeo = makeRecessedPanel(
    L.bayOuterW, L.bodyH - 0.010 * S, L.fasciaD,
    L.bayBorder, L.bayRecessD, 0.006 * S, { upAxis: '+z' }
  );
  const bayMesh = markNamedPart(makeMesh('vcr_cassette_bay', bayGeo, matFascia));
  bayMesh.position.set(L.bayX, L.bodyMidY, L.rearFrontZ + L.fasciaD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const ctrlGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.ctrlOuterW, L.bodyH - 0.010 * S, L.fasciaD, 0.009 * S, 2, roleProfile.smoothness)
  );
  const ctrlMesh = markNamedPart(makeMesh('vcr_control_housing', ctrlGeo, matFascia));
  ctrlMesh.position.set(L.ctrlX, L.bodyMidY, L.rearFrontZ + L.fasciaD * 0.5);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.016 * S, L.topCapH, L.bodyD - 0.016 * S, 0.006 * S, 2, 2.4)
  );
  const topDeck = markNamedPart(makeMesh('vcr_top_deck', topDeckGeo, matBody));
  topDeck.position.set(0, L.footH + L.bodyH + L.topCapH * 0.15, 0);
  animGroup.add(topDeck);
  topDeckGeo.dispose();

  const sideCheekGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.018 * S, L.bodyH - 0.014 * S, L.bodyD - 0.016 * S, 0.006 * S, 2, 2.4)
  );
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`vcr_side_cheek_${sideTag}`, sideCheekGeo, matSide));
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyMidY, 0);
    animGroup.add(cheek);
  }
  sideCheekGeo.dispose();

  // Horizontal chrome accent trim bar across front fascia
  const trimBarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.020 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6)
  );
  const trimBar = makeMesh('vcr_front_trim_bar', trimBarGeo, matMetal);
  trimBar.position.set(0, L.footH + 0.014 * S, L.frontZ + 0.004 * S);
  animGroup.add(trimBar);
  trimBarGeo.dispose();

  // 2. Four Anti-Vibration Rubber Feet with Chrome Collars
  const rFoot = 0.028 * S;
  const footProfile = [
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.35],
    [rFoot * 0.94, L.footH * 0.72], [rFoot * 0.80, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 14);
  const collarGeo = makeLatheProfile([
    [rFoot * 0.86, L.footH * 0.36], [rFoot * 1.04, L.footH * 0.40],
    [rFoot * 1.04, L.footH * 0.64], [rFoot * 0.86, L.footH * 0.68]
  ], 14);
  for (const [fxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const fx = sx * (L.bodyW * 0.5 - 0.062 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.056 * S);
      const foot = makeMesh(`vcr_foot_${fxTag}_${fzTag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`vcr_foot_collar_${fxTag}_${fzTag}`, collarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  collarGeo.dispose();

  // 3. Front Right Control Panel: VFD Display + Transport Buttons + Jog Dial + Eject Lever
  const vfdBezelGeo = makeRecessedPanel(L.vfdW, L.vfdH, 0.016 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const vfdBezel = markNamedPart(makeMesh('vcr_vfd_bezel', vfdBezelGeo, matBody));
  vfdBezel.position.set(L.ctrlX, L.vfdY, L.frontZ + 0.008 * S);
  animGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  mountSurfaceDecal('vcr_vfd_screen', vfdBezel, matVfdDecal, [L.vfdW - 0.018 * S, L.vfdH - 0.016 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    surfaceOffset: 0.0015 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW - 0.012 * S, L.vfdH - 0.012 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
  const vfdGlass = makeMesh('vcr_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(L.ctrlX, L.vfdY, L.frontZ + 0.015 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Power & REC LED indicators
  const ledPowerGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledPower = markNamedPart(makeMesh('vcr_led_power', ledPowerGeo, matLedMain, false));
  ledPower.position.set(L.ctrlX - L.ctrlOuterW * 0.34, L.footH + L.bodyH * 0.40, L.frontZ + 0.005 * S);
  animGroup.add(ledPower);
  ledPowerGeo.dispose();

  const ledRecGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const ledRec = makeMesh('vcr_led_rec', ledRecGeo, matLedRec, false);
  ledRec.position.set(L.ctrlX - L.ctrlOuterW * 0.22, L.footH + L.bodyH * 0.40, L.frontZ + 0.006 * S);
  animGroup.add(ledRec);
  ledRecGeo.dispose();

  // Tactile Transport Button Bank (5 buttons)
  const btnNames = ['rew', 'play', 'ff', 'stop', 'rec'];
  const btnSpanW = L.ctrlOuterW * 0.58;
  const btnW = (btnSpanW / btnNames.length) * 0.80;
  const btnStartX = L.ctrlX - L.ctrlOuterW * 0.36;
  const btnY = L.footH + L.bodyH * 0.25;
  for (let i = 0; i < btnNames.length; i++) {
    const isPlay = btnNames[i] === 'play';
    const bGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(btnW, (isPlay ? 0.020 : 0.016) * S, (isPlay ? 0.018 : 0.014) * S, 0.003 * S, 1, 2.6)
    );
    const btn = makeMesh(`vcr_btn_${btnNames[i]}`, bGeo, isPlay ? matMetal : matButton);
    btn.position.set(btnStartX + i * (btnSpanW / btnNames.length), btnY, L.frontZ + 0.006 * S);
    animGroup.add(btn);
    bGeo.dispose();
  }

  // Rotary Jog / Shuttle Dial (far right)
  const rDial = 0.022 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial * 1.02, 0.008 * S],
    [rDial * 0.90, 0.018 * S], [rDial * 0.72, 0.020 * S], [0, 0.018 * S]
  ], 18);
  const jogDial = markNamedPart(makeMesh('vcr_jog_dial', dialGeo, matMetal));
  jogDial.rotation.x = Math.PI * 0.5;
  jogDial.position.set(L.ctrlX + L.ctrlOuterW * 0.32, L.footH + L.bodyH * 0.30, L.frontZ - 0.002 * S);
  animGroup.add(jogDial);
  dialGeo.dispose();

  // Articulated Eject Lever Pivot
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.ctrlX + L.ctrlOuterW * 0.14, L.footH + L.bodyH * 0.39, L.frontZ - 0.002 * S
  ], {
    role: 'eject_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.44, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const leverMesh = makeMesh('vcr_eject_lever', leverGeo, matMetal);
  leverMesh.position.set(0, 0, 0.010 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  // 4. Articulated Hinged Cassette Dust Flap (opens upward around -X)
  const flapHingeY = L.bodyMidY + L.bayInnerH * 0.46;
  const flapPivot = markNamedPart(mountPivotAtLocal('cassette_flap_pivot', animGroup, [
    L.bayX, flapHingeY, L.frontZ - 0.008 * S
  ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'cassette_flap_offset', { rot: [-openAmount * 1.36, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.flapW, L.flapH, 0.011 * S, 0.003 * S, 1, 2.5)
  );
  const flapMesh = markNamedPart(makeMesh('vcr_cassette_flap', flapGeo, matBody));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  mountSurfaceDecal('vcr_flap_badge', flapMesh, matFlapDecal, [L.flapW * 0.90, L.flapH * 0.78], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: flapOffset
  });

  // 5. Articulated Motorized Cassette Tray (`prismatic_slide` along +Z) + Optional VHS Tape
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tape_pivot', animGroup, [
    L.bayX, L.bodyMidY - L.bayInnerH * 0.08, L.rearFrontZ + 0.026 * S
  ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(drawerPivot, 'drawer_tape_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.traySlideMax]
  });

  const cradleW = L.bayInnerW * 0.88;
  const cradleD = L.bayRecessD * 0.78;
  const cradleFloorGeo = makeRoundedBox(cradleW, 0.008 * S, cradleD, 0.002 * S, 1, 2.4);
  const cradleFloor = markNamedPart(makeMesh('vcr_tape_cradle', cradleFloorGeo, matMetal));
  cradleFloor.position.set(0, -0.020 * S, cradleD * 0.5);
  trayOffset.add(cradleFloor);
  cradleFloorGeo.dispose();

  const railGeo = makeRoundedBox(0.008 * S, 0.020 * S, cradleD, 0.002 * S, 1, 2.4);
  for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`vcr_tray_rail_${rTag}`, railGeo, matMetal);
    rail.position.set(sx * (cradleW * 0.5 - 0.004 * S), -0.008 * S, cradleD * 0.5);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  if (hasVhsTape) {
    const vhsW = cradleW * 0.88;
    const vhsH = 0.032 * S;
    const vhsD = cradleD * 0.92;
    const vhsGeo = bakeConvexEdgeHighlight(makeRoundedBox(vhsW, vhsH, vhsD, 0.004 * S, 1, 2.6));
    const vhsMesh = markNamedPart(makeMesh('vhs_cassette_shell', vhsGeo, matRubber));
    vhsMesh.position.set(0, 0.002 * S, cradleD * 0.5);
    trayOffset.add(vhsMesh);
    vhsGeo.dispose();

    const vhsGuardGeo = makeRoundedBox(vhsW * 0.96, vhsH * 0.86, 0.009 * S, 0.002 * S, 1, 2.4);
    const vhsGuard = makeMesh('vhs_dust_guard', vhsGuardGeo, matFascia);
    vhsGuard.position.set(0, 0.003 * S, cradleD * 0.5 + vhsD * 0.5 + 0.002 * S);
    trayOffset.add(vhsGuard);
    vhsGuardGeo.dispose();

    const rReel = 0.022 * S;
    const reelGeo = makeLatheProfile([
      [0, 0], [rReel, 0], [rReel, 0.006 * S], [rReel * 0.42, 0.006 * S], [0, 0.006 * S]
    ], 14);
    for (const [spTag, sx] of [['l', 1], ['r', -1]]) {
      const reel = makeMesh(`vhs_reel_${spTag}`, reelGeo, matLabel);
      reel.position.set(sx * (vhsW * 0.28), 0.002 * S + vhsH * 0.5 - 0.002 * S, cradleD * 0.5);
      trayOffset.add(reel);
    }
    reelGeo.dispose();

    mountSurfaceDecal('vhs_top_label', vhsMesh, matVhsDecal, [vhsW * 0.34, vhsD * 0.72], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: trayOffset
    });
  }

  // 6. Top-Down Detail: Cooling Louver Slats & Model Plaque
  const slatW = L.bodyW * 0.44;
  const slatGeo = makeRoundedBox(slatW, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`vcr_top_vent_${i + 1}`, slatGeo, matFascia);
    slat.position.set(-L.bodyW * 0.22, L.topDeckTopY - 0.001 * S, L.backZ + 0.055 * S + i * 0.024 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const topPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.005 * S, 0.036 * S, 0.002 * S, 1, 2.4));
  const topPlaque = makeMesh('vcr_top_plaque', topPlaqueGeo, matMetal);
  topPlaque.position.set(L.bodyW * 0.28, L.topDeckTopY - 0.001 * S, L.backZ + 0.08 * S);
  animGroup.add(topPlaque);
  topPlaqueGeo.dispose();

  // 7. Rear Panel Detail (`back_34`): I/O Plate, Color-Coded RCA Jacks, RF Coax & AC Power Cord Stub
  const ioPlateGeo = makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.62, 0.010 * S, 0.003 * S, 1, 2.4);
  const ioPlate = markNamedPart(makeMesh('vcr_rear_io_plate', ioPlateGeo, matFascia));
  ioPlate.position.set(-L.bodyW * 0.14, L.bodyMidY, L.backZ - 0.003 * S);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  mountSurfaceDecal('vcr_rear_labels', ioPlate, matRearDecal, [L.bodyW * 0.52, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rJack = 0.0085 * S;
  const rcaOuterGeo = makeLatheProfile([
    [0, 0], [rJack * 1.15, 0], [rJack * 1.15, 0.012 * S], [rJack * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const rcaPinGeo = makeLatheProfile([
    [0, 0], [rJack * 0.56, 0], [rJack * 0.56, 0.017 * S], [0, 0.017 * S]
  ], 8);
  const rcaSpecs = [
    ['video', -0.105 * S, matRcaYellow],
    ['audio_l', -0.075 * S, matRcaWhite],
    ['audio_r', -0.045 * S, matRcaRed]
  ];
  for (const [jName, jx, jMat] of rcaSpecs) {
    const outer = makeMesh(`vcr_rca_outer_${jName}`, rcaOuterGeo, matMetal);
    outer.rotation.x = -Math.PI * 0.5;
    outer.position.set(-L.bodyW * 0.14 + jx, L.bodyMidY - 0.014 * S, L.backZ - 0.006 * S);
    animGroup.add(outer);
    const pin = makeMesh(`vcr_rca_pin_${jName}`, rcaPinGeo, jMat);
    pin.rotation.x = -Math.PI * 0.5;
    pin.position.set(-L.bodyW * 0.14 + jx, L.bodyMidY - 0.014 * S, L.backZ - 0.006 * S);
    animGroup.add(pin);
  }
  rcaOuterGeo.dispose();
  rcaPinGeo.dispose();

  const coaxGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [cIdx, cx] of [[1, 0.035 * S], [2, 0.075 * S]]) {
    const coax = makeMesh(`vcr_rf_coax_${cIdx}`, coaxGeo, matMetal);
    coax.rotation.x = -Math.PI * 0.5;
    coax.position.set(-L.bodyW * 0.14 + cx, L.bodyMidY - 0.014 * S, L.backZ - 0.006 * S);
    animGroup.add(coax);
  }
  coaxGeo.dispose();

  const cordBootGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const cordBoot = makeMesh('vcr_power_boot', cordBootGeo, matRubber);
  cordBoot.position.set(L.bodyW * 0.34, L.footH + 0.036 * S, L.backZ - 0.006 * S);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.34, L.footH + 0.036 * S, L.backZ - 0.012 * S],
    [L.bodyW * 0.34, L.footH + 0.028 * S, L.backZ - 0.044 * S],
    [L.bodyW * 0.28, L.footH + 0.014 * S, L.backZ - 0.056 * S],
    [L.bodyW * 0.22, L.footH + 0.012 * S, L.backZ - 0.034 * S]
  ], [0.007 * S, 0.006 * S, 0.006 * S, 0.006 * S], 14, 8, { capEnds: true });
  const cordMesh = makeMesh('vcr_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 8. Sockets & Physics Collider
  addSocket('interior_socket', trayOffset, [0, 0.020 * S, cradleD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.14, L.bodyMidY - 0.014 * S, L.backZ - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_vcr_body',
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