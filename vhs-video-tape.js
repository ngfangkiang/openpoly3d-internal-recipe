// Asset: vhs_video_tape | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Upright stylized VHS cassette with hinged top dust flap, twin spinning tape reels,
// recessed magnetic tape bay, rear spindle hubs, and optional retro tabletop display dock.

export const meta = {
  id: 'vhs_video_tape',
  name: 'VHS Video Tape',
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
  affordances: ['placeable_floor', 'openable_container', 'retro_media', 'customizable_colorway'],
  sceneTags: ['retro', 'vhs', 'tape', 'cassette', '80s', '90s', 'media', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top magnetic tape bay exposed when dust flap opens',
    top_stack: 'Top center of hinged dust flap for stacking small retro props or stickers',
    slot_1: 'Front lower dock or label slot for status indicators or rental tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_black',
      options: ['classic_black', 'neon_80s', 'rental_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cassetteWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.66,
      max: 0.94,
      step: 0.04
    },
    hasDisplayStand: {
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
      label: 'Classic Black VHS',
      values: {
        colorway: 'classic_black',
        accentColor: '',
        cassetteWidth: 0.78,
        hasDisplayStand: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Standalone Tape',
      values: {
        colorway: 'rental_cream',
        accentColor: '',
        cassetteWidth: 0.66,
        hasDisplayStand: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Collector Edition Dock',
      values: {
        colorway: 'neon_80s',
        accentColor: '',
        cassetteWidth: 0.94,
        hasDisplayStand: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Synthwave Night Deck',
      values: {
        colorway: 'neon_80s',
        accentColor: '#00E5FF',
        cassetteWidth: 0.82,
        hasDisplayStand: true,
        openAmount: 0.75,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Flap Rental Tape',
      values: {
        colorway: 'rental_cream',
        accentColor: '#FF9E2C',
        cassetteWidth: 0.86,
        hasDisplayStand: false,
        openAmount: 0.45,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'retro_vcr_player',
    'crt_television_set',
    'audio_cassette_tape',
    'retro_video_rental_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_black', 'neon_80s', 'rental_cream'], 'classic_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cassetteWidth = clamp(options.cassetteWidth, 0.66, 0.94, 0.78);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cassetteWidth, hasDisplayStand, openAmount, nightMode, scale: scaleVal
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
    classic_black: {
      shell: '#2B303A',
      flap: '#232830',
      trim: '#3F4756',
      stand: '#353C4A',
      reel: '#F2EFE6',
      tape: '#3A231A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      tab: '#D9414E',
      led: '#FF3B6B',
      labelBg: '#FFF6E5',
      stripeA: '#E64833',
      stripeB: '#F29F05',
      stripeC: '#2F6FD6',
      ink: '#1E242E'
    },
    neon_80s: {
      shell: '#25213B',
      flap: '#1D1930',
      trim: '#463E6B',
      stand: '#2F294A',
      reel: '#F5F0FF',
      tape: '#2E1E2B',
      steel: '#C4D0E0',
      brass: '#E0B45A',
      tab: '#FF3B6B',
      led: '#00E5FF',
      labelBg: '#19162B',
      stripeA: '#FF3B6B',
      stripeB: '#FF9E2C',
      stripeC: '#00E5FF',
      ink: '#F5F7FF'
    },
    rental_cream: {
      shell: '#D9D2C5',
      flap: '#C4BBA9',
      trim: '#69645C',
      stand: '#524E47',
      reel: '#FFFBF2',
      tape: '#42281D',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      tab: '#C93B4B',
      led: '#FF9E2C',
      labelBg: '#FFF8EB',
      stripeA: '#2F6FD6',
      stripeB: '#3B8C5A',
      stripeC: '#E6A02E',
      ink: '#2A2723'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = cassetteWidth * S;
  const bodyH = 0.44 * S;
  const bodyD = 0.118 * S;
  const standBaseH = hasDisplayStand ? 0.056 * S : 0.0;
  const standFootH = hasDisplayStand ? 0.016 * S : 0.0;
  const baseY = hasDisplayStand ? (standFootH + standBaseH - 0.010 * S) : 0.0;
  const bayDepth = 0.068 * S;
  const flapThick = 0.024 * S;
  const flapLipH = 0.072 * S;
  const lidHingeY = baseY + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const winW = bodyW * 0.27;
  const winH = bodyH * 0.48;
  const winD = 0.030 * S;
  const winRecess = 0.018 * S;
  const winCenterY = baseY + bodyH * 0.49;
  const winCenterZ = bodyD * 0.5 + 0.009 * S;
  const reelOffsetX = bodyW * 0.285;
  const reelY = winCenterY;
  const reelZ = bodyD * 0.5 + 0.013 * S;
  const rReelOuter = Math.min(winW, winH) * 0.41;
  const rReelHub = rReelOuter * 0.36;
  const rSupplyTape = rReelOuter * 0.90;
  const rTakeupTape = rReelOuter * 0.64;
  const rRoller = 0.014 * S;
  const rPin = 0.0075 * S;
  const rScrew = 0.0085 * S;
  const labelW = bodyW * 0.27;
  const labelH = bodyH * 0.54;
  const labelD = 0.016 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, standBaseH, standFootH, baseY, bayDepth,
    flapThick, flapLipH, lidHingeY, lidHingeZ,
    winW, winH, winD, winRecess, winCenterY, winCenterZ,
    reelOffsetX, reelY, reelZ, rReelOuter, rReelHub, rSupplyTape, rTakeupTape,
    rRoller, rPin, rScrew, labelW, labelH, labelD, smoothVal
  });

  const matShell = makeMat('mat_vhs_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.72, metalness: 0.04, microKind: 'panel_lines'
  });
  const matFlap = makeMat('mat_vhs_flap', 'primary_surface', {
    color: pal.flap, roughness: 0.66, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_vhs_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matStand = makeMat('mat_vhs_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines'
  });
  const matReel = makeMat('mat_vhs_reel', 'secondary_trim', {
    color: pal.reel, roughness: 0.44, metalness: 0.05
  });
  const matTape = makeMat('mat_vhs_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.28, metalness: 0.18
  });
  const matSteel = makeMat('mat_vhs_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_vhs_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTab = makeMat('mat_vhs_tab', 'cloth_accent', {
    color: pal.tab, roughness: 0.46, metalness: 0.05
  });
  const matGlass = makeMat('mat_vhs_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_vhs_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_black;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vhs_shell) matByName.mat_vhs_shell.color.set(p.shell);
    if (matByName.mat_vhs_flap) matByName.mat_vhs_flap.color.set(p.flap);
    if (matByName.mat_vhs_trim) matByName.mat_vhs_trim.color.set(p.trim);
    if (matByName.mat_vhs_stand) matByName.mat_vhs_stand.color.set(p.stand);
    if (matByName.mat_vhs_reel) matByName.mat_vhs_reel.color.set(p.reel);
    if (matByName.mat_vhs_tape) matByName.mat_vhs_tape.color.set(p.tape);
    if (matByName.mat_vhs_tab) matByName.mat_vhs_tab.color.set(p.tab);
    if (matByName.mat_vhs_led) {
      matByName.mat_vhs_led.color.set(eHex);
      setDayEmissive(matByName.mat_vhs_led, eHex, 0.22);
      setNightEmissive(matByName.mat_vhs_led, eHex, 1.45);
    }
  });

  // Main cassette shell with true hollow top magnetic-tape bay
  const bodyGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD,
    0.022 * S, L.bayDepth, 0.010 * S,
    { upAxis: '+y' }
  );
  const cassetteBody = markNamedPart(makeMesh('cassette_body', bodyGeo, matShell));
  cassetteBody.position.set(0, L.baseY + L.bodyH * 0.5, 0);
  animGroup.add(cassetteBody);
  bodyGeo.dispose();

  // Lower front grip fascia bar & side grip ribs
  const frontSkirtGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW - 0.04 * S, 0.068 * S, 0.014 * S, 0.006 * S, 2, L.smoothVal)
  );
  const frontSkirt = makeMesh('cassette_front_skirt', frontSkirtGeo, matTrim);
  frontSkirt.position.set(0, L.baseY + 0.056 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontSkirt);
  frontSkirtGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.016 * S, 0.022 * S, L.bodyD * 0.72, 0.005 * S, 1, L.smoothVal)
  );
  for (const sx of [-1, 1]) {
    for (const [ri, ry] of [0.24, 0.34, 0.44].entries()) {
      const rib = makeMesh(`side_grip_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.baseY + L.bodyH * ry, 0);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Center front label plinth + high-res retro VHS label decal
  const labelPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.labelW, L.labelH, L.labelD, 0.006 * S, 2, L.smoothVal)
  );
  const labelPlinth = markNamedPart(makeMesh('center_label_plinth', labelPlinthGeo, matTrim));
  labelPlinth.position.set(0, L.winCenterY, L.bodyD * 0.5 + L.labelD * 0.5 - 0.002 * S);
  animGroup.add(labelPlinth);
  labelPlinthGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_vhs_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.fillRect(0, 0, w, h * 0.14);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, h * 0.14, w, h * 0.09);
    ctx2d.fillStyle = pal.stripeC;
    ctx2d.fillRect(0, h * 0.23, w, h * 0.07);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VHS HI-FI', w * 0.5, h * 0.46, w - 40);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('T-120 · SP/LP', w * 0.5, h * 0.60, w - 40);
    ctx2d.strokeStyle = pal.stripeC;
    ctx2d.lineWidth = 3;
    for (let li = 0; li < 3; li++) {
      const ly = h * (0.70 + li * 0.085);
      ctx2d.beginPath();
      ctx2d.moveTo(26, ly);
      ctx2d.lineTo(w - 26, ly);
      ctx2d.stroke();
    }
  }, { width: 256, height: 320, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('vhs_front_label_decal', labelPlinth, matFrontLabel, [L.labelW * 0.90, L.labelH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Holographic authenticity badge (localized emissive accent on front skirt)
  const holoBadgeGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.082 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, L.smoothVal)
  );
  const holoBadge = markNamedPart(makeMesh('vhs_holo_badge', holoBadgeGeo, matLed, false));
  holoBadge.position.set(L.bodyW * 0.28, L.baseY + 0.056 * S, L.bodyD * 0.5 + 0.013 * S);
  animGroup.add(holoBadge);
  holoBadgeGeo.dispose();

  // Twin recessed front reel windows + spinning toothed tape spools + clear glass panes
  const winFrameGeo = makeRecessedPanel(
    L.winW, L.winH, L.winD,
    0.018 * S, L.winRecess, 0.006 * S,
    { face: '+z' }
  );
  const glassPaneGeo = makeRoundedBox(
    L.winW - 0.030 * S, L.winH - 0.030 * S, 0.004 * S, 0.002 * S, 1, 2.2
  );
  const reelCogPts = makeCogPoints(12, L.rReelHub * 1.18, L.rReelHub * 0.88, 0.45);
  const reelHubGeo = makeBeveledExtrude(reelCogPts, 0.011 * S, 0.002 * S, {
    axis: 'z', bevelSegments: 1
  });
  const reelFlangeGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rReelOuter, -0.004 * S], [L.rReelOuter, 0.004 * S], [0, 0.004 * S]
  ], 20);
  reelFlangeGeo.rotateX(Math.PI * 0.5);

  const reelConfigs = [
    { side: 'l', sx: -1, rTape: L.rSupplyTape },
    { side: 'r', sx: 1, rTape: L.rTakeupTape }
  ];
  for (const rc of reelConfigs) {
    const wx = rc.sx * L.reelOffsetX;
    const winFrame = markNamedPart(makeMesh(`window_frame_${rc.side}`, winFrameGeo, matTrim));
    winFrame.position.set(wx, L.winCenterY, L.winCenterZ);
    animGroup.add(winFrame);

    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${rc.side}_pivot`, animGroup, [wx, L.reelY, L.reelZ], {
      role: 'reel_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'z' }
    }));

    const tapeRollGeo = makeLatheProfile([
      [0, -0.0055 * S], [rc.rTape, -0.0055 * S], [rc.rTape, 0.0055 * S], [0, 0.0055 * S]
    ], 22);
    tapeRollGeo.rotateX(Math.PI * 0.5);
    const tapeRoll = makeMesh(`reel_tape_${rc.side}`, tapeRollGeo, matTape);
    tapeRoll.position.set(0, 0, -0.001 * S);
    reelPivot.add(tapeRoll);
    tapeRollGeo.dispose();

    const flange = makeMesh(`reel_flange_${rc.side}`, reelFlangeGeo, matReel);
    flange.position.set(0, 0, -0.003 * S);
    reelPivot.add(flange);

    const hub = makeMesh(`reel_hub_${rc.side}`, reelHubGeo, matReel);
    hub.position.set(0, 0, 0.002 * S);
    reelPivot.add(hub);

    const glassPane = makeMesh(`window_glass_${rc.side}`, glassPaneGeo, matGlass, false);
    glassPane.position.set(wx, L.winCenterY, L.winCenterZ + L.winD * 0.5 - 0.003 * S);
    animGroup.add(glassPane);
  }
  winFrameGeo.dispose();
  glassPaneGeo.dispose();
  reelHubGeo.dispose();
  reelFlangeGeo.dispose();

  // Hollow top tape bay contents: inner deck, chrome guide rollers, brass pins & stretched tape ribbon
  const bayFloorY = L.baseY + L.bodyH - L.bayDepth + 0.006 * S;
  const bayDeckGeo = makeRoundedBox(L.bodyW - 0.056 * S, 0.012 * S, L.bodyD - 0.052 * S, 0.003 * S, 1, 2.2);
  const bayDeck = makeMesh('tape_bay_deck', bayDeckGeo, matTrim);
  bayDeck.position.set(0, bayFloorY, 0);
  animGroup.add(bayDeck);
  bayDeckGeo.dispose();

  const rollerH = L.bayDepth - 0.016 * S;
  const rollerGeo = makeLatheProfile([
    [0, 0], [L.rRoller * 1.15, 0], [L.rRoller * 1.15, 0.006 * S],
    [L.rRoller, 0.008 * S], [L.rRoller, rollerH - 0.008 * S],
    [L.rRoller * 1.15, rollerH - 0.006 * S], [L.rRoller * 1.15, rollerH], [0, rollerH]
  ], 14);
  const pinGeo = makeLatheProfile([
    [0, 0], [L.rPin, 0], [L.rPin, rollerH * 0.92], [L.rPin * 0.7, rollerH], [0, rollerH]
  ], 10);

  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tape_roller_${sx > 0 ? 'r' : 'l'}`, rollerGeo, matSteel);
    roller.position.set(sx * L.bodyW * 0.34, bayFloorY, 0.004 * S);
    animGroup.add(roller);

    const pin = makeMesh(`tape_guide_pin_${sx > 0 ? 'r' : 'l'}`, pinGeo, matBrass);
    pin.position.set(sx * L.bodyW * 0.21, bayFloorY, 0.014 * S);
    animGroup.add(pin);
  }
  rollerGeo.dispose();
  pinGeo.dispose();

  const tapeRibbonY = bayFloorY + rollerH * 0.50;
  const tapePts = [
    [-L.bodyW * 0.35, tapeRibbonY, -0.006 * S],
    [-L.bodyW * 0.33, tapeRibbonY, 0.018 * S],
    [-L.bodyW * 0.21, tapeRibbonY, 0.022 * S],
    [0, tapeRibbonY, 0.024 * S],
    [L.bodyW * 0.21, tapeRibbonY, 0.022 * S],
    [L.bodyW * 0.33, tapeRibbonY, 0.018 * S],
    [L.bodyW * 0.35, tapeRibbonY, -0.006 * S]
  ];
  const tapeRibbonGeo = makeTaperedTube(tapePts, 0.0045 * S, 20, 6, {
    profile: 'ribbon', aspect: 5.2, normalHint: [0, 1, 0], capEnds: true
  });
  const tapeRibbon = markNamedPart(makeMesh('magnetic_tape_ribbon', tapeRibbonGeo, matTape));
  animGroup.add(tapeRibbon);
  tapeRibbonGeo.dispose();

  // Rear (-Z) authentic detail: twin drive-spindle hubs, 5 screw bosses, record-protect tab, spec decal
  const rearCollarGeo = makeLatheProfile([
    [0, 0], [L.rReelHub * 1.45, 0], [L.rReelHub * 1.45, 0.010 * S],
    [L.rReelHub * 1.15, 0.012 * S], [0, 0.012 * S]
  ], 18);
  rearCollarGeo.rotateX(-Math.PI * 0.5);
  const rearGearPts = makeCogPoints(8, L.rReelHub * 0.92, L.rReelHub * 0.65, 0.48);
  const rearHubGeo = makeBeveledExtrude(rearGearPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });

  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const collar = makeMesh(`rear_spindle_collar_${side}`, rearCollarGeo, matTrim);
    collar.position.set(sx * L.reelOffsetX, L.reelY, -L.bodyD * 0.5 - 0.001 * S);
    animGroup.add(collar);

    const rHub = makeMesh(`rear_spindle_hub_${side}`, rearHubGeo, matBrass);
    rHub.position.set(sx * L.reelOffsetX, L.reelY, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(rHub);
  }
  rearCollarGeo.dispose();
  rearHubGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 1.65, 0], [L.rScrew * 1.45, 0.008 * S], [0, 0.008 * S]
  ], 10);
  bossGeo.rotateX(-Math.PI * 0.5);
  const screwGeo = makeLatheProfile([
    [0, 0], [L.rScrew, 0], [L.rScrew * 0.9, 0.005 * S], [0, 0.005 * S]
  ], 8);
  screwGeo.rotateX(-Math.PI * 0.5);

  const screwCoords = [
    [-L.bodyW * 0.43, L.baseY + L.bodyH * 0.14],
    [L.bodyW * 0.43, L.baseY + L.bodyH * 0.14],
    [-L.bodyW * 0.43, L.baseY + L.bodyH * 0.84],
    [L.bodyW * 0.43, L.baseY + L.bodyH * 0.84],
    [0, L.baseY + L.bodyH * 0.12]
  ];
  for (const [si, [scx, scy]] of screwCoords.entries()) {
    const boss = makeMesh(`rear_screw_boss_${si + 1}`, bossGeo, matTrim);
    boss.position.set(scx, scy, -L.bodyD * 0.5 - 0.001 * S);
    animGroup.add(boss);

    const screw = makeMesh(`rear_screw_${si + 1}`, screwGeo, matSteel);
    screw.position.set(scx, scy, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(screw);
  }
  bossGeo.dispose();
  screwGeo.dispose();

  const safetyTabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, L.smoothVal)
  );
  const safetyTab = markNamedPart(makeMesh('record_protect_tab', safetyTabGeo, matTab));
  safetyTab.position.set(-L.bodyW * 0.30, L.baseY + 0.044 * S, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(safetyTab);
  safetyTabGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_vhs_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('E-180 / T-120', w * 0.5, h * 0.42, w - 24);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DO NOT TOUCH TAPE', w * 0.5, h * 0.74, w - 24);
  }, { width: 256, height: 112, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('vhs_rear_spec_decal', cassetteBody, matRearSpec, [L.bodyW * 0.34, L.bodyH * 0.24], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hinged top protective dust flap (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const flapDepth = L.bodyD + 0.012 * S;
  const flapTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.012 * S, L.flapThick, flapDepth, 0.008 * S, 2, L.smoothVal)
  );
  const flapTop = markNamedPart(makeMesh('dust_flap_top', flapTopGeo, matFlap));
  flapTop.position.set(0, L.flapThick * 0.5, flapDepth * 0.5 - 0.012 * S);
  lidOffset.add(flapTop);
  flapTopGeo.dispose();

  const flapLipGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW + 0.012 * S, L.flapLipH, 0.016 * S, 0.005 * S, 2, L.smoothVal)
  );
  const flapLip = makeMesh('dust_flap_front_lip', flapLipGeo, matFlap);
  flapLip.position.set(0, -L.flapLipH * 0.5 + 0.010 * S, flapDepth - 0.018 * S);
  lidOffset.add(flapLip);
  flapLipGeo.dispose();

  const flapRibGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bodyW * 0.68, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.2)
  );
  for (const [fi, fy] of [0.22, 0.50, 0.78].entries()) {
    const fRib = makeMesh(`dust_flap_rib_${fi + 1}`, flapRibGeo, matTrim);
    fRib.position.set(0, -L.flapLipH * fy + 0.008 * S, flapDepth - 0.010 * S);
    lidOffset.add(fRib);
  }
  flapRibGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.014 * S, -0.024 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [side, sx] of [['l', -1], ['r', 1]]) {
    const knuckle = makeMesh(`flap_hinge_knuckle_${side}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * L.bodyW * 0.36, 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const matFlapDecal = makeCanvasDecal('mat_vhs_flap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.flap;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('▲ INSERT THIS SIDE INTO RECORDER ▲', w * 0.5, h * 0.62, w - 24);
  }, { width: 512, height: 64, roughness: 0.54, metalness: 0.04 });

  mountSurfaceDecal('vhs_flap_top_decal', flapTop, matFlapDecal, [L.bodyW * 0.72, flapDepth * 0.58], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Optional retro tabletop display dock with angled side cheeks, rubber feet & glowing LED strip
  if (hasDisplayStand) {
    const standW = L.bodyW + 0.088 * S;
    const standD = L.bodyD + 0.115 * S;
    const standBaseGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(standW, L.standBaseH, standD, 0.012 * S, 2, L.smoothVal, 0.94)
    );
    const standBase = markNamedPart(makeMesh('display_stand_base', standBaseGeo, matStand));
    standBase.position.set(0, L.standFootH + L.standBaseH * 0.5, 0.008 * S);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(
        [[-standD * 0.44, 0], [standD * 0.44, 0], [standD * 0.34, 0.105 * S], [-standD * 0.38, 0.118 * S]],
        0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
      )
    );
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const cheek = makeMesh(`stand_cheek_${side}`, cheekGeo, matStand);
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.standFootH + L.standBaseH - 0.006 * S, 0.008 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.022 * S, L.standFootH], [0, L.standFootH]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (standW * 0.40), 0, 0.008 * S + sz * (standD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const ledBarGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(standW * 0.38, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2)
    );
    const ledBar = markNamedPart(makeMesh('stand_led_bar', ledBarGeo, matLed, false));
    ledBar.position.set(0, L.standFootH + L.standBaseH * 0.52, 0.008 * S + standD * 0.5 + 0.002 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, bayFloorY + rollerH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick, flapDepth * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseY + 0.056 * S, L.bodyD * 0.5 + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vhs_body',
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