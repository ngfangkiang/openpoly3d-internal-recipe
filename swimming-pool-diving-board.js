// Asset: swimming_pool_diving_board | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'swimming_pool_diving_board',
  name: 'Swimming Pool Diving Board',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_springboard', 'launch_platform', 'customizable_colorway'],
  sceneTags: ['pool', 'swimming', 'diving', 'springboard', 'summer', 'resort', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Launch tip of the diving board for diver jump triggers, towels, or splash VFX',
    seat_point: 'Mid-board standing zone for diver character placement',
    slot_1: 'Poolside deck corner next to the anchor plinth for flip-flops or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olympic_aqua',
      options: ['olympic_aqua', 'resort_coral', 'classic_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardLength: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.45,
      max: 1.05,
      step: 0.05
    },
    hasHandrails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flexAmount: {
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
      label: 'Olympic 1M Springboard',
      values: { colorway: 'olympic_aqua', accentColor: '', boardLength: 2.20, standHeight: 0.72, hasHandrails: true, flexAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Backyard Board',
      values: { colorway: 'classic_navy', accentColor: '', boardLength: 1.60, standHeight: 0.45, hasHandrails: false, flexAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Resort Highboard',
      values: { colorway: 'resort_coral', accentColor: '', boardLength: 2.80, standHeight: 1.05, hasHandrails: true, flexAmount: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Night Pool Launch State',
      values: { colorway: 'olympic_aqua', accentColor: '#00E5FF', boardLength: 2.20, standHeight: 0.75, hasHandrails: true, flexAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Competition Plank',
      values: { colorway: 'resort_coral', accentColor: '#FF9E2C', boardLength: 2.50, standHeight: 0.65, hasHandrails: false, flexAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'poolside_lifeguard_chair',
    'floating_pool_lane_divider',
    'inflatable_flamingo_float',
    'pool_deck_lounger_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olympic_aqua', 'resort_coral', 'classic_navy'], 'olympic_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardLength = clamp(options.boardLength, 1.60, 2.80, 2.20);
  const standHeight = clamp(options.standHeight, 0.45, 1.05, 0.72);
  const hasHandrails = options.hasHandrails !== undefined ? Boolean(options.hasHandrails) : true;
  const flexAmount = clamp(options.flexAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardLength, standHeight, hasHandrails, flexAmount, nightMode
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
    olympic_aqua: { board: '#F2F7FB', stripe: '#1E88E5', tread: '#364554', concrete: '#CBD3DC', steel: '#C2CDD8', brass: '#D4A24C', led: '#00E5FF' },
    resort_coral: { board: '#FFF6EA', stripe: '#E85D4A', tread: '#47434B', concrete: '#DED5C6', steel: '#C8D0D8', brass: '#E0AC48', led: '#FF9E2C' },
    classic_navy: { board: '#EDF1F6', stripe: '#254E8A', tread: '#2F3640', concrete: '#B8C1CC', steel: '#B4C0CC', brass: '#C99842', led: '#38D9FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olympic_aqua;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothG2 = clamp(roleProfile.smoothness, 2.15, 2.60, 2.35);

  const plinthW = 1.04;
  const plinthH = 0.12;
  const plinthD = 1.38;
  const plinthZ = -0.34;
  const plateH = 0.024;
  const boardW = 0.50;
  const boardThick = 0.056;
  const treadThick = 0.012;
  const rRoller = 0.052;
  const rAxle = 0.020;
  const rWheel = 0.145;
  const rRail = 0.022;
  const rBolt = 0.014;
  const heelZ = plinthZ - 0.36;
  const fulcrumZ = plinthZ + 0.38;
  const boardY = plinthH + plateH + standHeight;
  const fulcrumY = boardY - rRoller - 0.010;
  const railX = boardW * 0.5 + 0.072;
  const railTopY = boardY + 0.64;

  const L = strictLayout({
    plinthW, plinthH, plinthD, plinthZ, plateH,
    boardLen: boardLength, standH: standHeight, boardW, boardThick, treadThick,
    rRoller, rAxle, rWheel, rRail, rBolt,
    heelZ, fulcrumZ, boardY, fulcrumY, railX, railTopY,
    hasHandrails: hasHandrails ? 1 : 0
  });

  const matConcrete = makeMat('mat_diving_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
  });
  const matBoard = makeMat('mat_diving_board', 'primary_surface', {
    color: pal.board, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matStripe = makeMat('mat_diving_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.04
  });
  const matTread = makeMat('mat_diving_tread', 'secondary_trim', {
    color: pal.tread, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_diving_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_diving_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_diving_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olympic_aqua;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_diving_concrete) matByName.mat_diving_concrete.color.set(p.concrete);
    if (matByName.mat_diving_board) matByName.mat_diving_board.color.set(p.board);
    if (matByName.mat_diving_stripe) matByName.mat_diving_stripe.color.set(p.stripe);
    if (matByName.mat_diving_tread) matByName.mat_diving_tread.color.set(p.tread);
    if (matByName.mat_diving_steel) matByName.mat_diving_steel.color.set(p.steel);
    if (matByName.mat_diving_brass) matByName.mat_diving_brass.color.set(p.brass);
    if (matByName.mat_diving_led) {
      matByName.mat_diving_led.color.set(lHex);
      setDayEmissive(matByName.mat_diving_led, lHex, 0.18);
      setNightEmissive(matByName.mat_diving_led, lHex, 1.35);
    }
  });

  const baseGroup = makeGroup('diving_deck_base_group');
  animGroup.add(baseGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, { segments: 2, smoothness: smoothG2, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('deck_anchor_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.plinthZ);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.036, 0.034, 0.14, 0.012, { segments: 2, smoothness: smoothG2 }));
  const copingMesh = makeMesh('pool_edge_coping', copingGeo, matStripe);
  copingMesh.position.set(0, L.plinthH - 0.008, L.plinthZ + L.plinthD * 0.5 - 0.04);
  baseGroup.add(copingMesh);
  copingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.plinthW * 0.84, 0.018, 0.018, 0.006, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('pool_edge_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.plinthH * 0.44, L.plinthZ + L.plinthD * 0.5 + 0.010);
  baseGroup.add(ledStrip);
  ledStripGeo.dispose();

  const drainGeo = makeRoundedBox(L.plinthW * 0.68, 0.014, 0.095, 0.005, 1, 2.2);
  const drainMesh = makeMesh('deck_drain_grate', drainGeo, matSteel);
  drainMesh.position.set(0, L.plinthH + 0.002, L.plinthZ - L.plinthD * 0.5 + 0.11);
  baseGroup.add(drainMesh);
  drainGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.18, L.plateH, 0.24, 0.008, 1, 2.4));
  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [L.rBolt * 0.72, 0.018], [0, 0.018]], 8);
  for (const [tag, pz] of [['heel', L.heelZ], ['fulcrum', L.fulcrumZ]]) {
    const plate = markNamedPart(makeMesh(`steel_baseplate_${tag}`, plateGeo, matSteel));
    plate.position.set(0, L.plinthH + L.plateH * 0.5 - 0.006, pz);
    baseGroup.add(plate);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`base_bolt_${tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(sx * (L.boardW * 0.5 + 0.042), L.plinthH + L.plateH - 0.008, pz + sz * 0.075);
        baseGroup.add(bolt);
      }
    }
  }
  plateGeo.dispose();

  const stanchionHalfX = L.boardW * 0.5 + 0.012;
  const heelH = L.boardY - (L.plinthH + L.plateH * 0.4);
  const heelPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085, 0], [0.095, 0], [0.062, heelH + 0.018], [-0.062, heelH + 0.018]
  ], 0.032, 0.006, { axis: 'x', cornerRadius: 0.012, bevelSegments: 2 }));

  const fulcH = L.fulcrumY - (L.plinthH + L.plateH * 0.4);
  const fulcPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105, 0], [0.115, 0], [0.068, fulcH + 0.025], [-0.068, fulcH + 0.025]
  ], 0.036, 0.006, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const heelStanchion = markNamedPart(makeMesh(`heel_stanchion_${sideTag}`, heelPlateGeo, matSteel));
    heelStanchion.position.set(sx * stanchionHalfX, L.plinthH + L.plateH * 0.4, L.heelZ);
    baseGroup.add(heelStanchion);

    const fulcStanchion = markNamedPart(makeMesh(`fulcrum_stanchion_${sideTag}`, fulcPlateGeo, matSteel));
    fulcStanchion.position.set(sx * stanchionHalfX, L.plinthH + L.plateH * 0.4, L.fulcrumZ);
    baseGroup.add(fulcStanchion);

    makeStrutBetween(
      `frame_diag_brace_${sideTag}`,
      [sx * stanchionHalfX, L.plinthH + L.plateH + 0.06, L.heelZ + 0.04],
      [sx * stanchionHalfX, L.fulcrumY - 0.06, L.fulcrumZ - 0.04],
      0.020,
      matSteel,
      { embed: 0.018, parent: baseGroup }
    );
  }
  heelPlateGeo.dispose();
  fulcPlateGeo.dispose();

  makeStrutBetween(
    'frame_cross_tie',
    [-stanchionHalfX, L.plinthH + L.plateH + L.standH * 0.34, L.fulcrumZ],
    [stanchionHalfX, L.plinthH + L.plateH + L.standH * 0.34, L.fulcrumZ],
    0.022,
    matSteel,
    { embed: 0.018, parent: baseGroup }
  );

  const heelPinGeo = makeLatheProfile([
    [0, -(stanchionHalfX + 0.035)], [L.rAxle, -(stanchionHalfX + 0.035)],
    [L.rAxle, stanchionHalfX + 0.035], [0, stanchionHalfX + 0.035]
  ], 12);
  const heelPin = markNamedPart(makeMesh('heel_hinge_axle', heelPinGeo, matBrass));
  heelPin.rotation.z = -Math.PI * 0.5;
  heelPin.position.set(0, L.boardY, L.heelZ);
  baseGroup.add(heelPin);
  heelPinGeo.dispose();

  const rollerHalfW = L.boardW * 0.5 - 0.008;
  const rollerGeo = makeLatheProfile([
    [0, -rollerHalfW], [L.rRoller * 0.86, -rollerHalfW], [L.rRoller, -rollerHalfW + 0.016],
    [L.rRoller, rollerHalfW - 0.016], [L.rRoller * 0.86, rollerHalfW], [0, rollerHalfW]
  ], 18);
  const rollerMesh = markNamedPart(makeMesh('fulcrum_rubber_roller', rollerGeo, matTread));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.fulcrumY, L.fulcrumZ);
  baseGroup.add(rollerMesh);
  rollerGeo.dispose();

  const fulcAxleGeo = makeLatheProfile([
    [0, -(stanchionHalfX + 0.032)], [L.rAxle, -(stanchionHalfX + 0.032)],
    [L.rAxle, stanchionHalfX + 0.088], [0, stanchionHalfX + 0.088]
  ], 12);
  const fulcAxle = makeMesh('fulcrum_steel_axle', fulcAxleGeo, matSteel);
  fulcAxle.rotation.z = -Math.PI * 0.5;
  fulcAxle.position.set(0, L.fulcrumY, L.fulcrumZ);
  baseGroup.add(fulcAxle);
  fulcAxleGeo.dispose();

  const indicatorGeo = makeRoundedBox(0.054, 0.054, 0.022, 0.010, 1, 2.2);
  const indicatorMesh = makeMesh('fulcrum_status_beacon', indicatorGeo, matLed, false);
  indicatorMesh.position.set(-stanchionHalfX - 0.016, L.fulcrumY - 0.055, L.fulcrumZ);
  indicatorMesh.rotation.y = -Math.PI * 0.5;
  baseGroup.add(indicatorMesh);
  indicatorGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('fulcrum_wheel_pivot', animGroup, [stanchionHalfX + 0.072, L.fulcrumY, L.fulcrumZ], {
    role: 'fulcrum_adjuster',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'fulcrum_wheel_offset', { rot: [flexAmount * Math.PI * 0.85, 0, 0] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020, 10, 22);
  const wheelRim = makeMesh('fulcrum_wheel_rim', wheelRimGeo, matTread);
  wheelRim.rotation.y = Math.PI * 0.5;
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([[0, -0.026], [0.038, -0.026], [0.038, 0.026], [0, 0.026]], 12);
  const wheelHub = makeMesh('fulcrum_wheel_hub', wheelHubGeo, matBrass);
  wheelHub.rotation.z = -Math.PI * 0.5;
  wheelOffset.add(wheelHub);
  wheelHubGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    makeStrutBetween(
      `fulcrum_wheel_spoke_${i + 1}`,
      [0, 0, 0],
      [0, Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel],
      0.012,
      matSteel,
      { embed: 0.010, parent: wheelOffset }
    );
  }
  const wheelKnobGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.020, 0.048], [0.014, 0.056], [0, 0.056]], 10);
  const wheelKnob = makeMesh('fulcrum_wheel_knob', wheelKnobGeo, matStripe);
  wheelKnob.rotation.z = -Math.PI * 0.5;
  wheelKnob.position.set(0.012, L.rWheel, 0);
  wheelOffset.add(wheelKnob);
  wheelKnobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.boardY, L.heelZ], {
    role: 'springboard_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 4] },
    defaultOpenRatio: flexAmount
  }));
  const boardOffset = makeOffsetGroup(leverPivot, 'board_flex_offset', { rot: [-flexAmount * 0.22, 0, 0] });

  const boardZCenter = L.boardLen * 0.5 - 0.10;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardLen, 0.016, { segments: 2, smoothness: smoothG2 }));
  const plankMesh = markNamedPart(makeMesh('springboard_plank', plankGeo, matBoard));
  plankMesh.position.set(0, L.boardThick * 0.5, boardZCenter);
  boardOffset.add(plankMesh);
  plankGeo.dispose();

  const treadGeo = makeRoundedBox(L.boardW - 0.068, L.treadThick, L.boardLen - 0.14, 0.005, 1, 2.2);
  const treadMesh = markNamedPart(makeMesh('springboard_nonslip_tread', treadGeo, matTread));
  treadMesh.position.set(0, L.boardThick + L.treadThick * 0.5 - 0.003, boardZCenter);
  boardOffset.add(treadMesh);
  treadGeo.dispose();

  const gripRibGeo = makeRoundedBox(L.boardW - 0.11, 0.008, 0.022, 0.003, 1, 2.2);
  for (let i = 0; i < 6; i++) {
    const rib = makeMesh(`springboard_tip_rib_${i + 1}`, gripRibGeo, matStripe);
    rib.position.set(0, L.boardThick + L.treadThick - 0.001, L.boardLen - 0.20 - i * 0.055);
    boardOffset.add(rib);
  }
  gripRibGeo.dispose();

  const railUnderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.024, L.boardLen * 0.86, 0.006, 1, 2.4));
  for (const sx of [-1, 1]) {
    const underRail = makeMesh(`board_stiffener_rail_${sx > 0 ? 'l' : 'r'}`, railUnderGeo, matStripe);
    underRail.position.set(sx * (L.boardW * 0.5 - 0.075), -0.006, boardZCenter);
    boardOffset.add(underRail);
  }
  railUnderGeo.dispose();

  const bumperGeo = makeRoundedBox(L.boardW - 0.08, 0.016, 0.18, 0.006, 1, 2.2);
  const bumperMesh = makeMesh('board_fulcrum_bumper', bumperGeo, matTread);
  bumperMesh.position.set(0, -0.004, L.fulcrumZ - L.heelZ);
  boardOffset.add(bumperMesh);
  bumperGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.016, 0.020, 0.14, 0.006, 1, 2.4));
  const heelClamp = markNamedPart(makeMesh('board_heel_clamp', clampGeo, matSteel));
  heelClamp.position.set(0, L.boardThick + 0.006, 0.01);
  boardOffset.add(heelClamp);
  clampGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const hBolt = makeMesh(`heel_clamp_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      hBolt.position.set(sx * (L.boardW * 0.34), L.boardThick + 0.014, 0.01 + sz * 0.036);
      boardOffset.add(hBolt);
    }
  }
  boltGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_board_stripe_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, 18, 22, h - 36);
    ctx2d.fillRect(w - 36, 18, 22, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1M PRO', w * 0.5, h * 0.5, w - 96);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('board_deck_graphic', treadMesh, matBoardDecal, [L.boardW * 0.78, 0.46], {
    face: '+y',
    offsetUV: [0, 0.18],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: boardOffset
  });

  if (hasHandrails) {
    const handrailGroup = makeGroup('diving_handrails_group');
    animGroup.add(handrailGroup);

    const railFrontZ = L.fulcrumZ + 0.24;
    const railRearZ = L.heelZ - 0.22;
    const flangeGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.052, 0.016], [0.032, 0.024], [0, 0.024]], 12);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rx = sx * L.railX;
      const railPts = [
        [rx, L.plinthH - 0.008, railRearZ],
        [rx, L.railTopY - 0.12, railRearZ],
        [rx, L.railTopY, railRearZ + 0.14],
        [rx, L.railTopY, railFrontZ - 0.16],
        [rx, L.railTopY - 0.10, railFrontZ],
        [rx, L.plinthH - 0.008, railFrontZ]
      ];
      const railGeo = makeTaperedTube(railPts, L.rRail, 24, 10, { capEnds: true });
      const railMesh = markNamedPart(makeMesh(`safety_handrail_${sideTag}`, railGeo, matSteel));
      handrailGroup.add(railMesh);
      railGeo.dispose();

      makeStrutBetween(
        `handrail_mid_post_${sideTag}`,
        [rx, L.plinthH - 0.008, L.heelZ + 0.06],
        [rx, L.railTopY - 0.012, L.heelZ + 0.06],
        L.rRail * 0.88,
        matSteel,
        { embed: 0.012, parent: handrailGroup }
      );

      for (const [fTag, fz] of [['rear', railRearZ], ['mid', L.heelZ + 0.06], ['front', railFrontZ]]) {
        const flange = makeMesh(`rail_flange_${sideTag}_${fTag}`, flangeGeo, matBrass);
        flange.position.set(rx, L.plinthH - 0.004, fz);
        handrailGroup.add(flange);
      }

      makeStrutBetween(
        `ladder_stringer_${sideTag}`,
        [sx * (L.boardW * 0.36), L.plinthH - 0.006, railRearZ + 0.02],
        [sx * (L.boardW * 0.36), L.boardY - 0.04, L.heelZ - 0.04],
        0.018,
        matSteel,
        { embed: 0.014, parent: handrailGroup }
      );
    }
    flangeGeo.dispose();

    const stepCount = L.standH >= 0.70 ? 3 : 2;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.76, 0.024, 0.095, 0.006, 1, 2.2));
    for (let i = 1; i <= stepCount; i++) {
      const t = i / (stepCount + 1);
      const sy = L.plinthH + t * (L.boardY - L.plinthH - 0.04);
      const sz = (railRearZ + 0.02) + t * ((L.heelZ - 0.04) - (railRearZ + 0.02));
      const step = makeMesh(`entry_ladder_step_${i}`, stepGeo, matTread);
      step.position.set(0, sy, sz);
      handrailGroup.add(step);
    }
    stepGeo.dispose();

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.22, 0.32, 0.006, 1, 2.4));
    const signMesh = markNamedPart(makeMesh('pool_depth_sign', signGeo, matStripe));
    signMesh.position.set(-L.railX - 0.020, L.railTopY - 0.22, L.fulcrumZ - 0.06);
    handrailGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_pool_depth_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.stripe;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#1D2B3A';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DEEP 3.5M', w * 0.5, h * 0.38, w - 40);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('ONE DIVER ONLY', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 192, roughness: 0.36, metalness: 0.04 });

    mountSurfaceDecal('pool_depth_sign_face', signMesh, matSignDecal, [0.28, 0.18], {
      face: '-x',
      surfaceOffset: 0.0045,
      conformToSurface: 'auto',
      parent: handrailGroup
    });

    addAutoCollider(handrailGroup, {
      name: 'col_diving_handrails',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', boardOffset, [0, L.boardThick + L.treadThick, L.boardLen - 0.20], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('seat_point', boardOffset, [0, L.boardThick + L.treadThick, boardZCenter], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.plinthH, L.plinthZ + L.plinthD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_diving_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardOffset, {
    name: 'col_diving_board',
    type: 'box',
    parentNode: boardOffset,
    layer: 'mechanism'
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