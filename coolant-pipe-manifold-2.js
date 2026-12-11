// Asset: coolant_pipe_manifold | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
  id: 'coolant_pipe_manifold',
  name: 'Coolant Pipe Manifold',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'industrial_prop', 'customizable_colorway'],
  sceneTags: ['coolant', 'pipe', 'manifold', 'factory', 'machinery', 'industrial', 'valve'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left standard 0.25m OD flanged coolant intake port (-X)',
    port_b: 'Right standard 0.25m OD flanged coolant outlet port (+X)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_cyan',
      options: ['cryo_cyan', 'hazard_amber', 'reactor_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    manifoldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    branchCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasValveWheel: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cryo Tri-Column Manifold',
      values: { colorway: 'cryo_cyan', accentColor: '', manifoldWidth: 1.38, branchCount: 3, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin-Line Bypass',
      values: { colorway: 'hazard_amber', accentColor: '', manifoldWidth: 1.15, branchCount: 2, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Quad-Core Cooler',
      values: { colorway: 'reactor_emerald', accentColor: '', manifoldWidth: 1.65, branchCount: 4, hasValveWheel: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Active Cryo Loop',
      values: { colorway: 'cryo_cyan', accentColor: '#00E5FF', manifoldWidth: 1.45, branchCount: 3, hasValveWheel: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Valve-Free Header',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', manifoldWidth: 1.55, branchCount: 4, hasValveWheel: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pressurized_coolant_tank',
    'industrial_shutoff_valve',
    'factory_heat_exchanger',
    'flanged_pipe_elbow_90'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCogPoints,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_cyan', 'hazard_amber', 'reactor_emerald'], 'cryo_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const manifoldWidth = clamp(options.manifoldWidth, 1.15, 1.65, 1.38);
  const branchCount = clampInt(options.branchCount, 2, 4, 3);
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({ colorway, accentColor, manifoldWidth, branchCount, hasValveWheel, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cryo_cyan:       { housing: '#3B4856', pipe: '#B8C4D0', hardware: '#D4A24C', base: '#252A32', rubber: '#1F232A', glow: '#00E5FF', stripe: '#E8B84B' },
    hazard_amber:    { housing: '#4A4E57', pipe: '#A8B2BC', hardware: '#E09F3E', base: '#23262D', rubber: '#1C1F25', glow: '#FF9E2C', stripe: '#F0B429' },
    reactor_emerald: { housing: '#2E4E46', pipe: '#C6D4D0', hardware: '#CFA052', base: '#22282B', rubber: '#1B2123', glow: '#3FB950', stripe: '#DCE4EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = manifoldWidth * S;
  const baseH = 0.16 * S;
  const baseD = 0.78 * S;
  const headerY = baseH + 0.34 * S;
  const upperY = baseH + 0.96 * S;
  const headerHalf = baseW * 0.44;
  const portX = headerHalf + 0.11 * S;
  const rHeader = 0.125 * S;
  const rFlange = 0.18 * S;
  const rUpper = 0.082 * S;
  const rCol = 0.062 * S;
  const rRotor = 0.115 * S;
  const chamberFrontZ = rHeader + 0.125 * S;
  const rGauge = 0.105 * S;
  const gaugeX = -headerHalf * 0.72;
  const gaugeY = headerY + 0.31 * S;
  const gaugeZ = rHeader + 0.08 * S;
  const rTank = 0.135 * S;
  const tankX = baseW * 0.36;
  const tankZ = -0.17 * S;
  const tankH = 0.52 * S;
  const rValve = 0.175 * S;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, headerY, upperY, headerHalf, portX,
    rHeader, rFlange, rUpper, rCol, rRotor, chamberFrontZ,
    rGauge, gaugeX, gaugeY, gaugeZ, rTank, tankX, tankZ, tankH, rValve, smooth
  });

  const matBase = makeMat('mat_mani_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_mani_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_mani_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matPipe = makeMat('mat_mani_pipe', 'secondary_trim', {
    color: pal.pipe, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_mani_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_mani_rotor', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matValve = makeMat('mat_mani_valve', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_mani_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCoolant = makeMat('mat_mani_coolant', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGauge = makeCanvasDecal('mat_mani_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.78, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.68, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.46);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matStencil = makeCanvasDecal('mat_mani_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 16, h);
      ctx2d.lineTo(sx + 34, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(18, 12, w - 36, h - 24);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 12, w - 36, h - 24);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYO-04 COOLANT', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 84, roughness: 0.42, metalness: 0.15 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mani_base) matByName.mat_mani_base.color.set(p.base);
    if (matByName.mat_mani_rubber) matByName.mat_mani_rubber.color.set(p.rubber);
    if (matByName.mat_mani_housing) matByName.mat_mani_housing.color.set(p.housing);
    if (matByName.mat_mani_pipe) matByName.mat_mani_pipe.color.set(p.pipe);
    if (matByName.mat_mani_hardware) matByName.mat_mani_hardware.color.set(p.hardware);
    if (matByName.mat_mani_rotor) matByName.mat_mani_rotor.color.set(p.hardware);
    if (matByName.mat_mani_valve) matByName.mat_mani_valve.color.set(p.hardware);
    if (matByName.mat_mani_coolant) {
      matByName.mat_mani_coolant.color.set(g);
      setDayEmissive(matByName.mat_mani_coolant, g, 0.35);
      setNightEmissive(matByName.mat_mani_coolant, g, 1.55);
    }
    if (matByName.mat_mani_gauge_dial) {
      setDayEmissive(matByName.mat_mani_gauge_dial, g, 0.20);
      setNightEmissive(matByName.mat_mani_gauge_dial, g, 1.15);
    }
  });

  // 1. Heavy Concrete & Rubber Skid Base
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth));
  const skidBase = markNamedPart(makeMesh('manifold_skid_base', skidGeo, matBase));
  skidBase.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(skidBase);
  skidGeo.dispose();

  const railGeo = makeRoundedBox(L.baseW * 0.84, 0.036 * S, 0.095 * S, 0.010 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`manifold_dampener_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matRubber);
    rail.position.set(0, L.baseH + 0.012 * S, sz * (L.baseD * 0.34));
    animGroup.add(rail);
  }
  railGeo.dispose();

  const anchorGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`manifold_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.44), L.baseH - 0.004 * S, sz * (L.baseD * 0.38));
      animGroup.add(bolt);
    }
  }
  anchorGeo.dispose();

  mountSurfaceDecal('manifold_front_stencil', skidBase, matStencil, [0.46 * S, 0.115 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Twin Sculpted Saddle Cradles
  const cradlePts = [
    [-0.18 * S, 0], [0.18 * S, 0], [0.14 * S, 0.25 * S],
    [0.095 * S, 0.25 * S], [0.065 * S, 0.19 * S], [-0.065 * S, 0.19 * S],
    [-0.095 * S, 0.25 * S], [-0.14 * S, 0.25 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.095 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const cradle = markNamedPart(makeMesh(`manifold_cradle_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matHousing));
    cradle.position.set(sgn * (L.headerHalf * 0.62), L.baseH - 0.01 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 3. Horizontal Main Collector Header Pipe & Bolted End Flanges (0.25m OD Ports)
  const headerGeo = makeLatheProfile([
    [0, -L.headerHalf],
    [L.rHeader, -L.headerHalf],
    [L.rHeader, -L.headerHalf * 0.45],
    [L.rHeader * 1.12, -L.headerHalf * 0.40],
    [L.rHeader * 1.12, L.headerHalf * 0.40],
    [L.rHeader, L.headerHalf * 0.45],
    [L.rHeader, L.headerHalf],
    [0, L.headerHalf]
  ], 18);
  const headerPipe = markNamedPart(makeMesh('manifold_header_pipe', headerGeo, matPipe));
  headerPipe.rotation.z = -Math.PI * 0.5;
  headerPipe.position.set(0, L.headerY, 0);
  animGroup.add(headerPipe);
  headerGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [L.rHeader * 0.96, 0], [L.rHeader * 0.96, 0.065 * S],
    [L.rFlange, 0.065 * S], [L.rFlange, 0.115 * S],
    [L.rHeader * 0.72, 0.115 * S], [L.rHeader * 0.72, 0.095 * S], [0, 0.095 * S]
  ], 16);
  const flangeBoltGeo = makeLatheProfile([[0, -0.018 * S], [0.018 * S, -0.018 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'b' : 'a';
    const flange = markNamedPart(makeMesh(`manifold_port_flange_${tag}`, portFlangeGeo, matHardware));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.headerHalf - 0.008 * S), L.headerY, 0);
    animGroup.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const fb = makeMesh(`manifold_flange_bolt_${tag}_${bi + 1}`, flangeBoltGeo, matHousing);
      fb.rotation.z = -Math.PI * 0.5;
      fb.position.set(
        sgn * (L.headerHalf + 0.095 * S),
        L.headerY + Math.cos(ang) * (L.rFlange * 0.80),
        Math.sin(ang) * (L.rFlange * 0.80)
      );
      animGroup.add(fb);
    }
  }
  portFlangeGeo.dispose();
  flangeBoltGeo.dispose();

  // 4. Central Impeller Sight Chamber & Mandatory Rotary Pivot (Z-axis Spin)
  const chamberGeo = makeLatheProfile([
    [0, -0.04 * S], [L.rHeader * 1.24, -0.04 * S],
    [L.rHeader * 1.28, 0.08 * S], [L.rHeader * 1.28, 0.135 * S],
    [L.rHeader * 1.04, 0.155 * S], [L.rHeader * 1.04, 0.125 * S], [0, 0.125 * S]
  ], 18);
  const chamber = markNamedPart(makeMesh('manifold_flow_chamber', chamberGeo, matHousing));
  chamber.rotation.x = Math.PI * 0.5;
  chamber.position.set(0, L.headerY, L.rHeader * 0.15);
  animGroup.add(chamber);
  chamberGeo.dispose();

  const coolantRingGeo = new THREE.TorusGeometry(L.rRotor * 0.88, 0.022 * S, 8, 18);
  const coolantRing = makeMesh('manifold_flow_coolant_ring', coolantRingGeo, matCoolant, false);
  coolantRing.position.set(0, L.headerY, L.chamberFrontZ - 0.026 * S);
  animGroup.add(coolantRing);
  coolantRingGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headerY, L.chamberFrontZ - 0.018 * S], {
    role: 'flow_impeller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, L.rRotor, L.rRotor * 0.52, 0.38),
    0.036 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('manifold_flow_impeller', impellerGeo, matRotor)));
  impellerGeo.dispose();

  const rotorHubGeo = makeLatheProfile([[0, -0.026 * S], [0.038 * S, -0.026 * S], [0.032 * S, 0.032 * S], [0, 0.036 * S]], 12);
  rotorHubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('manifold_impeller_hub', rotorHubGeo, matHousing));
  rotorHubGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0], [L.rHeader * 1.02, 0], [L.rHeader * 1.02, 0.016 * S],
    [L.rHeader * 0.86, 0.034 * S], [0, 0.042 * S]
  ], 18);
  const flowLens = markNamedPart(makeMesh('manifold_flow_lens', lensGeo, matGlass, false));
  flowLens.rotation.x = Math.PI * 0.5;
  flowLens.position.set(0, L.headerY, L.chamberFrontZ + 0.012 * S);
  animGroup.add(flowLens);
  lensGeo.dispose();

  // 5. Parametric Vertical Coolant Sight Columns (branchCount: 2..4) & Upper Distribution Rail
  const colSpan = L.headerHalf * (branchCount === 2 ? 0.56 : branchCount === 3 ? 0.68 : 0.74);
  const colBotY = L.headerY + L.rHeader * 0.82;
  const colTopY = L.upperY - L.rUpper * 0.78;
  const colH = colTopY - colBotY;

  const colFlangeGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.48, 0.042 * S],
    [L.rCol * 1.24, 0.056 * S], [L.rCol * 1.24, 0.088 * S], [0, 0.088 * S]
  ], 14);
  const colCoreGeo = makeLatheProfile([
    [0, 0], [L.rCol * 0.66, 0], [L.rCol * 0.66, colH], [0, colH]
  ], 12);
  const colGlassGeo = makeLatheProfile([
    [0, 0.055 * S], [L.rCol * 1.04, 0.055 * S], [L.rCol * 1.04, colH - 0.055 * S], [0, colH - 0.055 * S]
  ], 14);
  const colBellowGeo = makeLatheProfile([
    [0, 0], [L.rCol * 1.32, 0], [L.rCol * 1.18, 0.025 * S],
    [L.rCol * 1.32, 0.050 * S], [L.rCol * 1.18, 0.075 * S], [0, 0.075 * S]
  ], 12);

  for (let i = 0; i < branchCount; i++) {
    const t = branchCount === 1 ? 0 : (i / (branchCount - 1)) * 2 - 1;
    const cx = t * colSpan;

    const botFlange = makeMesh(`manifold_col_bot_flange_${i + 1}`, colFlangeGeo, matHardware);
    botFlange.position.set(cx, colBotY - 0.012 * S, 0);
    animGroup.add(botFlange);

    const topFlange = makeMesh(`manifold_col_top_flange_${i + 1}`, colFlangeGeo, matHardware);
    topFlange.rotation.z = Math.PI;
    topFlange.position.set(cx, colTopY + 0.012 * S, 0);
    animGroup.add(topFlange);

    const core = markNamedPart(makeMesh(`manifold_coolant_core_${i + 1}`, colCoreGeo, matCoolant, false));
    core.position.set(cx, colBotY, 0);
    animGroup.add(core);

    const glass = makeMesh(`manifold_sight_glass_${i + 1}`, colGlassGeo, matGlass, false);
    glass.position.set(cx, colBotY, 0);
    animGroup.add(glass);

    const bellow = makeMesh(`manifold_col_collar_${i + 1}`, colBellowGeo, matRubber);
    bellow.position.set(cx, colBotY + colH * 0.44, 0);
    animGroup.add(bellow);
  }
  colFlangeGeo.dispose();
  colCoreGeo.dispose();
  colGlassGeo.dispose();
  colBellowGeo.dispose();

  const upperHalf = colSpan + 0.14 * S;
  const upperGeo = makeLatheProfile([
    [0, -upperHalf], [L.rUpper, -upperHalf],
    [L.rUpper * 1.14, -upperHalf + 0.04 * S], [L.rUpper * 1.14, upperHalf - 0.04 * S],
    [L.rUpper, upperHalf], [0, upperHalf]
  ], 14);
  const upperRail = markNamedPart(makeMesh('manifold_upper_rail', upperGeo, matPipe));
  upperRail.rotation.z = -Math.PI * 0.5;
  upperRail.position.set(0, L.upperY, 0);
  animGroup.add(upperRail);
  upperGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [L.rUpper * 1.28, 0], [L.rUpper * 1.28, 0.048 * S], [L.rUpper * 0.92, 0.072 * S], [0, 0.072 * S]], 6);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`manifold_upper_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matHardware);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (upperHalf - 0.01 * S), L.upperY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 6. Optional Top Shutoff Valve Wheel (hasValveWheel)
  if (hasValveWheel) {
    const stemGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S],
      [0.036 * S, 0.062 * S], [0.036 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    const stem = makeMesh('manifold_valve_stem', stemGeo, matHousing);
    stem.position.set(0, L.upperY + L.rUpper * 0.72, 0);
    animGroup.add(stem);
    stemGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.upperY + L.rUpper * 0.72 + 0.185 * S, 0], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, 18);
    rimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('manifold_valve_rim', rimGeo, matValve)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('manifold_valve_spoke_1', spokeGeo, matHousing);
    const sp2 = makeMesh('manifold_valve_spoke_2', spokeGeo, matHousing);
    sp2.rotation.y = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();

    const nutGeo = makeLatheProfile([[0, -0.02 * S], [0.042 * S, -0.02 * S], [0.034 * S, 0.032 * S], [0, 0.036 * S]], 6);
    valvePivot.add(makeMesh('manifold_valve_nut', nutGeo, matValve));
    nutGeo.dispose();
  }

  // 7. Hero Asymmetry Left: Siphon-Mounted Analog Pressure Gauge
  const siphonGeo = makeTaperedTube([
    [L.gaugeX, L.headerY + L.rHeader * 0.68, 0.02 * S],
    [L.gaugeX, L.headerY + 0.18 * S, L.gaugeZ * 0.55],
    [L.gaugeX, L.gaugeY - L.rGauge * 0.65, L.gaugeZ]
  ], 0.022 * S, 10, 8);
  animGroup.add(makeMesh('manifold_gauge_siphon', siphonGeo, matPipe));
  siphonGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.04 * S], [L.rGauge * 0.96, -0.04 * S],
    [L.rGauge, 0.015 * S], [L.rGauge, 0.042 * S],
    [L.rGauge * 0.88, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const gaugeBody = markNamedPart(makeMesh('manifold_pressure_gauge', gaugeBodyGeo, matHardware));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('manifold_pressure_dial', gaugeBody, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Hero Asymmetry Right: Thermal Expansion Accumulator Tank & Status Beacon
  const tankGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.04 * S],
    [L.rTank, L.tankH - 0.08 * S], [L.rTank * 0.86, L.tankH - 0.02 * S],
    [L.rTank * 0.45, L.tankH], [0, L.tankH]
  ], 16);
  const expTank = markNamedPart(makeMesh('manifold_expansion_tank', tankGeo, matHousing));
  expTank.position.set(L.tankX, L.baseH - 0.01 * S, L.tankZ);
  animGroup.add(expTank);
  tankGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rTank * 1.02, 0.014 * S, 6, 16);
  bandGeo.rotateX(Math.PI * 0.5);
  for (const [bIdx, by] of [[1, 0.14 * S], [2, 0.36 * S]]) {
    const band = makeMesh(`manifold_tank_band_${bIdx}`, bandGeo, matHardware);
    band.position.set(L.tankX, L.baseH + by, L.tankZ);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.036 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 12);
  const beaconBase = makeMesh('manifold_beacon_base', beaconBaseGeo, matHardware);
  beaconBase.position.set(L.tankX, L.baseH + L.tankH - 0.012 * S, L.tankZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('manifold_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 8), matCoolant, false));
  beaconDome.position.set(L.tankX, L.baseH + L.tankH + 0.048 * S, L.tankZ);
  animGroup.add(beaconDome);

  const bypassGeo = makeTaperedTube([
    [L.tankX - L.rTank * 0.72, L.headerY, L.tankZ + 0.04 * S],
    [L.tankX - L.rTank * 1.05, L.headerY, L.tankZ * 0.38],
    [L.headerHalf * 0.52, L.headerY, -L.rHeader * 0.65]
  ], 0.034 * S, 12, 8);
  animGroup.add(makeMesh('manifold_tank_bypass', bypassGeo, matPipe));
  bypassGeo.dispose();

  // 9. Back-3/4 & Top-Down Detail: Rear Radiator Heat-Sink Spine & Return Conduit
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerHalf * 1.12, 0.24 * S, 0.10 * S, 0.016 * S, 1, 2.5));
  const rearSpine = markNamedPart(makeMesh('manifold_rear_heatsink_spine', spineGeo, matHousing));
  rearSpine.position.set(-0.08 * S, L.headerY, -L.rHeader - 0.04 * S);
  animGroup.add(rearSpine);
  spineGeo.dispose();

  const finGeo = makeRoundedBox(L.headerHalf * 1.04, 0.022 * S, 0.075 * S, 0.006 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`manifold_rear_fin_${f + 1}`, finGeo, matPipe);
    fin.position.set(-0.08 * S, L.headerY - 0.082 * S + f * 0.055 * S, -L.rHeader - 0.105 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const returnLineGeo = makeTaperedTube([
    [L.tankX - 0.03 * S, L.baseH + L.tankH * 0.78, L.tankZ],
    [L.tankX - 0.06 * S, L.upperY, L.tankZ * 0.85],
    [colSpan * 0.85, L.upperY, -L.rUpper * 0.62]
  ], 0.026 * S, 12, 8);
  animGroup.add(makeMesh('manifold_rear_return_conduit', returnLineGeo, matRubber));
  returnLineGeo.dispose();

  // 10. Standard Pipe-Port Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.headerY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'], provides: 'pipe_port'
  });
  addSocket('port_b', animGroup, [L.portX, L.headerY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'], provides: 'pipe_port'
  });

  addAutoCollider(skidBase, {
    name: 'col_manifold_skid',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(animGroup, {
    name: 'col_manifold_envelope',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}