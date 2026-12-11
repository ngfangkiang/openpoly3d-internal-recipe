// Asset: cast_iron_c_clamp | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center | Shading: hybrid

export const meta = {
  id: 'cast_iron_c_clamp',
  name: 'Cast Iron C-Clamp',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_tool', 'customizable_colorway', 'openable_container'],
  sceneTags: ['tool', 'crafting', 'clamp', 'metal', 'workshop', 'industrial'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
  socketDescriptions: {
    clamp_jaw_socket: 'Located inside the clamping throat to snap small objects, blocks, or panels being worked on'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'machinist_blue',
      options: ['machinist_blue', 'heavy_rust_orange', 'forged_black']
    },
    clampWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.52,
      step: 0.02
    },
    hasSwivelPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Machinist Blue C-Clamp',
      values: { colorway: 'machinist_blue', clampWidth: 0.38, hasSwivelPad: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Forged Black Clamp',
      values: { colorway: 'forged_black', clampWidth: 0.28, hasSwivelPad: true, openAmount: 0.0, nightMode: false, scale: 0.7 }
    },
    grand_max: {
      label: 'Industrial Rust Orange G-Clamp',
      values: { colorway: 'heavy_rust_orange', clampWidth: 0.52, hasSwivelPad: true, openAmount: 0.9, nightMode: false, scale: 1.4 }
    },
    night_or_state: {
      label: 'Arcane Lit Machinist Clamp',
      values: { colorway: 'machinist_blue', clampWidth: 0.40, hasSwivelPad: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deep Throat Black Clamp',
      values: { colorway: 'forged_black', clampWidth: 0.48, hasSwivelPad: false, openAmount: 0.2, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'heavy_duty_anvil',
    'machinist_bench_vice',
    'hardwood_workbench',
    'adjustable_ball_peen_hammer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['machinist_blue', 'heavy_rust_orange', 'forged_black'], 'machinist_blue');
  const clampWidth = clamp(options.clampWidth, 0.28, 0.52, 0.38);
  const hasSwivelPad = options.hasSwivelPad !== undefined ? Boolean(options.hasSwivelPad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, clampWidth, hasSwivelPad, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    machinist_blue:    { body: '#2E5077', steel: '#94A3B8', brass: '#C59B27', rust: '#1E293B', glow: '#00E5FF' },
    heavy_rust_orange: { body: '#C26D44', steel: '#70777A', brass: '#9E8038', rust: '#4A2511', glow: '#FF9E2C' },
    forged_black:      { body: '#262626', steel: '#B1B5B8', brass: '#D4AF37', rust: '#171717', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.machinist_blue;

  const S = scaleVal;
  const outerW = clampWidth * S;
  const frameH = 0.42 * S;
  const frameThick = 0.045 * S;
  const webThick = 0.016 * S;
  const screwMaxTravel = 0.22 * S;
  const L = strictLayout({ S, outerW, frameH, frameThick, webThick, screwMaxTravel });

  // 10 Material Slots Compliance
  const matBody = makeMat('mat_clamp_body', 'primary_surface', { color: pal.body, roughness: 0.82, metalness: 0.12 });
  const matSteel = makeMat('mat_clamp_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_clamp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
  const matCore = makeMat('mat_clamp_core', 'emissive_core', {
    color: pal.glow, roughness: 0.15, metalness: 0.1,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.4 : 0.0,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.machinist_blue;
    if (matByName.mat_clamp_body) matByName.mat_clamp_body.color.set(p.body);
    if (matByName.mat_clamp_steel) matByName.mat_clamp_steel.color.set(p.steel);
    if (matByName.mat_clamp_brass) matByName.mat_clamp_brass.color.set(p.brass);
    if (matByName.mat_clamp_core) {
      matByName.mat_clamp_core.color.set(p.glow);
      setDayEmissive(matByName.mat_clamp_core, p.glow, 0.0);
      setNightEmissive(matByName.mat_clamp_core, p.glow, 1.4);
    }
  });

  // ---- C-Frame Solid Construction ----
  // Built using makeBeveledExtrude to achieve professional casting aesthetics (tapered central web and heavy, thick reinforce borders).
  const halfW = L.outerW * 0.5;
  const halfH = L.frameH * 0.5;
  const throatD = L.outerW * 0.55; // Open clamping space depth

  const pathPoints = [
    [-halfW, -halfH],
    [halfW, -halfH],
    [halfW, -halfH + L.frameThick * 1.5],
    [-halfW + L.frameThick * 1.5, -halfH + L.frameThick * 1.5],
    [-halfW + L.frameThick * 1.5, halfH - L.frameThick * 1.5],
    [halfW, halfH - L.frameThick * 1.5],
    [halfW, halfH],
    [-halfW, halfH]
  ];

  // Thick Outer Cast Boundary Web
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    pathPoints, L.frameThick, 0.008 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
    }
  ));
  const mainFrame = markNamedPart(makeMesh('clamp_cast_frame', frameGeo, matBody));
  mainFrame.position.set(0, halfH, 0);
  animGroup.add(mainFrame);

  // Recessed Inner Thin Rib (Cast-Iron Engineering Webbing)
  const ribGeo = makeBeveledExtrude(
    pathPoints, L.webThick, 0.003 * S, {
      axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
    }
  );
  const innerRib = makeMesh('clamp_frame_web', ribGeo, matBody);
  innerRib.position.set(0, halfH, 0);
  animGroup.add(innerRib);

  // ---- Heavy Mechanical Screw Bosses ----
  const bossRadius = L.frameThick * 0.65;
  // Lower Boss (Holds the Threaded screw assembly)
  const lowerBossGeo = makeLatheProfile([
    [0, -0.04 * S],
    [bossRadius, -0.04 * S],
    [bossRadius, 0.04 * S],
    [0, 0.04 * S]
  ], 12);
  const lowerBoss = makeMesh('clamp_screw_boss', lowerBossGeo, matBody);
  lowerBoss.rotation.z = -Math.PI / 2; // Orient along world X axis
  lowerBoss.position.set(halfW - L.frameThick * 0.5, L.frameThick * 1.1, 0);
  animGroup.add(lowerBoss);

  // Upper Boss (Carries the flat static jaw anvil)
  const anvilBossGeo = makeLatheProfile([
    [0, -0.02 * S],
    [bossRadius, -0.02 * S],
    [bossRadius, 0.02 * S],
    [0, 0.02 * S]
  ], 12);
  const anvilBoss = makeMesh('clamp_anvil_boss', anvilBossGeo, matBody);
  anvilBoss.rotation.z = -Math.PI / 2;
  anvilBoss.position.set(halfW - L.frameThick * 0.5, L.frameH - L.frameThick * 1.1, 0);
  animGroup.add(anvilBoss);

  // Flat Steel Anvil Pad
  const anvilPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [bossRadius * 0.72, 0],
    [bossRadius * 0.72, 0.012 * S],
    [0, 0.012 * S]
  ], 12));
  const anvilPad = makeMesh('clamp_anvil_pad', anvilPadGeo, matSteel);
  anvilPad.rotation.z = -Math.PI / 2;
  anvilPad.position.set(halfW - L.frameThick * 0.82, L.frameH - L.frameThick * 1.1, 0);
  animGroup.add(anvilPad);

  // ---- Prismatic Sliding Screw & Hinge Spin Assemblies ----
  // Lower Boss is situated at X = halfW - L.frameThick * 0.5. Screw moves along -Y axis.
  const screwStartX = halfW - L.frameThick * 0.5;
  const screwY = L.frameThick * 1.1;

  // Prismatic slide for linear travel
  const screwTravelDistance = openAmount * L.screwMaxTravel;
  const lidPivot = markNamedPart(mountPivotAtLocal('drawer_screw_pivot', animGroup, [screwStartX, screwY, 0], {
    role: 'screw_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.screwMaxTravel] },
    defaultOpenRatio: openAmount
  }));

  // Create sliding offset group representing movement
  const screwOffset = makeOffsetGroup(lidPivot, 'screw_slide_offset', { pos: [0, screwTravelDistance, 0] });

  // Rotating bone pivot for continuous screw/handle turning action
  const turnPivot = markNamedPart(mountPivotAtLocal('screw_rotate_pivot', screwOffset, [0, 0, 0], {
    role: 'screw_rotation',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-1440, 1440] },
    defaultOpenRatio: openAmount
  }));
  const turnOffset = makeOffsetGroup(turnPivot, 'screw_turn_offset', { rot: [0, openAmount * Math.PI * 8.0, 0] });

  // Threaded Steel Shaft Mesh
  const shaftLength = 0.32 * S;
  const shaftRadius = 0.018 * S;
  const screwShaftGeo = makeLatheProfile([
    [0, -shaftLength * 0.5],
    [shaftRadius, -shaftLength * 0.5],
    [shaftRadius, shaftLength * 0.5],
    [0, shaftLength * 0.5]
  ], 10);
  const screwShaft = makeMesh('clamp_screw_shaft', screwShaftGeo, matSteel);
  screwShaft.position.set(0, shaftLength * 0.15, 0);
  turnOffset.add(screwShaft);

  // Concentric spiral ridges on screw to emulate heavy-duty ACME thread profile
  const threadRidgeGeo = makeLatheProfile([
    [shaftRadius, -0.003 * S],
    [shaftRadius + 0.004 * S, -0.003 * S],
    [shaftRadius + 0.004 * S, 0.003 * S],
    [shaftRadius, 0.003 * S]
  ], 10);

  const ridgeCount = 12;
  for (let i = 0; i < ridgeCount; i++) {
    const ry = (i - ridgeCount * 0.5) * 0.018 * S;
    const ridge = makeMesh(`clamp_thread_ridge_${i}`, threadRidgeGeo, matSteel);
    ridge.position.set(0, ry + shaftLength * 0.15, 0);
    turnOffset.add(ridge);
  }

  // ---- Screw Handle T-Bar & Swivel End Pad ----
  // T-Bar Hex Head Collar
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [shaftRadius * 1.5, 0],
    [shaftRadius * 1.5, 0.038 * S],
    [shaftRadius * 0.8, 0.048 * S],
    [0, 0.048 * S]
  ], 6)); // Hexagonal collar silhouette
  const collar = makeMesh('clamp_handle_collar', collarGeo, matSteel);
  collar.position.set(0, -shaftLength * 0.35, 0);
  turnOffset.add(collar);

  // Sliding T-Bar Handle Pin (allows continuous turning grip)
  const pinLen = 0.18 * S;
  const pinRad = 0.007 * S;
  const handlePinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [pinRad, -pinLen * 0.5],
    [pinRad, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 8);
  const handlePin = makeMesh('clamp_handle_pin', handlePinGeo, matSteel);
  handlePin.rotation.z = Math.PI / 2; // Horizontal sliding look
  handlePin.position.set(0, -shaftLength * 0.33, 0);
  turnOffset.add(handlePin);

  // Brass Dome End Caps on Slide Pin
  const capGeo = makeLatheProfile([
    [0, 0],
    [pinRad * 1.5, 0],
    [pinRad * 1.5, 0.008 * S],
    [0, 0.014 * S]
  ], 10);
  for (const dir of [-1, 1]) {
    const cap = makeMesh(`clamp_pin_cap_${dir > 0 ? 'r' : 'l'}`, capGeo, matBrass);
    cap.position.set(dir * pinLen * 0.5, -shaftLength * 0.33, 0);
    cap.rotation.z = dir * Math.PI / 2;
    turnOffset.add(cap);
  }

  // Glowing Core/Sigil on hex collar (Visual Highlight)
  const magicRuneGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const magicRune = makeMesh('clamp_energy_rune', magicRuneGeo, matCore, false);
  magicRune.position.set(0, -shaftLength * 0.32, shaftRadius * 1.4);
  turnOffset.add(magicRune);

  // Swivel Pad (Ball-and-Socket Joint Pad at the clamping end)
  if (hasSwivelPad) {
    const padRadius = bossRadius * 0.65;
    const swivelPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [padRadius, 0],
      [padRadius, 0.012 * S],
      [padRadius * 0.5, 0.024 * S],
      [0, 0.024 * S]
    ], 12));
    // Placed at the clamping tip of the sliding screw assembly
    const swivelPad = makeMesh('clamp_swivel_pad', swivelPadGeo, matSteel);
    // Align flush against anvil, facing anvil axis
    swivelPad.position.set(0, shaftLength * 0.34, 0);
    screwOffset.add(swivelPad);
  }

  // ---- Sockets, Colliders & Sizing Metadata ----
  addSocket('clamp_jaw_socket', animGroup, [screwStartX - 0.05 * S, halfH * 1.05, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_clamp_body',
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