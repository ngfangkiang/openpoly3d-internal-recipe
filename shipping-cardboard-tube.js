// Asset: shipping_cardboard_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Spiral-wound kraft mailing tube with crimped steel ferrules, octagonal anti-roll collars,
// hinged plug cap (lid_pivot), optional rolled blueprint scroll, smart RFID tracker, and 512px shipping decals.

export const meta = {
  id: 'shipping_cardboard_tube',
  name: 'Shipping Cardboard Tube',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'shipping', 'packaging', 'cardboard', 'tube', 'logistics', 'courier', 'parcel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout or tracking badge anchor above the shipping tube',
    interior_socket: 'Inside hollow cardboard tube mouth for rolled posters, blueprints, or scrolls',
    top_stack: 'Top center of the end cap for stacking small tags or parcels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'arctic_courier', 'obsidian_express']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.65,
      max: 1.25,
      step: 0.05
    },
    hasRolledPoster: {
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
      step: 0.05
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kraft Mailer',
      values: { colorway: 'kraft_classic', accentColor: '', tubeHeight: 0.92, hasRolledPoster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Mailer',
      values: { colorway: 'arctic_courier', accentColor: '', tubeHeight: 0.65, hasRolledPoster: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Express Blueprint Tube',
      values: { colorway: 'obsidian_express', accentColor: '', tubeHeight: 1.25, hasRolledPoster: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Smart-Track Mailer',
      values: { colorway: 'obsidian_express', accentColor: '#00E5FF', tubeHeight: 0.98, hasRolledPoster: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open Arctic Tube',
      values: { colorway: 'arctic_courier', accentColor: '#FF9E2C', tubeHeight: 1.10, hasRolledPoster: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'corrugated_shipping_box',
    'packing_tape_dispenser',
    'handheld_barcode_scanner',
    'padded_courier_mailer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'arctic_courier', 'obsidian_express'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 0.65, 1.25, 0.92);
  const hasRolledPoster = options.hasRolledPoster !== undefined ? Boolean(options.hasRolledPoster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, hasRolledPoster, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    kraft_classic:    { kraft: '#B98A58', seam: '#966A3E', cap: '#EFECE6', collar: '#B8C4D0', bumper: '#3A414A', tape: '#C93B4B', poster: '#2F6FD6', band: '#D4A24C', led: '#FF9E2C' },
    arctic_courier:   { kraft: '#E6E9EE', seam: '#C7CFD9', cap: '#2F6FD6', collar: '#B8C4D0', bumper: '#2E3642', tape: '#FF9E2C', poster: '#3B8C5A', band: '#C93B4B', led: '#00E5FF' },
    obsidian_express: { kraft: '#383E48', seam: '#272C34', cap: '#D4A24C', collar: '#9AA6B4', bumper: '#23272F', tape: '#D4A24C', poster: '#FFF6E5', band: '#C93B4B', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const tubeH = tubeHeight * S;
  const rOuter = 0.115 * S;
  const wallThick = 0.013 * S;
  const rInner = rOuter - wallThick;
  const capBotH = 0.050 * S;
  const capTopH = 0.046 * S;
  const rCap = rOuter + 0.008 * S;
  const rCollar = rOuter + 0.0055 * S;
  const rBumper = rOuter + 0.028 * S;
  const rPoster = rInner - 0.014 * S;
  const tubeBotY = capBotH * 0.48;
  const tubeTopY = tubeBotY + tubeH;
  const lidHingeY = tubeTopY;
  const lidHingeZ = -rCap;
  const L = strictLayout({
    S, tubeH, rOuter, wallThick, rInner, capBotH, capTopH, rCap, rCollar, rBumper, rPoster,
    tubeBotY, tubeTopY, lidHingeY, lidHingeZ
  });

  const matKraft = makeMat('mat_tube_kraft', 'primary_surface', {
    color: pal.kraft, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cork', weathering: 'subtle'
  });
  const matSeam = makeMat('mat_tube_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.88, metalness: 0.02
  });
  const matCap = makeMat('mat_tube_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35
  });
  const matCollar = makeMat('mat_tube_collar', 'metal_hardware', {
    color: pal.collar, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBumper = makeMat('mat_tube_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matTape = makeMat('mat_tube_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.36, metalness: 0.02, hdrClearcoat: 0.25
  });
  const matPoster = makeMat('mat_tube_poster', 'primary_surface', {
    color: pal.poster, roughness: 0.48, metalness: 0.02
  });
  const matBand = makeMat('mat_tube_band', 'cloth_accent', {
    color: pal.band, roughness: 0.64, metalness: 0.04
  });
  const matPouchGlass = makeMat('mat_tube_pouch', 'glass_clear', {
    color: '#EEF5FB', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.45, depthWrite: false
  });
  const matLed = makeMat('mat_tube_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tube_kraft) matByName.mat_tube_kraft.color.set(p.kraft);
    if (matByName.mat_tube_seam) matByName.mat_tube_seam.color.set(p.seam);
    if (matByName.mat_tube_cap) matByName.mat_tube_cap.color.set(p.cap);
    if (matByName.mat_tube_collar) matByName.mat_tube_collar.color.set(p.collar);
    if (matByName.mat_tube_bumper) matByName.mat_tube_bumper.color.set(p.bumper);
    if (matByName.mat_tube_tape) matByName.mat_tube_tape.color.set(p.tape);
    if (matByName.mat_tube_poster) matByName.mat_tube_poster.color.set(p.poster);
    if (matByName.mat_tube_band) matByName.mat_tube_band.color.set(p.band);
    if (matByName.mat_tube_led) {
      matByName.mat_tube_led.color.set(gHex);
      setDayEmissive(matByName.mat_tube_led, gHex, 0.28);
      setNightEmissive(matByName.mat_tube_led, gHex, 1.45);
    }
  });

  const tubeProfile = [
    [0, L.tubeBotY],
    [L.rOuter, L.tubeBotY],
    [L.rOuter, L.tubeTopY - 0.006 * S],
    [L.rOuter - 0.002 * S, L.tubeTopY],
    [L.rInner + 0.002 * S, L.tubeTopY],
    [L.rInner, L.tubeTopY - 0.006 * S],
    [L.rInner, L.tubeBotY + 0.04 * S],
    [0, L.tubeBotY + 0.04 * S]
  ];
  const tubeGeo = makeLatheProfile(tubeProfile, 28, null, 38);
  const tubeMesh = markNamedPart(makeMesh('tube_body', tubeGeo, matKraft));
  animGroup.add(tubeMesh);
  tubeGeo.dispose();

  const spiralGeo = wrapRibbonOnSurface(L.rOuter + 0.0018 * S, L.tubeBotY + 0.06 * S, L.tubeTopY - 0.06 * S, {
    turns: 3.2, samples: 64, thickness: 0.0028 * S, width: 0.0085 * S, embed: 0.001 * S, startDeg: 20, profile: 'strap'
  });
  const spiralMesh = makeMesh('tube_spiral_seam', spiralGeo, matSeam);
  animGroup.add(spiralMesh);
  spiralGeo.dispose();

  const botCapProfile = [
    [0, 0],
    [L.rCap - 0.010 * S, 0],
    [L.rCap, 0.009 * S],
    [L.rCap, L.capBotH - 0.007 * S],
    [L.rCap - 0.006 * S, L.capBotH],
    [L.rOuter - 0.002 * S, L.capBotH],
    [0, L.capBotH]
  ];
  const botCapGeo = makeLatheProfile(botCapProfile, 28, null, 36);
  const botCapMesh = markNamedPart(makeMesh('bottom_end_cap', botCapGeo, matCap));
  animGroup.add(botCapMesh);
  botCapGeo.dispose();

  const makeRingGeo = (y0, y1, rIn, rOut) => makeLatheProfile([
    [rIn, y0], [rOut - 0.0025 * S, y0], [rOut, y0 + 0.004 * S],
    [rOut, y1 - 0.004 * S], [rOut - 0.0025 * S, y1], [rIn, y1], [rIn, y0]
  ], 28, null, 34);

  const botCollarY0 = L.capBotH - 0.006 * S;
  const botCollarY1 = L.capBotH + 0.044 * S;
  const botCollarGeo = makeRingGeo(botCollarY0, botCollarY1, L.rOuter - 0.003 * S, L.rCollar);
  const botCollar = markNamedPart(makeMesh('bottom_crimp_collar', botCollarGeo, matCollar));
  animGroup.add(botCollar);
  botCollarGeo.dispose();

  const topCollarY0 = L.tubeTopY - 0.048 * S;
  const topCollarY1 = L.tubeTopY + 0.003 * S;
  const topCollarGeo = makeRingGeo(topCollarY0, topCollarY1, L.rOuter - 0.003 * S, L.rCollar);
  const topCollar = markNamedPart(makeMesh('top_crimp_collar', topCollarGeo, matCollar));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const octPts = [];
  const holePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rBumper, Math.sin(a) * L.rBumper]);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    holePts.push([Math.cos(a) * (L.rOuter - 0.002 * S), Math.sin(a) * (L.rOuter - 0.002 * S)]);
  }
  const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.007 * S, bevelSegments: 2, holes: [holePts]
  }));
  const botBumper = markNamedPart(makeMesh('bottom_antiroll_collar', bumperGeo, matBumper));
  botBumper.position.set(0, L.capBotH + 0.018 * S, 0);
  const topBumper = markNamedPart(makeMesh('top_antiroll_collar', bumperGeo, matBumper));
  topBumper.position.set(0, L.tubeTopY - 0.024 * S, 0);
  animGroup.add(botBumper, topBumper);
  bumperGeo.dispose();

  const tapeBotY = L.tubeBotY + L.tubeH * 0.20;
  const tapeTopY = L.tubeBotY + L.tubeH * 0.80;
  const tapeGeo = makeRingGeo(-0.022 * S, 0.022 * S, L.rOuter - 0.002 * S, L.rOuter + 0.0045 * S);
  const tapeBot = makeMesh('tape_band_lower', tapeGeo, matTape);
  tapeBot.position.set(0, tapeBotY, 0);
  const tapeTop = makeMesh('tape_band_upper', tapeGeo, matTape);
  tapeTop.position.set(0, tapeTopY, 0);
  animGroup.add(tapeBot, tapeTop);
  tapeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.26;
    const rBot = makeMesh(`crimp_rivet_bot_${i + 1}`, rivetGeo, matCollar);
    rBot.position.set(Math.cos(a) * (L.rCollar + 0.002 * S), botCollarY1 - 0.009 * S, Math.sin(a) * (L.rCollar + 0.002 * S));
    animGroup.add(rBot);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rTop = makeMesh(`crimp_rivet_top_${i + 1}`, rivetGeo, matCollar);
    rTop.position.set(Math.cos(a) * (L.rCollar + 0.002 * S), topCollarY0 + 0.010 * S, Math.sin(a) * (L.rCollar + 0.002 * S));
    animGroup.add(rTop);
  }
  rivetGeo.dispose();

  const trackerY = tapeTopY;
  const trackerHousingGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, roleProfile.smoothness);
  const trackerHousing = markNamedPart(makeMesh('smart_tracker_pod', trackerHousingGeo, matBumper));
  trackerHousing.position.set(0, trackerY, L.rOuter + 0.006 * S);
  const trackerBezelGeo = makeRecessedPanel(0.056 * S, 0.022 * S, 0.010 * S, 0.005 * S, 0.006 * S, 0.002 * S);
  const trackerBezel = makeMesh('smart_tracker_bezel', trackerBezelGeo, matCollar);
  trackerBezel.position.set(0, trackerY, L.rOuter + 0.016 * S);
  const trackerLedGeo = makeRoundedBox(0.038 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const trackerLed = makeMesh('smart_tracker_led', trackerLedGeo, matLed, false);
  trackerLed.position.set(0, trackerY, L.rOuter + 0.019 * S);
  animGroup.add(trackerHousing, trackerBezel, trackerLed);
  trackerHousingGeo.dispose(); trackerBezelGeo.dispose(); trackerLedGeo.dispose();

  const pouchY = L.tubeBotY + L.tubeH * 0.56;
  const pouchFrameGeo = makeRoundedBox(0.115 * S, 0.145 * S, 0.014 * S, 0.006 * S, 2, roleProfile.smoothness);
  const pouchFrame = markNamedPart(makeMesh('back_document_pouch', pouchFrameGeo, matCap));
  pouchFrame.position.set(0, pouchY, -(L.rOuter + 0.001 * S));
  const pouchWinGeo = makeRoundedBox(0.095 * S, 0.115 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const pouchWin = makeMesh('back_pouch_window', pouchWinGeo, matPouchGlass, false);
  pouchWin.position.set(0, pouchY, -(L.rOuter + 0.009 * S));
  animGroup.add(pouchFrame, pouchWin);
  pouchFrameGeo.dispose(); pouchWinGeo.dispose();

  const matShipLabel = makeCanvasDecal('mat_shipping_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F9FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, 20, w - 40, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PRIORITY AIR MAIL', 36, 68, w - 72);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TO: STUDIO ARCHIVE', 32, 138, w - 64);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('ROUTE: MY-KUL-01  WT: 1.4 KG', 32, 178, w - 64);
    ctx2d.fillRect(28, 198, w - 56, 4);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('FRAGILE - DO NOT BEND', 32, 236, w - 64);
    ctx2d.fillStyle = '#14181F';
    let bx = 36;
    const widths = [6, 12, 4, 10, 6, 4, 14, 6, 8, 4, 12, 6, 10, 4, 8, 12, 6, 4, 10, 8, 6, 14, 4, 8];
    for (let i = 0; i < widths.length && bx < w - 44; i++) {
      const bw = widths[i];
      if (i % 2 === 0) ctx2d.fillRect(bx, 258, bw, 120);
      bx += bw + 6;
    }
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('OP3D-9042-8817-MY', 36, 412, w - 72);
  }, { width: 384, height: 448, roughness: 0.42, metalness: 0.02 });

  const labelH = Math.min(L.tubeH * 0.40, 0.34 * S);
  const labelW = L.rOuter * 1.38;
  mountSurfaceDecal('shipping_label_front', tubeMesh, matShipLabel, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_back_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#252B34';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#252B34';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('KEEP DRY', 42, 72, w - 84);
    ctx2d.fillRect(36, 92, w - 72, 6);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('RECYCLE PAP-21', 36, 148, w - 72);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.35, 210);
    ctx2d.lineTo(w * 0.35, 172);
    ctx2d.lineTo(w * 0.28, 186);
    ctx2d.moveTo(w * 0.35, 172);
    ctx2d.lineTo(w * 0.42, 186);
    ctx2d.moveTo(w * 0.65, 210);
    ctx2d.lineTo(w * 0.65, 172);
    ctx2d.lineTo(w * 0.58, 186);
    ctx2d.moveTo(w * 0.65, 172);
    ctx2d.lineTo(w * 0.72, 186);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('handling_stencil_back', tubeMesh, matBackStencil, [L.rOuter * 1.10, L.rOuter * 1.10], {
    face: '-z',
    offsetUV: [0, -L.tubeH * 0.24],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasRolledPoster) {
    const posterBotY = L.tubeBotY + 0.07 * S;
    const posterPeek = Math.min(1, openAmount * 2.2) * 0.145 * S;
    const posterTopY = L.tubeTopY - 0.026 * S + posterPeek;
    const posterOuterGeo = makeLatheProfile([
      [0, posterBotY],
      [L.rPoster, posterBotY],
      [L.rPoster, posterTopY],
      [L.rPoster - 0.011 * S, posterTopY],
      [L.rPoster - 0.011 * S, posterTopY - 0.06 * S],
      [0, posterTopY - 0.06 * S]
    ], 24, null, 34);
    const posterOuter = markNamedPart(makeMesh('rolled_poster_outer', posterOuterGeo, matPoster));
    animGroup.add(posterOuter);
    posterOuterGeo.dispose();

    const posterInnerTopY = posterTopY + 0.016 * S;
    const rCore = L.rPoster * 0.62;
    const posterInnerGeo = makeLatheProfile([
      [0, posterBotY + 0.04 * S],
      [rCore, posterBotY + 0.04 * S],
      [rCore, posterInnerTopY],
      [rCore - 0.009 * S, posterInnerTopY],
      [rCore - 0.009 * S, posterInnerTopY - 0.05 * S],
      [0, posterInnerTopY - 0.05 * S]
    ], 20, null, 34);
    const posterInner = makeMesh('rolled_poster_inner', posterInnerGeo, matCap);
    animGroup.add(posterInner);
    posterInnerGeo.dispose();

    const bandY = posterTopY - 0.042 * S;
    const bandGeo = makeRingGeo(bandY - 0.009 * S, bandY + 0.009 * S, L.rPoster - 0.002 * S, L.rPoster + 0.005 * S);
    const posterBand = makeMesh('poster_elastic_band', bandGeo, matBand);
    animGroup.add(posterBand);
    bandGeo.dispose();

    const tabGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.005 * S, 0.002 * S, 1, 2.4);
    const posterTab = makeMesh('poster_spec_tab', tabGeo, matTape);
    posterTab.position.set(0, posterTopY - 0.006 * S, L.rPoster + 0.001 * S);
    animGroup.add(posterTab);
    tabGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const topCapProfile = [
    [0, -0.020 * S],
    [L.rInner - 0.004 * S, -0.020 * S],
    [L.rInner - 0.002 * S, 0.0],
    [L.rCap, 0.0],
    [L.rCap, L.capTopH - 0.008 * S],
    [L.rCap - 0.009 * S, L.capTopH],
    [0, L.capTopH]
  ];
  const topCapGeo = makeLatheProfile(topCapProfile, 28, null, 36);
  const topCapMesh = markNamedPart(makeMesh('top_end_cap', topCapGeo, matCap));
  topCapMesh.position.set(0, 0, L.rCap);
  lidOffset.add(topCapMesh);
  topCapGeo.dispose();

  const gripRingGeo = new THREE.TorusGeometry(L.rCap + 0.001 * S, 0.0065 * S, 8, 28);
  const gripRing = makeMesh('top_cap_grip_ring', gripRingGeo, matBumper);
  gripRing.rotation.x = Math.PI / 2;
  gripRing.position.set(0, L.capTopH * 0.45, L.rCap);
  lidOffset.add(gripRing);
  gripRingGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, roleProfile.smoothness));
  const pullTab = markNamedPart(makeMesh('top_cap_pull_tab', pullTabGeo, matTape));
  pullTab.position.set(0, 0.012 * S, L.rCap * 2 + 0.006 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const hingeStrapGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.4);
  const hingeStrap = makeMesh('top_cap_hinge_strap', hingeStrapGeo, matBumper);
  hingeStrap.position.set(0, -0.004 * S, 0.002 * S);
  lidOffset.add(hingeStrap);
  hingeStrapGeo.dispose();

  const matCapSeal = makeCanvasDecal('mat_cap_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXPRESS', w * 0.5, h * 0.46, w * 0.72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SEALED', w * 0.5, h * 0.64, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  const capSealDia = (L.rCap - 0.012 * S) * 1.72;
  mountSurfaceDecal('top_cap_seal_decal', topCapMesh, matCapSeal, [capSealDia, capSealDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('label_anchor', animGroup, [0, L.tubeTopY + L.capTopH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.tubeTopY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.capTopH, L.rCap], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shipping_tube_main',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}