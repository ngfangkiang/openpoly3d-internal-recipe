// Asset: beam_splitter_teleprompter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Broadcast 45-degree beam splitter teleprompter rig with articulated optical hood,
// sliding 15mm rail cinema camera sled, live script display, and tripod pedestal.

export const meta = {
  id: 'beam_splitter_teleprompter',
  name: 'Beam Splitter Teleprompter',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['studio_equipment', 'openable_optical_hood', 'sliding_camera_sled', 'on_air_tally'],
  sceneTags: ['teleprompter', 'broadcast', 'creator_studio', 'camera', 'studio', 'streaming', 'video'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory rail on optical hood for tally light, mic, or field monitor',
    interior_socket: 'Sliding 15mm rail quick-release sled mount for cinema camera or DSLR',
    tabletop_center: 'Front teleprompter monitor tray bed for tablet or broadcast display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'studio_silver', 'cinema_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.75,
      step: 0.10
    },
    hasCameraRig: {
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
      label: 'Broadcast Studio Rig',
      values: { colorway: 'broadcast_obsidian', accentColor: '', standHeight: 1.45, hasCameraRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Seated Desk Prompter',
      values: { colorway: 'studio_silver', accentColor: '', standHeight: 1.15, hasCameraRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cinema Pedestal',
      values: { colorway: 'cinema_olive', accentColor: '', standHeight: 1.75, hasCameraRig: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'On-Air Studio Live',
      values: { colorway: 'broadcast_obsidian', accentColor: '#FF3B6B', standHeight: 1.55, hasCameraRig: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Optical Hood',
      values: { colorway: 'studio_silver', accentColor: '#00E5FF', standHeight: 1.35, hasCameraRig: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_key_softbox_light',
    'broadcast_boom_microphone',
    'director_video_switcher_desk',
    'acoustic_foam_studio_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'studio_silver', 'cinema_olive'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.15, 1.75, 1.45);
  const hasCameraRig = options.hasCameraRig !== undefined ? Boolean(options.hasCameraRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCameraRig, openAmount, nightMode, scale: S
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
    broadcast_obsidian: {
      chassis: '#2A2F38',
      metal: '#9BA8B8',
      darkMetal: '#1E222A',
      rubber: '#23262C',
      shroud: '#1A1D23',
      trimAccent: '#D94343',
      tally: '#FF3B6B',
      script: '#00E5FF'
    },
    studio_silver: {
      chassis: '#C4CDD6',
      metal: '#DCE4EC',
      darkMetal: '#38404C',
      rubber: '#2B3038',
      shroud: '#252A33',
      trimAccent: '#2F6FD6',
      tally: '#FF4B5C',
      script: '#00E5FF'
    },
    cinema_olive: {
      chassis: '#455046',
      metal: '#B4AEA0',
      darkMetal: '#262C27',
      rubber: '#232623',
      shroud: '#1E231F',
      trimAccent: '#D4A24C',
      tally: '#FF9E2C',
      script: '#7CE8A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const tallyHex = resolveHex(accentColor, pal.tally);
  const scriptHex = resolveHex(accentColor, pal.script);

  const headY = (standHeight - 0.26) * S;
  const crownY = headY - 0.24 * S;
  const spreaderY = 0.28 * S;
  const footH = 0.036 * S;
  const rFootSpan = 0.44 * S;
  const rCrown = 0.068 * S;
  const rSpreader = 0.056 * S;
  const railY = headY + 0.068 * S;
  const railSpanX = 0.062 * S;
  const railFrontZ = 0.34 * S;
  const railRearZ = -0.36 * S;
  const trayW = 0.36 * S;
  const trayH = 0.038 * S;
  const trayD = 0.28 * S;
  const trayZ = 0.16 * S;
  const trayTopY = railY + 0.022 * S + trayH;
  const hoodW = 0.38 * S;
  const hoodH = 0.30 * S;
  const hoodD = 0.29 * S;
  const hoodHingeZ = trayZ - trayD * 0.45;
  const sledRestZ = -0.17 * S;
  const sledSlideStroke = 0.11 * S;

  const L = strictLayout({
    S, headY, crownY, spreaderY, footH, rFootSpan, rCrown, rSpreader,
    railY, railSpanX, railFrontZ, railRearZ,
    trayW, trayH, trayD, trayZ, trayTopY,
    hoodW, hoodH, hoodD, hoodHingeZ,
    sledRestZ, sledSlideStroke,
    smooth: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_prompter_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.65,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_prompter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_prompter_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_prompter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matShroud = makeMat('mat_prompter_shroud', 'cloth_accent', {
    color: pal.shroud, roughness: 0.88, metalness: 0.01,
    microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_prompter_accent', 'secondary_trim', {
    color: pal.trimAccent, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_beamsplitter_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.08, metalness: 0.22,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLensGlass = makeMat('mat_camera_lens_glass', 'glass_clear', {
    color: '#2B6CA3', roughness: 0.08, metalness: 0.38,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });
  const matTally = makeMat('mat_tally_led', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.10,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.28,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBatteryLed = makeMat('mat_battery_led', 'emissive_core', {
    color: '#4CE07A', roughness: 0.16, metalness: 0.08,
    emissive: '#4CE07A', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#4CE07A', dayEmissiveIntensity: 0.22,
    nightEmissive: '#4CE07A', nightEmissiveIntensity: 1.25
  });

  const matScriptDecal = makeCanvasDecal('mat_script_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#090D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#131C2B';
    ctx2d.fillRect(14, 14, w - 28, 56);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(42, 42, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ON AIR  00:14:28', 66, 51, w - 96);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, 78, w - 28, 4);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(22, 168);
    ctx2d.lineTo(54, 186);
    ctx2d.lineTo(22, 204);
    ctx2d.closePath();
    ctx2d.fill();
    const lines = [
      'WELCOME BACK TO LIVE',
      'STUDIO BROADCASTING.',
      'KEEP EYE CONTACT ON',
      'THE OPTICAL GLASS.',
      'NEXT CUE: DEMO REEL'
    ];
    ctx2d.font = 'bold 34px sans-serif';
    lines.forEach((line, idx) => {
      ctx2d.fillStyle = idx === 1 ? '#FFF4C2' : '#EBF4FF';
      ctx2d.fillText(line, 66, 140 + idx * 62, w - 88);
    });
    ctx2d.fillStyle = '#1B283C';
    ctx2d.fillRect(14, h - 54, w - 28, 38);
    ctx2d.fillStyle = '#7CE8A8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SPEED: 1.2x   MIRROR: HORIZ   HDMI-1', 26, h - 28, w - 52);
  }, {
    width: 512, height: 512, roughness: 0.16, metalness: 0.04,
    transparent: false,
    emissive: scriptHex, emissiveIntensity: nightMode ? 0.95 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matCamStatusDecal = makeCanvasDecal('mat_cam_status_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3E58';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('REC 4K 60P', 24, 46, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ISO 800  F2.8  180d', 24, 88, w - 48);
    ctx2d.fillStyle = '#7CE8A8';
    ctx2d.fillText('CH1 |||||||||  CH2 ||||||||', 24, 130, w - 48);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillText('BAT 94%   SSD 42m', 24, 174, w - 48);
  }, {
    width: 256, height: 200, roughness: 0.18, metalness: 0.06,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const tHex = rHex(applied.accentColor, p.tally);
    if (matByName.mat_prompter_chassis) matByName.mat_prompter_chassis.color.set(p.chassis);
    if (matByName.mat_prompter_metal) matByName.mat_prompter_metal.color.set(p.metal);
    if (matByName.mat_prompter_dark_metal) matByName.mat_prompter_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_prompter_rubber) matByName.mat_prompter_rubber.color.set(p.rubber);
    if (matByName.mat_prompter_shroud) matByName.mat_prompter_shroud.color.set(p.shroud);
    if (matByName.mat_prompter_accent) matByName.mat_prompter_accent.color.set(p.trimAccent);
    if (matByName.mat_tally_led) {
      matByName.mat_tally_led.color.set(tHex);
      setDayEmissive(matByName.mat_tally_led, tHex, 0.28);
      setNightEmissive(matByName.mat_tally_led, tHex, 1.65);
    }
    if (matByName.mat_battery_led) {
      setDayEmissive(matByName.mat_battery_led, '#4CE07A', 0.22);
      setNightEmissive(matByName.mat_battery_led, '#4CE07A', 1.25);
    }
    if (matByName.mat_script_screen) {
      setDayEmissive(matByName.mat_script_screen, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_script_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_cam_status_screen) {
      setDayEmissive(matByName.mat_cam_status_screen, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_cam_status_screen, '#FFFFFF', 0.85);
    }
  });

  // 1. Tripod Pedestal, Twin-Tube Legs, Spreader & Center Column
  const spiderHubGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.018 * S],
    [0.054 * S, 0.058 * S], [0.044 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const spiderHub = markNamedPart(makeMesh('tripod_spreader_hub', spiderHubGeo, matDarkMetal));
  spiderHub.position.set(0, L.spreaderY - 0.032 * S, 0);
  animGroup.add(spiderHub);
  spiderHubGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.078 * S, 0.022 * S],
    [0.076 * S, 0.072 * S], [0.064 * S, 0.088 * S], [0, 0.088 * S]
  ], 16);
  const tripodCrown = markNamedPart(makeMesh('tripod_crown_collar', crownGeo, matChassis));
  tripodCrown.position.set(0, L.crownY - 0.044 * S, 0);
  animGroup.add(tripodCrown);
  crownGeo.dispose();

  const colHeight = L.headY - L.spreaderY + 0.06 * S;
  const colGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, colHeight * 0.56],
    [0.038 * S, colHeight * 0.57], [0.038 * S, colHeight * 0.65],
    [0.024 * S, colHeight * 0.66], [0.024 * S, colHeight], [0, colHeight]
  ], 14);
  const centerCol = markNamedPart(makeMesh('tripod_center_column', colGeo, matMetal));
  centerCol.position.set(0, L.spreaderY - 0.02 * S, 0);
  animGroup.add(centerCol);
  colGeo.dispose();

  const elevCollarGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.050 * S, 0.015 * S],
    [0.050 * S, 0.048 * S], [0.044 * S, 0.058 * S], [0, 0.058 * S]
  ], 14);
  const elevCollar = makeMesh('tripod_elevation_lock', elevCollarGeo, matDarkMetal);
  elevCollar.position.set(0, L.crownY + 0.036 * S, 0);
  animGroup.add(elevCollar);
  elevCollarGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.042 * S, 0.016 * S],
    [0.028 * S, L.footH], [0, L.footH]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const legAngles = [0.96, -0.96, Math.PI];
  const legTags = ['fl', 'fr', 'rear'];

  for (let i = 0; i < legAngles.length; i++) {
    const a = legAngles[i];
    const tag = legTags[i];
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const tx = Math.cos(a);
    const tz = -Math.sin(a);

    const fx = sx * L.rFootSpan;
    const fz = sz * L.rFootSpan;
    const cx = sx * L.rCrown;
    const cz = sz * L.rCrown;

    const foot = makeMesh(`tripod_foot_${tag}`, footPadGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const tubeSep = 0.018 * S;
    for (const sgn of [-1, 1]) {
      const ox = tx * tubeSep * sgn;
      const oz = tz * tubeSep * sgn;
      makeStrutBetween(
        `tripod_leg_${tag}_${sgn > 0 ? 'a' : 'b'}`,
        [fx + ox * 0.55, L.footH * 0.65, fz + oz * 0.55],
        [cx + ox, L.crownY, cz + oz],
        0.011 * S,
        matDarkMetal,
        { parent: animGroup, embed: 0.014 * S }
      );
    }

    const midT = 0.34;
    const mx = fx + (cx - fx) * midT;
    const my = L.footH + (L.crownY - L.footH) * midT;
    const mz = fz + (cz - fz) * midT;
    makeStrutBetween(
      `tripod_spreader_${tag}`,
      [sx * (L.rSpreader - 0.008 * S), L.spreaderY, sz * (L.rSpreader - 0.008 * S)],
      [mx, my, mz],
      0.010 * S,
      matMetal,
      { parent: animGroup, embed: 0.014 * S }
    );

    const lockT = 0.56;
    const lockClamp = makeMesh(`tripod_leg_lock_${tag}`, clampGeo, matAccent);
    lockClamp.position.set(
      fx + (cx - fx) * lockT,
      L.footH + (L.crownY - L.footH) * lockT,
      fz + (cz - fz) * lockT
    );
    lockClamp.rotation.y = a;
    animGroup.add(lockClamp);
  }
  footPadGeo.dispose();
  clampGeo.dispose();

  // 2. Fluid Pan-Tilt Head, Pan Handle & Twin 15mm Studio Rails
  const fluidHead = markNamedPart(makeMesh(
    'fluid_pan_tilt_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.16 * S, 0.016 * S, 2, L.smooth)),
    matChassis
  ));
  fluidHead.position.set(0, L.headY, 0);
  animGroup.add(fluidHead);

  const tensionKnobGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S],
    [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const tensionKnob = makeMesh('fluid_head_tension_knob', tensionKnobGeo, matAccent);
  tensionKnob.rotation.z = -Math.PI * 0.5;
  tensionKnob.position.set(0.068 * S, L.headY + 0.006 * S, 0.012 * S);
  animGroup.add(tensionKnob);
  tensionKnobGeo.dispose();

  const panHandleGeo = makeTaperedTube([
    [-0.062 * S, L.headY - 0.004 * S, -0.02 * S],
    [-0.125 * S, L.headY - 0.028 * S, -0.14 * S],
    [-0.145 * S, L.headY - 0.088 * S, -0.28 * S]
  ], [0.009 * S, 0.010 * S, 0.013 * S], 14, 8);
  const panHandle = markNamedPart(makeMesh('fluid_pan_handle', panHandleGeo, matRubber));
  animGroup.add(panHandle);
  panHandleGeo.dispose();

  const railBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  const centerRailBlock = markNamedPart(makeMesh('rail_clamp_center', railBlockGeo, matDarkMetal));
  centerRailBlock.position.set(0, L.railY, 0);
  const frontRailBlock = makeMesh('rail_clamp_front', railBlockGeo, matDarkMetal);
  frontRailBlock.position.set(0, L.railY, L.railFrontZ - 0.028 * S);
  const rearRailBlock = makeMesh('rail_clamp_rear', railBlockGeo, matDarkMetal);
  rearRailBlock.position.set(0, L.railY, L.railRearZ + 0.028 * S);
  animGroup.add(centerRailBlock, frontRailBlock, rearRailBlock);
  railBlockGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `studio_rail_15mm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.railSpanX, L.railY, L.railRearZ],
      [sgn * L.railSpanX, L.railY, L.railFrontZ],
      0.0095 * S,
      matMetal,
      { parent: animGroup, embed: 0.008 * S }
    );
  }

  // 3. Front Teleprompter Monitor Tray & Live Script Screen
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const monitorTray = markNamedPart(makeMesh('prompter_monitor_tray', trayGeo, matChassis));
  monitorTray.position.set(0, L.trayTopY - L.trayH * 0.5, L.trayZ);
  animGroup.add(monitorTray);
  trayGeo.dispose();

  const screenBed = makeMesh(
    'prompter_screen_bed',
    makeRoundedBox(L.trayW - 0.052 * S, 0.008 * S, L.trayD - 0.052 * S, 0.003 * S, 1, 2.6),
    matDarkMetal
  );
  screenBed.position.set(0, L.trayTopY - 0.011 * S, L.trayZ);
  animGroup.add(screenBed);

  mountSurfaceDecal(
    'prompter_script_decal',
    screenBed,
    matScriptDecal,
    [L.trayW - 0.062 * S, L.trayD - 0.062 * S],
    { face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup }
  );

  const portHub = makeMesh(
    'prompter_io_module',
    makeRoundedBox(0.14 * S, 0.024 * S, 0.052 * S, 0.006 * S, 1, 2.6),
    matDarkMetal
  );
  portHub.position.set(0, L.railY + 0.016 * S, L.trayZ - L.trayD * 0.22);
  animGroup.add(portHub);

  // 4. Articulated 45-Degree Beam Splitter Optical Hood (Hinge Mechanism)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.trayTopY, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 10] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.36, 0, 0] });

  const bafflePts = [
    [-0.022 * S, 0],
    [L.hoodD, 0],
    [L.hoodD + 0.026 * S, L.hoodH * 0.86],
    [L.hoodD * 0.90, L.hoodH],
    [-0.022 * S, L.hoodH]
  ];
  const baffleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bafflePts, 0.018 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const hingeKnobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S],
    [0.020 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const baffle = markNamedPart(makeMesh(`optical_hood_side_${tag}`, baffleGeo, matChassis));
    baffle.position.set(sgn * (L.hoodW * 0.5 - 0.009 * S), 0, 0);
    lidOffset.add(baffle);

    const knob = makeMesh(`hood_hinge_knob_${tag}`, hingeKnobGeo, matAccent);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * (L.hoodW * 0.5 + 0.002 * S), 0.018 * S, 0.004 * S);
    lidOffset.add(knob);
  }
  baffleGeo.dispose();
  hingeKnobGeo.dispose();

  const hoodTop = markNamedPart(makeMesh(
    'optical_hood_brow',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.014 * S, 0.022 * S, L.hoodD + 0.056 * S, 0.008 * S, 2, L.smooth)),
    matChassis
  ));
  hoodTop.position.set(0, L.hoodH + 0.006 * S, L.hoodD * 0.5 + 0.006 * S);
  lidOffset.add(hoodTop);

  // 45-degree Beam Splitter Glass Frame (top leans +Z, reflects +Y monitor toward +Z presenter)
  const glassGroup = makeGroup('beamsplitter_glass_frame');
  glassGroup.position.set(0, L.hoodH * 0.50, L.hoodD * 0.48);
  glassGroup.rotation.x = Math.PI * 0.25;
  lidOffset.add(glassGroup);

  const glassW = L.hoodW - 0.038 * S;
  const glassH = L.hoodH * 1.14;
  const frameBarW = 0.016 * S;
  const frameThick = 0.012 * S;

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(glassW, frameBarW, frameThick, 0.004 * S, 1, 2.6));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarW, glassH - frameBarW * 1.6, frameThick, 0.004 * S, 1, 2.6));
  const topBar = makeMesh('glass_frame_top', hBarGeo, matMetal);
  topBar.position.set(0, glassH * 0.5 - frameBarW * 0.5, 0);
  const botBar = makeMesh('glass_frame_bot', hBarGeo, matMetal);
  botBar.position.set(0, -glassH * 0.5 + frameBarW * 0.5, 0);
  const leftBar = makeMesh('glass_frame_l', vBarGeo, matMetal);
  leftBar.position.set(glassW * 0.5 - frameBarW * 0.5, 0, 0);
  const rightBar = makeMesh('glass_frame_r', vBarGeo, matMetal);
  rightBar.position.set(-glassW * 0.5 + frameBarW * 0.5, 0, 0);
  glassGroup.add(topBar, botBar, leftBar, rightBar);
  hBarGeo.dispose();
  vBarGeo.dispose();

  const glassPane = markNamedPart(makeMesh(
    'beamsplitter_optical_glass',
    makeRoundedBox(glassW - frameBarW * 1.8, glassH - frameBarW * 1.8, 0.004 * S, 0.001 * S, 1, 2.6),
    matGlass,
    false
  ));
  glassGroup.add(glassPane);

  // Top Broadcast Tally Light Bar & Cold-Shoe Mounts
  const tallyHousing = markNamedPart(makeMesh(
    'tally_light_housing',
    makeRecessedPanel(0.16 * S, 0.036 * S, 0.044 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
    matDarkMetal
  ));
  tallyHousing.position.set(0, L.hoodH + 0.032 * S, L.hoodD * 0.72);
  lidOffset.add(tallyHousing);

  const tallyLens = markNamedPart(makeMesh(
    'tally_light_led_bar',
    makeRoundedBox(0.132 * S, 0.015 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matTally,
    false
  ));
  tallyLens.position.set(0, L.hoodH + 0.032 * S, L.hoodD * 0.72 + 0.014 * S);
  lidOffset.add(tallyLens);

  const coldShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const shoe = makeMesh(`hood_cold_shoe_${sgn > 0 ? 'l' : 'r'}`, coldShoeGeo, matMetal);
    shoe.position.set(sgn * 0.13 * S, L.hoodH + 0.022 * S, L.hoodD * 0.44);
    lidOffset.add(shoe);
  }
  coldShoeGeo.dispose();

  // Rear Blackout Cloth Light-Shroud Bellows (-Z Back Detail)
  const shroudBackPlate = markNamedPart(makeMesh(
    'rear_blackout_shroud',
    makeRecessedPanel(L.hoodW - 0.024 * S, L.hoodH - 0.016 * S, 0.056 * S, 0.052 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' }),
    matShroud
  ));
  shroudBackPlate.position.set(0, L.hoodH * 0.50, -0.026 * S);
  lidOffset.add(shroudBackPlate);

  const shroudRingGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
  const shroudRing = makeMesh('rear_shroud_lens_collar', shroudRingGeo, matShroud);
  shroudRing.position.set(0, L.hoodH * 0.50, -0.056 * S);
  lidOffset.add(shroudRing);
  shroudRingGeo.dispose();

  // 5. Sliding Camera Carriage Sled (Prismatic Slide on 15mm Rails)
  const sledPivot = markNamedPart(mountPivotAtLocal('sled_slide_pivot', animGroup, [0, L.railY, L.sledRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.sledSlideStroke, 0.04 * S] },
    defaultOpenRatio: openAmount
  }));
  const sledOff = makeOffsetGroup(sledPivot, 'sled_slide_offset', { pos: [0, 0, -openAmount * L.sledSlideStroke] });

  const sledBase = markNamedPart(makeMesh(
    'camera_sled_carriage',
    bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.036 * S, 0.13 * S, 0.008 * S, 2, L.smooth)),
    matDarkMetal
  ));
  sledBase.position.set(0, 0.008 * S, 0);
  const sledRiser = makeMesh(
    'camera_sled_riser',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.11 * S, 0.010 * S, 2, L.smooth)),
    matMetal
  );
  sledRiser.position.set(0, 0.056 * S, 0);
  const sledLockLever = makeMesh(
    'camera_sled_lock_lever',
    makeRoundedBox(0.042 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6),
    matAccent
  );
  sledLockLever.position.set(-0.088 * S, 0.014 * S, 0.022 * S);
  sledOff.add(sledBase, sledRiser, sledLockLever);

  const sledTopY = 0.092 * S;

  if (hasCameraRig) {
    const camW = 0.145 * S;
    const camH = 0.135 * S;
    const camD = 0.175 * S;
    const camY = sledTopY + camH * 0.5;

    const camBody = markNamedPart(makeMesh(
      'cinema_camera_body',
      bakeConvexEdgeHighlight(makeRoundedBox(camW, camH, camD, 0.016 * S, 2, L.smooth)),
      matChassis
    ));
    camBody.position.set(0, camY, -0.012 * S);
    sledOff.add(camBody);

    // Cinema Prime Lens extending forward toward the optical shroud
    const lensGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.054 * S, 0.024 * S],
      [0.048 * S, 0.032 * S], [0.052 * S, 0.068 * S],
      [0.056 * S, 0.074 * S], [0.056 * S, 0.098 * S],
      [0.046 * S, 0.106 * S], [0, 0.106 * S]
    ], 16);
    const lensBarrel = markNamedPart(makeMesh('cinema_lens_barrel', lensGeo, matDarkMetal));
    lensBarrel.rotation.x = Math.PI * 0.5;
    lensBarrel.position.set(0, camY + 0.004 * S, camD * 0.5 - 0.018 * S);
    sledOff.add(lensBarrel);
    lensGeo.dispose();

    const focusRing = makeMesh('cinema_lens_focus_ring', new THREE.TorusGeometry(0.054 * S, 0.006 * S, 8, 16), matAccent);
    focusRing.position.set(0, camY + 0.004 * S, camD * 0.5 + 0.032 * S);
    sledOff.add(focusRing);

    const lensGlass = makeMesh(
      'cinema_lens_element',
      new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.008 * S, 14),
      matLensGlass,
      false
    );
    lensGlass.rotation.x = Math.PI * 0.5;
    lensGlass.position.set(0, camY + 0.004 * S, camD * 0.5 + 0.088 * S);
    sledOff.add(lensGlass);

    // Top Cinema Carry Handle
    const handleTopY = camY + camH * 0.5 + 0.052 * S;
    makeStrutBetween('cam_handle_post_f', [0, camY + camH * 0.45, 0.042 * S], [0, handleTopY, 0.042 * S], 0.011 * S, matDarkMetal, { parent: sledOff });
    makeStrutBetween('cam_handle_post_b', [0, camY + camH * 0.45, -0.058 * S], [0, handleTopY, -0.058 * S], 0.011 * S, matDarkMetal, { parent: sledOff });
    const topGrip = makeMesh('cam_top_handle_grip', makeRoundedBox(0.032 * S, 0.024 * S, 0.145 * S, 0.009 * S, 2, 2.4), matRubber);
    topGrip.position.set(0, handleTopY + 0.006 * S, -0.008 * S);
    sledOff.add(topGrip);

    // Rear V-Mount Battery Pack & Charge LEDs (-Z Back Detail)
    const batPack = markNamedPart(makeMesh(
      'camera_vmount_battery',
      bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.105 * S, 0.052 * S, 0.010 * S, 2, L.smooth)),
      matDarkMetal
    ));
    batPack.position.set(0, camY - 0.008 * S, -camD * 0.5 - 0.034 * S);
    sledOff.add(batPack);

    const ledGeo = makeRoundedBox(0.012 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
      const bLed = makeMesh(`battery_led_${b + 1}`, ledGeo, matBatteryLed, false);
      bLed.position.set(-0.024 * S + b * 0.016 * S, camY + 0.028 * S, -camD * 0.5 - 0.060 * S);
      sledOff.add(bLed);
    }
    ledGeo.dispose();

    // Side EVF Eyepiece (Asymmetric Studio Detail on +X)
    const evfGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.022 * S, 0.045 * S],
      [0.028 * S, 0.068 * S], [0.026 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const evf = makeMesh('camera_side_evf', evfGeo, matRubber);
    evf.rotation.x = -Math.PI * 0.5;
    evf.position.set(camW * 0.5 + 0.024 * S, camY + 0.032 * S, -0.018 * S);
    sledOff.add(evf);
    evfGeo.dispose();

    makeStrutBetween('evf_mount_arm', [camW * 0.45, camY + 0.032 * S, -0.008 * S], [camW * 0.5 + 0.024 * S, camY + 0.032 * S, -0.018 * S], 0.009 * S, matMetal, { parent: sledOff });

    // Side Camera Telemetry Screen Decal (+X side panel)
    mountSurfaceDecal(
      'camera_status_decal',
      camBody,
      matCamStatusDecal,
      [0.105 * S, 0.078 * S],
      { face: '-x', surfaceOffset: 0.0045 * S, parent: sledOff }
    );

    // Coiled SDI Signal Cable from Camera to Monitor IO Hub
    const cableGeo = makeTaperedTube([
      [-camW * 0.46, camY - 0.036 * S, 0.012 * S],
      [-0.105 * S, 0.045 * S, 0.065 * S],
      [-0.085 * S, 0.015 * S, 0.145 * S],
      [-0.045 * S, 0.016 * S, 0.215 * S]
    ], 0.006 * S, 16, 6);
    const sdiCable = makeMesh('camera_sdi_cable', cableGeo, matRubber);
    sledOff.add(sdiCable);
    cableGeo.dispose();
  } else {
    // Bare quick-release dovetail & counterweight when camera rig is detached
    const dovetail = makeMesh(
      'sled_dovetail_plate',
      bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.095 * S, 0.004 * S, 1, 2.6)),
      matAccent
    );
    dovetail.position.set(0, sledTopY + 0.008 * S, 0);
    const counterWeightGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.038 * S], [0.040 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const counterWeight = makeMesh('rear_rail_counterweight', counterWeightGeo, matDarkMetal);
    counterWeight.rotation.x = Math.PI * 0.5;
    counterWeight.position.set(0, 0.008 * S, -0.095 * S);
    sledOff.add(dovetail, counterWeight);
    counterWeightGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.028 * S, L.hoodD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', sledOff, [0, sledTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.trayTopY, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([tripodCrown, centerCol, spiderHub], {
    name: 'col_tripod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([fluidHead, monitorTray, lidPivot, sledPivot], {
    name: 'col_prompter_head',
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