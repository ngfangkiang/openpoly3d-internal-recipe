// Asset: flashing_arrow_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Trailer-mounted highway LED flashing arrow board with 15-lamp MUTCD matrix, solar array & stabilizer jacks.
// Rig: static_diorama + core_pivot (emissive arrow core) | Align: bottom-only | Faces +Z

export const meta = {
  id: 'flashing_arrow_board',
  name: 'Flashing Arrow Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'traffic_signage', 'emissive_signal', 'customizable_colorway'],
  sceneTags: ['signage', 'billboard', 'roadwork', 'traffic', 'construction', 'arrow', 'flashing', 'led', 'trailer', 'safety'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top frame rail for mounting an auxiliary strobe beacon or traffic sensor',
    front_entry: 'Forward hitch clearance zone facing approaching traffic (+Z)',
    slot_1: 'Battery cabinet top deck for placing a portable generator or traffic cone'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_amber',
      options: ['highway_amber', 'safety_orange', 'municipal_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.60,
      step: 0.05
    },
    arrowPattern: {
      type: 'select',
      group: 'structure',
      default: 'arrow_right',
      options: ['arrow_right', 'arrow_left', 'double_chevron', 'caution_bar']
    },
    hasSolarPanel: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Highway Amber Arrow',
      values: { colorway: 'highway_amber', accentColor: '', boardWidth: 2.15, arrowPattern: 'arrow_right', hasSolarPanel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Caution Bar',
      values: { colorway: 'safety_orange', accentColor: '', boardWidth: 1.70, arrowPattern: 'caution_bar', hasSolarPanel: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Split Chevron',
      values: { colorway: 'highway_amber', accentColor: '', boardWidth: 2.60, arrowPattern: 'double_chevron', hasSolarPanel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Merge Left',
      values: { colorway: 'municipal_steel', accentColor: '#FF9E2C', boardWidth: 2.20, arrowPattern: 'arrow_left', hasSolarPanel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Orange Split',
      values: { colorway: 'safety_orange', accentColor: '#00E5FF', boardWidth: 1.95, arrowPattern: 'double_chevron', hasSolarPanel: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'reflective_traffic_cone',
    'roadwork_barricade_sawoff',
    'portable_worksite_floodlight',
    'highway_speed_radar_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, buildVehicleWheel,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_amber', 'safety_orange', 'municipal_steel'], 'highway_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.70, 2.60, 2.15);
  const arrowPattern = pick(options.arrowPattern, ['arrow_right', 'arrow_left', 'double_chevron', 'caution_bar'], 'arrow_right');
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, arrowPattern, hasSolarPanel, nightMode, scale: scaleVal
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
    highway_amber:   { frame: '#F2B429', shell: '#282E36', steel: '#A8B4C2', iron: '#363E48', led: '#FF9E2C', stripe: '#1E2228' },
    safety_orange:   { frame: '#E86824', shell: '#252B33', steel: '#B2BECB', iron: '#323942', led: '#FFB02E', stripe: '#F4F6F8' },
    municipal_steel: { frame: '#D4A838', shell: '#2A313B', steel: '#9BA8B7', iron: '#2E353F', led: '#FF9E2C', stripe: '#22272E' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_amber;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rWheel = 0.29 * S;
  const tireW = 0.17 * S;
  const deckW = Math.max(1.22 * S, boardWidth * 0.58 * S);
  const deckD = 1.32 * S;
  const deckH = 0.11 * S;
  const deckY = rWheel * 1.18;
  const wheelTrackHalf = deckW * 0.5 + tireW * 0.5 + 0.055 * S;
  const axleZ = -0.05 * S;
  const tongueLen = 0.86 * S;
  const hitchZ = deckD * 0.5 + tongueLen;

  const boxW = deckW * 0.64;
  const boxH = 0.42 * S;
  const boxD = 0.48 * S;
  const boxZ = -0.26 * S;

  const mastZ = 0.16 * S;
  const mastBaseY = deckY + deckH * 0.5;
  const mastH = 1.18 * S;

  const boardW = boardWidth * S;
  const boardH = 1.12 * S;
  const boardD = 0.15 * S;
  const boardBorder = 0.072 * S;
  const boardRecess = 0.068 * S;
  const boardBottomY = mastBaseY + mastH - 0.04 * S;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardZ = mastZ + 0.04 * S;
  const rLamp = 0.054 * S;
  const rBeacon = 0.056 * S;

  const L = strictLayout({
    S, rWheel, tireW, deckW, deckD, deckH, deckY, wheelTrackHalf, axleZ,
    tongueLen, hitchZ, boxW, boxH, boxD, boxZ, mastZ, mastBaseY, mastH,
    boardW, boardH, boardD, boardBorder, boardRecess, boardBottomY, boardCenterY, boardZ,
    rLamp, rBeacon, hasSolarPanel
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_arrow_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.12, weathering: 'subtle', microKind: 'panel_lines'
  });
  const matShell = makeMat('mat_arrow_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.76, metalness: 0.08, weathering: 'subtle', microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_arrow_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_arrow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_arrow_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSolar = makeMat('mat_arrow_solar', 'glass_clear', {
    color: '#1C3F78', roughness: 0.14, metalness: 0.30, hdrClearcoat: 0.82
  });
  const matLedOn = makeMat('mat_arrow_led_on', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLedOff = makeMat('mat_arrow_led_off', 'glass_clear', {
    color: '#3B424C', roughness: 0.16, metalness: 0.18
  });
  const matTailRed = makeMat('mat_arrow_tail_red', 'emissive_core', {
    color: '#D92E3A', roughness: 0.16, metalness: 0.12,
    emissive: '#FF3344', emissiveIntensity: nightMode ? 1.15 : 0.15,
    dayEmissive: '#FF3344', dayEmissiveIntensity: 0.15,
    nightEmissive: '#FF3344', nightEmissiveIntensity: 1.15
  });
  const matBeaconGlass = makeMat('mat_arrow_beacon_glass', 'glass_clear', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_amber;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_arrow_frame) matByName.mat_arrow_frame.color.set(p.frame);
    if (matByName.mat_arrow_shell) matByName.mat_arrow_shell.color.set(p.shell);
    if (matByName.mat_arrow_steel) matByName.mat_arrow_steel.color.set(p.steel);
    if (matByName.mat_arrow_iron) matByName.mat_arrow_iron.color.set(p.iron);
    if (matByName.mat_arrow_beacon_glass) matByName.mat_arrow_beacon_glass.color.set(lHex);
    if (matByName.mat_arrow_led_on) {
      matByName.mat_arrow_led_on.color.set(lHex);
      setDayEmissive(matByName.mat_arrow_led_on, lHex, 0.45);
      setNightEmissive(matByName.mat_arrow_led_on, lHex, 1.85);
    }
    if (matByName.mat_arrow_tail_red) {
      setDayEmissive(matByName.mat_arrow_tail_red, '#FF3344', 0.15);
      setNightEmissive(matByName.mat_arrow_tail_red, '#FF3344', 1.15);
    }
  });

  // 1. Trailer Deck, Axle, Wheels & Fenders
  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.068 * S, 0.032 * S, 0.014 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('trailer_deck', deckGeo, matFrame));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const axleBeam = markNamedPart(makeStrutBetween(
    'trailer_axle_beam',
    [-L.wheelTrackHalf, L.rWheel, L.axleZ],
    [L.wheelTrackHalf, L.rWheel, L.axleZ],
    0.034 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelRes = buildVehicleWheel(`trailer_wheel_${tag}`, animGroup, {
      scale: S, wheelR: L.rWheel, tireW: L.tireW, side: tag, spokeCount: 5
    }, {
      tire: matRubber, rim: matSteel, rotor: matIron, caliper: matFrame, trim: matIron
    });
    wheelRes.group.position.set(sx * L.wheelTrackHalf, L.rWheel, L.axleZ);

    makeStrutBetween(
      `axle_leaf_mount_${tag}`,
      [sx * (L.deckW * 0.40), L.rWheel, L.axleZ],
      [sx * (L.deckW * 0.40), L.deckY - L.deckH * 0.35, L.axleZ],
      0.036 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const fenderPts = [
      [-L.rWheel * 1.14, 0],
      [-L.rWheel * 0.88, L.rWheel * 0.62],
      [L.rWheel * 0.88, L.rWheel * 0.62],
      [L.rWheel * 1.14, 0],
      [L.rWheel * 0.96, -0.02 * S],
      [L.rWheel * 0.74, L.rWheel * 0.46],
      [-L.rWheel * 0.74, L.rWheel * 0.46],
      [-L.rWheel * 0.96, -0.02 * S]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderPts, L.tireW + 0.045 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 1
    }));
    const fender = markNamedPart(makeMesh(`trailer_fender_${tag}`, fenderGeo, matFrame));
    fender.position.set(sx * L.wheelTrackHalf, L.rWheel + L.rWheel * 0.54, L.axleZ);
    animGroup.add(fender);
    fenderGeo.dispose();

    makeStrutBetween(
      `fender_brace_${tag}`,
      [sx * (L.deckW * 0.48), L.deckY, L.axleZ],
      [sx * (L.wheelTrackHalf - L.tireW * 0.42), L.rWheel + L.rWheel * 0.92, L.axleZ],
      0.018 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Forward A-Frame Tow Tongue, Hitch Coupler & Front Tongue Jack
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tow_tongue_bar_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.deckW * 0.34), L.deckY, L.deckD * 0.46],
      [sx * 0.032 * S, L.deckY, L.hitchZ - 0.06 * S],
      0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const hitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.16 * S, 0.018 * S, 2, smooth));
  const hitchMesh = markNamedPart(makeMesh('tow_hitch_coupler', hitchGeo, matIron));
  hitchMesh.position.set(0, L.deckY + 0.005 * S, L.hitchZ);
  animGroup.add(hitchMesh);
  hitchGeo.dispose();

  const hitchBallCap = makeMesh('tow_hitch_latch', makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.03 * S], [0.024 * S, 0.065 * S], [0, 0.072 * S]
  ], 12), matSteel);
  hitchBallCap.position.set(0, L.deckY + 0.042 * S, L.hitchZ + 0.02 * S);
  animGroup.add(hitchBallCap);

  const frontJackZ = L.deckD * 0.5 + L.tongueLen * 0.56;
  const frontJackLeg = markNamedPart(makeStrutBetween(
    'front_tongue_jack',
    [0, 0.022 * S, frontJackZ],
    [0, L.deckY + 0.24 * S, frontJackZ],
    0.028 * S, matSteel, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  ));
  const jackFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.028 * S, 0.13 * S, 0.006 * S, 1, 2.8));
  const frontJackFoot = makeMesh('front_jack_foot', jackFootGeo, matRubber);
  frontJackFoot.position.set(0, 0.014 * S, frontJackZ);
  animGroup.add(frontJackFoot);

  const crankHandleGeo = makeTaperedTube([
    [0, 0, 0], [0, 0.04 * S, 0], [0.095 * S, 0.04 * S, 0], [0.095 * S, 0.11 * S, 0]
  ], 0.011 * S, 10, 8);
  const frontCrank = makeMesh('front_jack_crank', crankHandleGeo, matIron);
  frontCrank.position.set(0, L.deckY + 0.235 * S, frontJackZ);
  animGroup.add(frontCrank);

  // Rear Stabilizer Outrigger Jacks (grounded at y = 0)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const jx = sx * (L.deckW * 0.45);
    const jz = -L.deckD * 0.44;
    makeStrutBetween(
      `rear_jack_leg_${tag}`,
      [jx, 0.022 * S, jz],
      [jx, L.deckY + 0.20 * S, jz],
      0.024 * S, matSteel, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    const rFoot = makeMesh(`rear_jack_foot_${tag}`, jackFootGeo, matRubber);
    rFoot.position.set(jx, 0.014 * S, jz);
    animGroup.add(rFoot);

    const rCrank = makeMesh(`rear_jack_crank_${tag}`, crankHandleGeo, matIron);
    rCrank.position.set(jx, L.deckY + 0.195 * S, jz);
    rCrank.rotation.y = sx > 0 ? 0 : Math.PI;
    animGroup.add(rCrank);
  }
  jackFootGeo.dispose();
  crankHandleGeo.dispose();

  // Rear Bumper & Tail Light Bar (back_34 detail)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.06 * S, 0.095 * S, 0.075 * S, 0.014 * S, 2, smooth));
  const rearBumper = markNamedPart(makeMesh('rear_bumper_bar', bumperGeo, matIron));
  rearBumper.position.set(0, L.deckY - 0.01 * S, -L.deckD * 0.5 - 0.032 * S);
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  const tailLampGeo = makeRoundedBox(0.11 * S, 0.056 * S, 0.032 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tail = makeMesh(`rear_tail_light_${sx > 0 ? 'l' : 'r'}`, tailLampGeo, matTailRed, false);
    tail.position.set(sx * (L.deckW * 0.36), L.deckY - 0.01 * S, -L.deckD * 0.5 - 0.068 * S);
    animGroup.add(tail);
  }
  tailLampGeo.dispose();

  // 3. Battery & Controller Cabinet on Trailer Deck
  const batBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.024 * S, 2, smooth));
  const batBox = markNamedPart(makeMesh('battery_control_box', batBoxGeo, matFrame));
  batBox.position.set(0, L.mastBaseY + L.boxH * 0.5 - 0.015 * S, L.boxZ);
  animGroup.add(batBox);
  batBoxGeo.dispose();

  const batLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.028 * S, 0.044 * S, L.boxD + 0.028 * S, 0.014 * S, 2, smooth));
  const batLid = makeMesh('battery_box_lid', batLidGeo, matIron);
  batLid.position.set(0, L.mastBaseY + L.boxH + 0.004 * S, L.boxZ);
  animGroup.add(batLid);
  batLidGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B429';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + 44, h - 56);
      ctx2d.lineTo(x + 44, h - 56);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(18, 18, w - 36, h - 88);
    ctx2d.strokeStyle = '#F2B429';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 88);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SOLAR ARROW CONTROL', w * 0.5, 68, w - 56);
    ctx2d.fillStyle = '#4CE08A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('12V DC · ACTIVE', w * 0.5, 114, w - 56);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('battery_rear_decal', batBox, matHazardDecal, [L.boxW * 0.82, L.boxH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Telescoping Central Mast, A-Frame Braces & Hand Winch
  const mastFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.8));
  const mastFlange = makeMesh('mast_base_flange', mastFlangeGeo, matIron);
  mastFlange.position.set(0, L.mastBaseY + 0.012 * S, L.mastZ);
  animGroup.add(mastFlange);
  mastFlangeGeo.dispose();

  const lowerMastH = L.mastH * 0.62;
  const lowerMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, lowerMastH, 0.115 * S, 0.014 * S, 1, 2.8));
  const lowerMast = markNamedPart(makeMesh('mast_lower_column', lowerMastGeo, matFrame));
  lowerMast.position.set(0, L.mastBaseY + lowerMastH * 0.5, L.mastZ);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const upperMastH = L.mastH * 0.54;
  const upperMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, upperMastH, 0.082 * S, 0.010 * S, 1, 2.8));
  const upperMast = markNamedPart(makeMesh('mast_upper_column', upperMastGeo, matSteel));
  upperMast.position.set(0, L.mastBaseY + lowerMastH + upperMastH * 0.38, L.mastZ);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.075 * S, 0.145 * S, 0.012 * S, 1, 2.8));
  const mastCollar = makeMesh('mast_lock_collar', collarGeo, matIron);
  mastCollar.position.set(0, L.mastBaseY + lowerMastH, L.mastZ);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `mast_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.deckW * 0.42), L.mastBaseY, L.mastZ + 0.08 * S],
      [sx * 0.048 * S, L.mastBaseY + lowerMastH * 0.86, L.mastZ],
      0.024 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'mast_front_brace',
    [0, L.mastBaseY, L.deckD * 0.44],
    [0, L.mastBaseY + lowerMastH * 0.72, L.mastZ + 0.04 * S],
    0.024 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // Hand Winch Assembly mounted on left side of lower mast (hero asymmetry!)
  const winchY = L.mastBaseY + lowerMastH * 0.55;
  const winchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.13 * S, 0.12 * S, 0.014 * S, 1, 2.6));
  const winchHousing = markNamedPart(makeMesh('mast_winch_housing', winchHousingGeo, matIron));
  winchHousing.position.set(0.095 * S, winchY, L.mastZ - 0.01 * S);
  animGroup.add(winchHousing);
  winchHousingGeo.dispose();

  const winchDrum = makeMesh('mast_winch_drum', makeLatheProfile([
    [0, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, -0.03 * S], [0.032 * S, -0.03 * S],
    [0.032 * S, 0.03 * S], [0.052 * S, 0.03 * S], [0.052 * S, 0.04 * S], [0, 0.04 * S]
  ], 14), matSteel);
  winchDrum.rotation.z = -Math.PI * 0.5;
  winchDrum.position.set(0.145 * S, winchY, L.mastZ - 0.01 * S);
  animGroup.add(winchDrum);

  const winchArm = makeMesh('mast_winch_crank', makeTaperedTube([
    [0, 0, 0], [0.035 * S, 0, 0], [0.035 * S, 0.13 * S, 0.03 * S], [0.11 * S, 0.13 * S, 0.03 * S]
  ], 0.012 * S, 10, 8), matFrame);
  winchArm.position.set(0.165 * S, winchY, L.mastZ - 0.01 * S);
  animGroup.add(winchArm);

  // Coiled power conduit from battery box up to rear of arrow board
  const conduitGeo = makeTaperedTube([
    [0, L.mastBaseY + L.boxH * 0.72, L.boxZ + L.boxD * 0.44],
    [-0.08 * S, L.mastBaseY + lowerMastH * 0.42, L.mastZ - 0.09 * S],
    [-0.06 * S, L.mastBaseY + lowerMastH * 0.95, L.mastZ - 0.07 * S],
    [-0.05 * S, L.boardCenterY - 0.16 * S, L.boardZ - L.boardD * 0.48]
  ], 0.016 * S, 16, 8);
  const powerConduit = makeMesh('mast_power_conduit', conduitGeo, matRubber);
  animGroup.add(powerConduit);
  conduitGeo.dispose();

  // 5. Hero Hooded Flashing Arrow Board & 15-Lamp MUTCD Matrix
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.boardBorder, L.boardRecess, 0.015 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('arrow_board_housing', boardGeo, matShell));
  boardMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Safety-colored reinforced corner bumpers
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.boardD + 0.022 * S, 0.018 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cg = makeMesh(`board_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGuardGeo, matFrame);
      cg.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S), L.boardZ);
      animGroup.add(cg);
    }
  }
  cornerGuardGeo.dispose();

  // Rear structural H-frame cradle & weatherproof junction box (back_34 polish)
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.84, 0.062 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  for (const [rIdx, ryOff] of [[1, -L.boardH * 0.28], [2, L.boardH * 0.28]]) {
    const rail = makeMesh(`board_rear_rail_${rIdx}`, rearRailGeo, matFrame);
    rail.position.set(0, L.boardCenterY + ryOff, L.boardZ - L.boardD * 0.5 - 0.018 * S);
    animGroup.add(rail);
  }
  rearRailGeo.dispose();

  const rearVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.boardH * 0.68, 0.054 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const vert = makeMesh(`board_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearVertGeo, matIron);
    vert.position.set(sx * L.boardW * 0.26, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.020 * S);
    animGroup.add(vert);
  }
  rearVertGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.075 * S, 0.014 * S, 1, 2.6));
  const jBox = markNamedPart(makeMesh('board_rear_junction_box', jBoxGeo, matIron));
  jBox.position.set(0, L.boardCenterY - 0.06 * S, L.boardZ - L.boardD * 0.5 - 0.035 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  // Recessed Matte LED Backing Matrix Decal
  const matBoardFace = makeCanvasDecal('mat_arrow_matrix_backdrop', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242B35';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#384250';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 256, roughness: 0.84, metalness: 0.04, transparent: false });

  mountSurfaceDecal('arrow_board_backdrop', boardMesh, matBoardFace, [L.boardW - L.boardBorder * 2.15, L.boardH - L.boardBorder * 2.15], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.boardRecess,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Standard 15-Lamp MUTCD Arrow Matrix mounted on core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.boardCenterY, L.boardZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-5, 5] }
  }));

  const gx = (L.boardW - L.boardBorder * 2.6) * 0.115;
  const gy = (L.boardH - L.boardBorder * 2.6) * 0.215;
  // 15-lamp coordinates [id, col, row] where +X is viewer-left, -X is viewer-right when facing +Z
  const LAMP_GRID = [
    ['c0', -3, 0], ['c1', -2, 0], ['c2', -1, 0], ['c3', 0, 0], ['c4', 1, 0], ['c5', 2, 0], ['c6', 3, 0],
    ['lu1', 2, 1], ['lu2', 1, 2], ['ld1', 2, -1], ['ld2', 1, -2],
    ['ru1', -2, 1], ['ru2', -1, 2], ['rd1', -2, -1], ['rd2', -1, -2]
  ];
  const ACTIVE_SETS = {
    arrow_right:    new Set(['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'ru1', 'ru2', 'rd1', 'rd2']),
    arrow_left:     new Set(['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'lu1', 'lu2', 'ld1', 'ld2']),
    double_chevron: new Set(['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'lu1', 'lu2', 'ld1', 'ld2', 'ru1', 'ru2', 'rd1', 'rd2']),
    caution_bar:    new Set(['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'])
  };
  const activeSet = ACTIVE_SETS[arrowPattern] || ACTIVE_SETS.arrow_right;

  const lampVisorGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.18, 0], [L.rLamp * 1.18, 0.044 * S],
    [L.rLamp * 0.96, 0.044 * S], [L.rLamp * 0.96, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.92, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lampBackZ = L.boardD * 0.5 - L.boardRecess + 0.005 * S;

  for (const [lampId, col, row] of LAMP_GRID) {
    const lx = col * gx;
    const ly = row * gy;
    const isLit = activeSet.has(lampId);

    const visor = makeMesh(`led_visor_${lampId}`, lampVisorGeo, matIron, false);
    visor.rotation.x = Math.PI * 0.5;
    visor.position.set(lx, ly, lampBackZ);
    corePivot.add(visor);

    const lens = makeMesh(`led_lens_${lampId}`, lampLensGeo, isLit ? matLedOn : matLedOff, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(lx, ly, lampBackZ + 0.012 * S);
    corePivot.add(lens);
  }
  lampVisorGeo.dispose();
  lampLensGeo.dispose();

  // Twin Top Corner Warning Strobe Beacons
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.48, L.rBeacon * 0.52, 0.072 * S, 10);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.92, 0.068 * S],
    [L.rBeacon * 0.64, 0.105 * S], [0, 0.115 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.boardW * 0.42);
    const by = L.boardBottomY + L.boardH - 0.006 * S;

    const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matIron);
    bBase.position.set(bx, by, L.boardZ);
    animGroup.add(bBase);

    const bCore = makeMesh(`beacon_emitter_${tag}`, beaconCoreGeo, matLedOn, false);
    bCore.position.set(bx, by + 0.056 * S, L.boardZ);
    animGroup.add(bCore);

    const bDome = makeMesh(`beacon_dome_${tag}`, beaconDomeGeo, matBeaconGlass, false);
    bDome.position.set(bx, by + 0.032 * S, L.boardZ);
    animGroup.add(bDome);
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconDomeGeo.dispose();

  // 6. Optional Overhead Solar Panel Array (Structure Knob)
  let topSocketY = L.boardBottomY + L.boardH + 0.015 * S;
  if (L.hasSolarPanel) {
    const solarW = Math.min(L.boardW * 0.68, 1.48 * S);
    const solarD = 0.66 * S;
    const solarY = L.boardBottomY + L.boardH + 0.24 * S;
    const solarZ = L.boardZ - 0.08 * S;
    topSocketY = solarY + 0.14 * S;

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `solar_mount_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * solarW * 0.34, L.boardBottomY + L.boardH - 0.02 * S, L.boardZ - 0.02 * S],
        [sx * solarW * 0.34, solarY - 0.01 * S, solarZ],
        0.024 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(solarW, 0.044 * S, solarD, 0.012 * S, 1, 2.8));
    const solarFrame = markNamedPart(makeMesh('solar_panel_frame', solarFrameGeo, matSteel));
    solarFrame.position.set(0, solarY, solarZ);
    solarFrame.rotation.x = 0.24;
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#132C58';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA4E8';
      ctx2d.lineWidth = 3;
      for (let i = 1; i < 6; i++) {
        const x = (w / 6) * i;
        ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
      }
      for (let j = 1; j < 3; j++) {
        const y = (h / 3) * j;
        ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C8D8EC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 256, roughness: 0.14, metalness: 0.28, transparent: false });

    mountSurfaceDecal('solar_panel_cells', solarFrame, matSolarDecal, [solarW * 0.92, solarD * 0.88], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  } else {
    const capBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.62, 0.046 * S, 0.068 * S, 0.012 * S, 1, 2.8));
    const capBar = markNamedPart(makeMesh('board_top_rain_cap', capBarGeo, matFrame));
    capBar.position.set(0, L.boardBottomY + L.boardH + 0.018 * S, L.boardZ);
    animGroup.add(capBar);
    capBarGeo.dispose();
    topSocketY = L.boardBottomY + L.boardH + 0.042 * S;
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.deckY, L.hitchZ + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.mastBaseY + L.boxH + 0.028 * S, L.boxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([deckMesh, batBox, hitchMesh], {
    name: 'col_trailer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_arrow_board',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5, L.boardD * 0.65],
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