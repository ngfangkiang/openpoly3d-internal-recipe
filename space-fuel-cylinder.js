// Asset: space_fuel_cylinder | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Zeroed Rest Pose
// Features: Pressurized twin-dome vessel, plasma core bay, radial-AO rotary valve, cryo ports & circular gauge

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
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'fuel_storage', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'fuel', 'cylinder', 'tank', 'propellant', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower-left cryogenic propellant intake flange',
    port_b: 'Lower-right pressurized fuel discharge flange',
    top_stack: 'Top crown mount for beacons, telemetry pods, or stackable canisters'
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
    cylinderHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.00,
      max: 1.65,
      step: 0.05
    },
    hasRollCage: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Cryo Canister',
      values: { colorway: 'orbital_white', accentColor: '', cylinderHeight: 1.32, hasRollCage: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Cell',
      values: { colorway: 'cryo_cobalt', accentColor: '', cylinderHeight: 1.00, hasRollCage: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Booster Tank',
      values: { colorway: 'hazard_amber', accentColor: '', cylinderHeight: 1.65, hasRollCage: true, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Plasma Cell',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', cylinderHeight: 1.38, hasRollCage: true, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncaged Valve Tank',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', cylinderHeight: 1.20, hasRollCage: false, hasValveWheel: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'space_coolant_manifold',
    'orbital_power_conduit',
    'lunar_cargo_crate',
    'cryo_pressure_pump'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cylinderHeight = clamp(options.cylinderHeight, 1.00, 1.65, 1.32);
  const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cylinderHeight, hasRollCage, hasValveWheel, nightMode, scale: S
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
    orbital_white: { hull: '#DCE4EC', trim: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', base: '#252A32', glow: '#00E5FF' },
    cryo_cobalt:   { hull: '#2F6FD6', trim: '#28313E', metal: '#C4D0DC', brass: '#7FA8D6', base: '#1E242C', glow: '#00E5FF' },
    hazard_amber:  { hull: '#D98A2B', trim: '#2F343D', metal: '#B2BCC6', brass: '#E6B84C', base: '#24272D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = cylinderHeight * S;
  const baseH = 0.13 * S;
  const rBase = 0.44 * S;
  const rTank = 0.34 * S;
  const rCore = 0.19 * S;
  const rGlass = 0.255 * S;
  const lowerDomeH = 0.28 * S;
  const upperDomeH = 0.30 * S;
  const coreY0 = baseH + lowerDomeH;
  const coreH = Math.max(0.24 * S, totalH - baseH - lowerDomeH - upperDomeH - 0.14 * S);
  const coreY1 = coreY0 + coreH;
  const tankTopY = coreY1 + upperDomeH;
  const valveY = tankTopY + 0.11 * S;
  const rValve = 0.165 * S;
  const portY = baseH + lowerDomeH * 0.56;
  const rGauge = 0.088 * S;
  const cageTopY = valveY + 0.095 * S;

  const L = strictLayout({
    S, totalH, baseH, rBase, rTank, rCore, rGlass,
    lowerDomeH, upperDomeH, coreY0, coreH, coreY1,
    tankTopY, valveY, rValve, portY, rGauge, cageTopY,
    hasRollCage, hasValveWheel
  });

  const matHull = makeMat('mat_fuel_hull', 'primary_surface', {
    color: pal.hull,
    roughness: Math.max(0.42, roleProfile.roughnessLadder.armorOrPaint || 0.44),
    metalness: 0.18,
    hdrMetalness: 0.38,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_fuel_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.38,
    hdrMetalness: 0.72,
    microKind: 'metal'
  });
  const matMetal = makeMat('mat_fuel_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matMetalRotary = makeMat('mat_fuel_valve_metal', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matBase = makeMat('mat_fuel_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fuel_glass', 'glass_clear', {
    color: '#AEE6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_fuel_plasma', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_fuel_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 + 34, 34);
      ctx2d.lineTo(x + 34, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 42, w - 16, h - 52);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('H2-CRYO 04', w * 0.5, h * 0.54, w - 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('PRESSURIZED FUEL', w * 0.5, h * 0.80, w - 44);
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.18 });

  const matGaugeDecal = makeCanvasDecal('mat_fuel_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.42;
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.75, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.56, r * 1.1);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fuel_hull) matByName.mat_fuel_hull.color.set(p.hull);
    if (matByName.mat_fuel_trim) matByName.mat_fuel_trim.color.set(p.trim);
    if (matByName.mat_fuel_metal) matByName.mat_fuel_metal.color.set(p.metal);
    if (matByName.mat_fuel_valve_metal) matByName.mat_fuel_valve_metal.color.set(p.brass);
    if (matByName.mat_fuel_base) matByName.mat_fuel_base.color.set(p.base);
    if (matByName.mat_fuel_plasma) {
      matByName.mat_fuel_plasma.color.set(g);
      setDayEmissive(matByName.mat_fuel_plasma, g, 0.35);
      setNightEmissive(matByName.mat_fuel_plasma, g, 1.55);
    }
    if (matByName.mat_fuel_gauge) {
      setDayEmissive(matByName.mat_fuel_gauge, g, 0.20);
      setNightEmissive(matByName.mat_fuel_gauge, g, 1.15);
    }
  });

  // 1. Heavy Rubberized Base Plinth & Shock Foot Pads
  const baseProfile = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseH * 0.52],
    [L.rBase * 0.90, L.baseH],
    [L.rTank * 0.94, L.baseH + 0.025 * S],
    [0, L.baseH + 0.025 * S]
  ];
  const baseGeo = makeLatheProfile(baseProfile, 20);
  const basePlinth = markNamedPart(makeMesh('fuel_base_plinth', baseGeo, matBase));
  animGroup.add(basePlinth);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.16 * S, 0.016 * S, 1, 2.5));
  const boltGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rBase * 0.86);
    const fz = Math.sin(ang) * (L.rBase * 0.86);
    const foot = makeMesh(`fuel_foot_pad_${i + 1}`, footGeo, matTrim);
    foot.position.set(fx, 0.033 * S, fz);
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);

    const bolt = makeMesh(`fuel_base_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(Math.cos(ang) * (L.rBase * 0.88), 0.070 * S, Math.sin(ang) * (L.rBase * 0.88));
    bolt.rotation.y = -ang;
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Lower & Upper Pressurized Tank Domes + Clamping Collars
  const lowerDomeGeo = makeLatheProfile([
    [0, L.baseH - 0.01 * S],
    [L.rTank * 0.88, L.baseH - 0.01 * S],
    [L.rTank * 0.98, L.baseH + 0.045 * S],
    [L.rTank, L.baseH + 0.11 * S],
    [L.rTank, L.coreY0 - 0.02 * S],
    [L.rTank * 0.94, L.coreY0 + 0.012 * S],
    [0, L.coreY0 + 0.012 * S]
  ], 24);
  const lowerDome = markNamedPart(makeMesh('fuel_lower_dome', lowerDomeGeo, matHull));
  animGroup.add(lowerDome);
  lowerDomeGeo.dispose();

  const upperDomeGeo = makeLatheProfile([
    [0, L.coreY1 - 0.012 * S],
    [L.rTank * 0.94, L.coreY1 - 0.012 * S],
    [L.rTank, L.coreY1 + 0.025 * S],
    [L.rTank, L.coreY1 + L.upperDomeH * 0.44],
    [L.rTank * 0.91, L.coreY1 + L.upperDomeH * 0.72],
    [L.rTank * 0.68, L.coreY1 + L.upperDomeH * 0.92],
    [L.rTank * 0.44, L.tankTopY],
    [0, L.tankTopY]
  ], 24);
  const upperDome = markNamedPart(makeMesh('fuel_upper_dome', upperDomeGeo, matHull));
  animGroup.add(upperDome);
  upperDomeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rTank + 0.024 * S, -0.028 * S],
    [L.rTank + 0.032 * S, -0.014 * S],
    [L.rTank + 0.032 * S, 0.014 * S],
    [L.rTank + 0.024 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 24);
  const lowerCollar = markNamedPart(makeMesh('fuel_lower_collar', collarGeo, matTrim));
  lowerCollar.position.set(0, L.coreY0, 0);
  const upperCollar = markNamedPart(makeMesh('fuel_upper_collar', collarGeo, matTrim));
  upperCollar.position.set(0, L.coreY1, 0);
  animGroup.add(lowerCollar, upperCollar);
  collarGeo.dispose();

  // 3. Central Plasma Fuel Core (core_pivot) & Glass Containment Sleeve
  const coreCenterY = L.coreY0 + L.coreH * 0.5;
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreGeo = makeLatheProfile([
    [0, -L.coreH * 0.5 - 0.015 * S],
    [L.rCore * 0.88, -L.coreH * 0.5 - 0.015 * S],
    [L.rCore, -L.coreH * 0.36],
    [L.rCore * 0.94, 0],
    [L.rCore, L.coreH * 0.36],
    [L.rCore * 0.88, L.coreH * 0.5 + 0.015 * S],
    [0, L.coreH * 0.5 + 0.015 * S]
  ], 18);
  const plasmaCore = markNamedPart(makeMesh('fuel_plasma_core', coreGeo, matGlow, false));
  corePivot.add(plasmaCore);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(L.rCore + 0.016 * S, 0.011 * S, 8, 20);
  coreRingGeo.rotateX(Math.PI * 0.5);
  for (const [rIdx, ry] of [[1, -L.coreH * 0.24], [2, L.coreH * 0.24]]) {
    const ring = makeMesh(`fuel_core_coil_${rIdx}`, coreRingGeo, matMetal);
    ring.position.set(0, ry, 0);
    corePivot.add(ring);
  }
  coreRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [L.rGlass, L.coreY0 - 0.015 * S],
    [L.rGlass, L.coreY1 + 0.015 * S]
  ], 22);
  const glassSleeve = markNamedPart(makeMesh('fuel_glass_sleeve', glassGeo, matGlass, false));
  animGroup.add(glassSleeve);
  glassGeo.dispose();

  // 4. Armored Vertical Containment Ribs & Rivets Bridging Lower & Upper Domes
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.coreH + 0.09 * S, 0.056 * S, 0.012 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rx = Math.cos(ang) * (L.rTank - 0.012 * S);
    const rz = Math.sin(ang) * (L.rTank - 0.012 * S);
    const rib = makeMesh(`fuel_containment_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, coreCenterY, rz);
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);

    for (const [rvIdx, ry] of [[1, L.coreY0], [2, L.coreY1]]) {
      const rv = makeMesh(`fuel_collar_rivet_${i + 1}_${rvIdx}`, rivetGeo, matMetal);
      rv.position.set(Math.cos(ang) * (L.rTank + 0.032 * S), ry, Math.sin(ang) * (L.rTank + 0.032 * S));
      animGroup.add(rv);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Stencil Identification Plate & Decal
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.125 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const frontPlate = markNamedPart(makeMesh('fuel_front_plate', frontPlateGeo, matTrim));
  frontPlate.position.set(0, L.coreY1 + L.upperDomeH * 0.25, L.rTank + 0.004 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  mountSurfaceDecal('fuel_hazard_decal', frontPlate, matStencilDecal, [0.215 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Side Cryogenic Pipe Flange Ports (port_a = -X, port_b = +X)
  const portGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.095 * S],
    [0.132 * S, 0.095 * S],
    [0.132 * S, 0.135 * S],
    [0.088 * S, 0.135 * S],
    [0, 0.135 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`fuel_pipe_port_${sgn > 0 ? 'r' : 'l'}`, portGeo, matMetal));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rTank - 0.02 * S), L.portY, 0);
    animGroup.add(port);
  }
  portGeo.dispose();

  // 7. Asymmetric Hero Focal Accent: Front-Right Pressure Gauge Stanchion
  const gx = -0.22 * S;
  const gy = L.portY + 0.04 * S;
  const gz = L.rTank + 0.075 * S;
  makeStrutBetween(
    'fuel_gauge_bracket',
    [gx * 0.65, gy - 0.02 * S, L.rTank - 0.06 * S],
    [gx, gy, gz - 0.02 * S],
    0.024 * S,
    matTrim,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  );

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rGauge, -0.026 * S],
    [L.rGauge, 0.026 * S],
    [0, 0.026 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('fuel_gauge_body', gaugeBodyGeo, matTrim));
  gaugeBody.position.set(gx, gy, gz);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.012 * S, 8, 18);
  const gaugeBezel = makeMesh('fuel_gauge_bezel', gaugeBezelGeo, matMetal);
  gaugeBezel.position.set(gx, gy, gz + 0.026 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const dialDiam = L.rGauge * 1.78;
  mountSurfaceDecal('fuel_gauge_dial', gaugeBody, matGaugeDecal, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Back-3/4 Industrial Detail: Rear Cryo-Coolant Condenser & Feed Pipe
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.11 * S, 0.016 * S, 1, 2.5));
  const rearManifold = markNamedPart(makeMesh('fuel_rear_manifold', manifoldGeo, matTrim));
  rearManifold.position.set(0, L.portY + 0.03 * S, -(L.rTank + 0.022 * S));
  animGroup.add(rearManifold);
  manifoldGeo.dispose();

  const finGeo = makeRoundedBox(0.20 * S, 0.018 * S, 0.045 * S, 0.005 * S, 1, 2.6);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`fuel_cooling_fin_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, L.portY - 0.025 * S + f * 0.055 * S, -(L.rTank + 0.072 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const pipePts = [
    [0.06 * S, L.portY + 0.11 * S, -(L.rTank + 0.02 * S)],
    [0.06 * S, coreCenterY, -(L.rTank + 0.055 * S)],
    [0.06 * S, L.coreY1 + L.upperDomeH * 0.36, -(L.rTank + 0.03 * S)],
    [0.04 * S, L.coreY1 + L.upperDomeH * 0.42, -(L.rTank - 0.04 * S)]
  ];
  const pipeGeo = makeTaperedTube(pipePts, 0.020 * S, 14, 10);
  const coolantPipe = markNamedPart(makeMesh('fuel_coolant_pipe', pipeGeo, matMetal));
  animGroup.add(coolantPipe);
  pipeGeo.dispose();

  // 9. Top Valve Neck & Rotary Pressure-Relief Mechanism (rotor_pivot)
  const neckGeo = makeLatheProfile([
    [0, L.tankTopY - 0.02 * S],
    [0.145 * S, L.tankTopY - 0.02 * S],
    [0.145 * S, L.tankTopY + 0.035 * S],
    [0.095 * S, L.tankTopY + 0.055 * S],
    [0.095 * S, L.valveY + 0.015 * S],
    [0, L.valveY + 0.015 * S]
  ], 18);
  const valveNeck = markNamedPart(makeMesh('fuel_valve_neck', neckGeo, matTrim));
  animGroup.add(valveNeck);
  neckGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.025 * S],
    [0.072 * S, -0.025 * S],
    [0.082 * S, 0.012 * S],
    [0.062 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('fuel_valve_rotor_hub', rotorHubGeo, matMetalRotary)));
  rotorHubGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (let v = 0; v < 3; v++) {
    const vane = makeMesh(`fuel_valve_vane_${v + 1}`, vaneGeo, matMetalRotary);
    vane.rotation.y = (v * Math.PI) / 3;
    vane.position.set(0, 0.014 * S, 0);
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  const statusBeacon = makeMesh('fuel_status_beacon', beaconGeo, matGlow, false);
  statusBeacon.position.set(0, 0.056 * S, 0);
  rotorPivot.add(statusBeacon);
  beaconGeo.dispose();

  if (L.hasValveWheel) {
    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 10, 20);
    rimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('fuel_valve_wheel_rim', rimGeo, matMetalRotary));
    wheelRim.position.set(0, 0.014 * S, 0);
    rotorPivot.add(wheelRim);
    rimGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rValve * 1.96, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const sp1 = makeMesh('fuel_valve_spoke_1', spokeGeo, matMetalRotary);
    sp1.position.set(0, 0.014 * S, 0);
    const sp2 = makeMesh('fuel_valve_spoke_2', spokeGeo, matMetalRotary);
    sp2.position.set(0, 0.014 * S, 0);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();
  }

  // 10. Optional Protective Exo-Frame Roll Cage (Clear of rotor_pivot Sweep)
  if (L.hasRollCage) {
    const rCageTop = L.rValve + 0.095 * S;
    const rCageMid = L.rTank + 0.072 * S;
    const haloGeo = new THREE.TorusGeometry(rCageTop, 0.018 * S, 10, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    const cageHalo = markNamedPart(makeMesh('fuel_roll_cage_halo', haloGeo, matTrim));
    cageHalo.position.set(0, L.cageTopY, 0);
    animGroup.add(cageHalo);
    haloGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const railPts = [
        [ca * (L.rBase * 0.84), L.baseH * 0.45, sa * (L.rBase * 0.84)],
        [ca * rCageMid, L.coreY0, sa * rCageMid],
        [ca * rCageMid, L.coreY1 + L.upperDomeH * 0.35, sa * rCageMid],
        [ca * rCageTop, L.cageTopY, sa * rCageTop]
      ];
      const railGeo = makeTaperedTube(railPts, 0.018 * S, 16, 10);
      const rail = makeMesh(`fuel_cage_rail_${i + 1}`, railGeo, matTrim);
      animGroup.add(rail);
      railGeo.dispose();
    }
  }

  // 11. Standard Hardware Sockets & Analytical Collider
  const portTipX = L.rTank + 0.115 * S;
  addSocket('port_a', animGroup, [-portTipX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [portTipX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.hasRollCage ? L.cageTopY + 0.018 * S : L.valveY + 0.088 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_space_fuel_cylinder',
    type: 'capsule',
    axis: 'y',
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