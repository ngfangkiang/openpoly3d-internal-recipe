// Asset: floating_bubble_elevator | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide carriage + revolute lever)
// Visual Direction: vinyl_chibi stylized bubble-lift station with pressurized elixir tanks & iridescent carriage

export const meta = {
  id: 'floating_bubble_elevator',
  name: 'Floating Bubble Elevator',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vertical_lift', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['elevator', 'bubble', 'floating', 'platformer', 'trigger', 'gameplay', 'fantasy', 'aqua'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the bubble emitter diffuser well for VFX plumes or trigger pickups',
    top_stack: 'Center of the floating bubble ride deck for characters, crates, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_brass',
      options: ['coral_brass', 'deep_azure', 'candy_pearl']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.04
    },
    hasSideTanks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    liftAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Coral Brass Bubble Lift',
      values: { colorway: 'coral_brass', accentColor: '', platformRadius: 0.78, hasSideTanks: true, liftAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Docked Vent',
      values: { colorway: 'deep_azure', accentColor: '', platformRadius: 0.62, hasSideTanks: false, liftAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Pearl Sky-Lift',
      values: { colorway: 'candy_pearl', accentColor: '', platformRadius: 1.02, hasSideTanks: true, liftAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Lift',
      values: { colorway: 'deep_azure', accentColor: '#00E5FF', platformRadius: 0.82, hasSideTanks: true, liftAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Bubble Pad',
      values: { colorway: 'candy_pearl', accentColor: '#FF3B6B', platformRadius: 0.94, hasSideTanks: false, liftAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bubble_pressure_switch',
    'floating_coral_platform',
    'aqua_bounce_pad',
    'tide_gate_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_brass', 'deep_azure', 'candy_pearl'], 'coral_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformRadius = clamp(options.platformRadius, 0.62, 1.02, 0.78);
  const hasSideTanks = options.hasSideTanks !== undefined ? Boolean(options.hasSideTanks) : true;
  const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformRadius, hasSideTanks, liftAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    coral_brass: {
      stone: '#7A828E', primary: '#E86A58', brass: '#D4A24C', iron: '#3A414A',
      wood: '#9C6B3F', bubble: '#8FD3F4', core: '#00E5FF', elixir: '#4CE8D6', pearl: '#FFF6E5'
    },
    deep_azure: {
      stone: '#525E6E', primary: '#2F6FD6', brass: '#C8A458', iron: '#2C333D',
      wood: '#7A5434', bubble: '#7CD8FF', core: '#00E5FF', elixir: '#38B6FF', pearl: '#E4F4FF'
    },
    candy_pearl: {
      stone: '#9C96A8', primary: '#F279A6', brass: '#E2B45C', iron: '#4B4458',
      wood: '#B07B52', bubble: '#B8E8FF', core: '#FF6EC7', elixir: '#7AE8FF', pearl: '#FFF4FA'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_brass;
  const coreHex = resolveHex(accentColor, pal.core);
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const rPlat = platformRadius * S;
  const rBase = rPlat * 1.04;
  const baseH = 0.44 * S;
  const emitterTopY = baseH + 0.05 * S;
  const rNozzle = rPlat * 0.62;
  const liftBaseY = emitterTopY + 0.56 * S;
  const liftTravel = 1.35 * S;
  const rBubble = rPlat * 1.14;
  const deckLocalY = -rBubble * 0.34;
  const deckThick = 0.09 * S;
  const deckTopY = deckLocalY + deckThick * 0.5;
  const rTank = 0.145 * S;
  const tankH = 0.42 * S;
  const tankDistX = rBase + rTank + 0.065 * S;
  const consoleZ = rBase + 0.055 * S;
  const consoleY = baseH * 0.54;
  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, rPlat, rBase, baseH, emitterTopY, rNozzle,
    liftBaseY, liftTravel, rBubble, deckLocalY, deckThick, deckTopY,
    rTank, tankH, tankDistX, consoleZ, consoleY, smooth
  });

  const matStone = makeMat('mat_lift_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matPrimary = makeMat('mat_lift_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.05, clearcoat: 0.28, clearcoatRoughness: 0.32
  });
  const matBrass = makeMat('mat_lift_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_lift_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matDeck = makeMat('mat_lift_deck', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matPearl = makeMat('mat_lift_pearl', 'secondary_trim', {
    color: pal.pearl, roughness: 0.20, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.16
  });
  const matBubble = makeMat('mat_lift_bubble', 'glass_clear', {
    color: pal.bubble, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    clearcoat: 1.0, clearcoatRoughness: 0.06, renderOrder: 6, transparentLayer: 'outer'
  });
  const matTankGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: pal.bubble, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    clearcoat: 0.85, clearcoatRoughness: 0.08, renderOrder: 4, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_lift_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });
  const matElixir = makeMat('mat_tank_elixir', 'emissive_core', {
    color: elixirHex, roughness: 0.18, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 0.92 : 0.16,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.16,
    nightEmissive: elixirHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_brass;
    const cHex = rHex(applied.accentColor, p.core);
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_lift_stone) matByName.mat_lift_stone.color.set(p.stone);
    if (matByName.mat_lift_primary) matByName.mat_lift_primary.color.set(p.primary);
    if (matByName.mat_lift_brass) matByName.mat_lift_brass.color.set(p.brass);
    if (matByName.mat_lift_iron) matByName.mat_lift_iron.color.set(p.iron);
    if (matByName.mat_lift_deck) matByName.mat_lift_deck.color.set(p.wood);
    if (matByName.mat_lift_pearl) matByName.mat_lift_pearl.color.set(p.pearl);
    if (matByName.mat_lift_bubble) matByName.mat_lift_bubble.color.set(p.bubble);
    if (matByName.mat_tank_glass) matByName.mat_tank_glass.color.set(p.bubble);
    if (matByName.mat_lift_core) {
      matByName.mat_lift_core.color.set(cHex);
      setDayEmissive(matByName.mat_lift_core, cHex, 0.24);
      setNightEmissive(matByName.mat_lift_core, cHex, 1.38);
    }
    if (matByName.mat_tank_elixir) {
      matByName.mat_tank_elixir.color.set(eHex);
      setDayEmissive(matByName.mat_tank_elixir, eHex, 0.16);
      setNightEmissive(matByName.mat_tank_elixir, eHex, 0.92);
    }
  });

  const segLathe = lodSeg(24, 14);

  // 1. Primary Pedestal & Bubble Emitter Nozzle
  const plinthPts = [
    [0, 0],
    [L.rBase * 1.06, 0],
    [L.rBase * 1.08, 0.055 * S],
    [L.rBase * 1.00, 0.095 * S],
    [L.rBase * 0.94, L.baseH * 0.56],
    [L.rBase * 0.98, L.baseH * 0.84],
    [L.rBase * 0.90, L.baseH],
    [L.rNozzle * 0.96, L.baseH],
    [L.rNozzle * 0.82, L.baseH - 0.11 * S],
    [0, L.baseH - 0.11 * S]
  ];
  const plinthGeo = makeLatheProfile(plinthPts, segLathe, null, 38);
  const plinthMesh = markNamedPart(makeMesh('emitter_pedestal', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rNozzle * 0.92, L.baseH - 0.015 * S],
    [L.rBase * 0.93, L.baseH - 0.015 * S],
    [L.rBase * 0.95, L.baseH + 0.025 * S],
    [L.rNozzle * 1.05, L.emitterTopY],
    [L.rNozzle * 0.90, L.emitterTopY],
    [L.rNozzle * 0.84, L.baseH + 0.01 * S],
    [L.rNozzle * 0.92, L.baseH - 0.015 * S]
  ], segLathe, null, 34));
  const collarMesh = markNamedPart(makeMesh('emitter_brass_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const grateGeo = makeLatheProfile([
    [0, L.baseH - 0.115 * S],
    [L.rNozzle * 0.80, L.baseH - 0.115 * S],
    [L.rNozzle * 0.78, L.baseH - 0.065 * S],
    [L.rNozzle * 0.45, L.baseH - 0.045 * S],
    [0, L.baseH - 0.045 * S]
  ], lodSeg(18, 12), null, 36);
  const grateMesh = markNamedPart(makeMesh('emitter_diffuser_grate', grateGeo, matIron));
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const nozzleRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.62, 0.032 * S, 10, lodSeg(24, 14));
  const nozzleRing = markNamedPart(makeMesh('emitter_glow_ring', nozzleRingGeo, matCore, false));
  nozzleRing.rotation.x = Math.PI * 0.5;
  nozzleRing.position.set(0, L.baseH - 0.038 * S, 0);
  animGroup.add(nozzleRing);
  nozzleRingGeo.dispose();

  const coreDomeGeo = new THREE.SphereGeometry(L.rNozzle * 0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const coreDome = makeMesh('emitter_center_dome', coreDomeGeo, matCore, false);
  coreDome.position.set(0, L.baseH - 0.052 * S, 0);
  animGroup.add(coreDome);
  coreDomeGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.28 * S, 0.026 * S, { segments: 2, smoothness: L.smooth, taper: 0.86 }));
  const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const fx = Math.sin(ang) * (L.rBase * 0.96);
    const fz = Math.cos(ang) * (L.rBase * 0.96);
    const foot = makeMesh(`stabilizer_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(fx, 0.08 * S, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`stabilizer_bolt_${i + 1}`, rivetGeo, matBrass);
    bolt.position.set(Math.sin(ang) * (L.rBase * 1.02), 0.162 * S, Math.cos(ang) * (L.rBase * 1.02));
    animGroup.add(bolt);
  }

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rPos = L.rNozzle * 0.98 + (L.rBase * 0.90 - L.rNozzle * 0.98) * 0.48;
    const nr = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matPearl);
    nr.position.set(Math.sin(ang) * rPos, L.emitterTopY + 0.004 * S, Math.cos(ang) * rPos);
    animGroup.add(nr);
  }
  footGeo.dispose();

  // 2. Front Control Console, Pressure Gauge Decal & Hinged Activation Lever
  const consoleGeo = makeRecessedPanel(0.36 * S, 0.28 * S, 0.16 * S, 0.036 * S, 0.024 * S, 0.016 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('front_control_console', consoleGeo, matPrimary));
  consoleMesh.position.set(0, L.consoleY, L.consoleZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const consoleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.045 * S, 0.185 * S, 0.014 * S, { segments: 1, smoothness: 2.6 }));
  const consoleCap = makeMesh('console_brass_cap', consoleCapGeo, matBrass);
  consoleCap.position.set(0, L.consoleY + 0.155 * S, L.consoleZ);
  animGroup.add(consoleCap);
  consoleCapGeo.dispose();

  const rGauge = 0.072 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [rGauge * 1.14, 0],
    [rGauge * 1.14, 0.026 * S],
    [rGauge * 0.98, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(18, 12), null, 35);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(-0.045 * S, L.consoleY + 0.025 * S, L.consoleZ + 0.062 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = t >= 6 ? '#E85A4F' : '#2F6FD6';
      ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.66, cy + Math.sin(a) * rad * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    const needleAng = Math.PI * 0.75 + (0.2 + liftAmount * 0.72) * Math.PI * 1.5;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.68, cy + Math.sin(needleAng) * rad * 0.68);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
  mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.82, rGauge * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matPlateDecal = makeCanvasDecal('mat_lift_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BUBBLE LIFT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('console_nameplate', consoleMesh, matPlateDecal, [0.24 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.21 * S, L.consoleY, L.consoleZ + 0.01 * S], {
    role: 'control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: liftAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', {
    rot: [(0.5 - liftAmount) * 0.95, 0, 0]
  });

  const leverHubGeo = makeLatheProfile([
    [0, -0.028 * S], [0.042 * S, -0.028 * S], [0.046 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matIron);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([[0.01 * S, 0, 0], [0.025 * S, 0.14 * S, 0.03 * S], [0.025 * S, 0.26 * S, 0.05 * S]], [0.017 * S, 0.014 * S, 0.012 * S], 8, 8);
  const leverArm = markNamedPart(makeMesh('lever_arm', leverArmGeo, matBrass));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.042 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_orb', leverKnobGeo, matPrimary));
  leverKnob.position.set(0.025 * S, 0.275 * S, 0.052 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 3. Back-3/4 Polish: Rear Exhaust Manifold, Louvers & Curved Copper Conduits
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.18 * S, 0.024 * S, { segments: 2, smoothness: L.smooth }));
  const rearBox = markNamedPart(makeMesh('rear_exhaust_manifold', rearBoxGeo, matIron));
  rearBox.position.set(0, L.baseH * 0.50, -(L.rBase + 0.02 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const louverGeo = makeRoundedBox(0.30 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matBrass);
    lv.position.set(0, L.baseH * 0.36 + i * 0.068 * S, -(L.rBase + 0.115 * S));
    lv.rotation.x = 0.22;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  for (const [ci, sx] of [[-1, -1], [1, 1]]) {
    const conduitGeo = makeTaperedTube([
      [sx * 0.15 * S, L.baseH * 0.62, -(L.rBase + 0.02 * S)],
      [sx * 0.26 * S, L.baseH * 0.88, -(L.rBase - 0.04 * S)],
      [sx * 0.22 * S, L.baseH * 0.94, -(L.rBase * 0.65)]
    ], [0.024 * S, 0.022 * S, 0.020 * S], 10, 8);
    const conduit = makeMesh(`rear_conduit_${ci > 0 ? 'l' : 'r'}`, conduitGeo, matBrass);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 4. Optional Pressurized Bubble-Elixir Side Tanks (hasSideTanks)
  if (hasSideTanks) {
    const cupGeo = makeLatheProfile([
      [0, 0], [L.rTank * 1.06, 0], [L.rTank * 1.12, 0.065 * S], [L.rTank * 1.02, 0.085 * S], [0, 0.085 * S]
    ], lodSeg(16, 12));
    const glassGeo = makeLatheProfile([
      [0, 0.075 * S], [L.rTank, 0.075 * S], [L.rTank, L.tankH - 0.065 * S], [0, L.tankH - 0.065 * S]
    ], lodSeg(16, 12));
    const elixirGeo = makeLatheProfile([
      [0, 0.095 * S], [L.rTank * 0.78, 0.095 * S], [L.rTank * 0.78, L.tankH * 0.72], [L.rTank * 0.66, L.tankH * 0.76], [0, L.tankH * 0.76]
    ], lodSeg(14, 10));
    const capGeo = makeLatheProfile([
      [0, L.tankH - 0.075 * S], [L.rTank * 1.10, L.tankH - 0.075 * S], [L.rTank * 1.06, L.tankH - 0.02 * S],
      [L.rTank * 0.62, L.tankH + 0.03 * S], [L.rTank * 0.34, L.tankH + 0.055 * S], [0, L.tankH + 0.055 * S]
    ], lodSeg(16, 12));
    const valveGeo = new THREE.TorusGeometry(0.055 * S, 0.013 * S, 8, 12);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const tx = sx * L.tankDistX;
      const ty = 0.06 * S;

      const cup = markNamedPart(makeMesh(`elixir_tank_cup_${sideTag}`, cupGeo, matBrass));
      cup.position.set(tx, ty, 0);
      animGroup.add(cup);

      const elixir = makeMesh(`elixir_tank_fluid_${sideTag}`, elixirGeo, matElixir, false);
      elixir.position.set(tx, ty, 0);
      animGroup.add(elixir);

      const glass = markNamedPart(makeMesh(`elixir_tank_glass_${sideTag}`, glassGeo, matTankGlass, false));
      glass.position.set(tx, ty, 0);
      animGroup.add(glass);

      const cap = makeMesh(`elixir_tank_cap_${sideTag}`, capGeo, matPrimary);
      cap.position.set(tx, ty, 0);
      animGroup.add(cap);

      const valve = makeMesh(`elixir_valve_${sideTag}`, valveGeo, matBrass);
      valve.rotation.x = Math.PI * 0.5;
      valve.position.set(tx, ty + L.tankH + 0.08 * S, 0);
      animGroup.add(valve);

      makeStrutBetween(
        `tank_brace_low_${sideTag}`,
        [sx * (L.rBase * 0.88), ty + 0.045 * S, 0],
        [tx, ty + 0.045 * S, 0],
        0.028 * S, matIron, { embed: 0.02 * S, parent: animGroup }
      );
      makeStrutBetween(
        `tank_brace_high_${sideTag}`,
        [sx * (L.rBase * 0.88), ty + L.tankH - 0.045 * S, 0],
        [tx, ty + L.tankH - 0.045 * S, 0],
        0.024 * S, matIron, { embed: 0.02 * S, parent: animGroup }
      );

      const feedGeo = makeTaperedTube([
        [tx, ty + L.tankH + 0.03 * S, 0],
        [sx * (L.rBase * 0.96), ty + L.tankH + 0.14 * S, 0],
        [sx * (L.rNozzle * 0.96), L.baseH + 0.01 * S, 0]
      ], [0.022 * S, 0.022 * S, 0.020 * S], 10, 8);
      const feedPipe = makeMesh(`tank_feed_pipe_${sideTag}`, feedGeo, matBrass);
      animGroup.add(feedPipe);
      feedGeo.dispose();
    }

    // Asymmetric Detail: Side mini-gauge on +X tank & coiled pressure hose on -X tank
    const hoseGeo = makeTaperedTube([
      [-L.tankDistX, 0.24 * S, L.rTank * 0.92],
      [-(L.tankDistX + 0.08 * S), 0.18 * S, L.rTank * 1.15],
      [-(L.rBase * 0.82), 0.14 * S, L.rBase * 0.56]
    ], 0.018 * S, 12, 8);
    const hoseMesh = makeMesh('side_pressure_hose', hoseGeo, matIron);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const sideBadgeGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const sideBadge = makeMesh('side_tank_gauge', sideBadgeGeo, matBrass);
    sideBadge.rotation.z = -Math.PI * 0.5;
    sideBadge.position.set(L.tankDistX + L.rTank * 0.95, 0.28 * S, 0);
    animGroup.add(sideBadge);
    sideBadgeGeo.dispose();

    cupGeo.dispose(); glassGeo.dispose(); elixirGeo.dispose(); capGeo.dispose(); valveGeo.dispose();
  }

  // 5. Prismatic Vertical-Lift Floating Bubble Carriage (Zeroed Rest Pose)
  const carriagePivot = markNamedPart(mountPivotAtLocal('drawer_lift_pivot', animGroup, [0, L.liftBaseY, 0], {
    role: 'elevator_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.liftTravel] },
    slideAxis: [0, 1, 0],
    defaultOpenRatio: liftAmount
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_lift_offset', {
    pos: [0, liftAmount * L.liftTravel, 0]
  });

  // Inner Floating Ride Deck & Brass Rim
  const deckGeo = makeLatheProfile([
    [0, -L.deckThick * 0.5],
    [L.rPlat * 0.82, -L.deckThick * 0.5],
    [L.rPlat * 0.92, 0],
    [L.rPlat * 0.88, L.deckThick * 0.5],
    [0, L.deckThick * 0.5]
  ], segLathe, null, 36);
  const deckMesh = markNamedPart(makeMesh('ride_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.deckLocalY, 0);
  deckMesh.userData.allowFloat = true;
  carriageOffset.add(deckMesh);
  deckGeo.dispose();

  const deckRimGeo = new THREE.TorusGeometry(L.rPlat * 0.90, 0.044 * S, 10, segLathe);
  const deckRim = markNamedPart(makeMesh('ride_brass_rim', deckRimGeo, matBrass));
  deckRim.rotation.x = Math.PI * 0.5;
  deckRim.position.set(0, L.deckLocalY, 0);
  deckRim.userData.allowFloat = true;
  carriageOffset.add(deckRim);
  deckRimGeo.dispose();

  const matDeckEmblem = makeCanvasDecal('mat_deck_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.16);
    ctx2d.lineTo(cx + w * 0.13, cy + w * 0.08);
    ctx2d.lineTo(cx - w * 0.13, cy + w * 0.08);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });
  const deckEmblem = mountSurfaceDecal('ride_deck_emblem', deckMesh, matDeckEmblem, [L.rPlat * 1.15, L.rPlat * 1.15], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: carriageOffset
  });
  if (deckEmblem) deckEmblem.userData.allowFloat = true;

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const pearl = makeMesh(`deck_pearl_${i + 1}`, rivetGeo, matPearl);
    pearl.position.set(Math.sin(ang) * L.rPlat * 0.90, L.deckLocalY + 0.042 * S, Math.cos(ang) * L.rPlat * 0.90);
    pearl.userData.allowFloat = true;
    carriageOffset.add(pearl);
  }
  rivetGeo.dispose();

  // Semi-circular Rear Brass Safety Handrail (-Z half, open at +Z for boarding)
  const railY = L.deckTopY + 0.34 * S;
  const railRad = L.rPlat * 0.84;
  const railPts = [];
  for (let i = 0; i <= 8; i++) {
    const ang = Math.PI * 0.55 + (i / 8) * Math.PI * 0.90;
    railPts.push([Math.sin(ang) * railRad, railY, Math.cos(ang) * railRad]);
  }
  const railGeo = makeTaperedTube(railPts, 0.022 * S, 16, 8);
  const railMesh = markNamedPart(makeMesh('carriage_safety_rail', railGeo, matBrass));
  railMesh.userData.allowFloat = true;
  carriageOffset.add(railMesh);
  railGeo.dispose();

  for (const [si, ang] of [[1, Math.PI * 0.62], [2, Math.PI], [3, Math.PI * 1.38]]) {
    const sx = Math.sin(ang) * railRad;
    const sz = Math.cos(ang) * railRad;
    const st = makeStrutBetween(
      `rail_stanchion_${si}`,
      [sx, L.deckTopY - 0.02 * S, sz],
      [sx, railY, sz],
      0.018 * S, matIron, { embed: 0.012 * S, parent: carriageOffset }
    );
    st.userData.allowFloat = true;
  }

  // Under-Deck Buoyancy Finial & Spinning Energy Core
  const finialGeo = makeLatheProfile([
    [0, L.deckLocalY - L.deckThick * 0.5 - 0.22 * S],
    [0.055 * S, L.deckLocalY - L.deckThick * 0.5 - 0.16 * S],
    [0.16 * S, L.deckLocalY - L.deckThick * 0.5 - 0.06 * S],
    [0.24 * S, L.deckLocalY - L.deckThick * 0.5 + 0.01 * S],
    [0, L.deckLocalY - L.deckThick * 0.5 + 0.01 * S]
  ], lodSeg(16, 12));
  const finialMesh = markNamedPart(makeMesh('buoyancy_gyro_finial', finialGeo, matPrimary));
  finialMesh.userData.allowFloat = true;
  carriageOffset.add(finialMesh);
  finialGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', carriageOffset, [0, L.deckLocalY - L.deckThick * 0.5 - 0.26 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('buoyancy_core_crystal', crystalGeo, matCore, false));
  crystalMesh.scale.set(0.85, 1.35, 0.85);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // Outer Iridescent Floating Bubble Shell
  const bubbleGeo = new THREE.SphereGeometry(L.rBubble, lodSeg(24, 16), lodSeg(18, 12));
  bubbleGeo.scale(1.0, 0.94, 1.0);
  const bubbleShell = markNamedPart(makeMesh('floating_bubble_shell', bubbleGeo, matBubble, false));
  bubbleShell.userData.allowFloat = true;
  carriageOffset.add(bubbleShell);
  bubbleGeo.dispose();

  const bubbleHaloGeo = new THREE.TorusGeometry(L.rBubble * 0.72, 0.016 * S, 8, segLathe);
  const bubbleHalo = makeMesh('bubble_crown_ring', bubbleHaloGeo, matCore, false);
  bubbleHalo.rotation.x = Math.PI * 0.5;
  bubbleHalo.position.set(0, L.rBubble * 0.64, 0);
  bubbleHalo.userData.allowFloat = true;
  carriageOffset.add(bubbleHalo);
  bubbleHaloGeo.dispose();

  // 6. Rising Micro-Bubble Stream Bridging Emitter Well & Carriage
  const streamHeight = (L.liftBaseY + liftAmount * L.liftTravel - L.rBubble * 0.72) - L.emitterTopY;
  const microBubbleGeo = new THREE.SphereGeometry(1.0, 12, 10);
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const ang = i * 2.15 + rand() * 0.35;
    const orbitR = L.rNozzle * (0.28 + 0.52 * Math.sin(t * Math.PI));
    const rMicro = (0.048 + (i % 3) * 0.022) * S;
    const mb = makeMesh(`rising_micro_bubble_${i + 1}`, microBubbleGeo, matBubble, false);
    mb.scale.set(rMicro, rMicro * 0.95, rMicro);
    mb.position.set(
      Math.cos(ang) * orbitR,
      L.emitterTopY + 0.06 * S + t * Math.max(0.28 * S, streamHeight),
      Math.sin(ang) * orbitR
    );
    mb.userData.allowFloat = true;
    animGroup.add(mb);
  }
  microBubbleGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.emitterTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', carriageOffset, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_rider']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_emitter_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_bubble_carriage',
    type: 'sphere',
    parentNode: carriageOffset,
    center: [0, 0, 0],
    radius: L.rBubble,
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