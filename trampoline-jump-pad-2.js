// Asset: trampoline_jump_pad | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'trampoline_jump_pad',
  name: 'Trampoline Jump Pad',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bounce_launcher', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['minigame', 'trampoline', 'jump_pad', 'bounce', 'arcade', 'obstacle', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the bouncing trampoline mat for player launch VFX, coins, or small props',
    interior_socket: 'Under-deck pneumatic core cavity for boost energy rings or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'neon_cyber', 'sunburst_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.60,
      step: 0.04
    },
    hasSafetyBumper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bounceState: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Jump Pad',
      values: { colorway: 'arcade_coral', accentColor: '', padDiameter: 1.28, hasSafetyBumper: true, bounceState: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Spring Pad',
      values: { colorway: 'sunburst_gold', accentColor: '', padDiameter: 0.96, hasSafetyBumper: false, bounceState: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Mega Launch Trampoline',
      values: { colorway: 'arcade_coral', accentColor: '', padDiameter: 1.60, hasSafetyBumper: true, bounceState: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Glow Boost Pad',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', padDiameter: 1.32, hasSafetyBumper: true, bounceState: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pro Stunt Bare Rim Pad',
      values: { colorway: 'sunburst_gold', accentColor: '#FF9E2C', padDiameter: 1.48, hasSafetyBumper: false, bounceState: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_bumper_post',
    'arcade_checkpoint_arch',
    'speed_boost_chevron_plate',
    'tilting_balance_seesaw'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'neon_cyber', 'sunburst_gold'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padDiameter = clamp(options.padDiameter, 0.96, 1.60, 1.28);
  const hasSafetyBumper = options.hasSafetyBumper !== undefined ? Boolean(options.hasSafetyBumper) : true;
  const bounceState = clamp(options.bounceState, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padDiameter, hasSafetyBumper, bounceState, nightMode, scale: scaleVal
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
    arcade_coral:  { chassis: '#3A414A', bumper: '#E84A5F', mat: '#272D36', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', glow: '#00E5FF' },
    neon_cyber:    { chassis: '#2C3240', bumper: '#2F6FD6', mat: '#1E2330', steel: '#A8B8CC', brass: '#7E8FA6', rubber: '#1C2029', glow: '#FF3B6B' },
    sunburst_gold: { chassis: '#46413C', bumper: '#F29F38', mat: '#2E2B28', steel: '#C2C9D1', brass: '#E2B04A', rubber: '#2A2724', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPad = (padDiameter * 0.5) * S;
  const rBase = rPad * 0.88;
  const rMat = rPad * 0.78;
  const footH = 0.038 * S;
  const baseH = 0.115 * S;
  const baseTopY = footH + baseH;
  const springRestH = 0.19 * S;
  const bounceMaxY = 0.22 * S;
  const bounceOffsetY = bounceState * bounceMaxY;
  const padRestY = baseTopY + springRestH;
  const padRimH = 0.092 * S;
  const matThick = 0.044 * S;
  const padTopLocalY = padRimH * 0.5 + 0.012 * S;
  const rSpringRing = rBase * 0.74;
  const springCount = padDiameter >= 1.44 ? 6 : 4;
  const rCoil = 0.046 * S;
  const rWire = 0.0115 * S;
  const rCyl = 0.105 * S;
  const rRod = 0.056 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rPad, rBase, rMat, footH, baseH, baseTopY,
    springRestH, bounceMaxY, bounceOffsetY, padRestY, padRimH, matThick, padTopLocalY,
    rSpringRing, springCount, rCoil, rWire, rCyl, rRod, smoothVal, hasSafetyBumper
  });

  const matChassis = makeMat('mat_base_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'panel_lines'
  });
  const matBumper = makeMat('mat_bumper_vinyl', 'secondary_trim', {
    color: pal.bumper, roughness: 0.42, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.32
  });
  const matFabric = makeMat('mat_trampoline_fabric', 'cloth_accent', {
    color: pal.mat, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_spring_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_emissive_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_base_chassis) matByName.mat_base_chassis.color.set(p.chassis);
    if (matByName.mat_bumper_vinyl) matByName.mat_bumper_vinyl.color.set(p.bumper);
    if (matByName.mat_trampoline_fabric) matByName.mat_trampoline_fabric.color.set(p.mat);
    if (matByName.mat_spring_steel) matByName.mat_spring_steel.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_emissive_core) {
      matByName.mat_emissive_core.color.set(gHex);
      setDayEmissive(matByName.mat_emissive_core, gHex, 0.22);
      setNightEmissive(matByName.mat_emissive_core, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary Base Plinth & Stabilizer Feet
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.018 * S],
    [L.rBase, L.baseH * 0.56],
    [L.rBase * 0.93, L.baseH * 0.88],
    [L.rBase * 0.85, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, radialSeg));
  const baseMesh = markNamedPart(makeMesh('jump_pad_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.14 * S, L.footH + 0.016 * S, 0.19 * S, 0.014 * S, 2, L.smoothVal);
  const footBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 8);
  const footCount = 6;
  for (let i = 0; i < footCount; i++) {
    const ang = (i / footCount) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.sin(ang) * (L.rBase * 0.94);
    const fz = Math.cos(ang) * (L.rBase * 0.94);
    const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, (L.footH + 0.016 * S) * 0.5, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`base_foot_bolt_${i + 1}`, footBoltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rBase * 0.96), L.footH + 0.018 * S, Math.cos(ang) * (L.rBase * 0.96));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  footBoltGeo.dispose();

  // Central Pneumatic Damper Cylinder (Lower Housing on animGroup)
  const cylH = L.springRestH * 0.88;
  const cylProfile = [
    [0, 0],
    [L.rCyl * 1.24, 0],
    [L.rCyl * 1.24, 0.028 * S],
    [L.rCyl, 0.042 * S],
    [L.rCyl, cylH - 0.022 * S],
    [L.rCyl * 1.12, cylH - 0.014 * S],
    [L.rCyl * 1.12, cylH],
    [0, cylH]
  ];
  const cylGeo = bakeConvexEdgeHighlight(makeLatheProfile(cylProfile, lodSeg(20, 12)));
  const cylMesh = markNamedPart(makeMesh('pneumatic_cylinder', cylGeo, matChassis));
  cylMesh.position.set(0, L.baseTopY - 0.012 * S, 0);
  animGroup.add(cylMesh);
  cylGeo.dispose();

  const cylRingGeo = new THREE.TorusGeometry(L.rCyl * 1.04, 0.012 * S, 8, lodSeg(20, 12));
  const cylRing = makeMesh('pneumatic_collar_ring', cylRingGeo, matBrass);
  cylRing.rotation.x = Math.PI * 0.5;
  cylRing.position.set(0, L.baseTopY + cylH - 0.018 * S, 0);
  animGroup.add(cylRing);
  cylRingGeo.dispose();

  // 2. Asymmetric Side Tension Control Box & Articulated Lever (Front-Right +X/+Z)
  const ctrlAng = Math.PI * 0.28;
  const ctrlDist = L.rBase * 0.94;
  const ctrlX = Math.sin(ctrlAng) * ctrlDist;
  const ctrlZ = Math.cos(ctrlAng) * ctrlDist;
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.18 * S, 0.11 * S, 0.14 * S, 0.018 * S, 0.016 * S, 0.012 * S, { upAxis: '+z' }));
  const ctrlBox = markNamedPart(makeMesh('tension_control_box', ctrlBoxGeo, matChassis));
  ctrlBox.position.set(ctrlX, L.footH + L.baseH * 0.55, ctrlZ);
  ctrlBox.rotation.y = ctrlAng;
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const statusLed = makeMesh('control_status_led', ledGeo, matGlow, false);
  statusLed.position.set(
    ctrlX + Math.sin(ctrlAng) * 0.064 * S - Math.cos(ctrlAng) * 0.042 * S,
    L.footH + L.baseH * 0.62,
    ctrlZ + Math.cos(ctrlAng) * 0.064 * S + Math.sin(ctrlAng) * 0.042 * S
  );
  animGroup.add(statusLed);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    ctrlX + Math.cos(ctrlAng) * 0.088 * S,
    L.footH + L.baseH * 0.58,
    ctrlZ - Math.sin(ctrlAng) * 0.088 * S
  ], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: bounceState
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [(bounceState - 0.5) * 0.85, ctrlAng, 0]
  });

  const stalkGeo = makeTaperedTube([[0, 0, 0], [0.022 * S, 0.065 * S, 0], [0.024 * S, 0.135 * S, 0]], [0.011 * S, 0.009 * S, 0.008 * S], 10, 8);
  const leverStalk = makeMesh('tension_lever_stalk', stalkGeo, matSteel);
  leverOffset.add(leverStalk);
  stalkGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('tension_lever_knob', knobGeo, matBumper));
  leverKnob.position.set(0.024 * S, 0.145 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // Rear Power Conduit & Warning Plate (-Z Back-3/4 Polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.11 * S, 0.012 * S, 2, L.smoothVal));
  const rearBox = markNamedPart(makeMesh('rear_power_junction', rearBoxGeo, matChassis));
  rearBox.position.set(0, L.footH + L.baseH * 0.50, -L.rBase * 0.94);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  for (const [ci, sx] of [-1, 1].entries()) {
    const cablePts = [
      [sx * 0.065 * S, L.footH + L.baseH * 0.52, -L.rBase * 0.98],
      [sx * 0.14 * S, L.footH + L.baseH * 0.42, -L.rBase * 1.04],
      [sx * 0.19 * S, L.footH + L.baseH * 0.56, -L.rBase * 0.86]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.011 * S, 10, 8);
    const cableMesh = makeMesh(`rear_power_cable_${ci + 1}`, cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  const matRearPlate = makeCanvasDecal('mat_rear_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING LOAD', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('rear_warning_plate', rearBox, matRearPlate, [0.18 * S, 0.062 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Bouncing Jump Pad Deck (Prismatic Y Pivot -> Offset Group)
  const padBouncePivot = markNamedPart(mountPivotAtLocal('pad_bounce_pivot', animGroup, [0, L.padRestY, 0], {
    role: 'pad_bounce',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-0.06 * S, L.bounceMaxY] },
    defaultOpenRatio: bounceState
  }));
  const padBounceOffset = makeOffsetGroup(padBouncePivot, 'pad_bounce_offset', {
    rot: [0, 0, 0],
    pos: [0, L.bounceOffsetY, 0]
  });

  // Upper Telescoping Chrome Rod (Mounted on padBounceOffset, extending down into cylinder)
  const rodLen = L.springRestH + L.bounceMaxY * 0.85;
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, rodLen, lodSeg(16, 10));
  const rodMesh = markNamedPart(makeMesh('pneumatic_piston_rod', rodGeo, matSteel));
  rodMesh.position.set(0, -rodLen * 0.5 + 0.01 * S, 0);
  padBounceOffset.add(rodMesh);
  rodGeo.dispose();

  // Outer Metal Structural Rim
  const rimProfile = [
    [0, -L.padRimH * 0.5],
    [L.rPad * 0.92, -L.padRimH * 0.5],
    [L.rPad, -L.padRimH * 0.24],
    [L.rPad, L.padRimH * 0.28],
    [L.rPad * 0.93, L.padRimH * 0.5],
    [L.rMat * 0.96, L.padRimH * 0.5],
    [L.rMat * 0.94, L.padRimH * 0.16],
    [0, L.padRimH * 0.16]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile(rimProfile, radialSeg));
  const rimMesh = markNamedPart(makeMesh('jump_pad_rim', rimGeo, matChassis));
  padBounceOffset.add(rimMesh);
  rimGeo.dispose();

  // Taut Bouncy Trampoline Mat (Crowned Profile)
  const matProfile = [
    [0, -L.matThick * 0.35],
    [L.rMat, -L.matThick * 0.35],
    [L.rMat, L.matThick * 0.42],
    [L.rMat * 0.65, L.matThick * 0.56],
    [0, L.matThick * 0.64]
  ];
  const matGeo = makeLatheProfile(matProfile, radialSeg);
  const padMatMesh = markNamedPart(makeMesh('trampoline_bounce_mat', matGeo, matFabric));
  padMatMesh.position.set(0, L.padRimH * 0.24, 0);
  padBounceOffset.add(padMatMesh);
  matGeo.dispose();

  // Recessed Localized Emissive Energy Ring (<= 10% Surface Accent)
  const glowRingGeo = new THREE.TorusGeometry(L.rMat * 1.015, 0.014 * S, 8, radialSeg);
  const glowRingMesh = markNamedPart(makeMesh('pad_energy_ring', glowRingGeo, matGlow, false));
  glowRingMesh.rotation.x = Math.PI * 0.5;
  glowRingMesh.position.set(0, L.padRimH * 0.44, 0);
  padBounceOffset.add(glowRingMesh);
  glowRingGeo.dispose();

  // Top-Down Circular Bounce Target & Chevron Graphic Decal
  const matPadDecal = makeCanvasDecal('mat_pad_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;

    ctx2d.fillStyle = '#232933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.setLineDash([28, 16]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.70, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = '#E84A5F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.42, 0, Math.PI * 2);
    ctx2d.fill();

    // Triple Launch Chevrons
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 18;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const dy of [-52, 0, 52]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 58, cy + dy + 22);
      ctx2d.lineTo(cx, cy + dy - 26);
      ctx2d.lineTo(cx + 58, cy + dy + 22);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });
  const decalDiam = L.rMat * 1.72;
  mountSurfaceDecal('trampoline_top_chevron_decal', padMatMesh, matPadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: padBounceOffset
  });

  // 4. Dynamic Helical Coil Springs & Machined Spring Cups (Bridging Base <-> Pad)
  const cupProfile = [
    [0, 0],
    [L.rCoil * 1.38, 0],
    [L.rCoil * 1.44, 0.022 * S],
    [L.rCoil * 1.18, 0.032 * S],
    [0, 0.032 * S]
  ];
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 12));
  const springY0 = L.baseTopY - 0.008 * S;
  const springY1 = L.padRestY + L.bounceOffsetY - L.padRimH * 0.44;
  const springSpanH = Math.max(0.10 * S, springY1 - springY0);

  for (let i = 0; i < L.springCount; i++) {
    const ang = (i / L.springCount) * Math.PI * 2 + Math.PI / 4;
    const sx = Math.sin(ang) * L.rSpringRing;
    const sz = Math.cos(ang) * L.rSpringRing;

    const botCup = makeMesh(`spring_cup_bot_${i + 1}`, cupGeo, matBrass);
    botCup.position.set(sx, springY0, sz);
    animGroup.add(botCup);

    const topCup = makeMesh(`spring_cup_top_${i + 1}`, cupGeo, matBrass);
    topCup.rotation.x = Math.PI;
    topCup.position.set(sx, -L.padRimH * 0.42, sz);
    padBounceOffset.add(topCup);

    const turns = 3.5;
    const steps = 28;
    const helixPts = [];
    for (let st = 0; st <= steps; st++) {
      const t = st / steps;
      const theta = t * turns * Math.PI * 2 + ang;
      const rLoop = L.rCoil * (0.88 + 0.12 * Math.sin(t * Math.PI));
      helixPts.push([
        sx + Math.cos(theta) * rLoop,
        springY0 + 0.016 * S + t * (springSpanH - 0.024 * S),
        sz + Math.sin(theta) * rLoop
      ]);
    }
    const coilGeo = makeTaperedTube(helixPts, L.rWire, lodSeg(28, 18), 8);
    const coilMesh = makeMesh(`coil_spring_${i + 1}`, coilGeo, matSteel);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Diagonal Stabilizer Guide Rod (Base Rim -> Inner Cylinder Collar)
    makeStrutBetween(
      `base_gusset_strut_${i + 1}`,
      [sx * 0.92, L.baseTopY - 0.01 * S, sz * 0.92],
      [Math.sin(ang) * L.rCyl * 0.95, L.baseTopY + cylH * 0.62, Math.cos(ang) * L.rCyl * 0.95],
      [0.015 * S, 0.012 * S],
      matChassis,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  cupGeo.dispose();

  // 5. Structural Knob: Safety Bumper Cushions vs Bare Stunt Tension Hooks
  if (L.hasSafetyBumper) {
    const segCount = 6;
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.padRimH + 0.024 * S, 0.135 * S, 0.012 * S, 2, L.smoothVal));
    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const beaconGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);

    for (let i = 0; i < segCount; i++) {
      const aStart = (i / segCount) * Math.PI * 2 + 0.08;
      const aEnd = ((i + 1) / segCount) * Math.PI * 2 - 0.08;
      const arcPts = [];
      for (let k = 0; k <= 6; k++) {
        const a = aStart + (k / 6) * (aEnd - aStart);
        arcPts.push([Math.sin(a) * (L.rPad * 0.985), 0.012 * S, Math.cos(a) * (L.rPad * 0.985)]);
      }
      const bumperGeo = makeTaperedTube(arcPts, 0.058 * S, 10, 10, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
      const bumperMesh = makeMesh(`safety_bumper_pad_${i + 1}`, bumperGeo, matBumper);
      padBounceOffset.add(bumperMesh);
      bumperGeo.dispose();

      const aClamp = (i / segCount) * Math.PI * 2;
      const cx = Math.sin(aClamp) * (L.rPad * 0.99);
      const cz = Math.cos(aClamp) * (L.rPad * 0.99);
      const clampMesh = makeMesh(`rim_bumper_clamp_${i + 1}`, clampGeo, matBrass);
      clampMesh.position.set(cx, 0.006 * S, cz);
      clampMesh.rotation.y = aClamp;
      padBounceOffset.add(clampMesh);

      const rivet = makeMesh(`rim_clamp_rivet_${i + 1}`, rivetGeo, matSteel);
      rivet.position.set(Math.sin(aClamp) * (L.rPad * 1.05), 0.008 * S, Math.cos(aClamp) * (L.rPad * 1.05));
      padBounceOffset.add(rivet);

      if (i % 2 === 0) {
        const beacon = makeMesh(`rim_beacon_led_${i / 2 + 1}`, beaconGeo, matGlow, false);
        beacon.position.set(cx, L.padRimH * 0.5 + 0.018 * S, cz);
        padBounceOffset.add(beacon);
      }
    }
    clampGeo.dispose();
    rivetGeo.dispose();
    beaconGeo.dispose();
  } else {
    const hookCount = 8;
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.8));
    const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.054 * S, 8);
    for (let i = 0; i < hookCount; i++) {
      const a = (i / hookCount) * Math.PI * 2;
      const hx = Math.sin(a) * (L.rPad * 0.96);
      const hz = Math.cos(a) * (L.rPad * 0.96);
      const hook = makeMesh(`stunt_tension_hook_${i + 1}`, hookGeo, matBrass);
      hook.position.set(hx, L.padRimH * 0.34, hz);
      hook.rotation.y = a;
      padBounceOffset.add(hook);

      const pin = makeMesh(`stunt_hook_pin_${i + 1}`, pinGeo, matSteel);
      pin.position.set(Math.sin(a) * (L.rPad * 0.99), L.padRimH * 0.38, Math.cos(a) * (L.rPad * 0.99));
      padBounceOffset.add(pin);
    }
    hookGeo.dispose();
    pinGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', padBounceOffset, [0, L.padTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jump_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(padBounceOffset, {
    name: 'col_jump_pad_deck',
    type: 'box',
    parentNode: padBounceOffset,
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