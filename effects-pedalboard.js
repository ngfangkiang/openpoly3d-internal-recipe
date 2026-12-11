// Asset: effects_pedalboard | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// License: MIT (https://openpoly3d.com)

export const meta = {
  id: 'effects_pedalboard',
  name: 'Effects Pedalboard',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'workstation_pro_rig',
    'openable_drawer',
    'interactive_pedal',
    'customizable_colorway'
  ],
  sceneTags: ['music', 'stage', 'guitar', 'pedalboard', 'synth', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Upper tier deck center for mounting compact synth or wireless receiver',
    interior_socket: 'Pull-out under-deck power and pick tray for small accessories',
    slot_1: 'Front-left stompbox bay socket',
    slot_2: 'Front-center stompbox bay socket',
    slot_3: 'Front-right stompbox bay socket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_anodized',
      options: ['touring_anodized', 'boutique_walnut', 'synthwave_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.08
    },
    pedalCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasExpressionPedal: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Pro Pedalboard',
      values: {
        colorway: 'touring_anodized',
        accentColor: '',
        widthSpan: 0.96,
        pedalCount: 5,
        hasExpressionPedal: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Fly-Rig Board',
      values: {
        colorway: 'boutique_walnut',
        accentColor: '',
        widthSpan: 0.76,
        pedalCount: 3,
        hasExpressionPedal: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Arena Master Mothership',
      values: {
        colorway: 'touring_anodized',
        accentColor: '',
        widthSpan: 1.24,
        pedalCount: 6,
        hasExpressionPedal: true,
        openAmount: 0.7,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Stage Blackout Live Mode',
      values: {
        colorway: 'synthwave_cyber',
        accentColor: '#00E5FF',
        widthSpan: 1.04,
        pedalCount: 5,
        hasExpressionPedal: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Boutique Studio Walnut Deck',
      values: {
        colorway: 'boutique_walnut',
        accentColor: '#FF9E2C',
        widthSpan: 1.12,
        pedalCount: 4,
        hasExpressionPedal: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'vintage_tube_amplifier',
    'electric_stage_guitar',
    'stage_vocal_microphone',
    'active_stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_anodized', 'boutique_walnut', 'synthwave_cyber'], 'touring_anodized');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.76, 1.24, 0.96);
  const pedalCount = clampInt(options.pedalCount, 3, 6, 5);
  const hasExpressionPedal = options.hasExpressionPedal !== undefined ? Boolean(options.hasExpressionPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    widthSpan,
    pedalCount,
    hasExpressionPedal,
    openAmount,
    nightMode,
    scale: S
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
    touring_anodized: {
      chassis: '#2E333B',
      cheek: '#3A414A',
      rail: '#525964',
      hardware: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#22262C',
      pedalA: '#C93B4B',
      pedalB: '#2F6FD6',
      pedalC: '#3B8C5A',
      pedalD: '#D4A24C',
      glow: '#00E5FF'
    },
    boutique_walnut: {
      chassis: '#3A414A',
      cheek: '#7A4F2B',
      rail: '#5A3A22',
      hardware: '#D4A24C',
      brass: '#E2C285',
      rubber: '#28231F',
      pedalA: '#D4A24C',
      pedalB: '#3B8C5A',
      pedalC: '#C93B4B',
      pedalD: '#2F6FD6',
      glow: '#FF9E2C'
    },
    synthwave_cyber: {
      chassis: '#242834',
      cheek: '#383E52',
      rail: '#4A5268',
      hardware: '#B8C4D0',
      brass: '#FF3B6B',
      rubber: '#1C1F28',
      pedalA: '#FF3B6B',
      pedalB: '#2F6FD6',
      pedalC: '#00E5FF',
      pedalD: '#D4A24C',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_anodized;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    pedalCount,
    hasExpressionPedal,
    smoothness: roleProfile.smoothness || 2.45,
    boardW: widthSpan * S,
    boardD: 0.54 * S,
    footH: 0.024 * S,
    frontH: 0.088 * S,
    rearH: 0.215 * S,
    cheekW: 0.044 * S,
    railThick: 0.024 * S,
    railD: 0.095 * S,
    deckSlopeRad: 0.235,
    drawerW: 0.36 * S,
    drawerH: 0.056 * S,
    drawerD: 0.28 * S,
    drawerStroke: 0.16 * S,
    lidW: 0.28 * S,
    lidH: 0.022 * S,
    lidD: 0.14 * S,
    pedalW: 0.112 * S,
    pedalH: 0.054 * S,
    pedalD: 0.152 * S,
    wahW: 0.126 * S,
    wahD: 0.245 * S
  });

  const isWoodCheek = colorway === 'boutique_walnut';
  const matChassis = makeMat('mat_board_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.38,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matCheek = makeMat('mat_board_cheek', isWoodCheek ? 'wood_natural' : 'secondary_trim', {
    color: pal.cheek,
    roughness: isWoodCheek ? 0.72 : 0.44,
    metalness: isWoodCheek ? 0.04 : 0.36
  });
  const matRail = makeMat('mat_board_rail', 'secondary_trim', {
    color: pal.rail,
    roughness: 0.52,
    metalness: 0.28,
    microKind: 'knurled_grip'
  });
  const matHardware = makeMat('mat_board_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_board_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPedalA = makeMat('mat_pedal_drive', 'primary_surface', {
    color: pal.pedalA,
    roughness: 0.34,
    metalness: 0.24,
    hdrClearcoat: 0.55
  });
  const matPedalB = makeMat('mat_pedal_chorus', 'primary_surface', {
    color: pal.pedalB,
    roughness: 0.36,
    metalness: 0.22,
    hdrClearcoat: 0.55
  });
  const matPedalC = makeMat('mat_pedal_delay', 'primary_surface', {
    color: pal.pedalC,
    roughness: 0.36,
    metalness: 0.22,
    hdrClearcoat: 0.55
  });
  const matPedalD = makeMat('mat_pedal_fuzz', 'primary_surface', {
    color: pal.pedalD,
    roughness: 0.32,
    metalness: 0.35
  });
  const matGlass = makeMat('mat_tuner_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.18
  });
  const matGlow = makeMat('mat_board_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_anodized;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_chassis) matByName.mat_board_chassis.color.set(p.chassis);
    if (matByName.mat_board_cheek) matByName.mat_board_cheek.color.set(p.cheek);
    if (matByName.mat_board_rail) matByName.mat_board_rail.color.set(p.rail);
    if (matByName.mat_board_hardware) matByName.mat_board_hardware.color.set(p.hardware);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_drive) matByName.mat_pedal_drive.color.set(p.pedalA);
    if (matByName.mat_pedal_chorus) matByName.mat_pedal_chorus.color.set(p.pedalB);
    if (matByName.mat_pedal_delay) matByName.mat_pedal_delay.color.set(p.pedalC);
    if (matByName.mat_pedal_fuzz) matByName.mat_pedal_fuzz.color.set(p.pedalD);
    if (matByName.mat_board_led) {
      matByName.mat_board_led.color.set(gHex);
      setDayEmissive(matByName.mat_board_led, gHex, 0.32);
      setNightEmissive(matByName.mat_board_led, gHex, 1.55);
    }
  });

  // 1. Primary Base Plinth, Rubber Feet & Sloped Side Cheeks
  const innerSpanW = L.boardW - L.cheekW * 2;
  const halfD = L.boardD * 0.5;
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.036 * S, L.footH * 0.65],
    [0.028 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.boardW * 0.5 - L.cheekW * 0.5),
        0,
        sz * (halfD - 0.055 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Sloped Side Cheeks via makeBeveledExtrude along X axis (u -> +Z, v -> +Y)
  const cheekPts = [
    [-halfD, L.footH],
    [halfD, L.footH],
    [halfD, L.footH + L.frontH],
    [-halfD * 0.22, L.footH + L.rearH],
    [-halfD, L.footH + L.rearH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.16 * S, 0.007 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.012 * S, 0.048 * S, 0.048 * S, 0.010 * S, 2, L.smoothness));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.boardW * 0.5 - L.cheekW * 0.5);
    const cheek = markNamedPart(makeMesh(`board_cheek_${sideTag}`, cheekGeo, matCheek));
    cheek.position.set(cx, 0, 0);
    animGroup.add(cheek);

    const handle = makeMesh(`board_side_handle_${sideTag}`, handleBarGeo, matHardware);
    handle.position.set(sx * (L.boardW * 0.5 + 0.010 * S), L.footH + L.rearH * 0.62, -0.02 * S);
    animGroup.add(handle);

    const frontBumper = makeMesh(`board_bumper_f_${sideTag}`, bumperGeo, matHardware);
    frontBumper.position.set(cx, L.footH + L.frontH - 0.018 * S, halfD - 0.018 * S);
    const rearBumper = makeMesh(`board_bumper_b_${sideTag}`, bumperGeo, matHardware);
    rearBumper.position.set(cx, L.footH + L.rearH - 0.018 * S, -halfD + 0.018 * S);
    animGroup.add(frontBumper, rearBumper);
  }
  cheekGeo.dispose();
  handleBarGeo.dispose();
  bumperGeo.dispose();

  // Lower Chassis Frame & Rear Patch Bay Housing (Back 3/4 Richness)
  const lowerFrameH = L.frontH * 0.78;
  const lowerFrame = markNamedPart(makeMesh(
    'board_lower_chassis',
    makeRoundedBox(innerSpanW + 0.016 * S, lowerFrameH, L.boardD - 0.04 * S, 0.012 * S, 2, L.smoothness),
    matChassis
  ));
  lowerFrame.position.set(0, L.footH + lowerFrameH * 0.5, 0);
  animGroup.add(lowerFrame);

  const rearHousingH = L.rearH - lowerFrameH + 0.016 * S;
  const rearHousingD = 0.16 * S;
  const rearHousing = markNamedPart(makeMesh(
    'board_rear_patchbay',
    makeRecessedPanel(
      innerSpanW + 0.016 * S,
      rearHousingH,
      rearHousingD,
      0.022 * S,
      0.024 * S,
      0.008 * S,
      { upAxis: '-z' }
    ),
    matChassis
  ));
  rearHousing.position.set(
    0,
    L.footH + lowerFrameH + rearHousingH * 0.5 - 0.008 * S,
    -halfD + rearHousingD * 0.5 + 0.012 * S
  );
  animGroup.add(rearHousing);

  // Rear XLR / 1/4-inch Jacks & Glowing Power Rocker Switch on -Z face
  const jackGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.018 * S],
    [0.009 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  for (let j = 0; j < 4; j++) {
    const jx = (-0.18 + j * 0.09) * S;
    const jack = makeMesh(`rear_audio_jack_${j + 1}`, jackGeo, matHardware);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(
      jx,
      L.footH + lowerFrameH + rearHousingH * 0.48,
      -halfD + 0.022 * S
    );
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const powerRocker = makeMesh(
    'rear_power_switch',
    makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4),
    matGlow,
    false
  );
  powerRocker.position.set(
    innerSpanW * 0.28,
    L.footH + lowerFrameH + rearHousingH * 0.48,
    -halfD + 0.020 * S
  );
  animGroup.add(powerRocker);

  // Sloped Pedal Deck Rails
  const deckGroup = makeOffsetGroup(animGroup, 'board_sloped_deck', {
    rot: [L.deckSlopeRad, 0, 0],
    pos: [0, L.footH + L.frontH + 0.012 * S, halfD - 0.055 * S]
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    innerSpanW + 0.018 * S,
    L.railThick,
    L.railD,
    0.007 * S,
    2,
    L.smoothness
  ));
  const railZOffsets = [-0.045 * S, -0.175 * S, -0.305 * S];
  for (const [rIdx, rz] of railZOffsets.entries()) {
    const rail = markNamedPart(makeMesh(`deck_slat_rail_${rIdx + 1}`, railGeo, matRail));
    rail.position.set(0, 0, rz);
    deckGroup.add(rail);
  }
  railGeo.dispose();

  // Front LED Underglow Accent Strip
  const frontLedBar = makeMesh(
    'front_underglow_bar',
    makeRoundedBox(innerSpanW * 0.76, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  frontLedBar.position.set(0, L.footH + L.frontH - 0.012 * S, halfD - 0.014 * S);
  animGroup.add(frontLedBar);

  // 2. Articulated Hinges & Prismatic Drawer (hinge_mechanism Contract)
  // Joint 1: Front Pull-Out Power & Pick Drawer (`prismatic_slide`)
  const drawerPivotY = L.footH + lowerFrameH * 0.52;
  const drawerPivotZ = halfD - 0.022 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_utility_pivot',
    animGroup,
    [-innerSpanW * 0.18, drawerPivotY, drawerPivotZ],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_utility_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  const drawerBox = markNamedPart(makeMesh(
    'utility_drawer_tray',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matChassis
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'utility_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, L.smoothness)),
    matCheek
  );
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerHandle = makeMesh(
    'utility_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
    matBrass
  );
  drawerHandle.position.set(0, 0, 0.020 * S);
  drawerOffset.add(drawerBox, drawerFace, drawerHandle);

  // Joint 2: Upper-Rear Hinged DI / Patch Vault Lid (`lid_pivot` at Z <= baseCenter.z, opens -X)
  const lidHingeY = L.footH + L.rearH;
  const lidHingeZ = -halfD + 0.018 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal(
    'lid_pivot',
    animGroup,
    [-innerSpanW * 0.22, lidHingeY, lidHingeZ],
    {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.15, 0, 0],
    pos: [0, 0, 0]
  });

  const lidShell = markNamedPart(makeMesh(
    'patch_vault_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.007 * S, 2, L.smoothness)),
    matCheek
  ));
  lidShell.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  const lidTab = makeMesh(
    'patch_vault_latch',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5)),
    matBrass
  );
  lidTab.position.set(0, L.lidH * 0.5, L.lidD + 0.006 * S);
  lidOffset.add(lidShell, lidTab);

  // 512px High-Contrast OLED Master Tuner & Level Telemetry Decal on Upper-Right Deck
  const tunerPodW = 0.24 * S;
  const tunerPodH = 0.042 * S;
  const tunerPodD = 0.125 * S;
  const tunerPod = markNamedPart(makeMesh(
    'master_tuner_unit',
    bakeConvexEdgeHighlight(makeRoundedBox(tunerPodW, tunerPodH, tunerPodD, 0.009 * S, 2, L.smoothness)),
    matChassis
  ));
  tunerPod.position.set(innerSpanW * 0.24, L.footH + L.rearH + tunerPodH * 0.5 - 0.006 * S, -halfD + rearHousingD * 0.5 + 0.012 * S);
  animGroup.add(tunerPod);

  const matTunerScreen = makeCanvasDecal('mat_tuner_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#101520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38465E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Strobe Tuning Meter Bars
    const barColors = ['#2F6FD6', '#2F6FD6', '#3B8C5A', '#00E5FF', '#3B8C5A', '#FF9E2C', '#C93B4B'];
    const barW = 42;
    const gap = 14;
    const startX = (w - (barColors.length * barW + (barColors.length - 1) * gap)) * 0.5;
    for (let i = 0; i < barColors.length; i++) {
      ctx2d.fillStyle = barColors[i];
      const bh = i === 3 ? 84 : 52;
      ctx2d.fillRect(startX + i * (barW + gap), 42 + (84 - bh) * 0.5, barW, bh);
    }

    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('E2 · 440Hz', w * 0.5, h - 42, w - 48);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal(
    'master_tuner_oled_screen',
    tunerPod,
    matTunerScreen,
    [tunerPodW * 0.82, tunerPodD * 0.72],
    {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  // 3. Stompboxes, Rotary Pots, Footswitches & Patch Cables on Sloped Deck
  const usableLeftX = -innerSpanW * 0.44;
  const usableRightX = hasExpressionPedal ? innerSpanW * 0.18 : innerSpanW * 0.44;
  const stompSpanX = usableRightX - usableLeftX;

  const pedalBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.pedalW,
    L.pedalH,
    L.pedalD,
    0.012 * S,
    2,
    L.smoothness,
    0.94
  ));
  const footswitchGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.008 * S],
    [0.008 * S, 0.008 * S],
    [0.008 * S, 0.020 * S],
    [0.013 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.011 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 10);
  const ledGemGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  const pedalMaterials = [matPedalA, matPedalB, matPedalC, matPedalD, matPedalA, matPedalB];
  const pedalCoords = [];

  for (let i = 0; i < pedalCount; i++) {
    const isTopRow = pedalCount >= 5 && i >= Math.ceil(pedalCount * 0.55);
    const rowCount = isTopRow
      ? pedalCount - Math.ceil(pedalCount * 0.55)
      : (pedalCount >= 5 ? Math.ceil(pedalCount * 0.55) : pedalCount);
    const idxInRow = isTopRow ? i - Math.ceil(pedalCount * 0.55) : i;
    const u = rowCount > 1 ? idxInRow / (rowCount - 1) : 0.5;

    const px = usableLeftX + u * stompSpanX;
    const pz = isTopRow ? -0.255 * S : -0.085 * S;
    const py = L.railThick * 0.5 + L.pedalH * 0.5 - 0.008 * S;
    pedalCoords.push([px, py, pz]);

    const pMat = pedalMaterials[i % pedalMaterials.length];
    const pedalMesh = markNamedPart(makeMesh(`stompbox_body_${i + 1}`, pedalBodyGeo, pMat));
    pedalMesh.position.set(px, py, pz);
    deckGroup.add(pedalMesh);

    const fSwitch = makeMesh(`stompbox_switch_${i + 1}`, footswitchGeo, matHardware);
    fSwitch.position.set(px, py + L.pedalH * 0.5 - 0.004 * S, pz + L.pedalD * 0.26);
    deckGroup.add(fSwitch);

    const led = makeMesh(`stompbox_led_${i + 1}`, ledGemGeo, matGlow, false);
    led.position.set(px, py + L.pedalH * 0.5 - 0.002 * S, pz + 0.005 * S);
    deckGroup.add(led);

    for (const kx of [-0.026 * S, 0.026 * S]) {
      const sideKey = kx < 0 ? 'l' : 'r';
      const knob = makeMesh(`stompbox_knob_${i + 1}_${sideKey}`, knobGeo, matBrass);
      knob.position.set(px + kx, py + L.pedalH * 0.5 - 0.004 * S, pz - L.pedalD * 0.24);
      deckGroup.add(knob);
    }
  }
  pedalBodyGeo.dispose();
  footswitchGeo.dispose();
  knobGeo.dispose();
  ledGemGeo.dispose();

  // Snaking Patch Cables connecting Adjacent Pedals
  for (let i = 0; i < pedalCoords.length - 1; i++) {
    const [ax, ay, az] = pedalCoords[i];
    const [bx, by, bz] = pedalCoords[i + 1];
    const midX = (ax + bx) * 0.5;
    const midZ = Math.min(az, bz) - 0.045 * S;
    const cableGeo = makeTaperedTube(
      [
        [ax + L.pedalW * 0.35, ay, az - 0.015 * S],
        [midX, ay + 0.032 * S, midZ],
        [bx - L.pedalW * 0.35, by, bz - 0.015 * S]
      ],
      0.0075 * S,
      10,
      8
    );
    const cable = makeMesh(`patch_cable_${i + 1}`, cableGeo, matRubber);
    deckGroup.add(cable);
  }

  // 4. Optional Articulated Expression / Wah Rocker Pedal (`wah_rocker_pivot`)
  if (hasExpressionPedal) {
    const wahX = innerSpanW * 0.34;
    const wahZ = -0.165 * S;
    const wahBaseH = 0.034 * S;
    const wahBaseY = L.railThick * 0.5 + wahBaseH * 0.5 - 0.008 * S;

    const wahBase = markNamedPart(makeMesh(
      'expression_pedal_base',
      bakeConvexEdgeHighlight(makeRoundedBox(L.wahW, wahBaseH, L.wahD, 0.010 * S, 2, L.smoothness)),
      matChassis
    ));
    wahBase.position.set(wahX, wahBaseY, wahZ);
    deckGroup.add(wahBase);

    const wahPivot = markNamedPart(mountPivotAtLocal(
      'wah_rocker_pivot',
      deckGroup,
      [wahX, wahBaseY + wahBaseH * 0.5, wahZ],
      {
        role: 'pedal_rocker',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-18, 18] },
        defaultOpenRatio: openAmount
      }
    ));
    const wahOffset = makeOffsetGroup(wahPivot, 'wah_rocker_offset', {
      rot: [(openAmount - 0.35) * 0.28, 0, 0],
      pos: [0, 0, 0]
    });

    const trunnion = makeStrutBetween(
      'expression_trunnion_pin',
      [-L.wahW * 0.46, 0, 0],
      [L.wahW * 0.46, 0, 0],
      0.011 * S,
      matHardware,
      { parent: wahOffset, embed: 0.010 * S }
    );
    void trunnion;

    const treadleH = 0.022 * S;
    const treadle = markNamedPart(makeMesh(
      'expression_treadle_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(L.wahW * 1.04, treadleH, L.wahD * 1.04, 0.008 * S, 2, L.smoothness)),
      matBrass
    ));
    treadle.position.set(0, treadleH * 0.5 + 0.006 * S, 0);

    const gripPad = makeMesh(
      'expression_grip_pad',
      makeRoundedBox(L.wahW * 0.86, 0.008 * S, L.wahD * 0.88, 0.004 * S, 1, 2.4),
      matRubber
    );
    gripPad.position.set(0, treadleH + 0.008 * S, 0);

    const treadleGlassLens = makeMesh(
      'expression_status_lens',
      makeRoundedBox(0.036 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.2),
      matGlass
    );
    treadleGlassLens.position.set(0, treadleH + 0.009 * S, -L.wahD * 0.36);

    wahOffset.add(treadle, gripPad, treadleGlassLens);
  }

  // 5. Standard Sockets & Physics Colliders
  addSocket(
    'tabletop_center',
    animGroup,
    [0, L.footH + L.rearH, -halfD + rearHousingD * 0.5 + 0.012 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket(
    'interior_socket',
    drawerOffset,
    [0, 0, -L.drawerD * 0.5],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small', 'vfx_status'] }
  );
  addSocket(
    'top_stack',
    lidOffset,
    [0, L.lidH, L.lidD * 0.5],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  for (let sIdx = 0; sIdx < 3; sIdx++) {
    const pCoord = pedalCoords[Math.min(sIdx, pedalCoords.length - 1)] || [0, 0, 0];
    addSocket(
      `slot_${sIdx + 1}`,
      deckGroup,
      [pCoord[0], pCoord[1] + L.pedalH * 0.5, pCoord[2]],
      [0, 0, 0],
      { accepts: ['prop_small', 'pickup', 'vfx_status'] }
    );
  }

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