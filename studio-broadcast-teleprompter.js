// Asset: studio_broadcast_teleprompter | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Broadcast floor teleprompter with geared tripod, fluid tilt head, 45-deg beamsplitter hood, script monitor, and optional cinema camera.

export const meta = {
  id: 'studio_broadcast_teleprompter',
  name: 'Studio Broadcast Teleprompter',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_rig', 'articulated_tilt_head', 'live_tally_indicator', 'customizable_colorway'],
  sceneTags: ['teleprompter', 'broadcast', 'studio', 'creator', 'camera', 'rig', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Rear sliding dovetail rail plate behind the beamsplitter hood for cameras or accessories',
    monitor_slot: 'Lower front monitor cradle holding the upward-facing prompting screen',
    top_stack: 'Top cold-shoe rail above the hood brow for tally lamps, microphones, or field monitors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'creator_silver', 'crimson_on_air']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.15,
      max: 1.70,
      step: 0.05
    },
    hasStudioCamera: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Broadcast Obsidian Rig',
      values: { colorway: 'broadcast_obsidian', accentColor: '', standHeight: 1.42, hasStudioCamera: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Creator Stand',
      values: { colorway: 'creator_silver', accentColor: '', standHeight: 1.15, hasStudioCamera: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall On-Air Broadcast Rig',
      values: { colorway: 'crimson_on_air', accentColor: '', standHeight: 1.70, hasStudioCamera: true, tiltAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Live Studio On-Air',
      values: { colorway: 'broadcast_obsidian', accentColor: '#FF3B6B', standHeight: 1.45, hasStudioCamera: true, tiltAmount: -0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Angled Silver Prompter',
      values: { colorway: 'creator_silver', accentColor: '#00E5FF', standHeight: 1.35, hasStudioCamera: false, tiltAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_key_light_softbox',
    'broadcast_boom_microphone',
    'creator_audio_mixer_desk',
    'studio_on_air_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'creator_silver', 'crimson_on_air'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.15, 1.70, 1.42);
  const hasStudioCamera = options.hasStudioCamera !== undefined ? Boolean(options.hasStudioCamera) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasStudioCamera, tiltAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    broadcast_obsidian: { chassis: '#343A44', hood: '#23272F', metal: '#B8C4D0', rubber: '#262A30', accent: '#C93B4B', tally: '#FF3B5C' },
    creator_silver:     { chassis: '#8E99A6', hood: '#2B303A', metal: '#D0DAE4', rubber: '#2E333B', accent: '#2F6FD6', tally: '#00E5FF' },
    crimson_on_air:     { chassis: '#3D353A', hood: '#22252C', metal: '#C4CDD6', rubber: '#26292F', accent: '#D4A24C', tally: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const tallyHex = resolveHex(accentColor, pal.tally);

  const headPivotY = standHeight * S;
  const crownY = headPivotY - 0.28 * S;
  const spreaderY = crownY * 0.34;
  const footRadius = 0.44 * S;
  const hoodW = 0.42 * S;
  const hoodH = 0.31 * S;
  const hoodD = 0.28 * S;
  const monitorW = 0.40 * S;
  const monitorD = 0.26 * S;
  const monitorThick = 0.028 * S;
  const railSpanZ = 0.50 * S;
  const railHalfX = 0.055 * S;
  const railY = 0.075 * S;
  const lidHingeY = railY + 0.025 * S + hoodH;
  const lidHingeZ = -0.025 * S;
  const railStroke = 0.08 * S;

  const L = strictLayout({
    S, headPivotY, crownY, spreaderY, footRadius,
    hoodW, hoodH, hoodD, monitorW, monitorD, monitorThick,
    railSpanZ, railHalfX, railY, lidHingeY, lidHingeZ, railStroke,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_prompter_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHood = makeMat('mat_prompter_hood', 'cloth_accent', {
    color: pal.hood, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_prompter_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matRubber = makeMat('mat_prompter_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_prompter_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_prompter_glass', 'glass_clear', {
    color: '#A6DDF8', roughness: 0.08, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matTally = makeMat('mat_prompter_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.14, metalness: 0.10,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.22,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPromptScreen = makeCanvasDecal('mat_prompter_script_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#182433';
    ctx2d.fillRect(16, 16, w - 32, 52);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.fillRect(28, 28, 102, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ON AIR', 42, 48, 84);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CAM 01  00:14:28', 148, 49, w - 180);

    ctx2d.fillStyle = '#FFB84D';
    ctx2d.beginPath();
    ctx2d.moveTo(22, 164);
    ctx2d.lineTo(44, 176);
    ctx2d.lineTo(22, 188);
    ctx2d.closePath();
    ctx2d.fill();

    const lines = [
      'WELCOME BACK TO THE',
      'LIVE CREATOR STUDIO.',
      'TODAY WE EXPLORE NEXT-',
      'GEN DIGITAL WORKFLOWS',
      'AND INTERACTIVE 3D.'
    ];
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.font = 'bold 34px sans-serif';
    for (let i = 0; i < lines.length; i++) {
      ctx2d.fillStyle = i === 1 ? '#FFFFFF' : (i === 0 ? '#9EB3C8' : '#DCE7F3');
      ctx2d.fillText(lines[i], 56, 126 + i * 54, w - 92);
    }

    ctx2d.fillStyle = '#1E2D3D';
    ctx2d.fillRect(w - 28, 86, 10, h - 110);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w - 28, 128, 10, 110);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#E8F7FF', nightEmissiveIntensity: 1.05
  });

  const matRearLcd = makeCanvasDecal('mat_camera_rear_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#33465C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B5C';
    ctx2d.beginPath();
    ctx2d.arc(34, 34, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('REC  4K60  RAW', 56, 42, w - 76);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ISO 800  F2.8  5600K', 24, 92, w - 48);
    ctx2d.fillStyle = '#253445';
    ctx2d.fillRect(24, 120, w - 48, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 120, (w - 48) * 0.68, 22);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24 + (w - 48) * 0.68, 120, (w - 48) * 0.14, 22);
    ctx2d.fillStyle = '#DCE7F3';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TC 01:14:28:12  BAT 86%', 24, 178, w - 48);
  }, {
    width: 384, height: 224, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#C8F4FF', nightEmissiveIntensity: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const tHex = rHex(applied.accentColor, p.tally);
    if (matByName.mat_prompter_chassis) matByName.mat_prompter_chassis.color.set(p.chassis);
    if (matByName.mat_prompter_hood) matByName.mat_prompter_hood.color.set(p.hood);
    if (matByName.mat_prompter_metal) matByName.mat_prompter_metal.color.set(p.metal);
    if (matByName.mat_prompter_rubber) matByName.mat_prompter_rubber.color.set(p.rubber);
    if (matByName.mat_prompter_accent) matByName.mat_prompter_accent.color.set(p.accent);
    if (matByName.mat_prompter_tally) {
      matByName.mat_prompter_tally.color.set(tHex);
      setDayEmissive(matByName.mat_prompter_tally, tHex, 0.22);
      setNightEmissive(matByName.mat_prompter_tally, tHex, 1.45);
    }
    if (matByName.mat_prompter_script_decal) {
      setDayEmissive(matByName.mat_prompter_script_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_prompter_script_decal, '#E8F7FF', 1.05);
    }
    if (matByName.mat_camera_rear_lcd) {
      setDayEmissive(matByName.mat_camera_rear_lcd, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_camera_rear_lcd, '#C8F4FF', 0.90);
    }
  });

  // ---- 1. Broadcast Tripod Stand & Center Column ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.016 * S], [0.024 * S, 0.038 * S], [0, 0.040 * S]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, L.smoothness));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.6));

  const crownGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.082 * S, 0.022 * S], [0.078 * S, 0.068 * S], [0.058 * S, 0.082 * S], [0, 0.082 * S]
  ], 16);
  const crownMesh = markNamedPart(makeMesh('tripod_spider_crown', crownGeo, matChassis));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const spreaderHubGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.018 * S], [0.048 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matChassis));
  spreaderHub.position.set(0, L.spreaderY - 0.022 * S, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const tanX = cosA;
    const tanZ = -sinA;

    const fx = sinA * L.footRadius;
    const fz = cosA * L.footRadius;
    const mx = sinA * (L.footRadius * 0.56);
    const mz = cosA * (L.footRadius * 0.56);
    const my = L.crownY * 0.48;
    const cx = sinA * (0.064 * S);
    const cz = cosA * (0.064 * S);
    const cy = L.crownY + 0.035 * S;

    const foot = makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    makeStrutBetween(`tripod_leg_lower_${i + 1}`, [fx, 0.028 * S, fz], [mx, my, mz], [0.014 * S, 0.016 * S], matChassis, {
      parent: animGroup, embed: 0.014 * S, radialSeg: 10
    });

    const clampMesh = makeMesh(`tripod_leg_clamp_${i + 1}`, clampGeo, matChassis);
    clampMesh.position.set(mx, my, mz);
    clampMesh.rotation.y = ang;
    animGroup.add(clampMesh);

    const leverMesh = makeMesh(`tripod_leg_lever_${i + 1}`, leverGeo, matAccent);
    leverMesh.position.set(mx + sinA * 0.028 * S, my, mz + cosA * 0.028 * S);
    leverMesh.rotation.y = ang;
    animGroup.add(leverMesh);

    const twinOff = 0.020 * S;
    for (const side of [-1, 1]) {
      const ox = tanX * twinOff * side;
      const oz = tanZ * twinOff * side;
      makeStrutBetween(
        `tripod_leg_upper_${i + 1}_${side > 0 ? 'l' : 'r'}`,
        [mx + ox * 0.72, my, mz + oz * 0.72],
        [cx + ox, cy, cz + oz],
        0.010 * S,
        matMetal,
        { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
      );
    }

    const spX = sinA * (L.footRadius * 0.68);
    const spZ = cosA * (L.footRadius * 0.68);
    makeStrutBetween(`tripod_spreader_arm_${i + 1}`, [0, L.spreaderY, 0], [spX, L.spreaderY, spZ], 0.009 * S, matMetal, {
      parent: animGroup, embed: 0.018 * S, radialSeg: 8
    });
  }
  footGeo.dispose(); clampGeo.dispose(); leverGeo.dispose();

  const colHeight = L.headPivotY - L.spreaderY;
  const columnGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, colHeight], [0, colHeight]
  ], 14);
  const columnMesh = markNamedPart(makeMesh('tripod_center_column', columnGeo, matMetal));
  columnMesh.position.set(0, L.spreaderY, 0);
  animGroup.add(columnMesh);
  columnGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.016 * S], [0.042 * S, 0.042 * S], [0.034 * S, 0.052 * S], [0, 0.052 * S]
  ], 14);
  const lockCollar = makeMesh('column_lock_collar', collarGeo, matAccent);
  lockCollar.position.set(0, L.crownY + 0.075 * S, 0);
  animGroup.add(lockCollar);
  collarGeo.dispose();

  // Asymmetric elevation crank on right side (-X)
  makeStrutBetween('column_crank_axle', [-0.035 * S, L.crownY + 0.045 * S, 0], [-0.095 * S, L.crownY + 0.045 * S, 0], 0.008 * S, matMetal, {
    parent: animGroup, embed: 0.012 * S
  });
  makeStrutBetween('column_crank_arm', [-0.092 * S, L.crownY + 0.045 * S, 0], [-0.092 * S, L.crownY - 0.025 * S, 0.048 * S], 0.007 * S, matChassis, {
    parent: animGroup, embed: 0.008 * S
  });
  const crankKnob = makeMesh('column_crank_knob', makeRoundedBox(0.042 * S, 0.018 * S, 0.018 * S, 0.007 * S, 2, 2.5), matRubber);
  crankKnob.position.set(-0.114 * S, L.crownY - 0.025 * S, 0.048 * S);
  animGroup.add(crankKnob);

  // ---- 2. Fluid Head & Articulated Tilt Pivot ----
  const headBaseGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.028 * S], [0.048 * S, 0.054 * S], [0, 0.054 * S]
  ], 16);
  const headBase = markNamedPart(makeMesh('fluid_head_pan_base', headBaseGeo, matChassis));
  headBase.position.set(0, L.headPivotY - 0.054 * S, 0);
  animGroup.add(headBase);
  headBaseGeo.dispose();

  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: tiltAmount
  }));
  const headOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-tiltAmount * 0.36, 0, 0] });

  const fluidCradle = markNamedPart(makeMesh('fluid_head_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.14 * S, 0.014 * S, 2, L.smoothness)), matChassis));
  fluidCradle.position.set(0, 0.026 * S, 0);
  headOffset.add(fluidCradle);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const dialL = makeMesh('fluid_drag_dial_l', dialGeo, matRubber);
  dialL.rotation.z = -Math.PI / 2;
  dialL.position.set(0.056 * S, 0.026 * S, 0.01 * S);
  const dialR = makeMesh('fluid_drag_dial_r', dialGeo, matAccent);
  dialR.rotation.z = Math.PI / 2;
  dialR.position.set(-0.056 * S, 0.026 * S, 0.01 * S);
  headOffset.add(dialL, dialR);
  dialGeo.dispose();

  // Operator pan handle extending toward -Z / -X
  const panBarGeo = makeTaperedTube([
    [-0.062 * S, 0.022 * S, -0.02 * S],
    [-0.105 * S, -0.010 * S, -0.16 * S],
    [-0.135 * S, -0.068 * S, -0.34 * S]
  ], [0.010 * S, 0.009 * S, 0.013 * S], 14, 10);
  const panBar = markNamedPart(makeMesh('fluid_pan_handle', panBarGeo, matMetal));
  const panGripGeo = makeTaperedTube([
    [-0.120 * S, -0.038 * S, -0.25 * S],
    [-0.138 * S, -0.074 * S, -0.36 * S]
  ], [0.015 * S, 0.016 * S], 8, 10);
  const panGrip = makeMesh('fluid_pan_handle_grip', panGripGeo, matRubber);
  headOffset.add(panBar, panGrip);
  panBarGeo.dispose(); panGripGeo.dispose();

  // ---- 3. Twin 15mm Support Rails & Sliding Balance Plate ----
  const railBlock = makeMesh('rail_center_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.026 * S, 0.14 * S, 0.008 * S, 2, L.smoothness)), matChassis);
  railBlock.position.set(0, L.railY, 0);
  headOffset.add(railBlock);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `support_rod_${tag}`,
      [sgn * L.railHalfX, L.railY, -L.railSpanZ * 0.52],
      [sgn * L.railHalfX, L.railY, L.railSpanZ * 0.48],
      0.009 * S,
      matMetal,
      { parent: headOffset, embed: 0.006 * S, radialSeg: 10 }
    );
  }

  // ---- 4. Front Prompting Monitor Tray & Script Decal ----
  const monPivotY = L.railY + 0.024 * S;
  const monPivotZ = 0.145 * S;
  const monitorTiltGroup = makeOffsetGroup(headOffset, 'monitor_tray_offset', { rot: [-0.20, 0, 0], pos: [0, monPivotY, monPivotZ] });

  const monitorHousing = markNamedPart(makeMesh(
    'prompter_monitor_housing',
    makeRecessedPanel(L.monitorW, L.monitorThick, L.monitorD, 0.020 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' }),
    matChassis
  ));
  monitorHousing.position.set(0, 0, 0);
  monitorTiltGroup.add(monitorHousing);

  const monitorBackPlate = makeMesh('prompter_monitor_back_ribs', bakeConvexEdgeHighlight(makeRoundedBox(L.monitorW * 0.62, 0.014 * S, L.monitorD * 0.45, 0.005 * S, 1, 2.6)), matRubber);
  monitorBackPlate.position.set(0, -L.monitorThick * 0.5 - 0.004 * S, -0.01 * S);
  monitorTiltGroup.add(monitorBackPlate);

  const screenPlate = makeMesh('prompter_screen_plate', makeRoundedBox(L.monitorW - 0.044 * S, 0.006 * S, L.monitorD - 0.044 * S, 0.002 * S, 1, 2.5), matRubber);
  screenPlate.position.set(0, L.monitorThick * 0.5 - 0.006 * S, 0);
  monitorTiltGroup.add(screenPlate);

  mountSurfaceDecal('prompter_script_decal', screenPlate, matPromptScreen, [L.monitorW - 0.052 * S, L.monitorD - 0.052 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: monitorTiltGroup
  });

  // Front rail clamp connecting monitor tray to 15mm rods
  const frontClamp = makeMesh('front_rail_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.042 * S, 0.008 * S, 2, L.smoothness)), matChassis);
  frontClamp.position.set(0, L.railY, 0.145 * S);
  headOffset.add(frontClamp);

  // ---- 5. Trapezoidal Beamsplitter Shroud, Glass & Hinged Top Brow (lid_pivot) ----
  const hoodBaseY = L.railY + 0.025 * S;
  const cheekPts = [
    [-0.025 * S, 0],
    [0.145 * S, 0],
    [0.245 * S, L.hoodH],
    [-0.025 * S, L.hoodH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.014 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`hood_cheek_${tag}`, cheekGeo, matHood));
    cheek.position.set(sgn * (L.hoodW * 0.5 - 0.007 * S), hoodBaseY, 0);
    headOffset.add(cheek);

    // Side structural aluminum frame rail along the 45-deg glass edge
    makeStrutBetween(
      `glass_frame_rail_${tag}`,
      [sgn * (L.hoodW * 0.5 - 0.016 * S), hoodBaseY + 0.024 * S, 0.010 * S],
      [sgn * (L.hoodW * 0.5 - 0.016 * S), hoodBaseY + L.hoodH - 0.020 * S, 0.228 * S],
      0.011 * S,
      matMetal,
      { parent: headOffset, embed: 0.008 * S, radialSeg: 8 }
    );
  }
  cheekGeo.dispose();

  // Rear shroud backplate with camera lens port ring
  const rearWall = markNamedPart(makeMesh('hood_rear_backplate', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, 0.022 * S, 0.008 * S, 2, L.smoothness)), matChassis));
  rearWall.position.set(0, hoodBaseY + L.hoodH * 0.5, -0.025 * S);
  headOffset.add(rearWall);

  const bellowsGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.092 * S, 0.018 * S], [0.078 * S, 0.034 * S],
    [0.086 * S, 0.052 * S], [0.070 * S, 0.068 * S], [0, 0.068 * S]
  ], 18);
  const lensBellows = markNamedPart(makeMesh('hood_lens_bellows', bellowsGeo, matRubber));
  lensBellows.rotation.x = -Math.PI / 2;
  lensBellows.position.set(0, hoodBaseY + L.hoodH * 0.48, -0.032 * S);
  headOffset.add(lensBellows);
  bellowsGeo.dispose();

  // 45-degree Beamsplitter Optical Glass Pane + Top/Bottom Crossbars
  const glassDiagH = Math.hypot(L.hoodH - 0.044 * S, 0.218 * S);
  const glassGroup = makeOffsetGroup(headOffset, 'beamsplitter_glass_offset', {
    rot: [-Math.PI * 0.22, 0, 0],
    pos: [0, hoodBaseY + L.hoodH * 0.50, 0.120 * S]
  });
  const glassPane = markNamedPart(makeMesh(
    'beamsplitter_glass_pane',
    makeRoundedBox(L.hoodW - 0.046 * S, glassDiagH, 0.007 * S, 0.002 * S, 1, 2.4),
    matGlass,
    false
  ));
  const glassBarTop = makeMesh('glass_frame_top', makeRoundedBox(L.hoodW - 0.024 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5), matMetal);
  glassBarTop.position.set(0, glassDiagH * 0.5, 0);
  const glassBarBot = makeMesh('glass_frame_bot', makeRoundedBox(L.hoodW - 0.024 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5), matMetal);
  glassBarBot.position.set(0, -glassDiagH * 0.5, 0);
  glassGroup.add(glassPane, glassBarTop, glassBarBot);

  // Hinged Top Sunshade Brow & ON-AIR Tally Bar (lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', headOffset, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 10] },
    defaultOpenRatio: 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

  const hoodTopVisor = markNamedPart(makeMesh(
    'hood_top_visor',
    bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.016 * S, 0.022 * S, L.hoodD + 0.032 * S, 0.008 * S, 2, L.smoothness)),
    matChassis
  ));
  hoodTopVisor.position.set(0, 0.011 * S, (L.hoodD + 0.016 * S) * 0.5);
  lidOffset.add(hoodTopVisor);

  // Cold-shoe accessory rail on top of visor (great top-down detail)
  const coldShoeRail = makeMesh('hood_cold_shoe_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.6)), matMetal);
  coldShoeRail.position.set(0, 0.028 * S, 0.12 * S);
  lidOffset.add(coldShoeRail);

  // ON-AIR Tally Light Housing & Emissive Bar on front brow (+Z)
  const tallyHousing = makeMesh('tally_light_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.032 * S, 0.034 * S, 0.008 * S, 2, L.smoothness)), matChassis);
  tallyHousing.position.set(0, 0.028 * S, L.hoodD + 0.008 * S);
  const tallyLens = markNamedPart(makeMesh('tally_light_emissive_bar', makeRoundedBox(0.135 * S, 0.016 * S, 0.014 * S, 0.006 * S, 1, 2.4), matTally, false));
  tallyLens.position.set(0, 0.028 * S, L.hoodD + 0.022 * S);
  lidOffset.add(tallyHousing, tallyLens);

  // ---- 6. Sliding Rear Camera Riser Plate (prismatic_slide) + Optional Broadcast Camera ----
  const railSlidePivot = markNamedPart(mountPivotAtLocal('drawer_camera_rail_pivot', headOffset, [0, L.railY + 0.018 * S, -0.155 * S], {
    role: 'camera_balance_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.railStroke, L.railStroke] },
    defaultOpenRatio: 0.0
  }));
  const railOffset = makeOffsetGroup(railSlidePivot, 'camera_rail_slide_offset', { pos: [0, 0, 0] });

  const riserPlate = markNamedPart(makeMesh('camera_riser_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.17 * S, 0.008 * S, 2, L.smoothness)), matChassis));
  riserPlate.position.set(0, 0.014 * S, 0);
  railOffset.add(riserPlate);

  const thumbKnobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.014 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]], 10);
  for (const sgn of [-1, 1]) {
    const thumbKnob = makeMesh(`riser_lock_knob_${sgn > 0 ? 'l' : 'r'}`, thumbKnobGeo, matAccent);
    thumbKnob.rotation.z = sgn > 0 ? -Math.PI / 2 : Math.PI / 2;
    thumbKnob.position.set(sgn * 0.080 * S, 0.014 * S, -0.02 * S);
    railOffset.add(thumbKnob);
  }
  thumbKnobGeo.dispose();

  if (hasStudioCamera) {
    const camBodyH = 0.145 * S;
    const camBodyY = 0.028 * S + camBodyH * 0.5;
    const camBody = markNamedPart(makeMesh(
      'broadcast_camera_body',
      bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, camBodyH, 0.185 * S, 0.018 * S, 2, L.smoothness)),
      matChassis
    ));
    camBody.position.set(0, camBodyY, -0.015 * S);
    railOffset.add(camBody);

    // Cinema lens seated into rear bellows
    const lensGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.058 * S, 0.032 * S], [0.064 * S, 0.042 * S],
      [0.064 * S, 0.072 * S], [0.056 * S, 0.080 * S], [0.056 * S, 0.115 * S], [0, 0.115 * S]
    ], 16);
    const camLens = markNamedPart(makeMesh('broadcast_camera_lens', lensGeo, matRubber));
    camLens.rotation.x = Math.PI / 2;
    camLens.position.set(0, camBodyY + 0.005 * S, 0.070 * S);
    railOffset.add(camLens);
    lensGeo.dispose();

    // Accent focus gear ring
    const ringGeo = makeLatheProfile([[0, 0], [0.066 * S, 0], [0.066 * S, 0.016 * S], [0, 0.016 * S]], 16);
    const focusRing = makeMesh('camera_lens_focus_ring', ringGeo, matAccent);
    focusRing.rotation.x = Math.PI / 2;
    focusRing.position.set(0, camBodyY + 0.005 * S, 0.105 * S);
    railOffset.add(focusRing);
    ringGeo.dispose();

    // Top carry handle & directional studio mic (asymmetric on +X)
    const camHandle = makeMesh('camera_top_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.145 * S, 0.008 * S, 2, L.smoothness)), matChassis);
    camHandle.position.set(0, camBodyY + camBodyH * 0.5 + 0.046 * S, -0.01 * S);
    railOffset.add(camHandle);
    makeStrutBetween('camera_handle_post_f', [0, camBodyY + camBodyH * 0.5 - 0.004 * S, 0.042 * S], [0, camBodyY + camBodyH * 0.5 + 0.044 * S, 0.042 * S], 0.010 * S, matMetal, { parent: railOffset });
    makeStrutBetween('camera_handle_post_b', [0, camBodyY + camBodyH * 0.5 - 0.004 * S, -0.062 * S], [0, camBodyY + camBodyH * 0.5 + 0.044 * S, -0.062 * S], 0.010 * S, matMetal, { parent: railOffset });

    // Rear V-Mount Battery Pack & Operator Telemetry LCD (Back 3/4 Hero Detail)
    const vBattery = markNamedPart(makeMesh('camera_vmount_battery', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.052 * S, 0.012 * S, 2, L.smoothness)), matRubber));
    vBattery.position.set(-0.015 * S, camBodyY - 0.006 * S, -0.128 * S);
    railOffset.add(vBattery);

    const rearLcdBezel = markNamedPart(makeMesh('camera_rear_lcd_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.072 * S, 0.016 * S, 0.006 * S, 2, L.smoothness)), matChassis));
    rearLcdBezel.position.set(0.092 * S, camBodyY + 0.012 * S, -0.088 * S);
    rearLcdBezel.rotation.y = 0.24;
    railOffset.add(rearLcdBezel);

    mountSurfaceDecal('camera_rear_lcd_decal', rearLcdBezel, matRearLcd, [0.096 * S, 0.054 * S], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: railOffset
    });

    const recLed = makeMesh('camera_rear_rec_led', new THREE.SphereGeometry(0.009 * S, 8, 6), matTally, false);
    recLed.position.set(0.048 * S, camBodyY + 0.048 * S, -0.109 * S);
    railOffset.add(recLed);
  } else {
    const capGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0, 0.022 * S]], 14);
    const portCap = makeMesh('lens_port_dust_cap', capGeo, matChassis);
    portCap.rotation.x = -Math.PI / 2;
    portCap.position.set(0, hoodBaseY + L.hoodH * 0.48, -0.096 * S);
    headOffset.add(portCap);
    capGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', railOffset, [0, 0.028 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('monitor_slot', monitorTiltGroup, [0, L.monitorThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, 0.036 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([crownMesh, columnMesh], {
    name: 'col_teleprompter_stand',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_teleprompter_head',
    type: 'box',
    parentNode: headOffset,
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