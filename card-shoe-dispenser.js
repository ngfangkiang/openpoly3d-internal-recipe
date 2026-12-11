// Asset: card_shoe_dispenser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Tabletop casino card dealing shoe with hinged smoked-acrylic lid, sliding weighted brass roller,
// sloped card bay, protruding Ace card decal, and optional side discard tray.

export const meta = {
  id: 'card_shoe_dispenser',
  name: 'Card Shoe Dispenser',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'card_dispenser', 'customizable_colorway'],
  sceneTags: ['casino', 'cards', 'blackjack', 'baccarat', 'tabletop', 'dispenser', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow card bay for loading playing card decks or tokens',
    top_stack: 'Top center of hinged lid for stacking dealer chips or marker pucks',
    slot_1: 'Front angled dealing slot exit where individual playing cards emerge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vegas_walnut',
      options: ['vegas_walnut', 'obsidian_vip', 'emerald_lounge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shoeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasCardDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDiscardTray: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut 6-Deck Shoe',
      values: { colorway: 'vegas_walnut', accentColor: '', shoeLength: 0.44, hasCardDeck: true, hasDiscardTray: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 4-Deck Shoe',
      values: { colorway: 'obsidian_vip', accentColor: '', shoeLength: 0.34, hasCardDeck: false, hasDiscardTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand 8-Deck VIP Suite',
      values: { colorway: 'emerald_lounge', accentColor: '', shoeLength: 0.56, hasCardDeck: true, hasDiscardTray: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'High-Roller Night Table',
      values: { colorway: 'obsidian_vip', accentColor: '#00E5FF', shoeLength: 0.46, hasCardDeck: true, hasDiscardTray: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Reload Tray Edition',
      values: { colorway: 'vegas_walnut', accentColor: '#FF9E2C', shoeLength: 0.40, hasCardDeck: false, hasDiscardTray: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'poker_chip_stack',
    'dealer_button_puck',
    'blackjack_betting_mat',
    'acrylic_discard_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vegas_walnut', 'obsidian_vip', 'emerald_lounge'], 'vegas_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shoeLength = clamp(options.shoeLength, 0.34, 0.56, 0.44);
  const hasCardDeck = options.hasCardDeck !== undefined ? Boolean(options.hasCardDeck) : true;
  const hasDiscardTray = options.hasDiscardTray !== undefined ? Boolean(options.hasDiscardTray) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shoeLength, hasCardDeck, hasDiscardTray, openAmount, nightMode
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
    vegas_walnut:   { body: '#7C4A27', trim: '#D4A24C', steel: '#3A414A', felt: '#2E6F40', cardBack: '#C93B4B', glass: '#B8DDF0', led: '#FF9E2C' },
    obsidian_vip:   { body: '#2C313A', trim: '#C8D2DC', steel: '#1F242B', felt: '#1E466E', cardBack: '#2F6FD6', glass: '#8FD3F4', led: '#00E5FF' },
    emerald_lounge: { body: '#265341', trim: '#E0B24C', steel: '#2E353C', felt: '#1D4234', cardBack: '#B83344', glass: '#AEE3D0', led: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.vegas_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const shoeD = shoeLength;
  const halfD = shoeD * 0.5;
  const shoeW = 0.24;
  const halfW = shoeW * 0.5;
  const wallThick = 0.022;
  const innerW = shoeW - wallThick * 2;
  const footH = 0.016;
  const baseH = 0.024;
  const floorTopY = footH + baseH;
  const wallH = 0.175;
  const frontChinH = 0.044;
  const frontSlopeInset = 0.072;
  const slopeDy = wallH - frontChinH;
  const slopeLen = Math.hypot(frontSlopeInset, slopeDy);
  const slopeAngleX = -Math.atan2(frontSlopeInset, slopeDy);
  const lidHingeY = footH + wallH;
  const lidHingeZ = -halfD + 0.014;
  const lidW = shoeW + 0.008;
  const lidH = 0.018;
  const lidD = shoeD - frontSlopeInset - 0.016;
  const pusherBaseZ = -halfD + 0.095;
  const trayW = 0.125;
  const trayD = 0.165;
  const trayH = 0.145;
  const trayGap = 0.022;
  const trayCenterX = -(halfW + trayGap + trayW * 0.5);
  const trayCenterZ = -0.025;
  const rRoller = 0.022;
  const rRivet = 0.0065;
  const rHinge = 0.010;
  const rFoot = 0.018;

  const L = strictLayout({
    shoeD, halfD, shoeW, halfW, wallThick, innerW, footH, baseH, floorTopY,
    wallH, frontChinH, frontSlopeInset, slopeDy, slopeLen, slopeAngleX,
    lidHingeY, lidHingeZ, lidW, lidH, lidD, pusherBaseZ,
    trayW, trayD, trayH, trayGap, trayCenterX, trayCenterZ,
    rRoller, rRivet, rHinge, rFoot, hasCardDeck, hasDiscardTray
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_shoe_body', 'wood_natural', {
    color: pal.body, roughness: 0.64, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_shoe_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_shoe_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_shoe_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_shoe_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matAcrylic = makeMat('mat_shoe_acrylic', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matCardPaper = makeMat('mat_shoe_card_paper', 'secondary_trim', {
    color: '#F7F2E8', roughness: 0.62, metalness: 0.01
  });
  const matCardBack = makeMat('mat_shoe_card_back', 'cloth_accent', {
    color: pal.cardBack, roughness: 0.54, metalness: 0.03
  });
  const matLed = makeMat('mat_shoe_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vegas_walnut;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_shoe_body) matByName.mat_shoe_body.color.set(p.body);
    if (matByName.mat_shoe_trim) matByName.mat_shoe_trim.color.set(p.trim);
    if (matByName.mat_shoe_steel) matByName.mat_shoe_steel.color.set(p.steel);
    if (matByName.mat_shoe_felt) matByName.mat_shoe_felt.color.set(p.felt);
    if (matByName.mat_shoe_card_back) matByName.mat_shoe_card_back.color.set(p.cardBack);
    if (matByName.mat_shoe_acrylic) matByName.mat_shoe_acrylic.color.set(p.glass);
    if (matByName.mat_shoe_led) {
      matByName.mat_shoe_led.color.set(lHex);
      setDayEmissive(matByName.mat_shoe_led, lHex, 0.18);
      setNightEmissive(matByName.mat_shoe_led, lHex, 1.35);
    }
  });

  // 1. Non-slip rubber feet & felt plinth
  const footGeo = makeLatheProfile(
    [[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.78, L.footH + 0.004], [0, L.footH + 0.004]],
    12
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`shoe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.032), 0, sz * (L.halfD - 0.042));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const feltPadGeo = makeRoundedBox(L.shoeW - 0.026, 0.009, L.shoeD - 0.026, 0.003, 1, smooth);
  const feltPad = makeMesh('shoe_felt_base', feltPadGeo, matFelt);
  feltPad.position.set(0, L.footH - 0.002, 0);
  animGroup.add(feltPad);
  feltPadGeo.dispose();

  // 2. Hollow U-channel shoe housing (floor, beveled sloped sidewalls, rear wall, inner felt bed)
  const floorGeo = makeRoundedBox(L.innerW + 0.012, L.baseH, L.shoeD - 0.014, 0.005, 2, smooth);
  const floorMesh = markNamedPart(makeMesh('shoe_floor', floorGeo, matBody));
  floorMesh.position.set(0, L.footH + L.baseH * 0.5, -0.002);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const innerBedGeo = makeRoundedBox(L.innerW - 0.008, 0.006, L.shoeD - 0.046, 0.002, 1, smooth);
  const innerBed = makeMesh('shoe_inner_felt_bed', innerBedGeo, matFelt);
  innerBed.position.set(0, L.floorTopY + 0.002, -0.006);
  animGroup.add(innerBed);
  innerBedGeo.dispose();

  const sideProfile2D = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontChinH],
    [L.halfD - L.frontSlopeInset, L.wallH],
    [-L.halfD, L.wallH]
  ];
  const wallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, L.wallThick, 0.004, {
    axis: 'x', cornerRadius: 0.007, cornerSegments: 3, bevelSegments: 2
  }));
  const wallL = markNamedPart(makeMesh('shoe_wall_l', wallGeo, matBody));
  wallL.position.set(L.halfW - L.wallThick * 0.5, L.footH, 0);
  animGroup.add(wallL);

  const wallR = markNamedPart(makeMesh('shoe_wall_r', wallGeo, matBody));
  wallR.position.set(-(L.halfW - L.wallThick * 0.5), L.footH, 0);
  animGroup.add(wallR);
  wallGeo.dispose();

  const backWallGeo = makeRoundedBox(L.innerW + 0.010, L.wallH - 0.008, 0.022, 0.005, 2, smooth);
  const backWall = markNamedPart(makeMesh('shoe_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.footH + L.wallH * 0.5, -L.halfD + 0.012);
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Inner stainless guide tracks along left/right walls for the weighted pusher
  const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008, 0.012, L.shoeD - 0.085, 0.002, 1, 2.5));
  for (const sx of [-1, 1]) {
    const track = makeMesh(`shoe_inner_track_${sx > 0 ? 'l' : 'r'}`, trackGeo, matSteel);
    track.position.set(sx * (L.innerW * 0.5 - 0.003), L.floorTopY + 0.016, -0.018);
    animGroup.add(track);
  }
  trackGeo.dispose();

  // 3. Front angled dealing faceplate with central thumb slot & brass exit lip
  const frontBezelW = 0.042;
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBezelW, L.slopeLen - 0.012, 0.014, 0.004, 2, 2.5));
  const frontMidY = L.footH + (L.frontChinH + L.wallH) * 0.5;
  const frontMidZ = L.halfD - L.frontSlopeInset * 0.5;
  for (const sx of [-1, 1]) {
    const bezel = markNamedPart(makeMesh(`shoe_front_bezel_${sx > 0 ? 'l' : 'r'}`, frontBezelGeo, matTrim));
    bezel.position.set(sx * (L.innerW * 0.5 - frontBezelW * 0.5 + 0.004), frontMidY, frontMidZ + 0.003);
    bezel.rotation.x = L.slopeAngleX;
    animGroup.add(bezel);
  }
  frontBezelGeo.dispose();

  const frontTopBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014, 0.022, 0.016, 0.004, 2, 2.5));
  const frontTopBar = makeMesh('shoe_front_header', frontTopBarGeo, matTrim);
  frontTopBar.position.set(0, L.footH + L.wallH - 0.014, L.halfD - L.frontSlopeInset + 0.006);
  frontTopBar.rotation.x = L.slopeAngleX;
  animGroup.add(frontTopBar);
  frontTopBarGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016, 0.014, 0.024, 0.004, 2, 2.5));
  const frontLip = markNamedPart(makeMesh('shoe_front_dealing_lip', frontLipGeo, matTrim));
  frontLip.position.set(0, L.footH + L.frontChinH - 0.004, L.halfD + 0.002);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  // 4. Exterior brass side trim rails, chunky rivets, localized LED bars & rear serial badge
  const sideRailLen = L.shoeD - 0.095;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.016, sideRailLen, 0.003, 1, 2.5));
  const ledStripGeo = makeRoundedBox(0.006, 0.007, sideRailLen * 0.52, 0.002, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const railTop = makeMesh(`shoe_side_rail_top_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    railTop.position.set(sx * (L.halfW + 0.003), L.footH + L.wallH * 0.78, -0.028);
    animGroup.add(railTop);

    const railBot = makeMesh(`shoe_side_rail_bot_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    railBot.position.set(sx * (L.halfW + 0.003), L.footH + L.baseH + 0.016, -0.018);
    animGroup.add(railBot);

    const ledBar = makeMesh(`shoe_side_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matLed, false);
    ledBar.position.set(sx * (L.halfW + 0.004), L.footH + L.wallH * 0.48, -0.022);
    animGroup.add(ledBar);

    for (const [ri, rz] of [[-L.halfD + 0.042], [0], [L.halfD - 0.088]].entries()) {
      const riv = makeMesh(`shoe_rivet_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, rivetGeo, matTrim);
      riv.position.set(sx * (L.halfW + 0.006), L.footH + L.wallH * 0.78, rz[0]);
      animGroup.add(riv);
    }
  }
  sideRailGeo.dispose(); ledStripGeo.dispose(); rivetGeo.dispose();

  // Back nameplate & serial decal (back_34 polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.056, 0.010, 0.003, 1, 2.5));
  const backPlate = markNamedPart(makeMesh('shoe_back_badge', backPlateGeo, matTrim));
  backPlate.position.set(0, L.footH + L.wallH * 0.52, -L.halfD - 0.002);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_shoe_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL SHOE', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('6-8 DECK PRO', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('shoe_back_serial_decal', backPlate, matBackDecal, [0.098, 0.044], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Twin brass hinge knuckles at rear rim
  const hingeGeo = makeLatheProfile([[0, -0.022], [L.rHinge, -0.022], [L.rHinge, 0.022], [0, 0.022]], 12);
  for (const sx of [-1, 1]) {
    const hMesh = makeMesh(`shoe_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    hMesh.rotation.z = -Math.PI * 0.5;
    hMesh.position.set(sx * (L.halfW * 0.58), L.lidHingeY, L.lidHingeZ - 0.008);
    animGroup.add(hMesh);
  }
  hingeGeo.dispose();

  // 5. Articulated weighted sliding card pusher (prismatic_slide along Z)
  const pusherSlidePos = hasCardDeck ? 0.0 : Math.min(0.11, L.shoeD * 0.24);
  const pusherPivot = markNamedPart(mountPivotAtLocal('pusher_pivot', animGroup, [0, L.floorTopY + 0.008, L.pusherBaseZ], {
    role: 'pusher_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-0.04, 0.14] },
    defaultOpenRatio: hasCardDeck ? 0.0 : 0.65
  }));
  const pusherOffset = makeOffsetGroup(pusherPivot, 'pusher_slide_offset', { rot: [0, 0, 0], pos: [0, 0, pusherSlidePos] });

  const pusherWedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.022, 0.118, 0.018, 0.004, 2, 2.4));
  const pusherWedge = markNamedPart(makeMesh('pusher_wedge_plate', pusherWedgeGeo, matSteel));
  pusherWedge.position.set(0, 0.062, 0.022);
  pusherWedge.rotation.x = L.slopeAngleX;
  pusherOffset.add(pusherWedge);
  pusherWedgeGeo.dispose();

  const rollerHalfW = (L.innerW - 0.036) * 0.5;
  const rollerGeo = makeLatheProfile([
    [0, -rollerHalfW],
    [L.rRoller * 0.85, -rollerHalfW],
    [L.rRoller, -rollerHalfW + 0.006],
    [L.rRoller, rollerHalfW - 0.006],
    [L.rRoller * 0.85, rollerHalfW],
    [0, rollerHalfW]
  ], 16);
  const pusherRoller = markNamedPart(makeMesh('pusher_weighted_roller', rollerGeo, matTrim));
  pusherRoller.rotation.z = -Math.PI * 0.5;
  pusherRoller.position.set(0, 0.038, -0.014);
  pusherOffset.add(pusherRoller);
  rollerGeo.dispose();

  const pusherArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.020, 0.052, 0.003, 1, 2.4));
  for (const sx of [-1, 1]) {
    const pArm = makeMesh(`pusher_arm_${sx > 0 ? 'l' : 'r'}`, pusherArmGeo, matSteel);
    pArm.position.set(sx * (rollerHalfW - 0.010), 0.038, 0.006);
    pusherOffset.add(pArm);
  }
  pusherArmGeo.dispose();

  const pusherTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.022, 0.016, 0.004, 1, 2.4));
  const pusherTab = makeMesh('pusher_handle_tab', pusherTabGeo, matTrim);
  pusherTab.position.set(0, 0.122, -0.002);
  pusherOffset.add(pusherTab);
  pusherTabGeo.dispose();

  // 6. Optional interior playing card stack + cut card + protruding Ace of Spades
  if (hasCardDeck) {
    const deckDepth = Math.max(0.11, L.shoeD - L.frontSlopeInset - 0.155);
    const deckCenterZ = L.pusherBaseZ + 0.044 + deckDepth * 0.5;
    const deckGeo = makeRoundedBox(L.innerW - 0.028, 0.112, deckDepth, 0.004, 2, 2.6);
    const deckMesh = markNamedPart(makeMesh('shoe_card_deck', deckGeo, matCardPaper));
    deckMesh.position.set(0, L.floorTopY + 0.064, deckCenterZ);
    deckMesh.rotation.x = L.slopeAngleX * 0.35;
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const matCardEdgeDecal = makeCanvasDecal('mat_shoe_card_edges', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6F0E4';
      ctx2d.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 6) {
        ctx2d.fillStyle = i % 12 === 0 ? '#DDD3C2' : '#EBE3D5';
        ctx2d.fillRect(i, 0, 2, h);
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.22, 0, 8, h);
    }, { width: 256, height: 128, roughness: 0.60, metalness: 0.01 });
    mountSurfaceDecal('shoe_deck_top_stripes', deckMesh, matCardEdgeDecal, [L.innerW - 0.036, deckDepth - 0.012], {
      face: '+y',
      surfaceOffset: 0.0035,
      parent: animGroup
    });

    const cutCardGeo = makeRoundedBox(L.innerW - 0.022, 0.122, 0.006, 0.002, 1, 2.4);
    const cutCard = makeMesh('shoe_cut_card', cutCardGeo, matCardBack);
    cutCard.position.set(0, L.floorTopY + 0.068, deckCenterZ - deckDepth * 0.34);
    cutCard.rotation.x = L.slopeAngleX * 0.35;
    animGroup.add(cutCard);
    cutCardGeo.dispose();

    // Front visible card backing inside the thumb slot
    const frontCardGeo = makeRoundedBox(L.innerW - 0.032, L.slopeLen - 0.028, 0.006, 0.002, 1, 2.4);
    const frontCard = makeMesh('shoe_front_slot_card', frontCardGeo, matCardBack);
    frontCard.position.set(0, frontMidY, frontMidZ - 0.006);
    frontCard.rotation.x = L.slopeAngleX;
    animGroup.add(frontCard);
    frontCardGeo.dispose();

    // Protruding hero playing card emerging from bottom dealing slot
    const heroCardGeo = makeRoundedBox(0.088, 0.0045, 0.124, 0.0018, 1, 2.4);
    const heroCard = markNamedPart(makeMesh('dealt_hero_card', heroCardGeo, matCardPaper));
    heroCard.position.set(0, L.floorTopY + 0.008, L.halfD + 0.038);
    heroCard.rotation.y = 0.06;
    animGroup.add(heroCard);
    heroCardGeo.dispose();

    const matAceDecal = makeCanvasDecal('mat_ace_spades_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FCF9F2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'top';
      ctx2d.fillText('A', 24, 22, 60);
      ctx2d.textAlign = 'right';
      ctx2d.textBaseline = 'bottom';
      ctx2d.fillText('A', w - 24, h - 22, 60);
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 124px serif';
      ctx2d.fillText('♠', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 384, roughness: 0.44, metalness: 0.02 });
    mountSurfaceDecal('dealt_hero_card_face', heroCard, matAceDecal, [0.080, 0.114], {
      face: '+y',
      surfaceOffset: 0.0028,
      parent: animGroup
    });
  }

  // 7. Hinged smoked-acrylic top lid (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const railW = 0.024;
  const lidSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.lidH, L.lidD, 0.004, 2, 2.5));
  for (const sx of [-1, 1]) {
    const lSide = makeMesh(`lid_frame_side_${sx > 0 ? 'l' : 'r'}`, lidSideGeo, matTrim);
    lSide.position.set(sx * (L.lidW * 0.5 - railW * 0.5), L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(lSide);
  }
  lidSideGeo.dispose();

  const lidCrossW = L.lidW - railW * 2 + 0.008;
  const lidBackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidCrossW, L.lidH, 0.028, 0.004, 2, 2.5));
  const lidBackBar = makeMesh('lid_frame_back', lidBackBarGeo, matTrim);
  lidBackBar.position.set(0, L.lidH * 0.5, 0.014);
  lidOffset.add(lidBackBar);
  lidBackBarGeo.dispose();

  const lidFrontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidCrossW, L.lidH, 0.036, 0.004, 2, 2.5));
  const lidFrontBar = markNamedPart(makeMesh('lid_frame_front', lidFrontBarGeo, matTrim));
  lidFrontBar.position.set(0, L.lidH * 0.5, L.lidD - 0.018);
  lidOffset.add(lidFrontBar);
  lidFrontBarGeo.dispose();

  const windowW = L.lidW - railW * 2 + 0.004;
  const windowD = L.lidD - 0.060;
  const windowGeo = makeRoundedBox(windowW, 0.008, windowD, 0.002, 1, 2.4);
  const lidWindow = markNamedPart(makeMesh('lid_acrylic_window', windowGeo, matAcrylic, false));
  lidWindow.position.set(0, L.lidH * 0.52, 0.028 + windowD * 0.5);
  lidOffset.add(lidWindow);
  windowGeo.dispose();

  // Front magnetic clasp & glowing status gem on lid front edge
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.014, 0.022, 0.004, 1, 2.5));
  const lidClasp = markNamedPart(makeMesh('lid_front_clasp', claspGeo, matSteel));
  lidClasp.position.set(0, L.lidH * 0.45, L.lidD + 0.006);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010, 0)));
  const statusGem = makeMesh('lid_status_gem', statusGemGeo, matLed, false);
  statusGem.position.set(0, L.lidH + 0.004, L.lidD - 0.018);
  lidOffset.add(statusGem);
  statusGemGeo.dispose();

  // 8. Optional side-mounted acrylic discard tray (structure knob adds/removes meshes)
  if (hasDiscardTray) {
    const trayFootGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.012, L.footH + 0.003], [0, L.footH + 0.003]], 10);
    for (const sz of [-1, 1]) {
      const tFoot = makeMesh(`discard_foot_${sz > 0 ? 'f' : 'b'}`, trayFootGeo, matRubber);
      tFoot.position.set(L.trayCenterX, 0, L.trayCenterZ + sz * (L.trayD * 0.34));
      animGroup.add(tFoot);
    }
    trayFootGeo.dispose();

    const trayBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.020, L.trayD, 0.004, 2, smooth));
    const trayBase = markNamedPart(makeMesh('discard_tray_base', trayBaseGeo, matTrim));
    trayBase.position.set(L.trayCenterX, L.footH + 0.010, L.trayCenterZ);
    animGroup.add(trayBase);
    trayBaseGeo.dispose();

    const trayWallSideGeo = makeRoundedBox(0.010, L.trayH, L.trayD - 0.008, 0.003, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tWall = makeMesh(`discard_wall_${sx > 0 ? 'in' : 'out'}`, trayWallSideGeo, matAcrylic, false);
      tWall.position.set(L.trayCenterX + sx * (L.trayW * 0.5 - 0.005), L.footH + 0.018 + L.trayH * 0.5, L.trayCenterZ);
      animGroup.add(tWall);
    }
    trayWallSideGeo.dispose();

    const trayBackGeo = makeRoundedBox(L.trayW - 0.020, L.trayH, 0.010, 0.003, 1, 2.4);
    const trayBack = makeMesh('discard_wall_back', trayBackGeo, matAcrylic, false);
    trayBack.position.set(L.trayCenterX, L.footH + 0.018 + L.trayH * 0.5, L.trayCenterZ - L.trayD * 0.5 + 0.005);
    animGroup.add(trayBack);
    trayBackGeo.dispose();

    const discardStackGeo = makeRoundedBox(L.trayW - 0.028, 0.048, L.trayD - 0.032, 0.003, 1, 2.4);
    const discardStack = makeMesh('discard_card_stack', discardStackGeo, matCardPaper);
    discardStack.position.set(L.trayCenterX, L.footH + 0.020 + 0.024, L.trayCenterZ + 0.004);
    animGroup.add(discardStack);
    discardStackGeo.dispose();

    // Twin solid brass mounting bridges connecting discard tray to shoe sidewall
    for (const [bi, bz] of [[1, L.trayCenterZ - 0.048], [2, L.trayCenterZ + 0.048]]) {
      makeStrutBetween(
        `discard_bridge_${bi}`,
        [-L.halfW + 0.008, L.footH + 0.022, bz],
        [L.trayCenterX + L.trayW * 0.5 - 0.008, L.footH + 0.022, bz],
        0.007,
        matTrim,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.062, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.002, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.floorTopY + 0.010, L.halfD + 0.045], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_shoe_body',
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