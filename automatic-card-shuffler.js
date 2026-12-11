// Asset: automatic_card_shuffler | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Tabletop motorized dual-hopper automatic card shuffler with rear-hinged acrylic cover,
// prismatic pull-out collection tray, counter-rotating rubber feed rollers, and optional decks.

export const meta = {
  id: 'automatic_card_shuffler',
  name: 'Automatic Card Shuffler',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tabletop_gadget', 'customizable_colorway'],
  sceneTags: ['card', 'shuffler', 'casino', 'boardgame', 'tabletop', 'minigame', 'prop', 'gadget'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pull-out front collection tray for shuffled card decks or chips',
    slot_1: 'Left angled input hopper for loading an unshuffled half-deck',
    slot_2: 'Right angled input hopper for loading an unshuffled half-deck',
    top_stack: 'Top center of the hinged acrylic dust cover for stacking chips or markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_walnut',
      options: ['vegas_walnut', 'matte_obsidian', 'emerald_parlor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shufflerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.38,
      max: 0.52,
      step: 0.02
    },
    hasLoadedDecks: {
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
      label: 'Vegas Walnut Shuffler',
      values: { colorway: 'vegas_walnut', accentColor: '', shufflerWidth: 0.44, hasLoadedDecks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Obsidian',
      values: { colorway: 'matte_obsidian', accentColor: '', shufflerWidth: 0.38, hasLoadedDecks: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Emerald Parlor',
      values: { colorway: 'emerald_parlor', accentColor: '', shufflerWidth: 0.52, hasLoadedDecks: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Casino Night Mode',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', shufflerWidth: 0.46, hasLoadedDecks: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Parlor Unit',
      values: { colorway: 'emerald_parlor', accentColor: '#FF9E2C', shufflerWidth: 0.48, hasLoadedDecks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'poker_chip_carousel',
    'casino_dealer_shoe',
    'felt_card_table',
    'brass_bell_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeCogPoints, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_walnut', 'matte_obsidian', 'emerald_parlor'], 'vegas_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shufflerWidth = clamp(options.shufflerWidth, 0.38, 0.52, 0.44);
  const hasLoadedDecks = options.hasLoadedDecks !== undefined ? Boolean(options.hasLoadedDecks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shufflerWidth, hasLoadedDecks, openAmount, nightMode, scale: scaleVal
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
    vegas_walnut: {
      body: '#7A4B2A',
      trim: '#D4A24C',
      darkMetal: '#343A44',
      felt: '#1F6B46',
      cardBack: '#B82D3B',
      led: '#FF9E2C'
    },
    matte_obsidian: {
      body: '#2C313A',
      trim: '#B8C4D0',
      darkMetal: '#1F232A',
      felt: '#26466D',
      cardBack: '#2F6FD6',
      led: '#00E5FF'
    },
    emerald_parlor: {
      body: '#285741',
      trim: '#E0B24C',
      darkMetal: '#2B3330',
      felt: '#8E2532',
      cardBack: '#2E6F40',
      led: '#4DFF88'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalW = shufflerWidth * S;
  const bodyD = 0.23 * S;
  const footH = 0.016 * S;
  const plinthH = 0.038 * S;
  const centerW = totalW * 0.42;
  const wingW = (totalW - centerW) * 0.5;
  const centerH = 0.148 * S;
  const baseTopY = footH + plinthH + centerH;
  const hopperTiltRad = 0.34;
  const hopperBaseY = footH + plinthH + 0.068 * S;
  const hopperDeckThick = 0.016 * S;
  const hopperWallH = 0.064 * S;
  const trayW = centerW * 0.78;
  const trayH = 0.088 * S;
  const trayD = bodyD * 0.72;
  const trayY = footH + plinthH + 0.014 * S;
  const trayRestZ = bodyD * 0.14;
  const traySlideMax = 0.115 * S;
  const trayFloorThick = 0.012 * S;
  const rRoller = 0.022 * S;
  const rollerLen = bodyD * 0.64;
  const rollerX = centerW * 0.34;
  const rollerY = footH + plinthH + centerH * 0.64;
  const lidW = centerW * 0.92;
  const lidD = bodyD * 0.84;
  const lidH = 0.026 * S;
  const lidHingeY = baseTopY + 0.004 * S;
  const lidHingeZ = -lidD * 0.5 + 0.004 * S;
  const rFoot = 0.022 * S;
  const rRivet = 0.0065 * S;
  const rButton = 0.018 * S;
  const rCogOuter = 0.024 * S;
  const rCogInner = 0.017 * S;

  const L = strictLayout({
    S, totalW, bodyD, footH, plinthH, centerW, wingW, centerH, baseTopY,
    hopperTiltRad, hopperBaseY, hopperDeckThick, hopperWallH,
    trayW, trayH, trayD, trayY, trayRestZ, traySlideMax, trayFloorThick,
    rRoller, rollerLen, rollerX, rollerY,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    rFoot, rRivet, rButton, rCogOuter, rCogInner,
    hasLoadedDecks
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const matBody = makeMat('mat_shuffler_body', 'wood_natural', {
    color: pal.body,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: colorway === 'matte_obsidian' ? 'panel_lines' : 'wood'
  });
  const matTrim = makeMat('mat_shuffler_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_shuffler_dark_metal', 'secondary_trim', {
    color: pal.darkMetal,
    roughness: 0.46,
    metalness: 0.40,
    hdrMetalness: 0.76
  });
  const matRubber = makeMat('mat_shuffler_rubber', 'secondary_trim', {
    color: '#25282E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFelt = makeMat('mat_shuffler_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.86,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matCardEdge = makeMat('mat_card_edge', 'primary_surface', {
    color: '#F5EFE2',
    roughness: 0.56,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_shuffler_acrylic', 'glass_clear', {
    color: '#CBE8F6',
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
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_walnut;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shuffler_body) matByName.mat_shuffler_body.color.set(p.body);
    if (matByName.mat_shuffler_trim) matByName.mat_shuffler_trim.color.set(p.trim);
    if (matByName.mat_shuffler_dark_metal) matByName.mat_shuffler_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_shuffler_felt) matByName.mat_shuffler_felt.color.set(p.felt);
    if (matByName.mat_shuffler_led) {
      matByName.mat_shuffler_led.color.set(lHex);
      setDayEmissive(matByName.mat_shuffler_led, lHex, 0.22);
      setNightEmissive(matByName.mat_shuffler_led, lHex, 1.35);
    }
  });

  // 1. Rubber Non-Slip Feet (4 corners)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.94, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH],
    [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shuffler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.totalW * 0.42), 0, sz * (L.bodyD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Plinth & Brass Waist Band
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.totalW * 0.96, L.plinthH, L.bodyD, 0.012 * S, 2, smoothVal, 0.96
  ));
  const plinthMesh = markNamedPart(makeMesh('shuffler_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.totalW * 0.98, 0.010 * S, L.bodyD + 0.008 * S, 0.004 * S, 1, 2.4
  ));
  const waistTrim = makeMesh('shuffler_waist_trim', waistTrimGeo, matTrim);
  waistTrim.position.set(0, L.footH + L.plinthH - 0.002 * S, 0);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // 3. Central Recessed Shuffling Tower (True Hollow Front Bay for Pull-Out Tray)
  const centerBodyGeo = makeRecessedPanel(
    L.centerW, L.centerH, L.bodyD * 0.94,
    0.022 * S, L.bodyD * 0.66, 0.010 * S,
    { upAxis: '+z' }
  );
  const centerBody = markNamedPart(makeMesh('shuffler_center_body', centerBodyGeo, matBody));
  centerBody.position.set(0, L.footH + L.plinthH + L.centerH * 0.5 - 0.004 * S, -0.004 * S);
  animGroup.add(centerBody);
  centerBodyGeo.dispose();

  // Felt Floor inside Central Chamber
  const chamberFeltGeo = makeRoundedBox(L.centerW - 0.052 * S, 0.008 * S, L.bodyD * 0.62, 0.003 * S, 1, 2.4);
  const chamberFelt = makeMesh('shuffler_chamber_felt', chamberFeltGeo, matFelt);
  chamberFelt.position.set(0, L.footH + L.plinthH + 0.008 * S, 0.012 * S);
  animGroup.add(chamberFelt);
  chamberFeltGeo.dispose();

  // Top Rim Trim Collar around Central Viewing Opening
  const topRimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.centerW + 0.012 * S, 0.014 * S, L.bodyD * 0.96,
    0.018 * S, 0.012 * S, 0.004 * S,
    { upAxis: '+y' }
  ));
  const topRim = makeMesh('shuffler_top_rim', topRimGeo, matTrim);
  topRim.position.set(0, L.baseTopY - 0.004 * S, -0.004 * S);
  animGroup.add(topRim);
  topRimGeo.dispose();

  // 4. Twin Angled Input Hoppers (Left & Right Wings)
  const hopperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.wingW + 0.026 * S, L.hopperDeckThick, L.bodyD * 0.86, 0.007 * S, 2, smoothVal
  ));
  const cheekPts = [
    [-L.wingW * 0.52, -0.008 * S],
    [L.wingW * 0.52, -0.008 * S],
    [L.wingW * 0.52, L.hopperWallH],
    [L.wingW * 0.14, L.hopperWallH * 0.92],
    [-L.wingW * 0.52, L.hopperWallH * 0.54]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cheekPts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const pusherGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.wingW * 0.56, 0.009 * S, 0.044 * S, 0.003 * S, 1, 2.4
  ));
  const outerStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.016 * S, L.hopperWallH * 0.72, L.bodyD * 0.82, 0.005 * S, 1, 2.4
  ));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hopperGroup = markNamedPart(new THREE.Group());
    hopperGroup.name = `hopper_wing_${sideTag}`;
    hopperGroup.position.set(sx * (L.centerW * 0.5 + L.wingW * 0.42), L.hopperBaseY, -0.004 * S);
    hopperGroup.rotation.z = sx * L.hopperTiltRad;
    animGroup.add(hopperGroup);

    const deck = makeMesh(`hopper_deck_${sideTag}`, hopperDeckGeo, matBody);
    hopperGroup.add(deck);

    // Front & Back Sculpted Cheek Guards
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`hopper_cheek_${sideTag}_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matBody);
      cheek.scale.x = sx > 0 ? 1 : -1;
      cheek.position.set(0, L.hopperDeckThick * 0.5, sz * (L.bodyD * 0.40));
      hopperGroup.add(cheek);
    }

    // Outer End-Stop Lip
    const outerStop = makeMesh(`hopper_stop_${sideTag}`, outerStopGeo, matTrim);
    outerStop.position.set(sx * (L.wingW * 0.50), L.hopperWallH * 0.34, 0);
    hopperGroup.add(outerStop);

    // Under-Wing Support Strut into Plinth
    const pWingOuter = [sx * (L.centerW * 0.5 + L.wingW * 0.78), L.hopperBaseY + 0.022 * S, 0];
    const pPlinthAnchor = [sx * (L.totalW * 0.42), L.footH + L.plinthH, 0];
    makeStrutBetween(`hopper_strut_${sideTag}`, pWingOuter, pPlinthAnchor, [0.014 * S, 0.016 * S], matDarkMetal, {
      embed: 0.014 * S, radialSeg: 10, parent: animGroup
    });

    // Brass Card-Weight Retainer Arm
    const pusher = makeMesh(`hopper_pusher_${sideTag}`, pusherGeo, matTrim);
    pusher.position.set(sx * 0.006 * S, L.hopperDeckThick * 0.5 + (L.hasLoadedDecks ? 0.044 * S : 0.012 * S), 0);
    hopperGroup.add(pusher);
  }
  hopperDeckGeo.dispose();
  cheekGeo.dispose();
  pusherGeo.dispose();
  outerStopGeo.dispose();

  // 5. Counter-Rotating Ribbed Rubber Feed Rollers (Kinetic Rotary Pivots)
  const rollerGeo = makeLatheProfile([
    [0, -L.rollerLen * 0.5],
    [L.rRoller * 0.78, -L.rollerLen * 0.5],
    [L.rRoller, -L.rollerLen * 0.44],
    [L.rRoller * 0.86, -L.rollerLen * 0.24],
    [L.rRoller, -L.rollerLen * 0.14],
    [L.rRoller, L.rollerLen * 0.14],
    [L.rRoller * 0.86, L.rollerLen * 0.24],
    [L.rRoller, L.rollerLen * 0.44],
    [L.rRoller * 0.78, L.rollerLen * 0.5],
    [0, L.rollerLen * 0.5]
  ], 16);
  rollerGeo.rotateX(Math.PI * 0.5);

  const axleGeo = makeLatheProfile([
    [0, -L.bodyD * 0.46],
    [0.0065 * S, -L.bodyD * 0.46],
    [0.0065 * S, L.bodyD * 0.46],
    [0, L.bodyD * 0.46]
  ], 10);
  axleGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rPivot = markNamedPart(mountPivotAtLocal(`roller_${tag}_pivot`, animGroup, [sx * L.rollerX, L.rollerY, -0.004 * S], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: sx > 0 ? 45 : -45, spinAxis: 'z' }
    }));
    const rMesh = makeMesh(`roller_drum_${tag}`, rollerGeo, matRubber);
    rPivot.add(rMesh);
    const aMesh = makeMesh(`roller_axle_${tag}`, axleGeo, matTrim);
    rPivot.add(aMesh);
  }
  rollerGeo.dispose();
  axleGeo.dispose();

  // 6. Side Drive Gear Accent (Hero Asymmetry on Left Flank)
  const cogPts = makeCogPoints(12, L.rCogOuter, L.rCogInner, 0.52);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.010 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 }));
  const gearHub = makeMesh('shuffler_side_gear_1', cogGeo, matTrim);
  gearHub.position.set(L.centerW * 0.5 + 0.005 * S, L.footH + L.plinthH + 0.032 * S, 0.036 * S);
  animGroup.add(gearHub);

  const gearSmall = makeMesh('shuffler_side_gear_2', cogGeo, matDarkMetal);
  gearSmall.scale.set(1, 0.72, 0.72);
  gearSmall.position.set(L.centerW * 0.5 + 0.005 * S, L.footH + L.plinthH + 0.032 * S, -0.004 * S);
  gearSmall.rotation.x = 0.25;
  animGroup.add(gearSmall);
  cogGeo.dispose();

  // 7. Front Control Console: Illuminated Push Button + OLED Status Display
  const btnHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 1.25, 0],
    [L.rButton * 1.18, 0.012 * S],
    [L.rButton * 0.98, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  btnHousingGeo.rotateX(Math.PI * 0.5);
  const btnHousing = markNamedPart(makeMesh('shuffle_button_bezel', btnHousingGeo, matTrim));
  btnHousing.position.set(L.totalW * 0.34, L.footH + L.plinthH * 0.52, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(btnHousing);
  btnHousingGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 0.88, 0],
    [L.rButton * 0.86, 0.014 * S],
    [L.rButton * 0.62, 0.020 * S],
    [0, 0.021 * S]
  ], 16);
  btnCapGeo.rotateX(Math.PI * 0.5);
  const btnCap = markNamedPart(makeMesh('shuffle_button_cap', btnCapGeo, matLed, false));
  btnCap.position.set(L.totalW * 0.34, L.footH + L.plinthH * 0.52, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // Digital Display Screen Decal (Left Front Plinth)
  const matDisplayDecal = makeCanvasDecal('mat_shuffler_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AUTO SHUFFLE', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('2-DECK  READY', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256,
    height: 112,
    roughness: 0.16,
    metalness: 0.10,
    transparent: false,
    dayEmissive: '#38BDF8',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#38BDF8',
    nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('shuffler_front_display', plinthMesh, matDisplayDecal, [0.095 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-L.totalW * 0.31, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Back-3/4 Polish: Rear Battery Hatch, Vent Louvers, DC Jack & Serial Plate
  const rearHatchGeo = makeRecessedPanel(
    L.centerW * 0.80, L.centerH * 0.56, 0.016 * S,
    0.012 * S, 0.008 * S, 0.004 * S,
    { upAxis: '-z' }
  );
  const rearHatch = markNamedPart(makeMesh('shuffler_rear_hatch', rearHatchGeo, matDarkMetal));
  rearHatch.position.set(0, L.footH + L.plinthH + L.centerH * 0.44, -L.bodyD * 0.47 - 0.004 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`rear_thumb_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matTrim);
    screw.position.set(sx * (L.centerW * 0.28), L.footH + L.plinthH + L.centerH * 0.62, -L.bodyD * 0.47 - 0.012 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const dcJackGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.006 * S, 0.010 * S], [0, 0.006 * S]
  ], 12);
  dcJackGeo.rotateX(-Math.PI * 0.5);
  const dcJack = makeMesh('shuffler_dc_port', dcJackGeo, matTrim);
  dcJack.position.set(-L.totalW * 0.34, L.footH + L.plinthH * 0.52, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_shuffler_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL CS-200', w * 0.5, h * 0.46, w - 24);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('6V DC  4xAA', w * 0.5, h * 0.78, w - 24);
  }, { width: 192, height: 84, roughness: 0.36, metalness: 0.42 });
  mountSurfaceDecal('shuffler_serial_plate', plinthMesh, matRearPlate, [0.088 * S, 0.026 * S], {
    face: '-z',
    offsetUV: [L.totalW * 0.28, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Prismatic Pull-Out Collection Tray (drawer_tray_pivot)
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.trayRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', [0, 0, 0], [0, 0, openAmount * L.traySlideMax]);

  const trayFloorGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.trayW, L.trayFloorThick, L.trayD, 0.004 * S, 1, 2.4
  ));
  const trayFloor = markNamedPart(makeMesh('card_tray_floor', trayFloorGeo, matDarkMetal));
  trayFloor.position.set(0, L.trayFloorThick * 0.5, 0);
  trayOffset.add(trayFloor);
  trayFloorGeo.dispose();

  const trayFeltGeo = makeRoundedBox(L.trayW - 0.016 * S, 0.004 * S, L.trayD - 0.016 * S, 0.002 * S, 1, 2.4);
  const trayFelt = makeMesh('card_tray_felt', trayFeltGeo, matFelt);
  trayFelt.position.set(0, L.trayFloorThick + 0.002 * S, 0);
  trayOffset.add(trayFelt);
  trayFeltGeo.dispose();

  const trayWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.010 * S, L.trayH * 0.76, L.trayD, 0.003 * S, 1, 2.4
  ));
  for (const sx of [-1, 1]) {
    const tw = makeMesh(`card_tray_wall_${sx > 0 ? 'l' : 'r'}`, trayWallGeo, matDarkMetal);
    tw.position.set(sx * (L.trayW * 0.5 - 0.005 * S), L.trayH * 0.38 + 0.004 * S, 0);
    trayOffset.add(tw);
  }
  trayWallGeo.dispose();

  const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.trayW + 0.008 * S, L.trayH * 0.88, 0.014 * S, 0.005 * S, 2, smoothVal
  ));
  const trayFront = markNamedPart(makeMesh('card_tray_front', trayFrontGeo, matBody));
  trayFront.position.set(0, L.trayH * 0.44, L.trayD * 0.5 + 0.002 * S);
  trayOffset.add(trayFront);
  trayFrontGeo.dispose();

  const pullHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.trayW * 0.46, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4
  ));
  const pullHandle = makeMesh('card_tray_handle', pullHandleGeo, matTrim);
  pullHandle.position.set(0, L.trayH * 0.52, L.trayD * 0.5 + 0.016 * S);
  trayOffset.add(pullHandle);
  pullHandleGeo.dispose();

  // 10. Optional Loaded Playing Card Decks (Structure Knob: hasLoadedDecks)
  if (L.hasLoadedDecks) {
    const matCardBack = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F8F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.cardBack;
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#F2D078';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#F2D078';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.28);
      ctx2d.lineTo(w * 0.72, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.72);
      ctx2d.lineTo(w * 0.28, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 192, roughness: 0.42, metalness: 0.04 });

    const hopperDeckStackGeo = makeRoundedBox(L.wingW * 0.72, 0.034 * S, L.bodyD * 0.58, 0.003 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const stack = markNamedPart(makeMesh(`hopper_card_stack_${sideTag}`, hopperDeckStackGeo, matCardEdge));
      const hostGroup = animGroup.getObjectByName(`hopper_wing_${sideTag}`);
      stack.position.set(sx * 0.004 * S, L.hopperDeckThick * 0.5 + 0.017 * S, 0);
      if (hostGroup) {
        hostGroup.add(stack);
        mountSurfaceDecal(`hopper_card_top_${sideTag}`, stack, matCardBack, [L.wingW * 0.66, L.bodyD * 0.52], {
          face: '+y',
          surfaceOffset: 0.003 * S,
          parent: hostGroup
        });
      }
    }
    hopperDeckStackGeo.dispose();

    // Shuffled Deck inside Pull-Out Front Tray
    const shuffledDeckGeo = makeRoundedBox(L.trayW * 0.76, 0.036 * S, L.trayD * 0.74, 0.003 * S, 1, 2.6);
    const shuffledDeck = markNamedPart(makeMesh('shuffled_card_deck', shuffledDeckGeo, matCardEdge));
    shuffledDeck.position.set(0, L.trayFloorThick + 0.004 * S + 0.018 * S, 0);
    trayOffset.add(shuffledDeck);
    shuffledDeckGeo.dispose();

    mountSurfaceDecal('shuffled_deck_top_card', shuffledDeck, matCardBack, [L.trayW * 0.70, L.trayD * 0.68], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: trayOffset
    });

    // Mid-Shuffle Interleaving Cards emerging from Feed Rollers
    const feedCardGeo = makeRoundedBox(0.064 * S, 0.003 * S, L.bodyD * 0.54, 0.001 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const fc = makeMesh(`mid_shuffle_card_${sx > 0 ? 'l' : 'r'}`, feedCardGeo, matCardEdge);
      fc.position.set(sx * (L.rollerX * 0.55), L.rollerY - 0.018 * S, -0.004 * S);
      fc.rotation.z = sx * 0.36;
      animGroup.add(fc);
    }
    feedCardGeo.dispose();
  }

  // 11. Rear-Hinged Translucent Acrylic Dust Cover (lid_pivot at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  // Brass Hinge Knuckles along Rear Axis
  const hingeGeo = makeLatheProfile([
    [0, -0.018 * S], [0.008 * S, -0.018 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    knuckle.position.set(sx * (L.lidW * 0.32), 0, 0);
    lidPivot.add(knuckle);
  }
  hingeGeo.dispose();

  // Acrylic Cover Dome & Brass Perimeter Bezel Frame
  const lidFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.lidW, L.lidH * 0.65, L.lidD,
    0.016 * S, L.lidH * 0.55, 0.004 * S,
    { upAxis: '+y' }
  ));
  const lidFrame = markNamedPart(makeMesh('shuffler_lid_frame', lidFrameGeo, matTrim));
  lidFrame.position.set(0, L.lidH * 0.32, L.lidD * 0.5 - 0.004 * S);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(
    L.lidW - 0.022 * S, L.lidH * 0.56, L.lidD - 0.022 * S, 0.006 * S, 2, 2.2
  );
  const lidGlass = markNamedPart(makeMesh('shuffler_lid_acrylic', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, L.lidH * 0.42, L.lidD * 0.5 - 0.004 * S);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const lidTab = makeMesh('shuffler_lid_lift_tab', lidTabGeo, matTrim);
  lidTab.position.set(0, L.lidH * 0.24, L.lidD + 0.004 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  // 12. Sockets & Analytical Colliders
  addSocket('interior_socket', trayOffset, [0, L.trayFloorThick + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.centerW * 0.5 + L.wingW * 0.42, L.hopperBaseY + 0.024 * S, -0.004 * S], [0, 0, L.hopperTiltRad], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-(L.centerW * 0.5 + L.wingW * 0.42), L.hopperBaseY + 0.024 * S, -0.004 * S], [0, 0, -L.hopperTiltRad], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH * 0.72, L.lidD * 0.5 - 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, centerBody], {
    name: 'col_shuffler_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trayFloor, trayFront], {
    name: 'col_shuffler_tray',
    type: 'box',
    parentNode: trayOffset,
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