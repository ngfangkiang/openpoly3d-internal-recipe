// Asset: space_fuel_cylinder | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Pressurized sci-fi fuel cylinder with sight-glass plasma core, rotary top valve, flanged ports & exo-cage

export const meta = {
  id: 'space_fuel_cylinder',
  name: 'Space Fuel Cylinder',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['space', 'fuel', 'cylinder', 'tank', 'scifi', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged fuel transfer port for connecting sci-fi pipelines or hoses',
    port_b: 'Right flanged fuel transfer port for connecting sci-fi pipelines or hoses',
    top_stack: 'Top center above the valve crown for status beacons or small stacked canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cryo_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    ribCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasProtectiveCage: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Fuel Tank',
      values: { colorway: 'orbital_white', accentColor: '', tankHeight: 1.35, ribCount: 4, hasProtectiveCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Canister',
      values: { colorway: 'cryo_cobalt', accentColor: '', tankHeight: 1.05, ribCount: 2, hasProtectiveCage: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Reactor Silo Tank',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.65, ribCount: 4, hasProtectiveCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Cryo Cell',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', tankHeight: 1.40, ribCount: 3, hasProtectiveCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed Hazard Cell',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', tankHeight: 1.25, ribCount: 3, hasProtectiveCage: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_fuel_hose_manifold',
    'cryo_coolant_pump_unit',
    'space_cargo_pallet_rack',
    'hangar_pressure_control_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.05, 1.65, 1.35);
  const ribCount = clampInt(options.ribCount, 2, 4, 4);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, ribCount, hasProtectiveCage, nightMode, scale: S
  });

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
    orbital_white: { hull: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', base: '#252932', valve: '#D4A24C', glow: '#00E5FF', stencil: '#FF9E2C' },
    cryo_cobalt:   { hull: '#2F6FD6', frame: '#2B323C', metal: '#C6D2DE', base: '#20242C', valve: '#DCE4EC', glow: '#00E5FF', stencil: '#DCE4EC' },
    hazard_amber:  { hull: '#E29828', frame: '#323842', metal: '#A8B4C0', base: '#22262E', valve: '#C93B4B', glow: '#FF9E2C', stencil: '#22262E' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 0.72 * S;
  const baseH = 0.14 * S;
  const baseD = 0.72 * S;
  const rTank = 0.27 * S;
  const rCollar = rTank + 0.026 * S;
  const rCage = rTank + 0.062 * S;
  const rValve = 0.145 * S;
  const rGauge = 0.072 * S;
  const vesselBotY = baseH - 0.02 * S;
  const vesselH = Math.max(0.68, tankHeight - 0.36) * S;
  const vesselTopY = vesselBotY + vesselH;
  const coreCenterY = vesselBotY + vesselH * 0.50;
  const sightH = vesselH * 0.44;
  const portY = vesselBotY + vesselH * 0.50;
  const valveY = vesselTopY + 0.15 * S;
  const haloY = vesselTopY + 0.04 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, rTank, rCollar, rCage, rValve, rGauge,
    vesselBotY, vesselH, vesselTopY, coreCenterY, sightH, portY, valveY, haloY,
    ribCount, hasProtectiveCage: hasProtectiveCage ? 1 : 0,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matHull = makeMat('mat_fuel_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.36,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_fuel_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_fuel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_fuel_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matBase = makeMat('mat_fuel_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fuel_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_fuel_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fuel_hull) matByName.mat_fuel_hull.color.set(p.hull);
    if (matByName.mat_fuel_frame) matByName.mat_fuel_frame.color.set(p.frame);
    if (matByName.mat_fuel_metal) matByName.mat_fuel_metal.color.set(p.metal);
    if (matByName.mat_fuel_valve) matByName.mat_fuel_valve.color.set(p.valve);
    if (matByName.mat_fuel_base) matByName.mat_fuel_base.color.set(p.base);
    if (matByName.mat_fuel_core) {
      matByName.mat_fuel_core.color.set(gHex);
      setDayEmissive(matByName.mat_fuel_core, gHex, 0.42);
      setNightEmissive(matByName.mat_fuel_core, gHex, 1.55);
    }
  });

  // 1. Heavy Rubber & Steel Base Plinth
  const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smoothness));
  const baseSlab = markNamedPart(makeMesh('fuel_base_plinth', baseSlabGeo, matBase));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.056 * S, 0.15 * S, 0.014 * S, 2, 2.5));
  const boltGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fuel_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.baseW * 0.5 - 0.045 * S), 0.028 * S, sz * (L.baseD * 0.5 - 0.045 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`fuel_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.012 * S, sz * (L.baseD * 0.40));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Sculpted Pressurized Fuel Vessel & Reinforcement Collars
  const vesselGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.84, 0],
    [L.rTank * 0.96, 0.05 * S],
    [L.rTank, 0.12 * S],
    [L.rTank, L.vesselH * 0.43],
    [L.rTank * 0.94, L.vesselH * 0.46],
    [L.rTank * 0.94, L.vesselH * 0.54],
    [L.rTank, L.vesselH * 0.57],
    [L.rTank, L.vesselH - 0.14 * S],
    [L.rTank * 0.92, L.vesselH - 0.06 * S],
    [L.rTank * 0.64, L.vesselH],
    [0, L.vesselH]
  ], 24);
  const vesselMesh = markNamedPart(makeMesh('fuel_pressure_vessel', vesselGeo, matHull));
  vesselMesh.position.set(0, L.vesselBotY, 0);
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar + 0.008 * S, 0.014 * S],
    [L.rCollar + 0.008 * S, 0.062 * S],
    [L.rCollar, 0.076 * S],
    [0, 0.076 * S]
  ], 20));
  const lowerCollarY = L.vesselBotY + 0.11 * S;
  const upperCollarY = L.vesselTopY - 0.21 * S;
  const lowerCollar = markNamedPart(makeMesh('fuel_lower_collar', collarGeo, matFrame));
  lowerCollar.position.set(0, lowerCollarY, 0);
  const upperCollar = markNamedPart(makeMesh('fuel_upper_collar', collarGeo, matFrame));
  upperCollar.position.set(0, upperCollarY, 0);
  animGroup.add(lowerCollar, upperCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rx = Math.cos(ang) * (L.rCollar + 0.006 * S);
    const rz = Math.sin(ang) * (L.rCollar + 0.006 * S);
    const rUp = makeMesh(`fuel_rivet_top_${i + 1}`, rivetGeo, matMetal);
    rUp.position.set(rx, upperCollarY + 0.038 * S, rz);
    animGroup.add(rUp);
  }
  rivetGeo.dispose();

  // 3. Recessed Sight-Glass Windows & Energy Core Pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreRodGeo = makeLatheProfile([
    [0, -L.sightH * 0.42],
    [0.032 * S, -L.sightH * 0.42],
    [0.036 * S, -L.sightH * 0.36],
    [0.036 * S, L.sightH * 0.36],
    [0.032 * S, L.sightH * 0.42],
    [0, L.sightH * 0.42]
  ], 12);
  const glassGeo = makeRoundedBox(0.088 * S, L.sightH - 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const guardBarGeo = makeRoundedBox(0.105 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'front' : 'rear';
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      0.148 * S, L.sightH, 0.064 * S, 0.026 * S, 0.036 * S, 0.008 * S,
      { upAxis: sgn > 0 ? '+z' : '-z' }
    ));
    const frameMesh = markNamedPart(makeMesh(`fuel_sight_frame_${tag}`, frameGeo, matFrame));
    frameMesh.position.set(0, L.coreCenterY, sgn * (L.rTank - 0.010 * S));
    animGroup.add(frameMesh);
    frameGeo.dispose();

    const coreMesh = markNamedPart(makeMesh(`fuel_plasma_core_${tag}`, coreRodGeo, matCore, false));
    coreMesh.position.set(0, 0, sgn * (L.rTank - 0.008 * S));
    corePivot.add(coreMesh);

    const glassMesh = makeMesh(`fuel_sight_glass_${tag}`, glassGeo, matGlass, false);
    glassMesh.position.set(0, L.coreCenterY, sgn * (L.rTank + 0.018 * S));
    animGroup.add(glassMesh);

    for (const frac of [-0.18, 0.18]) {
      const bar = makeMesh(`fuel_sight_bar_${tag}_${frac > 0 ? 'top' : 'bot'}`, guardBarGeo, matMetal);
      bar.position.set(0, L.coreCenterY + L.sightH * frac, sgn * (L.rTank + 0.025 * S));
      animGroup.add(bar);
    }
  }
  coreRodGeo.dispose();
  glassGeo.dispose();
  guardBarGeo.dispose();

  // 4. Front Hazard Stencil Plate & Decal
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const badgePlate = markNamedPart(makeMesh('fuel_front_badge_plate', badgeGeo, matFrame));
  badgePlate.position.set(0, lowerCollarY + 0.038 * S, L.rCollar + 0.004 * S);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_fuel_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E29828';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 10, 38);
      ctx2d.lineTo(x - 32, 38);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRYO-H2', w * 0.5, h * 0.64, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('fuel_hazard_stencil', badgePlate, matStencilDecal, [0.21 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Twin Side Flanged Fuel Transfer Ports (-X / +X)
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.035 * S],
    [0.068 * S, 0.035 * S],
    [0.068 * S, 0.110 * S],
    [0.105 * S, 0.110 * S],
    [0.105 * S, 0.140 * S],
    [0, 0.140 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`fuel_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rTank - 0.015 * S), L.portY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // 6. Asymmetric Shoulder Pressure Gauge (+X/+Z) & Rear Bypass Conduit + Beacon (-X/-Z)
  const gaugePos = [0.21 * S, L.vesselTopY - 0.04 * S, 0.18 * S];
  makeStrutBetween('fuel_gauge_stem', [0.14 * S, L.vesselTopY - 0.08 * S, 0.12 * S], gaugePos, 0.022 * S, matMetal, { embed: 0.018 * S, parent: animGroup });

  const gaugeDrumGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rGauge, -0.026 * S],
    [L.rGauge, 0.026 * S],
    [L.rGauge * 0.90, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  gaugeDrumGeo.rotateX(Math.PI * 0.5);
  const gaugeDrum = markNamedPart(makeMesh('fuel_pressure_gauge_body', gaugeDrumGeo, matFrame));
  gaugeDrum.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
  animGroup.add(gaugeDrum);
  gaugeDrumGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.010 * S, 8, 16);
  const gaugeRim = makeMesh('fuel_pressure_gauge_rim', gaugeRimGeo, matValve);
  gaugeRim.position.set(gaugePos[0], gaugePos[1], gaugePos[2] + 0.028 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_fuel_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const dialDiameter = L.rGauge * 1.62;
  mountSurfaceDecal('fuel_pressure_gauge_dial', gaugeDrum, matGaugeDecal, [dialDiameter, dialDiameter], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bypassPts = [
    [-0.17 * S, lowerCollarY + 0.03 * S, -0.17 * S],
    [-0.24 * S, lowerCollarY + 0.08 * S, -0.24 * S],
    [-0.24 * S, upperCollarY - 0.04 * S, -0.24 * S],
    [-0.17 * S, upperCollarY + 0.02 * S, -0.17 * S]
  ];
  const bypassGeo = makeTaperedTube(bypassPts, 0.020 * S, 14, 8, { capEnds: true });
  const bypassMesh = markNamedPart(makeMesh('fuel_rear_bypass_conduit', bypassGeo, matMetal));
  animGroup.add(bypassMesh);
  bypassGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.032 * S], [0.034 * S, 0.046 * S], [0, 0.046 * S]], 12);
  const beaconBase = makeMesh('fuel_rear_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(-0.18 * S, L.vesselTopY - 0.05 * S, -0.17 * S);
  const beaconDome = makeMesh('fuel_rear_beacon_dome', new THREE.SphereGeometry(0.034 * S, 10, 8), matCore, false);
  beaconDome.position.set(-0.18 * S, L.vesselTopY + 0.005 * S, -0.17 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 7. Top Manifold Crown & Rotary Pressure Valve Wheel (rotor_pivot)
  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.135 * S, 0],
    [0.135 * S, 0.048 * S],
    [0.095 * S, 0.068 * S],
    [0.052 * S, 0.078 * S],
    [0.052 * S, 0.165 * S],
    [0, 0.165 * S]
  ], 16);
  const crownMesh = markNamedPart(makeMesh('fuel_top_manifold', crownGeo, matMetal));
  crownMesh.position.set(0, L.vesselTopY - 0.02 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 10, 20);
  rimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('fuel_valve_rim', rimGeo, matValve)));
  rimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const spoke1 = makeMesh('fuel_valve_spoke_1', spokeGeo, matValve);
  const spoke2 = makeMesh('fuel_valve_spoke_2', spokeGeo, matValve);
  spoke2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(spoke1, spoke2);
  spokeGeo.dispose();

  const hubGeo = makeLatheProfile([[0, -0.022 * S], [0.046 * S, -0.022 * S], [0.046 * S, 0.028 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]], 12);
  rotorPivot.add(makeMesh('fuel_valve_hub', hubGeo, matMetal));
  hubGeo.dispose();

  // 8. Modular Structural Ribs & Optional Protective Exo-Cage
  const ribAngles = [];
  for (let i = 0; i < ribCount; i++) {
    ribAngles.push((i / ribCount) * Math.PI * 2 + Math.PI * 0.25);
  }

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.048 * S, 0.010 * S, 1, 2.4));
  for (const [idx, ang] of ribAngles.entries()) {
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const bumper = makeMesh(`fuel_collar_bumper_${idx + 1}`, bumperGeo, matFrame);
    bumper.position.set(c * (L.rCollar + 0.014 * S), lowerCollarY + 0.038 * S, s * (L.rCollar + 0.014 * S));
    bumper.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(bumper);

    if (hasProtectiveCage) {
      const pBot = [c * (L.rCage - 0.010 * S), L.baseH - 0.015 * S, s * (L.rCage - 0.010 * S)];
      const pMid1 = [c * L.rCage, lowerCollarY + 0.05 * S, s * L.rCage];
      const pMid2 = [c * L.rCage, upperCollarY + 0.04 * S, s * L.rCage];
      const pTop = [c * (L.rCage - 0.012 * S), L.haloY, s * (L.rCage - 0.012 * S)];
      const ribGeo = makeTaperedTube([pBot, pMid1, pMid2, pTop], 0.020 * S, 14, 8, { capEnds: true });
      const ribMesh = makeMesh(`fuel_cage_rib_${idx + 1}`, ribGeo, matFrame);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }
  bumperGeo.dispose();

  if (hasProtectiveCage) {
    const haloGeo = new THREE.TorusGeometry(L.rCage - 0.012 * S, 0.020 * S, 10, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    const haloMesh = markNamedPart(makeMesh('fuel_cage_top_halo', haloGeo, matFrame));
    haloMesh.position.set(0, L.haloY, 0);
    animGroup.add(haloMesh);
    haloGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rTank + 0.125 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [+(L.rTank + 0.125 * S), L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.valveY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseSlab, {
    name: 'col_fuel_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(vesselMesh, {
    name: 'col_fuel_vessel',
    type: 'capsule',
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