// Asset: automatic_card_shuffler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Deluxe tabletop automatic card shuffler with twin sloped hoppers, ribbed rubber feed rollers,
// prismatic slide-out output tray, hinged smoked-acrylic dust cover, and backlit OLED counter.

export const meta = {
  id: 'automatic_card_shuffler',
  name: 'Automatic Card Shuffler Machine',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['casino', 'card_game', 'boardgame', 'shuffler', 'tabletop', 'machine', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center dealt-card output tray for shuffled playing card deck or small tabletop token',
    top_stack: 'Top center of hinged acrylic dust cover for stacking dealer button or chip stack',
    slot_1: 'Left angled card hopper tray for loading half-deck',
    slot_2: 'Right angled card hopper tray for loading half-deck'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'casino_mahogany',
      options: ['casino_mahogany', 'velvet_emerald', 'cyber_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
      step: 0.04
    },
    hasCardDecks: {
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
      label: 'Casino Mahogany Shuffler',
      values: { colorway: 'casino_mahogany', accentColor: '', chassisWidth: 0.58, hasCardDecks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Emerald Unit',
      values: { colorway: 'velvet_emerald', accentColor: '', chassisWidth: 0.48, hasCardDecks: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 6-Deck VIP Shuffler',
      values: { colorway: 'casino_mahogany', accentColor: '#FF9E2C', chassisWidth: 0.72, hasCardDecks: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Shuffler',
      values: { colorway: 'cyber_arcade', accentColor: '#00E5FF', chassisWidth: 0.60, hasCardDecks: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Maintenance Tray',
      values: { colorway: 'velvet_emerald', accentColor: '#FF3B6B', chassisWidth: 0.66, hasCardDecks: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'poker_chip_carousel',
    'casino_dealer_shoe',
    'playing_card_deck_box',
    'felt_card_table_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['casino_mahogany', 'velvet_emerald', 'cyber_arcade'], 'casino_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.48, 0.72, 0.58);
  const hasCardDecks = options.hasCardDecks !== undefined ? Boolean(options.hasCardDecks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasCardDecks, openAmount, nightMode, scale: scaleVal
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
    casino_mahogany: {
      body: '#6E3B26',
      trim: '#D4A24C',
      darkMetal: '#323842',
      felt: '#236B48',
      rubber: '#2B2F36',
      cardBack: '#B8323E',
      cardEdge: '#F7F1E3',
      glass: '#A8D8EA',
      led: '#FF9E2C'
    },
    velvet_emerald: {
      body: '#2C4D42',
      trim: '#DFB664',
      darkMetal: '#2A3138',
      felt: '#7A2535',
      rubber: '#262A30',
      cardBack: '#26539C',
      cardEdge: '#FAF4E8',
      glass: '#B8E0D2',
      led: '#3FB950'
    },
    cyber_arcade: {
      body: '#343B4A',
      trim: '#A9B7C9',
      darkMetal: '#1F242E',
      felt: '#283B66',
      rubber: '#23262C',
      cardBack: '#7A2E8E',
      cardEdge: '#EEF5FB',
      glass: '#8FD3F4',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.casino_mahogany;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const W = chassisWidth * S;
  const D = 0.34 * S;
  const footH = 0.022 * S;
  const lowerH = 0.118 * S;
  const baseTopY = footH + lowerH;
  const wingW = W * 0.30;
  const centerW = W - wingW * 2;
  const wingH = 0.118 * S;
  const hopperTiltRad = 0.175;
  const trayW = centerW * 0.88;
  const trayH = lowerH * 0.62;
  const trayD = D * 0.72;
  const traySlideMax = 0.125 * S;
  const rRoller = 0.020 * S;
  const rFoot = 0.028 * S;
  const rBtn = 0.017 * S;
  const rKnob = 0.015 * S;
  const lidHingeY = baseTopY + wingH * 0.90;
  const lidHingeZ = -D * 0.44;
  const lidW = W * 0.96;
  const lidD = D * 0.88;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, W, D, footH, lowerH, baseTopY, wingW, centerW, wingH, hopperTiltRad,
    trayW, trayH, trayD, traySlideMax, rRoller, rFoot, rBtn, rKnob,
    lidHingeY, lidHingeZ, lidW, lidD, smooth, hasCardDecks
  });

  const matBody = makeMat('mat_shuffler_body', colorway === 'casino_mahogany' ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'casino_mahogany' ? 0.70 : 0.48,
    metalness: colorway === 'casino_mahogany' ? 0.03 : 0.10,
    microTexture: true,
    microKind: colorway === 'casino_mahogany' ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_shuffler_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_shuffler_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_shuffler_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_shuffler_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCardEdge = makeMat('mat_shuffler_card_edge', 'secondary_trim', {
    color: pal.cardEdge,
    roughness: 0.46,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_shuffler_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_shuffler_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_shuffler_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#365A78';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTO SHUFFLE', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('02 DECKS · READY', w * 0.5, h * 0.66, w - 36);
    ctx2d.fillStyle = '#FF5C72';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('♠   ♥   ♦   ♣', w * 0.5, h * 0.88, w - 36);
  }, {
    width: 384,
    height: 192,
    transparent: false,
    roughness: 0.20,
    metalness: 0.08,
    emissive: '#1D3A4F',
    emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#1D3A4F',
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matCardBackDecal = makeCanvasDecal('mat_shuffler_card_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.cardBack;
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#F2D08B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 192,
    height: 256,
    transparent: false,
    roughness: 0.42,
    metalness: 0.04
  });

  const matRearPlateDecal = makeCanvasDecal('mat_shuffler_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL DEALER MK-IV', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#C4CDD8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('6V DC · DUAL-DRIVE', w * 0.5, h * 0.74, w - 32);
  }, {
    width: 320,
    height: 128,
    transparent: false,
    roughness: 0.36,
    metalness: 0.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.casino_mahogany;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shuffler_body) matByName.mat_shuffler_body.color.set(p.body);
    if (matByName.mat_shuffler_trim) matByName.mat_shuffler_trim.color.set(p.trim);
    if (matByName.mat_shuffler_dark_metal) matByName.mat_shuffler_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_shuffler_felt) matByName.mat_shuffler_felt.color.set(p.felt);
    if (matByName.mat_shuffler_rubber) matByName.mat_shuffler_rubber.color.set(p.rubber);
    if (matByName.mat_shuffler_glass) matByName.mat_shuffler_glass.color.set(p.glass);
    if (matByName.mat_shuffler_led) {
      matByName.mat_shuffler_led.color.set(lHex);
      setDayEmissive(matByName.mat_shuffler_led, lHex, 0.24);
      setNightEmissive(matByName.mat_shuffler_led, lHex, 1.45);
    }
    if (matByName.mat_shuffler_display) {
      setDayEmissive(matByName.mat_shuffler_display, '#1D3A4F', 0.22);
      setNightEmissive(matByName.mat_shuffler_display, lHex, 0.95);
    }
  });

  // 1. Rubber anti-slip feet & lower stepped plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.80, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shuffler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.W * 0.5 - 0.055 * S), 0, sz * (L.D * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.98, 0.024 * S, L.D * 0.98, 0.008 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('shuffler_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main lower chassis split cleanly around the central recessed output tray bay
  const sidePodW = (L.W - L.trayW - 0.018 * S) * 0.5;
  const sidePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePodW, L.lowerH, L.D, 0.014 * S, 2, L.smooth, 0.97));
  for (const sx of [-1, 1]) {
    const sidePod = markNamedPart(makeMesh(`shuffler_lower_pod_${sx > 0 ? 'l' : 'r'}`, sidePodGeo, matBody));
    sidePod.position.set(sx * (L.trayW * 0.5 + 0.009 * S + sidePodW * 0.5), L.footH + L.lowerH * 0.5, 0);
    animGroup.add(sidePod);
  }
  sidePodGeo.dispose();

  const centerRearBlockD = L.D * 0.28;
  const centerRearGeo = makeRoundedBox(L.trayW + 0.028 * S, L.lowerH, centerRearBlockD, 0.010 * S, 2, L.smooth);
  const centerRearMesh = makeMesh('shuffler_center_rear_wall', centerRearGeo, matBody);
  centerRearMesh.position.set(0, L.footH + L.lowerH * 0.5, -L.D * 0.5 + centerRearBlockD * 0.5);
  animGroup.add(centerRearMesh);
  centerRearGeo.dispose();

  const centerFloorGeo = makeRoundedBox(L.trayW + 0.028 * S, 0.026 * S, L.D * 0.96, 0.006 * S, 1, 2.5);
  const centerFloorMesh = makeMesh('shuffler_center_floor', centerFloorGeo, matDarkMetal);
  centerFloorMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(centerFloorMesh);
  centerFloorGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.008 * S, 0.014 * S, L.D + 0.008 * S, 0.005 * S, 1, 2.8));
  const trimBandRear = makeMesh('shuffler_waist_trim_rear', trimBandGeo, matTrim);
  trimBandRear.position.set(0, L.baseTopY - 0.008 * S, 0);
  animGroup.add(trimBandRear);
  trimBandGeo.dispose();

  // 3. Twin angled card hopper wings (Left & Right) + recessed felt beds & brass rails
  const wingProfile = [
    [0, 0],
    [L.wingW, 0],
    [L.wingW, L.wingH],
    [L.wingW * 0.14, L.wingH * 0.72],
    [0, L.wingH * 0.42]
  ];
  const wingEndWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingProfile, 0.020 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const hopperBedGeo = makeRoundedBox(L.wingW * 0.92, 0.018 * S, L.D * 0.80, 0.005 * S, 1, 2.6);
  const outerWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.wingH + 0.012 * S, L.D * 0.92, 0.006 * S, 2, L.smooth));
  const weightBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.56, 0.014 * S, L.D * 0.24, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingInnerX = sx * (L.centerW * 0.5);
    const wingCenterX = sx * (L.centerW * 0.5 + L.wingW * 0.5);

    for (const sz of [-1, 1]) {
      const wall = makeMesh(`shuffler_hopper_wall_${tag}_${sz > 0 ? 'f' : 'b'}`, wingEndWallGeo, matBody);
      wall.position.set(wingInnerX, L.baseTopY - 0.010 * S, sz * (L.D * 0.5 - 0.020 * S));
      if (sx < 0) wall.rotation.y = Math.PI;
      animGroup.add(wall);
    }

    const outerWall = markNamedPart(makeMesh(`shuffler_hopper_outer_${tag}`, outerWallGeo, matBody));
    outerWall.position.set(sx * (L.W * 0.5 - 0.015 * S), L.baseTopY + L.wingH * 0.5 - 0.006 * S, 0);
    animGroup.add(outerWall);

    const bed = makeMesh(`shuffler_hopper_bed_${tag}`, hopperBedGeo, matFelt);
    bed.position.set(wingCenterX, L.baseTopY + 0.022 * S, 0);
    bed.rotation.z = sx * L.hopperTiltRad;
    animGroup.add(bed);

    const railA = [sx * (L.W * 0.5 - 0.016 * S), L.baseTopY + L.wingH + 0.004 * S, -L.D * 0.38];
    const railB = [sx * (L.W * 0.5 - 0.016 * S), L.baseTopY + L.wingH + 0.004 * S, L.D * 0.38];
    const topRail = makeStrutBetween(`shuffler_hopper_rail_${tag}`, railA, railB, 0.008 * S, matTrim, {
      embed: 0.004 * S,
      parent: animGroup
    });
    topRail.castShadow = true;

    const weightBar = makeMesh(`shuffler_card_weight_${tag}`, weightBarGeo, matTrim);
    weightBar.position.set(
      wingCenterX + sx * 0.006 * S,
      L.baseTopY + (L.hasCardDecks ? 0.072 * S : 0.038 * S),
      0
    );
    weightBar.rotation.z = sx * L.hopperTiltRad;
    animGroup.add(weightBar);
  }
  wingEndWallGeo.dispose();
  hopperBedGeo.dispose();
  outerWallGeo.dispose();
  weightBarGeo.dispose();

  // 4. Twin ribbed rubber feed rollers (rotary pivots centered on Z drive shafts)
  const rollerLen = L.D * 0.72;
  const rollerPts = [[0, -rollerLen * 0.5], [L.rRoller * 0.52, -rollerLen * 0.5]];
  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const y0 = -rollerLen * 0.42 + (i / ribCount) * (rollerLen * 0.84);
    const y1 = y0 + (rollerLen * 0.84) / ribCount;
    const ym = (y0 + y1) * 0.5;
    rollerPts.push([L.rRoller * 0.68, y0]);
    rollerPts.push([L.rRoller, ym - 0.004 * S]);
    rollerPts.push([L.rRoller, ym + 0.004 * S]);
    rollerPts.push([L.rRoller * 0.68, y1]);
  }
  rollerPts.push([L.rRoller * 0.52, rollerLen * 0.5], [0, rollerLen * 0.5]);
  const rollerGeo = makeLatheProfile(rollerPts, 16);
  const shaftGeo = makeLatheProfile([
    [0, -L.D * 0.44],
    [0.0065 * S, -L.D * 0.44],
    [0.0065 * S, L.D * 0.44],
    [0, L.D * 0.44]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rollerPivot = markNamedPart(mountPivotAtLocal(
      `roller_${tag}_pivot`,
      animGroup,
      [sx * (L.centerW * 0.5 + 0.004 * S), L.baseTopY + 0.018 * S, 0],
      {
        role: 'roller_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: sx > 0 ? 96 : -96, spinAxis: 'z' }
      }
    ));
    const rollerMesh = makeMesh(`shuffler_roller_${tag}`, rollerGeo, matRubber);
    rollerMesh.rotation.x = Math.PI * 0.5;
    rollerPivot.add(rollerMesh);

    const shaftMesh = makeMesh(`shuffler_shaft_${tag}`, shaftGeo, matDarkMetal);
    shaftMesh.rotation.x = Math.PI * 0.5;
    rollerPivot.add(shaftMesh);
  }
  rollerGeo.dispose();
  shaftGeo.dispose();

  // 5. Prismatic slide-out front output card tray
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_pivot',
    animGroup,
    [0, L.footH + 0.032 * S, 0.038 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.traySlideMax] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    pos: [0, 0, openAmount * L.traySlideMax * 0.85]
  });

  const trayBoxGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' });
  const trayBoxMesh = markNamedPart(makeMesh('shuffler_output_tray', trayBoxGeo, matDarkMetal));
  trayBoxMesh.position.set(0, L.trayH * 0.5, 0);
  drawerOffset.add(trayBoxMesh);
  trayBoxGeo.dispose();

  const trayFeltGeo = makeRoundedBox(L.trayW - 0.034 * S, 0.008 * S, L.trayD - 0.034 * S, 0.002 * S, 1, 2.2);
  const trayFeltMesh = makeMesh('shuffler_tray_felt', trayFeltGeo, matFelt);
  trayFeltMesh.position.set(0, L.trayH * 0.24, 0);
  drawerOffset.add(trayFeltMesh);
  trayFeltGeo.dispose();

  const trayFrontFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.006 * S, L.trayH + 0.006 * S, 0.018 * S, 0.006 * S, 2, L.smooth));
  const trayFrontFace = makeMesh('shuffler_tray_front', trayFrontFaceGeo, matBody);
  trayFrontFace.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.006 * S);
  drawerOffset.add(trayFrontFace);
  trayFrontFaceGeo.dispose();

  const pullHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.44, 0.016 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const pullHandle = makeMesh('shuffler_tray_handle', pullHandleGeo, matTrim);
  pullHandle.position.set(0, L.trayH * 0.54, L.trayD * 0.5 + 0.020 * S);
  drawerOffset.add(pullHandle);
  pullHandleGeo.dispose();

  // 6. Optional Playing Card Decks (Structure knob: hasCardDecks)
  if (L.hasCardDecks) {
    const cardW = L.wingW * 0.68;
    const cardD = L.D * 0.56;
    const hopperDeckH = 0.038 * S;
    const hopperDeckGeo = makeRoundedBox(cardW, hopperDeckH, cardD, 0.003 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const deckMesh = markNamedPart(makeMesh(`shuffler_deck_${tag}`, hopperDeckGeo, matCardEdge));
      deckMesh.position.set(sx * (L.centerW * 0.5 + L.wingW * 0.5), L.baseTopY + 0.048 * S, 0);
      deckMesh.rotation.z = sx * L.hopperTiltRad;
      animGroup.add(deckMesh);

      mountSurfaceDecal(`shuffler_deck_back_${tag}`, deckMesh, matCardBackDecal, [cardW * 0.92, cardD * 0.92], {
        face: '+y',
        surfaceOffset: 0.0025 * S,
        parent: animGroup
      });
    }
    hopperDeckGeo.dispose();

    const centerDeckW = L.trayW * 0.68;
    const centerDeckH = 0.034 * S;
    const centerDeckD = L.trayD * 0.66;
    const centerDeckGeo = makeRoundedBox(centerDeckW, centerDeckH, centerDeckD, 0.003 * S, 1, 2.4);
    const centerDeck = markNamedPart(makeMesh('shuffler_deck_dealt', centerDeckGeo, matCardEdge));
    centerDeck.position.set(0, L.trayH * 0.28 + centerDeckH * 0.5, 0);
    drawerOffset.add(centerDeck);
    centerDeckGeo.dispose();

    mountSurfaceDecal('shuffler_deck_dealt_top', centerDeck, matCardBackDecal, [centerDeckW * 0.90, centerDeckD * 0.90], {
      face: '+y',
      surfaceOffset: 0.0025 * S,
      parent: drawerOffset
    });

    const riffleCardGeo = makeRoundedBox(cardW * 0.78, 0.004 * S, cardD * 0.88, 0.001 * S, 1, 2.2);
    for (const [idx, sx, ry] of [[1, -1, 0.24], [2, 1, -0.22]]) {
      const card = makeMesh(`shuffler_riffle_card_${idx}`, riffleCardGeo, matCardEdge);
      card.position.set(sx * (L.centerW * 0.26), L.baseTopY + 0.012 * S + idx * 0.006 * S, 0);
      card.rotation.z = ry;
      animGroup.add(card);
    }
    riffleCardGeo.dispose();
  }

  // 7. Front control panel: Left OLED display + Right toggle lever & glowing start button
  const dispW = sidePodW * 0.74;
  const dispH = L.lowerH * 0.56;
  const dispFrameGeo = makeRecessedPanel(dispW, dispH, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, { face: '+z' });
  const dispFrame = markNamedPart(makeMesh('shuffler_display_bezel', dispFrameGeo, matDarkMetal));
  dispFrame.position.set(-(L.trayW * 0.5 + 0.009 * S + sidePodW * 0.5), L.footH + L.lowerH * 0.52, L.D * 0.5 + 0.003 * S);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  mountSurfaceDecal('shuffler_display_screen', dispFrame, matDisplayDecal, [dispW - 0.022 * S, dispH - 0.022 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.009 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const rightCenterX = L.trayW * 0.5 + 0.009 * S + sidePodW * 0.5;
  const ledStripGeo = makeRoundedBox(sidePodW * 0.68, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('shuffler_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(rightCenterX, L.footH + L.lowerH * 0.80, L.D * 0.5 + 0.002 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const btnHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.18, 0],
    [L.rBtn * 1.18, 0.014 * S],
    [L.rBtn * 0.92, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const btnHousing = makeMesh('shuffler_start_bezel', btnHousingGeo, matTrim);
  btnHousing.rotation.x = Math.PI * 0.5;
  btnHousing.position.set(rightCenterX - sidePodW * 0.20, L.footH + L.lowerH * 0.44, L.D * 0.5 - 0.002 * S);
  animGroup.add(btnHousing);
  btnHousingGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 0.84, 0],
    [L.rBtn * 0.84, 0.018 * S],
    [L.rBtn * 0.68, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  const btnCap = makeMesh('shuffler_start_btn', btnCapGeo, matLed, false);
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(rightCenterX - sidePodW * 0.20, L.footH + L.lowerH * 0.44, L.D * 0.5 + 0.002 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const leverBase = makeMesh('shuffler_lever_plate', leverBaseGeo, matDarkMetal);
  leverBase.position.set(rightCenterX + sidePodW * 0.20, L.footH + L.lowerH * 0.44, L.D * 0.5 + 0.002 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [rightCenterX + sidePodW * 0.20, L.footH + L.lowerH * 0.44, L.D * 0.5 + 0.006 * S],
    {
      role: 'toggle_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 28] }
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.32 : 0.26, 0, 0] });
  makeStrutBetween('shuffler_lever_stem', [0, 0, -0.004 * S], [0, 0, 0.034 * S], 0.0055 * S, matTrim, {
    embed: 0.003 * S,
    parent: leverOffset
  });
  const leverKnob = makeMesh('shuffler_lever_knob', new THREE.SphereGeometry(L.rKnob, 12, 10), matLed, false);
  leverKnob.position.set(0, 0, 0.036 * S);
  leverOffset.add(leverKnob);

  // 8. Rear service detail (back-3/4 richness: cooling vent, battery hatch, DC jack, spec plate)
  const rearVentGeo = makeRecessedPanel(L.W * 0.26, L.lowerH * 0.56, 0.018 * S, 0.009 * S, 0.010 * S, 0.003 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('shuffler_rear_vent', rearVentGeo, matDarkMetal));
  rearVent.position.set(-L.W * 0.28, L.footH + L.lowerH * 0.52, -L.D * 0.5 - 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(L.W * 0.22, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`shuffler_vent_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(-L.W * 0.28, L.footH + L.lowerH * (0.36 + i * 0.105), -L.D * 0.5 - 0.005 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const batteryDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.24, L.lowerH * 0.58, 0.014 * S, 0.005 * S, 1, 2.8));
  const batteryDoor = makeMesh('shuffler_battery_hatch', batteryDoorGeo, matDarkMetal);
  batteryDoor.position.set(L.W * 0.28, L.footH + L.lowerH * 0.52, -L.D * 0.5 - 0.004 * S);
  animGroup.add(batteryDoor);
  batteryDoorGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`shuffler_hatch_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matTrim);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(L.W * 0.28 + sx * (L.W * 0.085), L.footH + L.lowerH * 0.52, -L.D * 0.5 - 0.011 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  mountSurfaceDecal('shuffler_rear_spec_plate', centerRearMesh, matRearPlateDecal, [L.trayW * 0.84, L.lowerH * 0.44], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Hinged Smoked-Acrylic Top Dust Cover (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.044 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`shuffler_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.34), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const frameRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6));
  const frameRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, L.lidD - 0.024 * S, 0.005 * S, 1, 2.6));

  const lidRearRail = makeMesh('shuffler_lid_rail_b', frameRailZGeo, matTrim);
  lidRearRail.position.set(0, 0.008 * S, 0.010 * S);
  lidOffset.add(lidRearRail);

  const lidFrontRail = makeMesh('shuffler_lid_rail_f', frameRailZGeo, matTrim);
  lidFrontRail.position.set(0, 0.008 * S, L.lidD - 0.010 * S);
  lidOffset.add(lidFrontRail);

  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`shuffler_lid_rail_${sx > 0 ? 'l' : 'r'}`, frameRailXGeo, matTrim);
    sideRail.position.set(sx * (L.lidW * 0.5 - 0.010 * S), 0.008 * S, L.lidD * 0.5);
    lidOffset.add(sideRail);
  }
  frameRailZGeo.dispose();
  frameRailXGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.lidW - 0.032 * S, 0.009 * S, L.lidD - 0.032 * S, 0.003 * S, 1, 2.2);
  const lidGlass = markNamedPart(makeMesh('shuffler_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, 0.010 * S, L.lidD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const lidTab = makeMesh('shuffler_lid_lift_tab', lidTabGeo, matTrim);
  lidTab.position.set(0, 0.008 * S, L.lidD + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 10. Strongly-bound sockets & analytical collider
  addSocket('interior_socket', drawerOffset, [0, L.trayH * 0.34, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.016 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.centerW * 0.5 + L.wingW * 0.5, L.baseTopY + 0.042 * S, 0], [0, 0, L.hopperTiltRad], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-(L.centerW * 0.5 + L.wingW * 0.5), L.baseTopY + 0.042 * S, 0], [0, 0, -L.hopperTiltRad], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shuffler_body',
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