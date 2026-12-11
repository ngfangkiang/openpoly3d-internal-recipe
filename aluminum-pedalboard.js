// Asset: aluminum_pedalboard | Pack: music_stage | OpenPoly3D V1.0 Recipe
// CNC extruded aluminum guitar effects pedalboard with angled rail deck, rear patchbay,
// slide-out isolated power supply drawer, stompboxes, and articulated wah/expression rocker.

export const meta = {
  id: 'aluminum_pedalboard',
  name: 'Aluminum Guitar Pedalboard',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'music_equipment', 'openable_drawer', 'articulated_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'pedalboard', 'aluminum', 'audio', 'stompbox', 'pro_rig'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left rail mounting slot for an additional effects stompbox',
    slot_2: 'Center rail mounting slot for an additional effects stompbox',
    slot_3: 'Right rail mounting slot for an additional effects stompbox',
    interior_socket: 'Inside slide-out under-deck power and patch-cable tray',
    top_stack: 'Center surface of angled pedal deck for accessories or capos'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'anodized_silver',
      options: ['anodized_silver', 'stealth_black', 'tour_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.90,
      step: 0.04
    },
    pedalLayout: {
      type: 'select',
      group: 'structure',
      default: 'full_rig',
      options: ['full_rig', 'compact_core', 'empty_frame']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Anodized Touring Rig',
      values: { colorway: 'anodized_silver', accentColor: '', boardWidth: 0.74, pedalLayout: 'full_rig', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Stealth Frame',
      values: { colorway: 'stealth_black', accentColor: '', boardWidth: 0.58, pedalLayout: 'empty_frame', openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Titanium Pro Rig',
      values: { colorway: 'tour_titanium', accentColor: '', boardWidth: 0.90, pedalLayout: 'full_rig', openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Stage Glow Night Rig',
      values: { colorway: 'stealth_black', accentColor: '#00E5FF', boardWidth: 0.78, pedalLayout: 'full_rig', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Studio Core',
      values: { colorway: 'anodized_silver', accentColor: '#FF9E2C', boardWidth: 0.66, pedalLayout: 'compact_core', openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tube_guitar_amplifier',
    'studio_monitor_speaker',
    'foldable_guitar_stand',
    'stage_microphone_boom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['anodized_silver', 'stealth_black', 'tour_titanium'], 'anodized_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.58, 0.90, 0.74);
  const pedalLayout = pick(options.pedalLayout, ['full_rig', 'compact_core', 'empty_frame'], 'full_rig');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, boardWidth, pedalLayout, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    anodized_silver: {
      alu: '#C2CCD6', trim: '#38404B', chrome: '#DCE4EC', rubber: '#22262D',
      drive: '#3B8C5A', delay: '#2F6FD6', fuzz: '#C93B4B', mini: '#D4A24C',
      glow: '#00E5FF', warmGlow: '#FF5252'
    },
    stealth_black: {
      alu: '#2E343D', trim: '#1F242B', chrome: '#C8D2DC', rubber: '#181B20',
      drive: '#D98A2B', delay: '#2B7A8C', fuzz: '#B83B5E', mini: '#5E8C3B',
      glow: '#00E5FF', warmGlow: '#FF9E2C'
    },
    tour_titanium: {
      alu: '#8D96A0', trim: '#323842', chrome: '#D6DFE8', rubber: '#20242A',
      drive: '#467D5B', delay: '#3A5BA0', fuzz: '#C44536', mini: '#C9963B',
      glow: '#3FB950', warmGlow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.anodized_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const boardD = 0.40 * S;
  const footH = 0.018 * S;
  const cheekT = 0.018 * S;
  const frontY = footH + 0.032 * S;
  const rearY = footH + 0.106 * S;
  const deckMidY = (frontY + rearY) * 0.5;
  const slopeRad = Math.atan2(rearY - frontY, boardD);
  const railSpanW = boardW - cheekT * 2 + 0.006 * S;
  const railH = 0.015 * S;
  const railD = 0.056 * S;
  const drawerW = boardW * 0.44;
  const drawerH = 0.044 * S;
  const drawerD = 0.135 * S;
  const drawerStroke = 0.115 * S;
  const spineH = 0.040 * S;

  const L = strictLayout({
    S, boardW, boardD, footH, cheekT, frontY, rearY, deckMidY, slopeRad,
    railSpanW, railH, railD, drawerW, drawerH, drawerD, drawerStroke, spineH
  });

  const matAlu = makeMat('mat_pb_alu', 'primary_surface', {
    color: pal.alu, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pb_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_pb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_pb_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCable = makeMat('mat_pb_cable', 'secondary_trim', {
    color: '#252A32', roughness: 0.74, metalness: 0.03, microKind: 'rubber'
  });
  const matDrive = makeMat('mat_pedal_drive', 'primary_surface', {
    color: pal.drive, roughness: 0.38, metalness: 0.18, clearcoat: 0.25
  });
  const matDelay = makeMat('mat_pedal_delay', 'cloth_accent', {
    color: pal.delay, roughness: 0.36, metalness: 0.22, clearcoat: 0.25
  });
  const matFuzz = makeMat('mat_pedal_fuzz', 'secondary_trim', {
    color: pal.fuzz, roughness: 0.40, metalness: 0.16, clearcoat: 0.20
  });
  const matMini = makeMat('mat_pedal_mini', 'metal_hardware', {
    color: pal.mini, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.80
  });
  const matLed = makeMat('mat_pb_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarmLed = makeMat('mat_pb_warm_led', 'emissive_core', {
    color: pal.warmGlow, roughness: 0.12, metalness: 0.10,
    emissive: pal.warmGlow, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: pal.warmGlow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.warmGlow, nightEmissiveIntensity: 1.40
  });

  const matTunerDecal = makeCanvasDecal('mat_tuner_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3B4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    for (let i = 0; i < 9; i++) {
      const bx = 26 + i * 24;
      ctx2d.fillStyle = i === 4 ? '#3FB950' : (Math.abs(i - 4) === 1 ? '#00E5FF' : '#263445');
      ctx2d.fillRect(bx, 28, 16, i === 4 ? 38 : 26);
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('E', w * 0.5, h * 0.58, w - 40);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('440Hz  TRUE BYPASS', w * 0.5, h * 0.85, w - 32);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matRearBadge = makeCanvasDecal('mat_rear_io_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8D9AA8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALU-6061 PRO STAGE', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('IN  |  SEND  |  RTN  |  OUT  |  9V DC', w * 0.5, h * 0.72, w - 28);
  }, { width: 512, height: 96, transparent: false, roughness: 0.30, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pb_alu) matByName.mat_pb_alu.color.set(p.alu);
    if (matByName.mat_pb_trim) matByName.mat_pb_trim.color.set(p.trim);
    if (matByName.mat_pb_chrome) matByName.mat_pb_chrome.color.set(p.chrome);
    if (matByName.mat_pb_rubber) matByName.mat_pb_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_drive) matByName.mat_pedal_drive.color.set(p.drive);
    if (matByName.mat_pedal_delay) matByName.mat_pedal_delay.color.set(p.delay);
    if (matByName.mat_pedal_fuzz) matByName.mat_pedal_fuzz.color.set(p.fuzz);
    if (matByName.mat_pedal_mini) matByName.mat_pedal_mini.color.set(p.mini);
    if (matByName.mat_pb_led) {
      matByName.mat_pb_led.color.set(g);
      setDayEmissive(matByName.mat_pb_led, g, 0.24);
      setNightEmissive(matByName.mat_pb_led, g, 1.55);
    }
    if (matByName.mat_pb_warm_led) {
      matByName.mat_pb_warm_led.color.set(p.warmGlow);
      setDayEmissive(matByName.mat_pb_warm_led, p.warmGlow, 0.20);
      setNightEmissive(matByName.mat_pb_warm_led, p.warmGlow, 1.40);
    }
    if (matByName.mat_tuner_oled) {
      setDayEmissive(matByName.mat_tuner_oled, g, 0.18);
      setNightEmissive(matByName.mat_tuner_oled, g, 1.15);
    }
  });

  // 1. Primary Structure: CNC Extruded Aluminum Side Cheeks & Rubber Feet
  const halfD = L.boardD * 0.5;
  const cheekPts = [
    [-halfD, L.footH],
    [-halfD + 0.085 * S, L.footH],
    [-halfD + 0.115 * S, L.footH + 0.022 * S],
    [halfD - 0.095 * S, L.footH + 0.010 * S],
    [halfD - 0.065 * S, L.footH],
    [halfD, L.footH],
    [halfD, L.frontY],
    [-halfD, L.rearY]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  const rFootBot = 0.022 * S;
  const rFootTop = 0.018 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, 0.005 * S], [rFootTop, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.006 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheekX = sgn * (L.boardW * 0.5 - L.cheekT * 0.5);
    const cheek = markNamedPart(makeMesh(`frame_cheek_${tag}`, cheekGeo, matAlu));
    cheek.position.set(cheekX, 0, 0);
    animGroup.add(cheek);

    // Side CNC carry handle
    const handleX = sgn * (L.boardW * 0.5 + 0.015 * S);
    const handleBar = markNamedPart(makeMesh(`side_handle_${tag}`, bakeConvexEdgeHighlight(
      makeRoundedBox(0.014 * S, 0.016 * S, 0.14 * S, 0.005 * S, 2, 2.4)
    ), matTrim));
    handleBar.position.set(handleX, L.deckMidY - 0.006 * S, -0.02 * S);
    handleBar.rotation.x = L.slopeRad;
    animGroup.add(handleBar);

    for (const hz of [-0.056 * S, 0.056 * S]) {
      const hy = L.deckMidY - 0.006 * S - (hz - 0.02 * S) * Math.sin(L.slopeRad);
      makeStrutBetween(
        `handle_post_${tag}_${hz < 0 ? 'b' : 'f'}`,
        [cheekX, hy, hz - 0.02 * S],
        [handleX, hy, hz - 0.02 * S],
        0.0065 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
      );
    }

    for (const sz of [-1, 1]) {
      const fTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
      const fz = sz * (halfD - 0.036 * S);
      const foot = makeMesh(`rubber_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sgn * (L.boardW * 0.5 - 0.032 * S), 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`cheek_bolt_${fTag}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sgn * (L.boardW * 0.5 + 0.002 * S), L.footH + (sz < 0 ? 0.082 * S : 0.018 * S), fz);
      animGroup.add(bolt);
    }
  }
  cheekGeo.dispose();
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Angled Aluminum Rail Deck & Velcro Strips
  const deckGroup = makeGroup('deck_frame_group');
  deckGroup.position.set(0, L.deckMidY, 0);
  deckGroup.rotation.x = L.slopeRad;
  animGroup.add(deckGroup);

  const railZList = [-0.162 * S, -0.081 * S, 0.0, 0.081 * S, 0.162 * S];
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, L.railH, L.railD, 0.004 * S, 2, 2.5));
  const velcroGeo = makeRoundedBox(L.railSpanW - 0.024 * S, 0.004 * S, L.railD - 0.010 * S, 0.0015 * S, 1, 2.4);

  for (const [idx, rz] of railZList.entries()) {
    const rail = markNamedPart(makeMesh(`alu_rail_${idx + 1}`, railGeo, matAlu));
    rail.position.set(0, -L.railH * 0.5, rz);
    deckGroup.add(rail);

    const velcro = makeMesh(`velcro_strip_${idx + 1}`, velcroGeo, matRubber);
    velcro.position.set(0, 0.002 * S, rz);
    deckGroup.add(velcro);
  }
  railGeo.dispose();
  velcroGeo.dispose();

  // Under-deck longitudinal cross-braces
  const braceGeo = makeRoundedBox(0.018 * S, 0.014 * S, L.boardD - 0.032 * S, 0.003 * S, 1, 2.5);
  for (const [bi, bx] of [[-L.boardW * 0.28], [0], [L.boardW * 0.28]].map((v, i) => [i, v[0]])) {
    const brace = makeMesh(`under_brace_${bi + 1}`, braceGeo, matTrim);
    brace.position.set(bx, -L.railH - 0.006 * S, 0);
    deckGroup.add(brace);
  }
  braceGeo.dispose();

  // Front accent LED bar tucked under front rail lip
  const underLed = markNamedPart(makeMesh('under_led_strip', makeRoundedBox(L.railSpanW * 0.72, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matLed, false));
  underLed.position.set(0, -L.railH - 0.002 * S, halfD - 0.026 * S);
  deckGroup.add(underLed);

  // 3. Rear Aluminum Spine, Recessed Patchbay & I/O Jacks (-Z Back 3/4 Detail)
  const rearSpineY = L.rearY - L.spineH * 0.5 - 0.006 * S;
  const rearSpine = markNamedPart(makeMesh('rear_spine_panel', makeRecessedPanel(
    L.railSpanW, L.spineH, 0.024 * S, 0.012 * S, 0.010 * S, 0.004 * S, { face: '-z' }
  ), matTrim));
  rearSpine.position.set(0, rearSpineY, -halfD + 0.014 * S);
  animGroup.add(rearSpine);

  mountSurfaceDecal('rear_io_badge', rearSpine, matRearBadge, [0.22 * S, 0.026 * S], {
    face: '-z', offsetUV: [-L.boardW * 0.16, 0], surfaceOffset: 0.003 * S, parent: animGroup
  });

  const rJack = 0.0075 * S;
  const jackGeo = makeLatheProfile([
    [0, 0], [rJack * 1.25, 0], [rJack * 1.25, 0.005 * S], [rJack, 0.005 * S], [rJack, 0.012 * S], [0, 0.012 * S]
  ], 8);
  for (let ji = 0; ji < 4; ji++) {
    const jx = 0.03 * S + ji * 0.034 * S;
    const jack = makeMesh(`rear_trs_jack_${ji + 1}`, jackGeo, matChrome);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, rearSpineY, -halfD + 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const iecInlet = makeMesh('rear_iec_inlet', makeRecessedPanel(0.034 * S, 0.024 * S, 0.016 * S, 0.005 * S, 0.008 * S, 0.002 * S, { face: '-z' }), matRubber);
  iecInlet.position.set(L.boardW * 0.34, rearSpineY, -halfD + 0.008 * S);
  const pwrSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.018 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.4), matWarmLed, false);
  pwrSwitch.position.set(L.boardW * 0.26, rearSpineY, -halfD + 0.002 * S);
  animGroup.add(iecInlet, pwrSwitch);

  // 4. Articulated Under-Deck Isolated Power Supply Drawer (prismatic_slide toward -Z)
  const drawerPivotY = L.footH + 0.032 * S;
  const drawerPivotZ = -halfD + 0.018 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_power_pivot', animGroup, [0, drawerPivotY, drawerPivotZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_power_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const trayBox = markNamedPart(makeMesh('power_drawer_tray', makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }
  ), matTrim));
  trayBox.position.set(0, 0, L.drawerD * 0.5);
  const trayPull = makeMesh('power_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matChrome);
  trayPull.position.set(0, 0, -0.006 * S);

  const brickW = L.drawerW * 0.72;
  const brickH = 0.028 * S;
  const brickD = L.drawerD * 0.68;
  const powerBrick = markNamedPart(makeMesh('isolated_power_brick', bakeConvexEdgeHighlight(makeRoundedBox(brickW, brickH, brickD, 0.005 * S, 2, 2.5)), matAlu));
  powerBrick.position.set(0, 0.004 * S, L.drawerD * 0.52);
  const brickLed = makeMesh('power_brick_led', new THREE.SphereGeometry(0.004 * S, 8, 6), matLed, false);
  brickLed.position.set(-brickW * 0.36, 0.019 * S, L.drawerD * 0.52 - brickD * 0.34);
  drawerOff.add(trayBox, trayPull, powerBrick, brickLed);

  const dcPortGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.006 * S, 8);
  for (let pi = 0; pi < 6; pi++) {
    const px = (-0.28 + pi * 0.112) * brickW;
    const port = makeMesh(`power_dc_port_${pi + 1}`, dcPortGeo, matRubber);
    port.rotation.x = Math.PI * 0.5;
    port.position.set(px, 0.005 * S, L.drawerD * 0.52 - brickD * 0.51);
    drawerOff.add(port);
  }
  dcPortGeo.dispose();

  // Shared Stompbox Hardware Geometries
  const rKnob = 0.0105 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob, 0.004 * S], [rKnob * 0.86, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const rSwNut = 0.008 * S;
  const rSwShaft = 0.005 * S;
  const rSwCap = 0.0072 * S;
  const switchGeo = makeLatheProfile([
    [0, 0], [rSwNut, 0], [rSwNut, 0.004 * S], [rSwShaft, 0.004 * S], [rSwShaft, 0.013 * S], [rSwCap, 0.013 * S], [rSwCap, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const ledGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  const buildStompbox = (pName, px, pz, pw, ph, pd, bodyMat, ledMat, knobCount, switchCount) => {
    const g = makeGroup(pName);
    g.position.set(px, 0.003 * S, pz);
    deckGroup.add(g);

    const body = markNamedPart(makeMesh(`${pName}_body`, bakeConvexEdgeHighlight(
      makeRoundedBox(pw, ph, pd, 0.006 * S, 2, 2.4, 0.96)
    ), bodyMat));
    body.position.set(0, ph * 0.5, 0);
    g.add(body);

    for (let ki = 0; ki < knobCount; ki++) {
      const kx = knobCount === 1 ? 0 : (-0.30 + (ki / (knobCount - 1)) * 0.60) * pw;
      const knob = makeMesh(`${pName}_knob_${ki + 1}`, knobGeo, matTrim);
      knob.position.set(kx, ph - 0.001 * S, -pd * 0.25);
      g.add(knob);
    }
    for (let si = 0; si < switchCount; si++) {
      const sx = switchCount === 1 ? 0 : (si === 0 ? -pw * 0.24 : pw * 0.24);
      const sw = makeMesh(`${pName}_footswitch_${si + 1}`, switchGeo, matChrome);
      sw.position.set(sx, ph - 0.001 * S, pd * 0.28);
      g.add(sw);
    }
    const led = makeMesh(`${pName}_led`, ledGeo, ledMat, false);
    led.position.set(0, ph + 0.002 * S, pd * 0.04);
    g.add(led);
    return body;
  };

  // 5. Populate Pedals & Articulated Expression/Wah Rocker by pedalLayout
  if (pedalLayout === 'compact_core' || pedalLayout === 'full_rig') {
    const leftX = L.boardW * 0.29;
    const midX = L.boardW * 0.06;

    // Chromatic Tuner with OLED Screen Decal
    const tunerBody = buildStompbox('pedal_tuner', -L.boardW * 0.14, -0.092 * S, 0.074 * S, 0.044 * S, 0.122 * S, matTrim, matLed, 0, 1);
    mountSurfaceDecal('tuner_oled_display', tunerBody, matTunerDecal, [0.052 * S, 0.056 * S], {
      face: '+y', offsetUV: [0, 0.016 * S], surfaceOffset: 0.003 * S, parent: tunerBody.parent
    });

    // Boutique Overdrive (front-left)
    buildStompbox('pedal_overdrive', leftX, 0.095 * S, 0.076 * S, 0.046 * S, 0.124 * S, matDrive, matWarmLed, 3, 1);

    // Digital Delay / Reverb Dual-Switch (rear-left)
    buildStompbox('pedal_delay', leftX - 0.04 * S, -0.092 * S, 0.132 * S, 0.048 * S, 0.118 * S, matDelay, matLed, 4, 2);

    // Interconnect Patch Cables
    const rCable = 0.0042 * S;
    const cable1 = makeMesh('patch_cable_1', makeTaperedTube([
      [leftX - 0.04 * S, 0.024 * S, 0.045 * S],
      [leftX - 0.075 * S, 0.032 * S, 0.005 * S],
      [leftX - 0.06 * S, 0.024 * S, -0.035 * S]
    ], rCable, 10, 8), matCable);
    const cable2 = makeMesh('patch_cable_2', makeTaperedTube([
      [leftX - 0.105 * S, 0.024 * S, -0.092 * S],
      [midX - 0.03 * S, 0.030 * S, -0.145 * S],
      [-L.boardW * 0.14 + 0.036 * S, 0.024 * S, -0.092 * S]
    ], rCable, 12, 8), matCable);
    deckGroup.add(cable1, cable2);

    if (pedalLayout === 'full_rig') {
      // Analog Chorus (front-center)
      buildStompbox('pedal_chorus', midX, 0.095 * S, 0.078 * S, 0.046 * S, 0.124 * S, matFuzz, matLed, 3, 1);

      // Compact Octave Fuzz Mini (front-center-right)
      buildStompbox('pedal_fuzz_mini', -L.boardW * 0.14, 0.098 * S, 0.052 * S, 0.042 * S, 0.098 * S, matMini, matWarmLed, 1, 1);

      const cable3 = makeMesh('patch_cable_3', makeTaperedTube([
        [leftX - 0.038 * S, 0.024 * S, 0.095 * S],
        [(leftX + midX) * 0.5, 0.030 * S, 0.150 * S],
        [midX + 0.038 * S, 0.024 * S, 0.095 * S]
      ], rCable, 10, 8), matCable);
      const cable4 = makeMesh('patch_cable_4', makeTaperedTube([
        [midX - 0.038 * S, 0.024 * S, 0.095 * S],
        [-L.boardW * 0.04, 0.030 * S, 0.145 * S],
        [-L.boardW * 0.14 + 0.026 * S, 0.024 * S, 0.098 * S]
      ], rCable, 10, 8), matCable);
      deckGroup.add(cable3, cable4);

      // Articulated Aluminum Expression / Wah Rocker Pedal (right foot, -X side)
      const wahX = -(L.boardW * 0.5 - 0.088 * S);
      const wahZ = 0.006 * S;
      const wahBase = markNamedPart(makeMesh('wah_pedal_base', bakeConvexEdgeHighlight(
        makeRoundedBox(0.096 * S, 0.026 * S, 0.255 * S, 0.006 * S, 2, 2.5)
      ), matTrim));
      wahBase.position.set(wahX, 0.016 * S, wahZ);
      deckGroup.add(wahBase);

      const wahStop = makeMesh('wah_toe_bumper', makeRoundedBox(0.042 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4), matRubber);
      wahStop.position.set(wahX, 0.032 * S, wahZ - 0.098 * S);
      deckGroup.add(wahStop);

      const axleLocalY = 0.042 * S;
      const axleLocalZ = wahZ + 0.012 * S;
      const axleWorldY = L.deckMidY + axleLocalY * Math.cos(L.slopeRad) - axleLocalZ * Math.sin(L.slopeRad);
      const axleWorldZ = axleLocalY * Math.sin(L.slopeRad) + axleLocalZ * Math.cos(L.slopeRad);

      const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [wahX, axleWorldY, axleWorldZ], {
        role: 'expression_rocker',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-18, 18] },
        defaultOpenRatio: openAmount
      }));
      const rockerTilt = (openAmount - 0.35) * 0.34;
      const wahOff = makeOffsetGroup(leverPivot, 'wah_rocker_offset', { rot: [L.slopeRad + rockerTilt, 0, 0] });

      const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.128 * S, 0.004 * S], [0.128 * S, 0.004 * S], [0.120 * S, 0.024 * S], [-0.118 * S, 0.030 * S]],
        0.090 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }
      ));
      const treadle = markNamedPart(makeMesh('wah_rocker_treadle', treadleGeo, matAlu));
      treadle.position.set(0, -0.004 * S, -0.010 * S);
      wahOff.add(treadle);
      treadleGeo.dispose();

      const gripPad = makeMesh('wah_rubber_tread', makeRoundedBox(0.072 * S, 0.006 * S, 0.205 * S, 0.002 * S, 1, 2.4), matRubber);
      gripPad.position.set(0, 0.026 * S, -0.010 * S);
      gripPad.rotation.x = 0.024;
      wahOff.add(gripPad);

      const axlePin = makeMesh('wah_hinge_axle', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.104 * S, 10), matChrome);
      axlePin.rotation.z = Math.PI * 0.5;
      wahOff.add(axlePin);
    }
  } else {
    // Empty frame: add 2 tidy coiled spare patch cables clipped to rear rail
    const coilGeo = new THREE.TorusGeometry(0.036 * S, 0.0045 * S, 8, 18);
    for (const [ci, cx] of [[1, -0.14 * S], [2, 0.14 * S]]) {
      const coil = makeMesh(`spare_patch_coil_${ci}`, coilGeo, matCable);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(cx, 0.008 * S, -0.081 * S);
      deckGroup.add(coil);
    }
    coilGeo.dispose();
  }
  knobGeo.dispose();
  switchGeo.dispose();
  ledGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('slot_1', deckGroup, [L.boardW * 0.28, 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_2', deckGroup, [0, 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('slot_3', deckGroup, [-L.boardW * 0.28, 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', drawerOff, [0, 0.018 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', deckGroup, [0, 0.052 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

  addAutoCollider(animGroup, {
    name: 'col_pedalboard_main',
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