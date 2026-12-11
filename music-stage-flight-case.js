// Asset: music_stage_flight_case | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'music_stage_flight_case',
  name: 'Music Stage Flight Case',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['music_stage', 'flight_case', 'road_case', 'concert', 'audio_gear', 'backstage', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of flight case lid for stacking road cases, amp heads, or mixers',
    tabletop_center: 'Work surface on closed flight case lid for backstage consoles or props',
    interior_socket: 'Inside foam-lined audio gear bay for microphones, mixers, or stage pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'arena_cobalt', 'backstage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    hasCasterWheels: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Black Rolling Case',
      values: { colorway: 'tour_black', accentColor: '', caseWidth: 1.04, hasCasterWheels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stage Trunk',
      values: { colorway: 'arena_cobalt', accentColor: '', caseWidth: 0.78, hasCasterWheels: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Arena Road Case',
      values: { colorway: 'backstage_crimson', accentColor: '', caseWidth: 1.32, hasCasterWheels: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Backstage Night Rig',
      values: { colorway: 'tour_black', accentColor: '#00E5FF', caseWidth: 1.10, hasCasterWheels: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Floor Foot Trunk',
      values: { colorway: 'arena_cobalt', accentColor: '#FF9E2C', caseWidth: 1.20, hasCasterWheels: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_line_array_speaker',
    'concert_mixing_console_desk',
    'stage_floor_monitor_wedge',
    'rolling_guitar_amp_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'arena_cobalt', 'backstage_crimson'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.78, 1.32, 1.04);
  const hasCasterWheels = options.hasCasterWheels !== undefined ? Boolean(options.hasCasterWheels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCasterWheels, openAmount, nightMode, scale: scaleVal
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
    tour_black:        { shell: '#282C34', alum: '#C4CED8', dark: '#353C46', rubber: '#22262D', tape: '#F2B83B', led: '#00E5FF' },
    arena_cobalt:      { shell: '#244A82', alum: '#CCD6E0', dark: '#2F3846', rubber: '#20252E', tape: '#FF9E2C', led: '#FF9E2C' },
    backstage_crimson: { shell: '#8A2A38', alum: '#C8D0D8', dark: '#342C32', rubber: '#23252C', tape: '#E6D6B8', led: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const ledHex = resolveHex(accentColor, pal.led);
  const tapeHex = resolveHex(accentColor, pal.tape);

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.58 * S;
  const baseH = 0.44 * S;
  const lidH = 0.14 * S;
  const wheelH = hasCasterWheels ? 0.116 * S : 0.038 * S;
  const casterBoardH = hasCasterWheels ? 0.026 * S : 0;
  const bodyBotY = wheelH + casterBoardH;
  const lidHingeY = bodyBotY + baseH;
  const lidHingeZ = -caseD * 0.5;
  const railThick = 0.024 * S;
  const rBall = 0.036 * S;
  const rWheel = 0.044 * S;
  const wheelW = 0.032 * S;
  const casterX = caseW * 0.5 - 0.115 * S;
  const casterZ = caseD * 0.5 - 0.105 * S;

  const L = strictLayout({
    S, caseW, caseD, baseH, lidH, wheelH, casterBoardH,
    bodyBotY, lidHingeY, lidHingeZ, railThick, rBall, rWheel, wheelW, casterX, casterZ
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.68, metalness: 0.04,
    microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
  });
  const matAlum = makeMat('mat_case_alum', 'metal_hardware', {
    color: pal.alum, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_case_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_case_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matTape = makeMat('mat_case_accent', 'cloth_accent', {
    color: tapeHex, roughness: 0.54, metalness: 0.02
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const gHex = rHex(applied.accentColor, p.led);
    const tHex = rHex(applied.accentColor, p.tape);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_alum) matByName.mat_case_alum.color.set(p.alum);
    if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.dark);
    if (matByName.mat_case_accent) matByName.mat_case_accent.color.set(tHex);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(gHex);
      setDayEmissive(matByName.mat_case_led, gHex, 0.22);
      setNightEmissive(matByName.mat_case_led, gHex, 1.45);
    }
  });

  // 1. Hollow Base Shell
  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, 0.042 * S, L.baseH * 0.82, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base_shell', baseGeo, matShell));
  baseMesh.position.set(0, L.bodyBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Base Aluminum Edge Extrusions & Ball Corners
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.baseH - 0.036 * S, L.railThick, 0.006 * S, 2, 2.5));
  const hRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.05 * S, L.railThick, L.railThick, 0.006 * S, 1, 2.6));
  const hRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railThick, L.caseD - 0.05 * S, 0.006 * S, 1, 2.6));
  const ballGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(L.rBall, 12, 10));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.caseW * 0.5 - 0.004 * S);
      const cz = sz * (L.caseD * 0.5 - 0.004 * S);

      const vRail = makeMesh(`case_vrail_${tag}`, vRailGeo, matAlum);
      vRail.position.set(cx, L.bodyBotY + L.baseH * 0.5, cz);
      animGroup.add(vRail);

      const ballBot = makeMesh(`case_ball_bot_${tag}`, ballGeo, matAlum);
      ballBot.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.bodyBotY + 0.010 * S, sz * (L.caseD * 0.5 - 0.006 * S));
      animGroup.add(ballBot);

      const riv = makeMesh(`case_rivet_bot_${tag}`, rivetGeo, matDark);
      riv.position.set(sx * (L.caseW * 0.5 - 0.022 * S), L.bodyBotY + L.baseH * 0.5, sz * (L.caseD * 0.5 + 0.007 * S));
      animGroup.add(riv);
    }
    const zBotRail = makeMesh(`case_rail_bot_side_${sx > 0 ? 'l' : 'r'}`, hRailZGeo, matAlum);
    zBotRail.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.bodyBotY + 0.010 * S, 0);
    const zValRail = makeMesh(`case_valence_side_${sx > 0 ? 'l' : 'r'}`, hRailZGeo, matAlum);
    zValRail.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.lidHingeY - 0.012 * S, 0);
    animGroup.add(zBotRail, zValRail);
  }
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const xBotRail = makeMesh(`case_rail_bot_${fTag}`, hRailXGeo, matAlum);
    xBotRail.position.set(0, L.bodyBotY + 0.010 * S, sz * (L.caseD * 0.5 - 0.004 * S));
    const xValRail = makeMesh(`case_valence_${fTag}`, hRailXGeo, matAlum);
    xValRail.position.set(0, L.lidHingeY - 0.012 * S, sz * (L.caseD * 0.5 - 0.004 * S));
    animGroup.add(xBotRail, xValRail);
  }
  vRailGeo.dispose(); hRailXGeo.dispose(); hRailZGeo.dispose();

  // Asymmetric high-vis stage gaffer tape band on left-front corner
  const tapeStripeFront = makeMesh('case_tape_front', makeRoundedBox(0.14 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.6), matTape);
  tapeStripeFront.position.set(L.caseW * 0.5 - 0.11 * S, L.bodyBotY + 0.072 * S, L.caseD * 0.5 + 0.003 * S);
  const tapeStripeSide = makeMesh('case_tape_side', makeRoundedBox(0.010 * S, 0.044 * S, 0.14 * S, 0.003 * S, 1, 2.6), matTape);
  tapeStripeSide.position.set(L.caseW * 0.5 + 0.003 * S, L.bodyBotY + 0.072 * S, L.caseD * 0.5 - 0.11 * S);
  animGroup.add(tapeStripeFront, tapeStripeSide);

  // 3. Caster Wheel Board & Swivel Casters OR Rubber Floor Feet
  if (hasCasterWheels) {
    const boardMesh = markNamedPart(makeMesh('case_caster_board', makeRoundedBox(L.caseW - 0.032 * S, L.casterBoardH, L.caseD - 0.032 * S, 0.008 * S, 1, 2.6), matDark));
    boardMesh.position.set(0, L.wheelH + L.casterBoardH * 0.5, 0);
    animGroup.add(boardMesh);

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.012 * S, 0.088 * S, 0.003 * S, 1, 2.6));
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.022 * S, 0.062 * S, 0.042 * S, 0.006 * S, 1, 2.6));
    const wheelTireGeo = makeLatheProfile([
      [0, -L.wheelW * 0.5],
      [L.rWheel * 0.88, -L.wheelW * 0.5],
      [L.rWheel, -L.wheelW * 0.32],
      [L.rWheel, L.wheelW * 0.32],
      [L.rWheel * 0.88, L.wheelW * 0.5],
      [0, L.wheelW * 0.5]
    ], 14);
    const wheelHubGeo = makeLatheProfile([
      [0, -(L.wheelW * 0.5 + 0.005 * S)],
      [L.rWheel * 0.48, -(L.wheelW * 0.5 + 0.005 * S)],
      [L.rWheel * 0.48, L.wheelW * 0.5 + 0.005 * S],
      [0, L.wheelW * 0.5 + 0.005 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const wx = sx * L.casterX;
        const wz = sz * L.casterZ;

        const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matAlum);
        plate.position.set(wx, L.wheelH - 0.002 * S, wz);
        const yoke = makeMesh(`caster_yoke_${tag}`, yokeGeo, matDark);
        yoke.position.set(wx, L.wheelH - 0.036 * S, wz - 0.010 * S);
        const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelTireGeo, matRubber));
        tire.rotation.z = Math.PI * 0.5;
        tire.position.set(wx, L.rWheel, wz - 0.014 * S);
        const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matAlum);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(wx, L.rWheel, wz - 0.014 * S);
        animGroup.add(plate, yoke, tire, hub);
      }
    }
    plateGeo.dispose(); yokeGeo.dispose(); wheelTireGeo.dispose(); wheelHubGeo.dispose();
  } else {
    const footGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.044 * S, L.wheelH + 0.010 * S], [0, L.wheelH + 0.010 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = markNamedPart(makeMesh(`case_rubber_foot_${tag}`, footGeo, matRubber));
        foot.position.set(sx * L.casterX, 0, sz * L.casterZ);
        animGroup.add(foot);
      }
    }
    footGeo.dispose();
  }

  // 4. Front Butterfly Latches & RFID Tour Status Badge (+Z Face)
  const latchDishGeo = makeRecessedPanel(0.115 * S, 0.135 * S, 0.022 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.014 * S], [0.032 * S, 0.014 * S], [0.018 * S, -0.014 * S], [-0.018 * S, -0.014 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * L.caseW * 0.28;
    const dish = markNamedPart(makeMesh(`case_latch_dish_${tag}`, latchDishGeo, matDark));
    dish.position.set(lx, L.lidHingeY - 0.068 * S, L.caseD * 0.5 + 0.002 * S);
    const wing = makeMesh(`case_latch_wing_${tag}`, wingGeo, matAlum);
    wing.position.set(lx, L.lidHingeY - 0.072 * S, L.caseD * 0.5 + 0.014 * S);
    animGroup.add(dish, wing);
  }
  latchDishGeo.dispose(); wingGeo.dispose();

  const rfidFrame = makeMesh('case_rfid_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matAlum);
  rfidFrame.position.set(-L.caseW * 0.34, L.bodyBotY + 0.088 * S, L.caseD * 0.5 + 0.006 * S);
  const rfidLed = makeMesh('case_status_led', makeRoundedBox(0.028 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false);
  rfidLed.position.set(-L.caseW * 0.34 + 0.028 * S, L.bodyBotY + 0.088 * S, L.caseD * 0.5 + 0.014 * S);
  animGroup.add(rfidFrame, rfidLed);

  // Front Tour Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_case_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(20, 20, w - 40, 44);
    ctx2d.fillStyle = '#181B20';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE AUDIO · RACK 01', w * 0.5, 42, w - 56);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FRAGILE · TOUR GEAR', w * 0.5, 118, w - 56);
    ctx2d.fillStyle = '#9AA6B8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('FOH MIX / WIRELESS RF · 48V', w * 0.5, 162, w - 56);
    for (let i = 0; i < 18; i++) {
      ctx2d.fillStyle = i % 3 === 0 ? '#F2B83B' : '#DCE4EE';
      ctx2d.fillRect(68 + i * 21, 194, (i % 2 === 0 ? 10 : 5), 34);
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('case_front_stencil', baseMesh, matFrontStencil, [0.38 * S, 0.19 * S], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Recessed Side Spring-Loaded Carry Handles (±X Faces)
  const gripGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.115 * S, 0.008 * S, 2, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dishGeo = makeRecessedPanel(0.024 * S, 0.118 * S, 0.165 * S, 0.018 * S, 0.015 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const dish = markNamedPart(makeMesh(`case_handle_dish_${tag}`, dishGeo, matDark));
    dish.position.set(sgn * (L.caseW * 0.5 + 0.002 * S), L.bodyBotY + L.baseH * 0.54, 0);
    const grip = makeMesh(`case_handle_grip_${tag}`, gripGeo, matRubber);
    grip.position.set(sgn * (L.caseW * 0.5 + 0.014 * S), L.bodyBotY + L.baseH * 0.52, 0);
    animGroup.add(dish, grip);
    dishGeo.dispose();
  }
  gripGeo.dispose();

  // 6. Rear Piano/Strap Hinges & Service Louver Panel (-Z Face for Back 3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const hingePinGeo = makeLatheProfile([[0, -0.036 * S], [0.011 * S, -0.036 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]], 10);
  for (const [hIdx, hx] of [-L.caseW * 0.32, 0, L.caseW * 0.32].entries()) {
    const leaf = makeMesh(`case_rear_hinge_leaf_${hIdx + 1}`, hingeLeafGeo, matAlum);
    leaf.position.set(hx, L.lidHingeY - 0.038 * S, -L.caseD * 0.5 - 0.006 * S);
    const pin = makeMesh(`case_rear_hinge_pin_${hIdx + 1}`, hingePinGeo, matAlum);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, -L.caseD * 0.5 - 0.010 * S);
    animGroup.add(leaf, pin);
  }
  hingeLeafGeo.dispose(); hingePinGeo.dispose();

  const rearBayGeo = makeRecessedPanel(0.28 * S, 0.14 * S, 0.020 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('case_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.bodyBotY + L.baseH * 0.44, -L.caseD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(0.22 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (const ly of [-0.028 * S, 0, 0.028 * S]) {
    const louver = makeMesh(`case_rear_louver_${ly > 0 ? 't' : ly < 0 ? 'b' : 'm'}`, louverGeo, matAlum);
    louver.position.set(0, L.bodyBotY + L.baseH * 0.44 + ly, -L.caseD * 0.5 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 7. Interior EVA Foam Tray & Stage Audio Gear (Strictly Below Lid Rim)
  const innerW = L.caseW - 0.096 * S;
  const innerD = L.caseD - 0.096 * S;
  const foamY = L.bodyBotY + 0.105 * S;
  const foamTray = markNamedPart(makeMesh('case_interior_foam', makeRoundedBox(innerW, 0.068 * S, innerD, 0.012 * S, 1, 2.6), matRubber));
  foamTray.position.set(0, foamY, 0);
  animGroup.add(foamTray);

  // Compact Digital Stage Mixer Module
  const mixerW = innerW * 0.54;
  const mixerD = innerD * 0.76;
  const mixerH = 0.088 * S;
  const mixerX = -innerW * 0.18;
  const mixerTopY = foamY + 0.034 * S + mixerH;
  const mixerBody = markNamedPart(makeMesh('case_interior_mixer', bakeConvexEdgeHighlight(makeRoundedBox(mixerW, mixerH, mixerD, 0.012 * S, 2, 2.5)), matDark));
  mixerBody.position.set(mixerX, foamY + 0.034 * S + mixerH * 0.5, 0);
  animGroup.add(mixerBody);

  const mixerLedBar = makeMesh('case_mixer_meter_led', makeRoundedBox(mixerW * 0.72, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4), matLed, false);
  mixerLedBar.position.set(mixerX, mixerTopY + 0.003 * S, -mixerD * 0.28);
  animGroup.add(mixerLedBar);

  const knobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.020 * S], [0, 0.020 * S]], 10);
  const faderGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const kx = mixerX + (i - 1.5) * (mixerW * 0.20);
    const knob = makeMesh(`case_mixer_knob_${i + 1}`, knobGeo, matAlum);
    knob.position.set(kx, mixerTopY - 0.002 * S, -mixerD * 0.04);
    const fader = makeMesh(`case_mixer_fader_${i + 1}`, faderGeo, matTape);
    fader.position.set(kx, mixerTopY + 0.005 * S, mixerD * 0.22 + (i % 2 === 0 ? -0.018 * S : 0.016 * S));
    animGroup.add(knob, fader);
  }
  knobGeo.dispose(); faderGeo.dispose();

  // Coiled XLR Stage Cable + 2 Wireless Stage Microphones on Right Bay
  const rightBayX = innerW * 0.28;
  const cablePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cablePts.push([rightBayX + Math.cos(a) * 0.088 * S, foamY + 0.046 * S, 0.085 * S + Math.sin(a) * 0.068 * S]);
  }
  const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 20, 8, { closed: true });
  const cableMesh = markNamedPart(makeMesh('case_interior_xlr_cable', cableGeo, matTape));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const micBodyGeo = makeLatheProfile([
    [0, -0.075 * S], [0.012 * S, -0.075 * S], [0.016 * S, 0.035 * S], [0, 0.035 * S]
  ], 10);
  const micHeadGeo = new THREE.SphereGeometry(0.023 * S, 10, 8);
  for (const [mIdx, mz] of [-0.078 * S, -0.132 * S].entries()) {
    const micBody = makeMesh(`case_interior_mic_body_${mIdx + 1}`, micBodyGeo, matDark);
    micBody.rotation.z = Math.PI * 0.5;
    micBody.position.set(rightBayX - 0.012 * S, foamY + 0.056 * S, mz);
    const micHead = makeMesh(`case_interior_mic_grille_${mIdx + 1}`, micHeadGeo, matAlum);
    micHead.position.set(rightBayX + 0.036 * S, foamY + 0.056 * S, mz);
    animGroup.add(micBody, micHead);
  }
  micBodyGeo.dispose(); micHeadGeo.dispose();

  // 8. Hinged Lid Assembly (Zeroed Rest Pose via makeOffsetGroup)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, 0.042 * S, L.lidH * 0.72, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Interior Lid Foam Pad
  const lidFoam = makeMesh('case_lid_foam', makeRoundedBox(innerW * 0.94, 0.022 * S, innerD * 0.94, 0.008 * S, 1, 2.6), matRubber);
  lidFoam.position.set(0, L.lidH - 0.048 * S, L.caseD * 0.5);
  lidOffset.add(lidFoam);

  // Lid Top Aluminum Rails & 4 Top Ball Corners
  const lidRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.05 * S, L.railThick, L.railThick, 0.006 * S, 1, 2.6));
  const lidRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railThick, L.caseD - 0.05 * S, 0.006 * S, 1, 2.6));
  const lidVRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.lidH - 0.028 * S, L.railThick, 0.006 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lz = L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.004 * S);
      const ballTop = makeMesh(`case_ball_top_${tag}`, ballGeo, matAlum);
      ballTop.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.lidH - 0.008 * S, L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.006 * S));
      const lidV = makeMesh(`case_lid_vrail_${tag}`, lidVRailGeo, matAlum);
      lidV.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.lidH * 0.5, lz);
      lidOffset.add(ballTop, lidV);
    }
    const zTopRail = makeMesh(`case_lid_rail_side_${sx > 0 ? 'l' : 'r'}`, lidRailZGeo, matAlum);
    zTopRail.position.set(sx * (L.caseW * 0.5 - 0.004 * S), L.lidH - 0.008 * S, L.caseD * 0.5);
    const zLipRail = makeMesh(`case_lid_lip_side_${sx > 0 ? 'l' : 'r'}`, lidRailZGeo, matAlum);
    zLipRail.position.set(sx * (L.caseW * 0.5 - 0.004 * S), 0.012 * S, L.caseD * 0.5);
    lidOffset.add(zTopRail, zLipRail);
  }
  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'f' : 'b';
    const lz = L.caseD * 0.5 + sz * (L.caseD * 0.5 - 0.004 * S);
    const xTopRail = makeMesh(`case_lid_rail_top_${fTag}`, lidRailXGeo, matAlum);
    xTopRail.position.set(0, L.lidH - 0.008 * S, lz);
    const xLipRail = makeMesh(`case_lid_lip_${fTag}`, lidRailXGeo, matAlum);
    xLipRail.position.set(0, 0.012 * S, lz);
    lidOffset.add(xTopRail, xLipRail);
  }
  ballGeo.dispose(); rivetGeo.dispose(); lidRailXGeo.dispose(); lidRailZGeo.dispose(); lidVRailGeo.dispose();

  // Lid Latch Catch Keepers (+Z Front Rim)
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const catchMesh = makeMesh(`case_lid_catch_${sgn > 0 ? 'l' : 'r'}`, catchGeo, matAlum);
    catchMesh.position.set(sgn * L.caseW * 0.28, 0.026 * S, L.caseD + 0.006 * S);
    lidOffset.add(catchMesh);
  }
  catchGeo.dispose();

  // Top-Down Polish: 4 Caster Stacking Cups + Top Stencil Decal
  const cupGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.054 * S, 0.012 * S], [0.042 * S, 0.012 * S], [0.036 * S, 0.004 * S], [0, 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cup = makeMesh(`case_stack_cup_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matDark);
      cup.position.set(sx * L.casterX, L.lidH + 0.001 * S, L.caseD * 0.5 + sz * L.casterZ);
      lidOffset.add(cup);
    }
  }
  cupGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_case_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP · STACK MAX 2', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LIVE SOUND · STAGE RIGHT', w * 0.5, h * 0.72, w - 48);
  }, { width: 512, height: 192, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('case_top_stencil', lidMesh, matTopStencil, [0.44 * S, 0.16 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', lidOffset, [0, L.lidH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyBotY + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_flight_case_body',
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