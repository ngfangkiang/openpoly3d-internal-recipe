// Asset: tabletop_holo_projector | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tabletop_holo_projector',
  name: 'Tabletop Holo Projector',
  pack: 'retro_tech',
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
  affordances: ['placeable_table', 'openable_shroud', 'holo_projector', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'holo', 'projector', 'tabletop', 'scifi', 'device', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Central optical emitter well for holographic projections or data cores',
    top_stack: 'Top center of closed emitter shroud for stacking small desk items',
    slot_1: 'Front-right magnetic holo-disc dock for data cartridges or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_slate',
      options: ['cyber_slate', 'retro_ivory', 'tactical_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.58,
      step: 0.02
    },
    hasHoloProjection: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.80,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyber Slate Active',
      values: { colorway: 'cyber_slate', accentColor: '', chassisWidth: 0.44, hasHoloProjection: true, openAmount: 0.80, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standby',
      values: { colorway: 'retro_ivory', accentColor: '', chassisWidth: 0.36, hasHoloProjection: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Command Brass',
      values: { colorway: 'tactical_brass', accentColor: '', chassisWidth: 0.58, hasHoloProjection: true, openAmount: 0.90, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Red Alert',
      values: { colorway: 'cyber_slate', accentColor: '#FF3B6B', chassisWidth: 0.48, hasHoloProjection: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Calibration Deck',
      values: { colorway: 'retro_ivory', accentColor: '#FF9E2C', chassisWidth: 0.52, hasHoloProjection: false, openAmount: 0.35, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'holo_data_cartridge',
    'retro_crt_terminal',
    'desk_signal_oscilloscope',
    'portable_power_cell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_slate', 'retro_ivory', 'tactical_brass'], 'cyber_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.36, 0.58, 0.44);
  const hasHoloProjection = options.hasHoloProjection !== undefined ? Boolean(options.hasHoloProjection) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.80);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasHoloProjection, openAmount, nightMode, scale: scaleVal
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
    cyber_slate:    { body: '#4A5566', trim: '#2E3540', metal: '#B8C4D0', accentMetal: '#D4A24C', rubber: '#262B33', holo: '#00E5FF', lever: '#E04F5F' },
    retro_ivory:    { body: '#E5DCCB', trim: '#7A7265', metal: '#A8B2BD', accentMetal: '#C98A3C', rubber: '#383430', holo: '#3FB950', lever: '#D9534F' },
    tactical_brass: { body: '#3E4A42', trim: '#2B312D', metal: '#D4A24C', accentMetal: '#8F9AA6', rubber: '#222624', holo: '#FF9E2C', lever: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_slate;
  const holoHex = resolveHex(accentColor, pal.holo);

  const S = scaleVal;
  const baseW = chassisWidth * S;
  const baseD = 0.36 * S;
  const baseH = 0.125 * S;
  const footH = 0.024 * S;
  const wallRim = 0.036 * S;
  const recessDepth = baseH * 0.62;
  const deckW = baseW * 0.86;
  const deckH = 0.056 * S;
  const deckD = 0.072 * S;
  const lidH = 0.044 * S;
  const lidArchH = 0.046 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const wellFloorY = footH + baseH - recessDepth;
  const rBezel = Math.min(baseW, baseD) * 0.28;
  const rLens = rBezel * 0.64;
  const lensTopY = wellFloorY + 0.054 * S;
  const holoCenterY = lidHingeY + 0.22 * S;
  const rHoloCore = Math.min(baseW, baseD) * 0.19;
  const rRingOuter = rHoloCore * 1.56;
  const rRingInner = rHoloCore * 1.26;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallRim, recessDepth,
    deckW, deckH, deckD, lidH, lidArchH, lidHingeY, lidHingeZ,
    wellFloorY, rBezel, rLens, lensTopY, holoCenterY, rHoloCore,
    rRingOuter, rRingInner, smoothVal
  });

  const matChassis = makeMat('mat_holo_chassis', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_holo_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.12, microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_holo_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_holo_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matAccentMetal = makeMat('mat_holo_accent_metal', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matLever = makeMat('mat_holo_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
  });
  const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.12,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.42,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'glass_clear', {
    color: holoHex, roughness: 0.12, metalness: 0.05,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.10 : 0.32,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.32,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_slate;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_holo_chassis) matByName.mat_holo_chassis.color.set(p.body);
    if (matByName.mat_holo_trim) matByName.mat_holo_trim.color.set(p.trim);
    if (matByName.mat_holo_rubber) matByName.mat_holo_rubber.color.set(p.rubber);
    if (matByName.mat_holo_metal) matByName.mat_holo_metal.color.set(p.metal);
    if (matByName.mat_holo_accent_metal) matByName.mat_holo_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_holo_lever) matByName.mat_holo_lever.color.set(p.lever);
    if (matByName.mat_holo_core) {
      matByName.mat_holo_core.color.set(hHex);
      setDayEmissive(matByName.mat_holo_core, hHex, 0.42);
      setNightEmissive(matByName.mat_holo_core, hHex, 1.45);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(hHex);
      setDayEmissive(matByName.mat_holo_beam, hHex, 0.32);
      setNightEmissive(matByName.mat_holo_beam, hHex, 1.10);
    }
  });

  // 1. Primary Chassis Base with True Recessed Emitter Cavity
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallRim, L.recessDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('projector_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const lowerSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, 0.022 * S, L.baseD * 0.94, 0.008 * S, 2, L.smoothVal));
  const lowerSkirt = makeMesh('projector_lower_skirt', lowerSkirtGeo, matTrim);
  lowerSkirt.position.set(0, L.footH + 0.005 * S, 0);
  animGroup.add(lowerSkirt);
  lowerSkirtGeo.dispose();

  // 4 Rubberized Feet & Corner Bumpers
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.007 * S], [0.028 * S, L.footH], [0, L.footH]
  ], 12);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.78, 0.032 * S, 0.008 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rubber_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Side Cooling Vents & Carry Handles
  const sidePodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.56, L.baseD * 0.62, 0.008 * S, 2, L.smoothVal));
  const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, L.baseD * 0.46, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pod = makeMesh(`side_pod_${sideTag}`, sidePodGeo, matTrim);
    pod.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.48, -0.01 * S);
    animGroup.add(pod);

    for (let vi = 0; vi < 3; vi++) {
      const fin = makeMesh(`vent_fin_${sideTag}_${vi + 1}`, ventFinGeo, matMetal);
      fin.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * (0.34 + vi * 0.14), -0.01 * S);
      animGroup.add(fin);
    }

    const handlePts = [
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.50, -0.085 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.50, -0.072 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.50,  0.052 * S],
      [sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.50,  0.065 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 16, 8, { profile: 'round' });
    const handle = makeMesh(`side_handle_${sideTag}`, handleGeo, matAccentMetal);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  sidePodGeo.dispose();
  ventFinGeo.dispose();

  // 2. Front Control Console Deck, Telemetry Screen, Toggle Lever & Cartridge Dock
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.010 * S, 2, L.smoothVal, 0.94));
  const consoleMesh = markNamedPart(makeMesh('front_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.footH + L.deckH * 0.56, L.baseD * 0.5 + L.deckD * 0.36);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.deckW * 0.36, L.deckH * 0.68, 0.016 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
  const screenBezel = makeMesh('console_screen_bezel', screenBezelGeo, matMetal);
  screenBezel.position.set(-L.deckW * 0.24, L.footH + L.deckH * 0.58, L.baseD * 0.5 + L.deckD * 0.82);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_holo_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('HOLO-MK4', 24, 52, w - 48);
    for (let i = 0; i < 8; i++) {
      const barH = 22 + ((i * 37) % 44);
      ctx2d.fillStyle = i % 3 === 0 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(26 + i * 24, h - 22 - barH, 14, barH);
    }
  }, { width: 256, height: 128, roughness: 0.18, metalness: 0.10, transparent: false, emissive: '#00E5FF', emissiveIntensity: 0.35 });
  mountSurfaceDecal('console_screen_ui', screenBezel, matScreenDecal, [L.deckW * 0.31, L.deckH * 0.52], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Front Tactile Buttons & Glowing Status LEDs
  const btnGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (let bi = 0; bi < 3; bi++) {
    const bx = (-0.028 + bi * 0.028) * S;
    const btn = makeMesh(`console_btn_${bi + 1}`, btnGeo, bi === 1 ? matAccentMetal : matMetal);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(bx, L.footH + L.deckH * 0.44, L.baseD * 0.5 + L.deckD * 0.80);
    animGroup.add(btn);

    const led = makeMesh(`console_led_${bi + 1}`, ledGeo, matHoloCore, false);
    led.position.set(bx, L.footH + L.deckH * 0.78, L.baseD * 0.5 + L.deckD * 0.84);
    animGroup.add(led);
  }
  btnGeo.dispose();
  ledGeo.dispose();

  // Articulated Toggle Lever (High-Contrast Interactive Affordance)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const leverBase = makeMesh('lever_housing', leverBaseGeo, matMetal);
  leverBase.position.set(L.deckW * 0.18, L.footH + L.deckH * 0.58, L.baseD * 0.5 + L.deckD * 0.82);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.deckW * 0.18, L.footH + L.deckH * 0.58, L.baseD * 0.5 + L.deckD * 0.86
  ], {
    role: 'power_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: hasHoloProjection ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [hasHoloProjection ? -0.45 : 0.45, 0, 0] });
  const leverStemGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.030 * S], [0, 0.030 * S]], 8);
  const leverStem = makeMesh('lever_stem', leverStemGeo, matMetal);
  leverStem.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnob = makeMesh('lever_knob', new THREE.SphereGeometry(0.011 * S, 10, 8), matLever);
  leverKnob.position.set(0, 0, 0.032 * S);
  leverOffset.add(leverKnob);

  // Front-Right Holo-Disc Cartridge Dock
  const dockBezelGeo = makeRecessedPanel(0.068 * S, 0.022 * S, 0.020 * S, 0.005 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
  const dockBezel = makeMesh('cartridge_dock_bezel', dockBezelGeo, matAccentMetal);
  dockBezel.position.set(L.deckW * 0.36, L.footH + L.deckH * 0.54, L.baseD * 0.5 + L.deckD * 0.82);
  animGroup.add(dockBezel);
  dockBezelGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.009 * S, 0.028 * S, 0.003 * S, 1, 2.8));
  const cartMesh = makeMesh('holo_data_disc', cartGeo, matHoloCore, false);
  cartMesh.position.set(L.deckW * 0.36, L.footH + L.deckH * 0.54, L.baseD * 0.5 + L.deckD * 0.90);
  animGroup.add(cartMesh);
  cartGeo.dispose();

  // 3. Back-3/4 Polish: Rear Heatsink Fins, Power Ports & Spec Nameplate (Strictly Below Lid Hinge!)
  const heatsinkFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.44, 0.022 * S, 0.003 * S, 1, 2.8));
  for (let hi = -2; hi <= 2; hi++) {
    const fin = makeMesh(`rear_heatsink_fin_${hi + 3}`, heatsinkFinGeo, matMetal);
    fin.position.set(hi * 0.026 * S, L.footH + L.baseH * 0.36, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  heatsinkFinGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const port = makeMesh(`rear_power_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matAccentMetal);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(sx * (L.baseW * 0.34), L.footH + L.baseH * 0.36, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('OP3D // HOLO-04', 18, 40, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.30 });
  mountSurfaceDecal('rear_spec_nameplate', baseMesh, matRearPlate, [L.baseW * 0.36, 0.026 * S], {
    face: '-z',
    offsetUV: [0, 0.028 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optical Emitter Well (Top-Down Focal Detail)
  const wellPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.wallRim * 2.15, 0.010 * S, L.baseD - L.wallRim * 2.15, 0.004 * S, 1, 2.8));
  const wellPlate = makeMesh('emitter_well_plate', wellPlateGeo, matTrim);
  wellPlate.position.set(0, L.wellFloorY + 0.006 * S, 0);
  animGroup.add(wellPlate);
  wellPlateGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rBezel * 1.08, 0],
    [L.rBezel * 1.05, 0.016 * S],
    [L.rBezel * 0.92, 0.030 * S],
    [L.rBezel * 0.78, 0.036 * S],
    [L.rLens * 0.95, 0.032 * S],
    [0, 0.024 * S]
  ], 20);
  const bezelMesh = markNamedPart(makeMesh('emitter_lens_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, L.wellFloorY + 0.008 * S, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const coreDiscGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.86, 0], [L.rLens * 0.82, 0.012 * S], [0, 0.014 * S]
  ], 18);
  const coreDisc = makeMesh('emitter_core_disc', coreDiscGeo, matHoloCore, false);
  coreDisc.position.set(0, L.wellFloorY + 0.030 * S, 0);
  animGroup.add(coreDisc);
  coreDiscGeo.dispose();

  const lensDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.94, 0.012 * S],
    [L.rLens * 0.70, 0.022 * S],
    [L.rLens * 0.35, 0.027 * S],
    [0, 0.028 * S]
  ], 18);
  const lensDome = markNamedPart(makeMesh('emitter_condenser_lens', lensDomeGeo, matGlass, false));
  lensDome.position.set(0, L.wellFloorY + 0.032 * S, 0);
  animGroup.add(lensDome);
  lensDomeGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0.008 * S, 0.032 * S], [-0.008 * S, 0.032 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let pi = 0; pi < 4; pi++) {
    const ang = Math.PI * 0.25 + pi * Math.PI * 0.5;
    const prism = makeMesh(`focus_prism_${pi + 1}`, prismGeo, matAccentMetal);
    prism.position.set(Math.cos(ang) * L.rBezel * 1.02, L.wellFloorY + 0.014 * S, Math.sin(ang) * L.rBezel * 1.02);
    prism.rotation.y = -ang + Math.PI * 0.5;
    prism.rotation.x = 0.28;
    animGroup.add(prism);
  }
  prismGeo.dispose();

  // 5. Rear Hinge Knuckles & Articulated Emitter Shroud Lid (`lid_pivot`)
  const knuckleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.034 * S], [0, 0.034 * S]], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matAccentMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.28) + 0.017 * S, L.lidHingeY - 0.002 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const shroudGeo = makeVaultedChestBox(
    L.baseW * 0.94, L.baseW * 0.84, L.lidH, L.baseD * 0.94, L.baseD * 0.84, L.lidArchH,
    { hollow: true, wallThickness: 0.022 * S }
  );
  const shroudMesh = markNamedPart(makeMesh('emitter_shroud_lid', shroudGeo, matChassis));
  shroudMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(shroudMesh);
  shroudGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.030 * S, 0.032 * S, L.lidH + 0.010 * S, L.baseD * 0.96, L.baseD * 0.86, L.lidArchH + 0.008 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const rib = makeMesh(`shroud_rib_${rIdx}`, ribGeo, matMetal);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const viewportGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.012 * S], [0.042 * S, 0.014 * S], [0, 0.010 * S]
  ], 16);
  const viewportRing = makeMesh('shroud_top_viewport', viewportGeo, matAccentMetal);
  viewportRing.position.set(0, L.lidH + L.lidArchH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(viewportRing);
  viewportGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const latch = makeMesh('shroud_front_latch', latchGeo, matAccentMetal);
  latch.position.set(0, 0.004 * S, L.baseD * 0.97 + 0.008 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 6. Holographic Projection Core & Orbital Gimbal Rings (Active when hasHoloProjection && lid open)
  if (hasHoloProjection && openAmount >= 0.20) {
    const beamH = L.holoCenterY - L.lensTopY;
    const beamGeo = makeLatheProfile([
      [L.rLens * 0.72, 0],
      [L.rRingOuter * 0.92, beamH * 0.88],
      [L.rRingOuter * 0.65, beamH]
    ], 18);
    const beamMesh = markNamedPart(makeMesh('holo_projection_beam', beamGeo, matHoloBeam, false));
    beamMesh.position.set(0, L.lensTopY, 0);
    beamMesh.userData.allowFloat = true;
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.75 }
    }));

    const planetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHoloCore, 1)));
    const planetMesh = markNamedPart(makeMesh('holo_core_planet', planetGeo, matHoloCore, false));
    planetMesh.userData.allowFloat = true;
    corePivot.add(planetMesh);
    planetGeo.dispose();

    const eqBandGeo = new THREE.TorusGeometry(L.rHoloCore * 1.18, 0.0045 * S, 8, 24);
    const eqBand = makeMesh('holo_equator_band', eqBandGeo, matHoloCore, false);
    eqBand.rotation.x = Math.PI * 0.5;
    eqBand.userData.allowFloat = true;
    corePivot.add(eqBand);
    eqBandGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let ni = 0; ni < 3; ni++) {
      const a = ni * ((Math.PI * 2) / 3);
      const nodeMesh = makeMesh(`holo_data_node_${ni + 1}`, nodeGeo, matHoloCore, false);
      nodeMesh.position.set(Math.cos(a) * L.rRingInner, (ni - 1) * 0.022 * S, Math.sin(a) * L.rRingInner);
      nodeMesh.userData.allowFloat = true;
      corePivot.add(nodeMesh);
    }
    nodeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.holoCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 0.55 }
    }));
    const ringTiltedOffset = makeOffsetGroup(ringOuterPivot, 'holo_ring_tilt_offset', { rot: [0.38, 0, -0.24] });

    const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.0055 * S, 8, 32);
    const outerRing = makeMesh('holo_gimbal_ring_outer', outerRingGeo, matHoloCore, false);
    outerRing.rotation.x = Math.PI * 0.5;
    outerRing.userData.allowFloat = true;
    ringTiltedOffset.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.004 * S, 8, 28);
    const innerRing = makeMesh('holo_gimbal_ring_inner', innerRingGeo, matHoloBeam, false);
    innerRing.rotation.x = Math.PI * 0.5 + 0.55;
    innerRing.userData.allowFloat = true;
    ringTiltedOffset.add(innerRing);
    innerRingGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lensTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.deckW * 0.36, L.footH + L.deckH * 0.54, L.baseD * 0.5 + L.deckD * 0.94], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_projector_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shroudMesh, {
    name: 'col_emitter_shroud',
    type: 'box',
    parentNode: lidOffset,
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