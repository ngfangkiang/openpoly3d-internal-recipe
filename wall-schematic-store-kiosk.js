// Asset: wall_schematic_store_kiosk | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted schematic store kiosk with recessed CAD display, illuminated marquee,
// prismatic blueprint dispenser tray, and side dispense lever.

export const meta = {
  id: 'wall_schematic_store_kiosk',
  name: 'Wall Schematic Store Kiosk',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_terminal', 'dispenser_tray', 'customizable_colorway'],
  sceneTags: ['kiosk', 'schematic', 'store', 'blueprint', 'terminal', 'wall_mounted', 'retro_tech', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding dispenser tray for blueprint rolls or data cartridges',
    slot_1: 'Control deck scanner pad for credit chips or handheld scanners',
    top_stack: 'Top housing deck for status beacons or small workshop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_teal',
      options: ['workshop_teal', 'cyber_slate', 'brass_depot']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasTopMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Workshop Teal Kiosk',
      values: { colorway: 'workshop_teal', accentColor: '', kioskWidth: 0.86, hasTopMarquee: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Terminal',
      values: { colorway: 'cyber_slate', accentColor: '', kioskWidth: 0.72, hasTopMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Depot Kiosk',
      values: { colorway: 'brass_depot', accentColor: '', kioskWidth: 1.08, hasTopMarquee: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Night Terminal',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', kioskWidth: 0.90, hasTopMarquee: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Wide Kiosk',
      values: { colorway: 'brass_depot', accentColor: '#FF9E2C', kioskWidth: 1.00, hasTopMarquee: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'blueprint_data_cartridge',
    'workshop_wall_conduit',
    'arcade_credit_terminal',
    'hologram_blueprint_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_teal', 'cyber_slate', 'brass_depot'], 'workshop_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskWidth = clamp(options.kioskWidth, 0.72, 1.08, 0.86);
  const hasTopMarquee = options.hasTopMarquee !== undefined ? Boolean(options.hasTopMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kioskWidth, hasTopMarquee, openAmount, nightMode, scale: scaleVal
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
    workshop_teal: { body: '#2F6B74', trim: '#D4A24C', frame: '#3A414A', deck: '#47505C', paper: '#DCEEFF', glow: '#00E5FF', screenBg: '#0B253A' },
    cyber_slate:   { body: '#3C4452', trim: '#B8C4D0', frame: '#262B33', deck: '#343B46', paper: '#E8F2FF', glow: '#FF3B6B', screenBg: '#121829' },
    brass_depot:   { body: '#7C4B2D', trim: '#E0AE4F', frame: '#36322F', deck: '#4A433D', paper: '#FFF6E5', glow: '#FF9E2C', screenBg: '#1D1812' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plateW = (kioskWidth + 0.08) * S;
  const plateH = 1.26 * S;
  const plateD = 0.036 * S;
  const bodyW = kioskWidth * S;
  const bodyH = 1.16 * S;
  const bodyD = 0.28 * S;
  const bodyBotY = 0.05 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyCenterZ = plateD - 0.012 * S + bodyD * 0.5;
  const bodyFrontZ = plateD - 0.012 * S + bodyD;

  const screenW = bodyW * 0.80;
  const screenH = 0.44 * S;
  const bezelD = 0.064 * S;
  const screenRecessD = 0.032 * S;
  const screenCenterY = bodyBotY + bodyH * 0.69;
  const bezelCenterZ = bodyFrontZ + 0.018 * S;

  const deckY = bodyBotY + bodyH * 0.37;
  const deckD = 0.19 * S;
  const deckH = 0.11 * S;

  const dispW = bodyW * 0.68;
  const dispH = 0.22 * S;
  const dispD = 0.15 * S;
  const dispRecessD = 0.11 * S;
  const dispBorder = 0.026 * S;
  const dispCenterY = bodyBotY + 0.17 * S;
  const dispCenterZ = bodyFrontZ + dispD * 0.5 - 0.022 * S;
  const dispFrontZ = dispCenterZ + dispD * 0.5;

  const marqueeW = bodyW * 0.84;
  const marqueeH = 0.19 * S;
  const marqueeD = 0.14 * S;
  const marqueeY = bodyBotY + bodyH + 0.17 * S;

  const rBolt = 0.016 * S;
  const rPipe = 0.022 * S;
  const rRoll = 0.024 * S;
  const rKnob = 0.030 * S;
  const rBeacon = 0.032 * S;

  const L = strictLayout({
    S, plateW, plateH, plateD,
    bodyW, bodyH, bodyD, bodyBotY, bodyCenterY, bodyCenterZ, bodyFrontZ,
    screenW, screenH, bezelD, screenRecessD, screenCenterY, bezelCenterZ,
    deckY, deckD, deckH,
    dispW, dispH, dispD, dispRecessD, dispBorder, dispCenterY, dispCenterZ, dispFrontZ,
    marqueeW, marqueeH, marqueeD, marqueeY,
    rBolt, rPipe, rRoll, rKnob, rBeacon,
    smoothness: roleProfile.smoothness
  });

  const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_kiosk_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kiosk_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDeck = makeMat('mat_kiosk_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_kiosk_blueprint', 'cloth_accent', {
    color: pal.paper, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.lineWidth = 2;
    for (let gx = 24; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.18)';
    ctx2d.fillRect(18, 16, w - 36, 48);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);

    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SCHEMATIC STORE // MK-IV', 34, 49, w - 180);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('ONLINE', w - 34, 48, 120);

    const cx = w * 0.34;
    const cy = h * 0.56;
    ctx2d.strokeStyle = '#6CEBFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 68, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 34, 0, Math.PI * 2); ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * 68, cy + Math.sin(a) * 68);
      ctx2d.lineTo(cx + Math.cos(a) * 86, cy + Math.sin(a) * 86);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 98, cy); ctx2d.lineTo(cx + 98, cy);
    ctx2d.moveTo(cx, cy - 98); ctx2d.lineTo(cx, cy + 98);
    ctx2d.stroke();

    const listX = w * 0.62;
    const rows = [
      ['01 TURBINE CORE', '240 CR'],
      ['02 SERVO ACTUATOR', '380 CR'],
      ['03 SHIELD COIL', '520 CR']
    ];
    rows.forEach(([label, price], idx) => {
      const ry = 104 + idx * 66;
      ctx2d.fillStyle = idx === 0 ? 'rgba(0, 229, 255, 0.25)' : 'rgba(255, 255, 255, 0.08)';
      ctx2d.fillRect(listX, ry, w - listX - 34, 52);
      ctx2d.strokeStyle = idx === 0 ? '#00E5FF' : 'rgba(140, 210, 240, 0.45)';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(listX, ry, w - listX - 34, 52);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 17px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(label, listX + 10, ry + 24, w - listX - 54);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(price, listX + 10, ry + 44, w - listX - 54);
    });

    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PULL LEVER TO PRINT BLUEPRINT', 34, h - 30, w - 68);
  }, {
    width: 512, height: 384, roughness: 0.20, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#142330';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8FAFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCHEMATIC STORE', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#B8F2FF', emissiveIntensity: nightMode ? 1.10 : 0.32,
    dayEmissive: '#B8F2FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#B8F2FF', nightEmissiveIntensity: 1.10
  });

  const matBadgeDecal = makeCanvasDecal('mat_kiosk_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h); ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h, 0); ctx2d.lineTo(x + h, 0);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(16, 14, w - 32, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLUEPRINT DISPENSER', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_frame) matByName.mat_kiosk_frame.color.set(p.frame);
    if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
    if (matByName.mat_kiosk_deck) matByName.mat_kiosk_deck.color.set(p.deck);
    if (matByName.mat_kiosk_blueprint) matByName.mat_kiosk_blueprint.color.set(p.paper);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiosk_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_kiosk_glow, gHex, 1.45);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_kiosk_marquee_decal) {
      setDayEmissive(matByName.mat_kiosk_marquee_decal, '#B8F2FF', 0.32);
      setNightEmissive(matByName.mat_kiosk_marquee_decal, '#B8F2FF', 1.10);
    }
  });

  // 1. Wall mounting backplate & rear hardware (back_34 polish)
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.016 * S, { segments: 2, smoothness: L.smoothness }));
  const wallPlate = markNamedPart(makeMesh('kiosk_wall_plate', wallPlateGeo, matFrame));
  wallPlate.position.set(0, L.bodyCenterY, L.plateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.008 * S],
    [L.rBolt * 0.92, 0.010 * S], [L.rBolt * 0.85, 0.022 * S], [0, 0.024 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`kiosk_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.plateW * 0.5 - 0.036 * S), L.bodyCenterY + sy * (L.plateH * 0.5 - 0.042 * S), L.plateD - 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main tapered kiosk enclosure + side bumpers + glare hood
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, { segments: 2, smoothness: L.smoothness, taper: 0.97 }));
  const bodyMesh = markNamedPart(makeMesh('kiosk_chassis', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.bodyH * 0.88, L.bodyD * 0.68, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`kiosk_side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matFrame);
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, L.bodyCenterZ + 0.014 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const hoodPts = [
    [-0.04 * S, 0.055 * S],
    [0.14 * S, 0.045 * S],
    [0.16 * S, 0.012 * S],
    [0.08 * S, 0.0],
    [-0.04 * S, 0.0]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.bodyW * 0.92, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('kiosk_glare_hood', hoodGeo, matFrame));
  hoodMesh.position.set(0, L.bodyBotY + L.bodyH - 0.052 * S, L.bodyFrontZ - 0.02 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Top cooling louver fins (top_down polish)
  const finGeo = makeRoundedBox(L.bodyW * 0.58, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`kiosk_top_fin_${i + 1}`, finGeo, matFrame);
    fin.position.set(0, L.bodyBotY + L.bodyH + 0.008 * S, L.bodyCenterZ - 0.055 * S + i * 0.044 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 3. Recessed CAD schematic display bezel + screen decal + front glass
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.screenW, L.screenH, L.bezelD, 0.036 * S, L.screenRecessD, 0.012 * S, { face: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('kiosk_screen_bezel', bezelGeo, matFrame));
  bezelMesh.position.set(0, L.screenCenterY, L.bezelCenterZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('kiosk_schematic_screen', bezelMesh, matScreenDecal, [L.screenW - 0.084 * S, L.screenH - 0.084 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.screenRecessD,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.screenW - 0.078 * S, L.screenH - 0.078 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('kiosk_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.screenCenterY, L.bezelCenterZ + L.bezelD * 0.5 - 0.012 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`kiosk_bezel_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.screenW * 0.5 - 0.018 * S), L.screenCenterY + sy * (L.screenH * 0.5 - 0.018 * S), L.bezelCenterZ + L.bezelD * 0.5 + 0.004 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 4. Angled control deck + tactile keypad + card reader
  const deckPts = [
    [-0.02 * S, L.deckH],
    [0.05 * S, L.deckH],
    [L.deckD, L.deckH * 0.44],
    [L.deckD, 0],
    [-0.02 * S, 0]
  ];
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.bodyW * 0.88, 0.010 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('kiosk_control_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckY - L.deckH * 0.5, L.bodyFrontZ - 0.015 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const slopeAng = Math.atan2(L.deckH * 0.56, L.deckD - 0.05 * S);
  const keyGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const kMesh = makeMesh(`kiosk_key_${row}_${col}`, keyGeo, col === 3 && row === 1 ? matGlow : matTrim, !(col === 3 && row === 1));
      const zOff = 0.068 * S + row * 0.044 * S;
      const yOff = L.deckH - 0.006 * S - (zOff - 0.05 * S) * Math.tan(slopeAng);
      kMesh.position.set(-L.bodyW * 0.25 + col * 0.046 * S, L.deckY - L.deckH * 0.5 + yOff, L.bodyFrontZ - 0.015 * S + zOff);
      kMesh.rotation.x = slopeAng;
      animGroup.add(kMesh);
    }
  }
  keyGeo.dispose();

  const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.092 * S, 0.008 * S, 1, 2.4));
  const readerMesh = markNamedPart(makeMesh('kiosk_card_reader', readerGeo, matFrame));
  readerMesh.position.set(L.bodyW * 0.23, L.deckY + 0.018 * S, L.bodyFrontZ + 0.088 * S);
  readerMesh.rotation.x = slopeAng;
  animGroup.add(readerMesh);
  readerGeo.dispose();

  const ledGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const readerLed = makeMesh('kiosk_reader_led', ledGeo, matGlow, false);
  readerLed.position.set(L.bodyW * 0.23, L.deckY + 0.044 * S, L.bodyFrontZ + 0.062 * S);
  readerLed.rotation.x = slopeAng;
  animGroup.add(readerLed);
  ledGeo.dispose();

  // 5. Lower recessed blueprint dispenser bay + badge stencil
  const dispBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.dispW, L.dispH, L.dispD, L.dispBorder, L.dispRecessD, 0.010 * S, { face: '+z' }
  ));
  const dispBayMesh = markNamedPart(makeMesh('kiosk_dispenser_bay', dispBayGeo, matFrame));
  dispBayMesh.position.set(0, L.dispCenterY, L.dispCenterZ);
  animGroup.add(dispBayMesh);
  dispBayGeo.dispose();

  mountSurfaceDecal('kiosk_dispenser_badge', bodyMesh, matBadgeDecal, [L.dispW * 0.72, 0.048 * S], {
    face: '+z',
    offsetUV: [0, L.dispCenterY + L.dispH * 0.5 + 0.034 * S - L.bodyCenterY],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Articulated Prismatic Dispenser Tray (drawer_tray_pivot) + blueprint rolls
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.dispCenterY, L.dispFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.18 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.16 * S]
  });

  const trayW = L.dispW - L.dispBorder * 2 - 0.018 * S;
  const trayH = 0.088 * S;
  const trayD = 0.14 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(trayW, trayH, trayD, 0.016 * S, trayH * 0.68, 0.008 * S, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('kiosk_dispenser_tray', trayGeo, matTrim));
  trayMesh.position.set(0, -L.dispH * 0.5 + L.dispBorder + trayH * 0.5 + 0.008 * S, -0.025 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const handlePts = [
    [-trayW * 0.24, 0, trayD * 0.5 - 0.022 * S],
    [-trayW * 0.22, 0, trayD * 0.5 + 0.022 * S],
    [trayW * 0.22, 0, trayD * 0.5 + 0.022 * S],
    [trayW * 0.24, 0, trayD * 0.5 - 0.022 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8);
  const handleMesh = makeMesh('kiosk_tray_handle', handleGeo, matFrame);
  handleMesh.position.set(0, -L.dispH * 0.5 + L.dispBorder + trayH * 0.5 + 0.008 * S, -0.025 * S);
  drawerOffset.add(handleMesh);
  handleGeo.dispose();

  // Rolled schematic blueprints seated inside the tray
  const rollLen = trayW * 0.72;
  const rollGeo = makeLatheProfile([
    [0, -rollLen * 0.5], [L.rRoll, -rollLen * 0.5],
    [L.rRoll, rollLen * 0.5], [0, rollLen * 0.5]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rRoll * 1.14, -0.018 * S],
    [L.rRoll * 1.14, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const rollY = -L.dispH * 0.5 + L.dispBorder + trayH * 0.44 + L.rRoll;
  for (const [rIdx, rz] of [[1, -0.048 * S], [2, 0.004 * S]]) {
    const roll = makeMesh(`kiosk_blueprint_roll_${rIdx}`, rollGeo, matPaper);
    roll.rotation.z = Math.PI * 0.5;
    roll.position.set(0, rollY, rz);
    drawerOffset.add(roll);

    const band = makeMesh(`kiosk_blueprint_band_${rIdx}`, capGeo, rIdx === 1 ? matGlow : matTrim, rIdx !== 1);
    band.rotation.z = Math.PI * 0.5;
    band.position.set(0, rollY, rz);
    drawerOffset.add(band);
  }
  rollGeo.dispose();
  capGeo.dispose();

  // 7. Articulated Right-Side Dispense Lever (lever_pivot)
  const leverX = L.bodyW * 0.5 + 0.026 * S;
  const leverY = L.deckY + 0.04 * S;
  const leverZ = L.bodyCenterZ + 0.03 * S;

  const hubGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.026 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const leverHub = makeMesh('kiosk_lever_hub', hubGeo, matTrim);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(L.bodyW * 0.5 - 0.006 * S, leverY, leverZ);
  animGroup.add(leverHub);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'lever_pull',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 58] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.85, 0, 0] });

  makeStrutBetween('kiosk_lever_arm', [0, 0, 0], [0.028 * S, 0.19 * S, 0.04 * S], [0.013 * S, 0.011 * S], matFrame, {
    embedA: 0.012 * S, embedB: 0.012 * S, parent: leverOffset
  });

  const knobGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rKnob * 0.72, -0.024 * S], [L.rKnob, -0.008 * S],
    [L.rKnob, 0.014 * S], [L.rKnob * 0.68, 0.028 * S], [0, 0.030 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('kiosk_lever_knob', knobGeo, matGlow, false));
  leverKnob.position.set(0.028 * S, 0.205 * S, 0.044 * S);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 8. Asymmetric Left-Side Power Conduit & Status Beacon (hero asymmetry)
  const conduitPts = [
    [-L.bodyW * 0.5 + 0.02 * S, L.bodyBotY + L.bodyH * 0.24, L.plateD * 0.6],
    [-L.bodyW * 0.5 - 0.056 * S, L.bodyBotY + L.bodyH * 0.24, L.plateD + 0.06 * S],
    [-L.bodyW * 0.5 - 0.056 * S, L.bodyBotY + L.bodyH * 0.76, L.plateD + 0.06 * S],
    [-L.bodyW * 0.5 + 0.02 * S, L.bodyBotY + L.bodyH * 0.76, L.bodyCenterZ]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rPipe, 18, 10);
  const conduitMesh = markNamedPart(makeMesh('kiosk_power_conduit', conduitGeo, matFrame));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const clampGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.006 * S, 1, 2.4);
  for (const [cIdx, cy] of [[1, L.bodyBotY + L.bodyH * 0.38], [2, L.bodyBotY + L.bodyH * 0.62]]) {
    const cMesh = makeMesh(`kiosk_conduit_clamp_${cIdx}`, clampGeo, matTrim);
    cMesh.position.set(-L.bodyW * 0.5 - 0.044 * S, cy, L.plateD + 0.06 * S);
    animGroup.add(cMesh);
  }
  clampGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.05, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const beaconBase = makeMesh('kiosk_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(-L.bodyW * 0.5 - 0.056 * S, L.bodyBotY + L.bodyH * 0.76 + 0.014 * S, L.plateD + 0.06 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.88, 0.042 * S],
    [L.rBeacon * 0.62, 0.068 * S], [0, 0.074 * S]
  ], 12);
  const beaconLens = markNamedPart(makeMesh('kiosk_beacon_lens', beaconLensGeo, matGlow, false));
  beaconLens.position.set(-L.bodyW * 0.5 - 0.056 * S, L.bodyBotY + L.bodyH * 0.76 + 0.044 * S, L.plateD + 0.06 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 9. Optional Illuminated Overhead Marquee (structure knob: hasTopMarquee)
  if (hasTopMarquee) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `kiosk_marquee_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.marqueeW * 0.34, L.bodyBotY + L.bodyH - 0.02 * S, L.bodyCenterZ],
        [sx * L.marqueeW * 0.34, L.marqueeY - L.marqueeH * 0.42, L.bodyCenterZ + 0.02 * S],
        0.018 * S, matTrim, { embed: 0.016 * S, parent: animGroup }
      );
    }

    const mqGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.018 * S, { segments: 2, smoothness: L.smoothness }));
    const mqMesh = markNamedPart(makeMesh('kiosk_top_marquee', mqGeo, matFrame));
    mqMesh.position.set(0, L.marqueeY, L.bodyCenterZ + 0.02 * S);
    animGroup.add(mqMesh);
    mqGeo.dispose();

    mountSurfaceDecal('kiosk_marquee_sign', mqMesh, matMarqueeDecal, [L.marqueeW - 0.044 * S, L.marqueeH - 0.042 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, rollY + L.rRoll * 0.4, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.23, L.deckY + 0.056 * S, L.bodyFrontZ + 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasTopMarquee ? (L.marqueeY + L.marqueeH * 0.5) : (L.bodyBotY + L.bodyH + 0.02 * S), L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kiosk_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_kiosk_tray',
    type: 'box',
    parentNode: drawerOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}