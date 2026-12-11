// Asset: giant_wire_clip | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized spring-steel wire binder clip with dual hinged omega wire handles,
// hollow beveled spring body, tension core, spec decals, and optional clamped blueprint stack.

export const meta = {
  id: 'giant_wire_clip',
  name: 'Giant Wire Clip',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_levers', 'clamping_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'office', 'clip', 'giant', 'obstacle', 'prop', 'stylized'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper jaw clamping slot for notes, cards, or status VFX',
    top_stack: 'Top center above jaws or paper stack for stacking small props',
    slot_1: 'Front wire handle grip arch for charms or lanyard attachments',
    slot_2: 'Rear wire handle grip arch for charms or lanyard attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_office',
      options: ['cobalt_office', 'matte_obsidian', 'coral_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clipWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    hasPaperStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Studio Clip',
      values: { colorway: 'cobalt_office', accentColor: '', clipWidth: 0.78, hasPaperStack: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Clip',
      values: { colorway: 'matte_obsidian', accentColor: '', clipWidth: 0.58, hasPaperStack: false, foldAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Blueprint Clip',
      values: { colorway: 'coral_studio', accentColor: '', clipWidth: 1.05, hasPaperStack: true, foldAmount: 0.35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Desk Beacon',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', clipWidth: 0.82, hasPaperStack: true, foldAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Wide Clip',
      values: { colorway: 'coral_studio', accentColor: '#FF9E2C', clipWidth: 0.96, hasPaperStack: false, foldAmount: 0.95, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_clothespin',
    'oversized_desk_stapler',
    'giant_push_pin_marker',
    'stacked_sticky_note_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_office', 'matte_obsidian', 'coral_studio'], 'cobalt_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clipWidth = clamp(options.clipWidth, 0.58, 1.05, 0.78);
  const hasPaperStack = options.hasPaperStack !== undefined ? Boolean(options.hasPaperStack) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, clipWidth, hasPaperStack, foldAmount, nightMode, scale: scaleVal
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
    cobalt_office:  { primary: '#2F6FD6', rubber: '#2E333B', chrome: '#C8D4E0', brass: '#D4A24C', paper: '#FFF6E5', glow: '#00E5FF' },
    matte_obsidian: { primary: '#3A414A', rubber: '#22262E', chrome: '#D2DDE8', brass: '#E2B04A', paper: '#EEF5FB', glow: '#00E5FF' },
    coral_studio:   { primary: '#C93B4B', rubber: '#352A30', chrome: '#CFD8E2', brass: '#D9A74A', paper: '#FFF6E5', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_office;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const clipW = clipWidth * S;
  const halfW = clipW * 0.5;
  const bodyH = 0.52 * S;
  const baseD = 0.44 * S;
  const halfD = baseD * 0.5;
  const footH = 0.028 * S;
  const wallT = 0.048 * S;
  const lipZ = 0.056 * S;
  const lipY = footH + bodyH;
  const rBarrel = 0.036 * S;
  const rWire = 0.021 * S;
  const rSpring = 0.034 * S;
  const rRivet = 0.014 * S;
  const rBolt = 0.026 * S;
  const handleH = 0.46 * S;
  const handleTopW = clipW * 0.64;
  const wireRootX = halfW * 0.66;
  const paperW = clipW * 0.82;
  const paperH = 0.34 * S;
  const paperD = 0.046 * S;
  const faceSlopeRad = Math.atan2(halfD - lipZ, bodyH);
  const foldRad = foldAmount * 2.56;

  const L = strictLayout({
    S, clipW, halfW, bodyH, baseD, halfD, footH, wallT, lipZ, lipY,
    rBarrel, rWire, rSpring, rRivet, rBolt,
    handleH, handleTopW, wireRootX, paperW, paperH, paperD, faceSlopeRad, foldRad
  });

  const matBody = makeMat('mat_clip_body', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_clip_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_clip_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_clip_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_clip_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_clip_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.2,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_office;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clip_body) matByName.mat_clip_body.color.set(p.primary);
    if (matByName.mat_clip_rubber) matByName.mat_clip_rubber.color.set(p.rubber);
    if (matByName.mat_clip_chrome) matByName.mat_clip_chrome.color.set(p.chrome);
    if (matByName.mat_clip_brass) matByName.mat_clip_brass.color.set(p.brass);
    if (matByName.mat_clip_paper) matByName.mat_clip_paper.color.set(p.paper);
    if (matByName.mat_clip_glow) {
      matByName.mat_clip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clip_glow, gHex, 0.2);
      setNightEmissive(matByName.mat_clip_glow, gHex, 1.4);
    }
  });

  // 1. Primary Hollow Spring-Steel Triangular Clip Body (extruded along X)
  const outerProfile = [
    [-L.halfD, L.footH],
    [L.halfD, L.footH],
    [L.halfD * 0.95, L.footH + L.bodyH * 0.22],
    [L.lipZ, L.lipY],
    [-L.lipZ, L.lipY],
    [-L.halfD * 0.95, L.footH + L.bodyH * 0.22]
  ];
  const innerHole = [
    [-(L.halfD - L.wallT * 1.45), L.footH + L.wallT * 1.05],
    [-(L.lipZ * 0.35 + L.wallT * 0.55), L.lipY - L.wallT * 1.65],
    [L.lipZ * 0.35 + L.wallT * 0.55, L.lipY - L.wallT * 1.65],
    [L.halfD - L.wallT * 1.45, L.footH + L.wallT * 1.05]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    outerProfile,
    L.clipW,
    0.016 * S,
    { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [innerHole] }
  ));
  const bodyMesh = markNamedPart(makeMesh('clip_spring_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Four Anti-Slip Rubber Base Pads (grounded on y = 0)
  const footGeo = makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clip_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - 0.095 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.halfD - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Internal Tension Spring Core Bar & Side Brass End-Caps (visible inside hollow tunnel)
  const springLathe = makeLatheProfile([
    [0, -L.halfW * 0.96],
    [L.rSpring, -L.halfW * 0.96],
    [L.rSpring * 1.12, -L.halfW * 0.72],
    [L.rSpring * 0.88, -L.halfW * 0.48],
    [L.rSpring * 1.12, -L.halfW * 0.24],
    [L.rSpring * 0.88, 0],
    [L.rSpring * 1.12, L.halfW * 0.24],
    [L.rSpring * 0.88, L.halfW * 0.48],
    [L.rSpring * 1.12, L.halfW * 0.72],
    [L.rSpring, L.halfW * 0.96],
    [0, L.halfW * 0.96]
  ], 16);
  const springCore = markNamedPart(makeMesh('clip_tension_core', springLathe, matChrome));
  springCore.rotation.z = -Math.PI * 0.5;
  springCore.position.set(0, L.footH + L.wallT + L.rSpring * 1.15, 0);
  animGroup.add(springCore);
  springLathe.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, L.baseD * 0.86, 0.008 * S, 2, 2.4));
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.032 * S, 6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRib = makeMesh(`clip_side_bumper_${tag}`, sideRibGeo, matRubber);
    sideRib.position.set(sx * (L.halfW + 0.008 * S), L.footH + 0.068 * S, 0);
    animGroup.add(sideRib);

    const bolt = makeMesh(`clip_spine_bolt_${tag}`, boltGeo, matBrass);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(sx * (L.halfW + 0.016 * S), L.footH + L.wallT + L.rSpring * 1.15, 0);
    animGroup.add(bolt);
  }
  sideRibGeo.dispose();
  boltGeo.dispose();

  // 4. Twin Rolled Chrome Hinge Barrels & Jaw Reinforcement Clasps
  const barrelLen = L.clipW * 1.04;
  const barrelGeo = makeLatheProfile([
    [0, -barrelLen * 0.5],
    [L.rBarrel * 0.86, -barrelLen * 0.5],
    [L.rBarrel * 1.08, -barrelLen * 0.45],
    [L.rBarrel, -barrelLen * 0.36],
    [L.rBarrel, barrelLen * 0.36],
    [L.rBarrel * 1.08, barrelLen * 0.45],
    [L.rBarrel * 0.86, barrelLen * 0.5],
    [0, barrelLen * 0.5]
  ], 16);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.34, 0.064 * S, 0.036 * S, 0.008 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    const barrel = markNamedPart(makeMesh(`clip_hinge_barrel_${sideTag}`, barrelGeo, matChrome));
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(0, L.lipY, sz * L.lipZ);
    animGroup.add(barrel);

    const clasp = makeMesh(`clip_jaw_clasp_${sideTag}`, claspGeo, matBrass);
    clasp.position.set(0, L.lipY - 0.022 * S, sz * (L.lipZ + 0.024 * S));
    animGroup.add(clasp);

    for (const sx of [-1, 1]) {
      const rivet = makeMesh(`clip_jaw_rivet_${sideTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matChrome);
      rivet.position.set(sx * L.clipW * 0.11, L.lipY - 0.022 * S, sz * (L.lipZ + 0.042 * S));
      animGroup.add(rivet);
    }
  }
  barrelGeo.dispose();
  claspGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Sloped Spec Plate + 256px Brand Decal (Front 3/4 Hero Focal)
  const midFaceY = L.footH + L.bodyH * 0.48;
  const midFaceZ = L.halfD - (L.halfD - L.lipZ) * 0.48;
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.62, 0.16 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const frontPlate = markNamedPart(makeMesh('clip_front_spec_plate', frontPlateGeo, matBrass));
  frontPlate.position.set(0, midFaceY, midFaceZ + 0.012 * S);
  frontPlate.rotation.x = -L.faceSlopeRad;
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_clip_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18, 22, 14, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLIP-01', 46, h * 0.42, w - 68);
    ctx2d.fillStyle = '#9FB2C8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY SPRING // 50N', 46, h * 0.72, w - 68);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('clip_front_badge_decal', frontPlate, matBadgeDecal, [L.clipW * 0.54, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Back Sloped Recessed Tension Gauge & Night LED Strip (Back 3/4 Intentional Detail)
  const backPanelGeo = makeRecessedPanel(L.clipW * 0.56, 0.15 * S, 0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('clip_back_gauge_bay', backPanelGeo, matRubber));
  backPanel.position.set(0, midFaceY, -(midFaceZ + 0.010 * S));
  backPanel.rotation.x = L.faceSlopeRad;
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.clipW * 0.44, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.2);
  const backLed = markNamedPart(makeMesh('clip_back_led_strip', ledBarGeo, matGlow, false));
  backLed.position.set(0, midFaceY + 0.026 * S, -(midFaceZ + 0.014 * S));
  backLed.rotation.x = L.faceSlopeRad;
  animGroup.add(backLed);
  ledBarGeo.dispose();

  // 7. Dual Hinged Spring-Wire Handles (Zeroed Rest Pose + makeOffsetGroup preview sink)
  const buildWireHandle = (pivotName, offsetName, sideSign, limitsDegRange) => {
    const sideTag = sideSign > 0 ? 'f' : 'b';
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.lipY, sideSign * L.lipZ], {
      role: 'lever_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: limitsDegRange },
      defaultOpenRatio: foldAmount
    }));
    const offsetGrp = makeOffsetGroup(pivot, offsetName, { rot: [sideSign * L.foldRad, 0, 0] });

    const splayZ = sideSign * 0.042 * S;
    const wirePts = [
      [-L.wireRootX * 0.92, 0, 0],
      [-L.wireRootX, 0.03 * S, sideSign * 0.010 * S],
      [-L.wireRootX * 1.06, L.handleH * 0.34, splayZ * 0.55],
      [-L.handleTopW * 0.52, L.handleH * 0.84, splayZ * 0.95],
      [-L.handleTopW * 0.36, L.handleH, splayZ],
      [0, L.handleH + 0.012 * S, splayZ],
      [L.handleTopW * 0.36, L.handleH, splayZ],
      [L.handleTopW * 0.52, L.handleH * 0.84, splayZ * 0.95],
      [L.wireRootX * 1.06, L.handleH * 0.34, splayZ * 0.55],
      [L.wireRootX, 0.03 * S, sideSign * 0.010 * S],
      [L.wireRootX * 0.92, 0, 0]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 28, 10, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh(`clip_wire_loop_${sideTag}`, wireGeo, matChrome));
    offsetGrp.add(wireMesh);
    wireGeo.dispose();

    const gripW = L.handleTopW * 0.62;
    const gripGeo = makeRoundedBox(gripW, 0.058 * S, 0.062 * S, 0.020 * S, 2, 2.3);
    const gripMesh = markNamedPart(makeMesh(`clip_handle_grip_${sideTag}`, gripGeo, matRubber));
    gripMesh.position.set(0, L.handleH + 0.010 * S, splayZ);
    offsetGrp.add(gripMesh);
    gripGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rWire * 1.38, -0.022 * S],
      [L.rWire * 1.48, 0],
      [L.rWire * 1.38, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const ferrule = makeMesh(`clip_grip_ferrule_${sideTag}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
      ferrule.rotation.z = -Math.PI * 0.5;
      ferrule.position.set(sx * (gripW * 0.5 + 0.010 * S), L.handleH + 0.010 * S, splayZ);
      offsetGrp.add(ferrule);
    }
    ferruleGeo.dispose();

    const gripAccentGeo = makeRoundedBox(gripW * 0.42, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.2);
    const gripAccent = makeMesh(`clip_grip_glow_${sideTag}`, gripAccentGeo, matGlow, false);
    gripAccent.position.set(0, L.handleH + 0.010 * S, splayZ);
    offsetGrp.add(gripAccent);
    gripAccentGeo.dispose();

    return { pivot, offsetGrp, splayZ };
  };

  const frontHandle = buildWireHandle('lever_pivot', 'lever_front_offset', 1, [0, 152]);
  const backHandle = buildWireHandle('lever_back_pivot', 'lever_back_offset', -1, [-152, 0]);

  // 8. Structure Knob: Clamped Stylized Blueprint / Note Stack
  if (hasPaperStack) {
    const stackGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.008 * S, 2, 2.8);
    const stackMesh = markNamedPart(makeMesh('clip_paper_stack', stackGeo, matPaper));
    stackMesh.position.set(0, L.lipY + L.paperH * 0.44, 0);
    animGroup.add(stackMesh);
    stackGeo.dispose();

    const fannedGeo = makeRoundedBox(L.paperW * 0.96, L.paperH * 0.96, 0.014 * S, 0.004 * S, 1, 2.8);
    const frontSheet = makeMesh('clip_paper_fanned_f', fannedGeo, matPaper);
    frontSheet.position.set(-0.012 * S, L.lipY + L.paperH * 0.46, L.paperD * 0.5 + 0.006 * S);
    frontSheet.rotation.z = 0.035;
    animGroup.add(frontSheet);

    const backSheet = makeMesh('clip_paper_fanned_b', fannedGeo, matPaper);
    backSheet.position.set(0.014 * S, L.lipY + L.paperH * 0.45, -(L.paperD * 0.5 + 0.006 * S));
    backSheet.rotation.z = -0.04;
    animGroup.add(backSheet);
    fannedGeo.dispose();

    const tabGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const bookmarkTab = markNamedPart(makeMesh('clip_bookmark_tab', tabGeo, matGlow, false));
    bookmarkTab.position.set(L.paperW * 0.34, L.lipY + L.paperH * 0.94, 0.004 * S);
    bookmarkTab.rotation.z = -0.08;
    animGroup.add(bookmarkTab);
    tabGeo.dispose();

    const matSheetDecal = makeCanvasDecal('mat_clip_blueprint_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9BB8D8';
      ctx2d.lineWidth = 2;
      for (let gx = 24; gx < w; gx += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
      }
      for (let gy = 24; gy < h; gy += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(26, 56, w - 52, h - 84);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BLUEPRINT #04', 28, 34, w - 56);
    }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0 });
    mountSurfaceDecal('clip_paper_blueprint_decal', frontSheet, matSheetDecal, [L.paperW * 0.82, L.paperH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.lipY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.lipY + (hasPaperStack ? L.paperH * 0.92 : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', frontHandle.offsetGrp, [0, L.handleH + 0.04 * S, frontHandle.splayZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', backHandle.offsetGrp, [0, L.handleH + 0.04 * S, backHandle.splayZ], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_wire_clip',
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