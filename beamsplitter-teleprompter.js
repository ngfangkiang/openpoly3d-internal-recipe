// Asset: beamsplitter_teleprompter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'beamsplitter_teleprompter',
  name: 'Beamsplitter Teleprompter',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'adjustable_optics', 'broadcast_display', 'customizable_colorway'],
  sceneTags: ['teleprompter', 'beamsplitter', 'creator_studio', 'broadcast', 'camera_rig', 'studio_equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Prompter monitor tray deck for tablet or studio display',
    top_stack: 'Top cold-shoe rail on hinged beamsplitter hood for tally lights or microphones',
    interior_socket: 'Sliding camera sled quick-release mount behind the beamsplitter hood'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_matte',
      options: ['broadcast_matte', 'cinema_titanium', 'creator_arctic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasTallyAndHood: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadcast Studio Rig',
      values: { colorway: 'broadcast_matte', accentColor: '', standHeight: 1.38, hasTallyAndHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk-Edge Prompter',
      values: { colorway: 'creator_arctic', accentColor: '', standHeight: 1.10, hasTallyAndHood: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cinema Open Service',
      values: { colorway: 'cinema_titanium', accentColor: '', standHeight: 1.65, hasTallyAndHood: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'On-Air Night Broadcast',
      values: { colorway: 'broadcast_matte', accentColor: '#00E5FF', standHeight: 1.45, hasTallyAndHood: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Frame Titanium Rig',
      values: { colorway: 'cinema_titanium', accentColor: '#FF9E2C', standHeight: 1.25, hasTallyAndHood: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_key_light_softbox',
    'broadcast_boom_microphone',
    'director_reference_monitor',
    'acoustic_studio_control_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_matte', 'cinema_titanium', 'creator_arctic'], 'broadcast_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.65, 1.38);
  const hasTallyAndHood = options.hasTallyAndHood !== undefined ? Boolean(options.hasTallyAndHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasTallyAndHood, openAmount, nightMode, scale: scaleVal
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
    broadcast_matte: { chassis: '#343A44', metal: '#A8B4C2', rubber: '#22262C', shroud: '#2B2F38', glass: '#8FD3F4', tally: '#FF3B6B', screen: '#00E5FF' },
    cinema_titanium: { chassis: '#5A626E', metal: '#D4A24C', rubber: '#2A2D33', shroud: '#363230', glass: '#9CE0F8', tally: '#FF9E2C', screen: '#6CF2C2' },
    creator_arctic:  { chassis: '#DCE4EC', metal: '#6E7A88', rubber: '#323842', shroud: '#3A424E', glass: '#8FD3F4', tally: '#00E5FF', screen: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_matte;
  const tallyHex = resolveHex(accentColor, pal.tally);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const standH = standHeight * S;
  const footH = 0.032 * S;
  const legSpreadR = 0.38 * S;
  const spreaderY = standH * 0.28;
  const hubY = standH * 0.56;
  const headY = standH * 0.78;
  const railY = headY + 0.095 * S;
  const railHalfX = 0.068 * S;
  const railRearZ = -0.29 * S;
  const railFrontZ = 0.27 * S;
  const monW = 0.36 * S;
  const monH = 0.044 * S;
  const monD = 0.26 * S;
  const monCenterZ = 0.11 * S;
  const monCenterY = railY + 0.042 * S;
  const monTopY = monCenterY + monH * 0.5;
  const hoodW = monW + 0.024 * S;
  const hoodH = 0.25 * S;
  const hoodD = 0.25 * S;
  const hoodHingeY = monTopY + hoodH;
  const hoodHingeZ = monCenterZ - monD * 0.48;
  const sledZ = -0.14 * S;
  const sledStroke = 0.12 * S;
  const sledTopYLocal = 0.052 * S;
  const rColumn = 0.024 * S;
  const rRail = 0.0085 * S;
  const rLegUpper = 0.014 * S;
  const rLegLower = 0.011 * S;
  const rLens = 0.044 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, standH, footH, legSpreadR, spreaderY, hubY, headY, railY, railHalfX,
    railRearZ, railFrontZ, monW, monH, monD, monCenterZ, monCenterY, monTopY,
    hoodW, hoodH, hoodD, hoodHingeY, hoodHingeZ, sledZ, sledStroke, sledTopYLocal,
    rColumn, rRail, rLegUpper, rLegLower, rLens, smooth, hasTallyAndHood
  });

  const matChassis = makeMat('mat_tp_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.76, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_tp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_tp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matShroud = makeMat('mat_tp_shroud', 'cloth_accent', {
    color: pal.shroud, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_tp_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.36, transparent: true, opacity: 0.40,
    depthWrite: false, side: THREE.FrontSide
  });
  const matTally = makeMat('mat_tp_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.08,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.28,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tp_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B111A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#152232';
    ctx2d.fillRect(16, 16, w - 32, 48);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(42, 40, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LIVE SCRIPT · 140 WPM', 64, 48, w - 210);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('04:28', w - 118, 48, 96);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(22, 134);
    ctx2d.lineTo(48, 150);
    ctx2d.lineTo(22, 166);
    ctx2d.closePath();
    ctx2d.fill();

    const lines = [
      'WELCOME BACK TO THE STUDIO',
      'TODAY WE DEMO THE NEW RIG',
      'KEEP EYE CONTACT AT CENTER',
      'CUE GRAPHIC LOWER THIRD B',
      'WRAP AND SIGN OFF AT MARK'
    ];
    lines.forEach((line, idx) => {
      ctx2d.fillStyle = idx === 1 ? '#FFFFFF' : '#96B4CC';
      ctx2d.font = idx === 1 ? 'bold 30px sans-serif' : '26px sans-serif';
      ctx2d.fillText(line, 62, 112 + idx * 52, w - 84);
    });
    ctx2d.strokeStyle = '#1E344A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.32,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_tp_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7785';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('HDMI IN   SDI   12V DC', 20, 50, w - 40);
    ctx2d.fillStyle = '#8FA0B2';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('OPTIC-70/30 · PRO SERIES', 20, 92, w - 40);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_matte;
    const tHex = rHex(applied.accentColor, p.tally);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_tp_chassis) matByName.mat_tp_chassis.color.set(p.chassis);
    if (matByName.mat_tp_metal) matByName.mat_tp_metal.color.set(p.metal);
    if (matByName.mat_tp_rubber) matByName.mat_tp_rubber.color.set(p.rubber);
    if (matByName.mat_tp_shroud) matByName.mat_tp_shroud.color.set(p.shroud);
    if (matByName.mat_tp_glass) matByName.mat_tp_glass.color.set(p.glass);
    if (matByName.mat_tp_tally) {
      matByName.mat_tp_tally.color.set(tHex);
      setDayEmissive(matByName.mat_tp_tally, tHex, 0.28);
      setNightEmissive(matByName.mat_tp_tally, tHex, 1.55);
    }
    if (matByName.mat_tp_screen_decal) {
      setDayEmissive(matByName.mat_tp_screen_decal, sHex, 0.32);
      setNightEmissive(matByName.mat_tp_screen_decal, sHex, 1.15);
    }
  });

  // 1. Tripod Base, Center Column & Fluid Head
  const standGroup = animGroup;
  const spiderHubGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.062 * S, 0.025 * S], [0.058 * S, 0.072 * S], [0.042 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  const spiderHub = markNamedPart(makeMesh('tripod_spider_hub', spiderHubGeo, matChassis));
  spiderHub.position.set(0, L.hubY - 0.045 * S, 0);
  standGroup.add(spiderHub);
  spiderHubGeo.dispose();

  const spreaderHubGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.036 * S], [0.040 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matChassis));
  spreaderHub.position.set(0, L.spreaderY - 0.026 * S, 0);
  standGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, L.footH * 0.55], [0.020 * S, L.footH], [0, L.footH]
  ], 12);
  const clampCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.044 * S], [0.020 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const topPos = [dx * 0.048 * S, L.hubY, dz * 0.048 * S];
    const midR = L.legSpreadR * 0.54;
    const midPos = [dx * midR, L.spreaderY, dz * midR];
    const footPos = [dx * L.legSpreadR, L.footH * 0.65, dz * L.legSpreadR];

    const footMesh = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
    footMesh.position.set(dx * L.legSpreadR, 0, dz * L.legSpreadR);
    standGroup.add(footMesh);

    const perpX = Math.cos(ang) * 0.016 * S;
    const perpZ = -Math.sin(ang) * 0.016 * S;
    makeStrutBetween(
      `tripod_leg_upper_a_${idx + 1}`,
      [topPos[0] + perpX, topPos[1], topPos[2] + perpZ],
      [midPos[0] + perpX * 0.65, midPos[1], midPos[2] + perpZ * 0.65],
      L.rLegUpper * 0.78, matMetal, { parent: standGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `tripod_leg_upper_b_${idx + 1}`,
      [topPos[0] - perpX, topPos[1], topPos[2] - perpZ],
      [midPos[0] - perpX * 0.65, midPos[1], midPos[2] - perpZ * 0.65],
      L.rLegUpper * 0.78, matMetal, { parent: standGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `tripod_leg_lower_${idx + 1}`,
      midPos, footPos, L.rLegLower, matChassis, { parent: standGroup, embed: 0.018 * S }
    );
    makeStrutBetween(
      `tripod_spreader_arm_${idx + 1}`,
      [dx * 0.036 * S, L.spreaderY, dz * 0.036 * S],
      midPos, 0.0085 * S, matMetal, { parent: standGroup, embed: 0.014 * S }
    );

    const collar = makeMesh(`tripod_leg_lock_${idx + 1}`, clampCollarGeo, matRubber);
    collar.position.set(midPos[0], midPos[1] - 0.022 * S, midPos[2]);
    standGroup.add(collar);
  }
  footGeo.dispose();
  clampCollarGeo.dispose();

  const colHeight = L.headY - L.spreaderY + 0.03 * S;
  const columnGeo = makeLatheProfile([
    [0, 0], [L.rColumn, 0], [L.rColumn, colHeight], [0, colHeight]
  ], 14);
  const centerCol = markNamedPart(makeMesh('tripod_center_column', columnGeo, matMetal));
  centerCol.position.set(0, L.spreaderY - 0.01 * S, 0);
  standGroup.add(centerCol);
  columnGeo.dispose();

  const lockRingGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.032 * S], [0.034 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const elevLock = makeMesh('tripod_elevation_collar', lockRingGeo, matRubber);
  elevLock.position.set(0, L.hubY + 0.042 * S, 0);
  standGroup.add(elevLock);
  lockRingGeo.dispose();

  makeStrutBetween('tripod_crank_arm', [0.03 * S, L.hubY + 0.015 * S, 0], [0.105 * S, L.hubY + 0.015 * S, 0.018 * S], 0.007 * S, matMetal, { parent: standGroup, embed: 0.012 * S });
  const crankKnobGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.015 * S, 0.045 * S], [0.011 * S, 0.052 * S], [0, 0.052 * S]], 10);
  const crankKnob = makeMesh('tripod_crank_knob', crankKnobGeo, matRubber);
  crankKnob.position.set(0.105 * S, L.hubY + 0.015 * S, 0.018 * S);
  crankKnob.rotation.z = -Math.PI * 0.5;
  standGroup.add(crankKnob);
  crankKnobGeo.dispose();

  const fluidHead = markNamedPart(makeMesh(
    'tripod_fluid_head',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.135 * S, 0.016 * S, 2, L.smooth)),
    matChassis
  ));
  fluidHead.position.set(0, L.headY + 0.040 * S, 0);
  standGroup.add(fluidHead);

  const dragDrumGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.026 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 12);
  const dragDrum = makeMesh('tripod_tilt_drum', dragDrumGeo, matMetal);
  dragDrum.rotation.z = -Math.PI * 0.5;
  dragDrum.position.set(0.052 * S, L.headY + 0.042 * S, 0);
  standGroup.add(dragDrum);
  dragDrumGeo.dispose();

  makeStrutBetween(
    'tripod_pan_handle',
    [-0.048 * S, L.headY + 0.036 * S, -0.04 * S],
    [-0.14 * S, L.headY - 0.11 * S, -0.25 * S],
    0.009 * S, matMetal, { parent: standGroup, embed: 0.014 * S }
  );
  const panGripGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.015 * S, 0.095 * S], [0.012 * S, 0.105 * S], [0, 0.105 * S]], 10);
  const panGrip = makeMesh('tripod_pan_grip', panGripGeo, matRubber);
  panGrip.position.set(-0.14 * S, L.headY - 0.11 * S, -0.25 * S);
  panGrip.rotation.set(-0.58, 0.34, 0.28);
  standGroup.add(panGrip);
  panGripGeo.dispose();

  // 2. Dual 15mm Studio Rail Bridge & Recessed Monitor Tray
  const railBridge = markNamedPart(makeMesh(
    'rail_mount_bridge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.056 * S, 0.038 * S, 0.12 * S, 0.009 * S, 2, L.smooth)),
    matChassis
  ));
  railBridge.position.set(0, L.railY, 0);
  standGroup.add(railBridge);

  const railCapGeo = makeLatheProfile([[0, 0], [L.rRail * 1.35, 0], [L.rRail * 1.35, 0.018 * S], [0, 0.018 * S]], 10);
  for (const sgn of [-1, 1]) {
    const rx = sgn * L.railHalfX;
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `studio_rail_${tag}`,
      [rx, L.railY, L.railRearZ],
      [rx, L.railY, L.railFrontZ],
      L.rRail, matMetal, { parent: standGroup, embed: 0.006 * S }
    );
    const capF = makeMesh(`studio_rail_cap_f_${tag}`, railCapGeo, matRubber);
    capF.rotation.x = Math.PI * 0.5;
    capF.position.set(rx, L.railY, L.railFrontZ - 0.004 * S);
    const capB = makeMesh(`studio_rail_cap_b_${tag}`, railCapGeo, matRubber);
    capB.rotation.x = -Math.PI * 0.5;
    capB.position.set(rx, L.railY, L.railRearZ + 0.004 * S);
    standGroup.add(capF, capB);
  }
  railCapGeo.dispose();

  const frontRiser = makeMesh(
    'monitor_rail_riser',
    bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.06 * S, 0.042 * S, 0.09 * S, 0.008 * S, 1, L.smooth)),
    matChassis
  );
  frontRiser.position.set(0, L.railY + 0.012 * S, L.monCenterZ);
  standGroup.add(frontRiser);

  const monGeo = makeRecessedPanel(L.monW, L.monH, L.monD, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const monHousing = markNamedPart(makeMesh('prompter_monitor_tray', monGeo, matChassis));
  monHousing.position.set(0, L.monCenterY, L.monCenterZ);
  standGroup.add(monHousing);
  monGeo.dispose();

  mountSurfaceDecal('prompter_script_screen', monHousing, matScreenDecal, [L.monW - 0.052 * S, L.monD - 0.052 * S], {
    face: '+y',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.003 * S,
    parent: standGroup
  });

  mountSurfaceDecal('prompter_rear_io_plate', monHousing, matRearPlate, [0.16 * S, 0.028 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: standGroup
  });

  const bncGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 8);
  for (const [bIdx, bx] of [-0.115 * S, 0.115 * S].entries()) {
    const bnc = makeMesh(`monitor_rear_port_${bIdx + 1}`, bncGeo, matMetal);
    bnc.rotation.x = -Math.PI * 0.5;
    bnc.position.set(bx, L.monCenterY, L.monCenterZ - L.monD * 0.5);
    standGroup.add(bnc);
  }
  bncGeo.dispose();

  const statusLed = makeMesh('monitor_status_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matTally, false);
  statusLed.position.set(0.145 * S, L.monCenterY, L.monCenterZ - L.monD * 0.5 - 0.003 * S);
  standGroup.add(statusLed);

  // Rear stationary hood arch posts + hinge knuckles
  const archPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.hoodH + 0.024 * S, 0.026 * S, 0.006 * S, 1, L.smooth));
  const knuckleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.036 * S], [0, 0.036 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = makeMesh(`hood_rear_post_${tag}`, archPostGeo, matChassis);
    post.position.set(sgn * (L.hoodW * 0.5 - 0.010 * S), L.monTopY + L.hoodH * 0.5 - 0.008 * S, L.hoodHingeZ);
    const knuckle = makeMesh(`hood_hinge_knuckle_${tag}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.hoodW * 0.5 - 0.010 * S) + 0.018 * S, L.hoodHingeY, L.hoodHingeZ);
    standGroup.add(post, knuckle);
  }
  archPostGeo.dispose();
  knuckleGeo.dispose();

  // 3. Hinged 45-Degree Beamsplitter Hood Assembly (lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', standGroup, [0, L.hoodHingeY, L.hoodHingeZ], {
    role: 'beamsplitter_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const topBrow = markNamedPart(makeMesh(
    'hood_top_visor',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.022 * S, L.hoodD, 0.007 * S, 2, L.smooth)),
    matChassis
  ));
  topBrow.position.set(0, 0, L.hoodD * 0.5);
  lidOffset.add(topBrow);

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.012 * S, 0.004 * S],
    [L.hoodD, 0.004 * S],
    [L.hoodD, -L.hoodH + 0.022 * S],
    [0.012 * S, -L.hoodH + 0.060 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.hoodD * 1.18, 0.004 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`hood_side_cheek_${tag}`, cheekGeo, matChassis));
    cheek.position.set(sgn * (L.hoodW * 0.5 - 0.010 * S), 0, 0);
    lidOffset.add(cheek);

    const glassRail = makeMesh(`beamsplitter_rail_${tag}`, railSideGeo, matMetal);
    glassRail.position.set(sgn * (L.hoodW * 0.5 - 0.028 * S), -L.hoodH * 0.46, L.hoodD * 0.50);
    glassRail.rotation.x = Math.PI * 0.25;
    lidOffset.add(glassRail);

    const rFront = makeMesh(`hood_rivet_f_${tag}`, rivetGeo, matMetal);
    rFront.position.set(sgn * (L.hoodW * 0.5 + 0.001 * S), -0.036 * S, L.hoodD - 0.03 * S);
    const rRear = makeMesh(`hood_rivet_b_${tag}`, rivetGeo, matMetal);
    rRear.position.set(sgn * (L.hoodW * 0.5 + 0.001 * S), -0.036 * S, 0.04 * S);
    lidOffset.add(rFront, rRear);
  }
  cheekGeo.dispose();
  railSideGeo.dispose();
  rivetGeo.dispose();

  const glassW = L.hoodW - 0.068 * S;
  const glassDiagH = L.hoodD * 1.12;
  const glassPane = markNamedPart(makeMesh(
    'beamsplitter_glass_pane',
    makeRoundedBox(glassW, 0.006 * S, glassDiagH, 0.002 * S, 1, 2.8),
    matGlass,
    false
  ));
  glassPane.position.set(0, -L.hoodH * 0.46, L.hoodD * 0.50);
  glassPane.rotation.x = Math.PI * 0.25;
  lidOffset.add(glassPane);

  const glassEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.016 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, L.smooth));
  const glassTopBar = makeMesh('beamsplitter_trim_top', glassEdgeGeo, matMetal);
  glassTopBar.position.set(0, -0.022 * S, L.hoodD * 0.88);
  const glassBotBar = makeMesh('beamsplitter_trim_bot', glassEdgeGeo, matMetal);
  glassBotBar.position.set(0, -L.hoodH + 0.032 * S, L.hoodD * 0.12);
  lidOffset.add(glassTopBar, glassBotBar);
  glassEdgeGeo.dispose();

  if (hasTallyAndHood) {
    const tallyHousing = markNamedPart(makeMesh(
      'broadcast_tally_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.034 * S, 0.048 * S, 0.008 * S, 2, L.smooth)),
      matChassis
    ));
    tallyHousing.position.set(0, 0.026 * S, L.hoodD - 0.042 * S);
    lidOffset.add(tallyHousing);

    const tallyLens = markNamedPart(makeMesh(
      'broadcast_tally_light',
      makeRoundedBox(0.118 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6),
      matTally,
      false
    ));
    tallyLens.position.set(0, 0.026 * S, L.hoodD - 0.017 * S);
    lidOffset.add(tallyLens);

    // Side cold-shoe + compact wireless audio receiver (macro asymmetry on +X)
    const coldShoe = makeMesh(
      'hood_cold_shoe_mount',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, L.smooth)),
      matMetal
    );
    coldShoe.position.set(L.hoodW * 0.5 + 0.014 * S, -0.055 * S, L.hoodD * 0.55);
    lidOffset.add(coldShoe);

    const rxBody = markNamedPart(makeMesh(
      'studio_audio_receiver',
      bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.048 * S, 0.007 * S, 2, L.smooth)),
      matRubber
    ));
    rxBody.position.set(L.hoodW * 0.5 + 0.038 * S, -0.032 * S, L.hoodD * 0.55);
    lidOffset.add(rxBody);

    makeStrutBetween(
      'studio_audio_antenna',
      [L.hoodW * 0.5 + 0.038 * S, 0.002 * S, L.hoodD * 0.54],
      [L.hoodW * 0.5 + 0.042 * S, 0.095 * S, L.hoodD * 0.54],
      0.0035 * S, matMetal, { parent: lidOffset, embed: 0.008 * S }
    );
  }

  // 4. Sliding Camera Rail Sled (prismatic_slide) & Cinema Lens Barrel
  const sledPivot = markNamedPart(mountPivotAtLocal('rail_sled_pivot', standGroup, [0, L.railY, L.sledZ], {
    role: 'camera_sled_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.sledStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const sledOffset = makeOffsetGroup(sledPivot, 'rail_sled_offset', { pos: [0, 0, -openAmount * L.sledStroke] });

  const sledBlock = markNamedPart(makeMesh(
    'camera_rail_sled',
    bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + 0.052 * S, 0.044 * S, 0.135 * S, 0.008 * S, 2, L.smooth)),
    matChassis
  ));
  sledBlock.position.set(0, 0.008 * S, 0);
  sledOffset.add(sledBlock);

  const qrPlate = makeMesh(
    'camera_qr_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.105 * S, 0.005 * S, 1, L.smooth)),
    matMetal
  );
  qrPlate.position.set(0, 0.038 * S, 0);
  sledOffset.add(qrPlate);

  const qrPad = makeMesh(
    'camera_qr_pad',
    makeRoundedBox(0.096 * S, 0.006 * S, 0.088 * S, 0.002 * S, 1, 2.6),
    matRubber
  );
  qrPad.position.set(0, 0.050 * S, 0);
  sledOffset.add(qrPad);

  const thumbGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.015 * S, 0.022 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]], 10);
  for (const sgn of [-1, 1]) {
    const thumb = makeMesh(`sled_thumbscrew_${sgn > 0 ? 'l' : 'r'}`, thumbGeo, matMetal);
    thumb.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    thumb.position.set(sgn * (L.railHalfX + 0.024 * S), 0.008 * S, -0.02 * S);
    sledOffset.add(thumb);
  }
  thumbGeo.dispose();

  // Compact studio camera body & cinema prime lens behind beamsplitter
  const camBody = markNamedPart(makeMesh(
    'studio_camera_body',
    bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.115 * S, 0.115 * S, 0.014 * S, 2, L.smooth)),
    matChassis
  ));
  camBody.position.set(0, L.sledTopYLocal + 0.056 * S, -0.022 * S);
  sledOffset.add(camBody);

  const lensY = L.sledTopYLocal + 0.062 * S;
  const lensGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.92, 0], [L.rLens * 0.96, 0.035 * S], [L.rLens, 0.088 * S],
    [L.rLens * 0.84, 0.094 * S], [L.rLens * 0.80, 0.086 * S], [0, 0.086 * S]
  ], 16);
  const lensBarrel = markNamedPart(makeMesh('cinema_lens_barrel', lensGeo, matRubber));
  lensBarrel.rotation.x = Math.PI * 0.5;
  lensBarrel.position.set(0, lensY, 0.028 * S);
  sledOffset.add(lensBarrel);
  lensGeo.dispose();

  const focusGearGeo = makeBeveledExtrude(makeCogPoints(24, L.rLens * 1.12, L.rLens * 0.98, 0.48), 0.016 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const focusGear = makeMesh('cinema_focus_gear', focusGearGeo, matMetal);
  focusGear.position.set(0, lensY, 0.072 * S);
  sledOffset.add(focusGear);
  focusGearGeo.dispose();

  const lensGlass = makeMesh('cinema_lens_element', new THREE.CylinderGeometry(L.rLens * 0.72, L.rLens * 0.72, 0.008 * S, 14), matGlass, false);
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, lensY, 0.114 * S);
  sledOffset.add(lensGlass);

  if (hasTallyAndHood) {
    const shroudGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.078 * S, 0.022 * S], [0.072 * S, 0.044 * S],
      [0.094 * S, 0.072 * S], [0.088 * S, 0.098 * S], [0.112 * S, 0.125 * S], [0, 0.125 * S]
    ], 16);
    const shroud = markNamedPart(makeMesh('blackout_lens_shroud', shroudGeo, matShroud));
    shroud.rotation.x = Math.PI * 0.5;
    shroud.position.set(0, L.monTopY + L.hoodH * 0.44, L.hoodHingeZ - 0.122 * S);
    standGroup.add(shroud);
    shroudGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', standGroup, [0, L.monTopY, L.monCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, 0.045 * S, L.hoodD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', sledOffset, [0, L.sledTopYLocal, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([spiderHub, spreaderHub, centerCol, fluidHead], {
    name: 'col_teleprompter_stand',
    type: 'box',
    parentNode: standGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider([monHousing, topBrow, camBody], {
    name: 'col_teleprompter_head',
    type: 'box',
    parentNode: standGroup,
    pad: 0.02 * S,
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