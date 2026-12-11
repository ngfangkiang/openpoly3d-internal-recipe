// Asset: electric_shock_floor | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated high-voltage floor hazard with hinged blast shutters, rising capacitor core, and corner Tesla coils.

export const meta = {
  id: 'electric_shock_floor',
  name: 'Electric Shock Floor',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'electric_hazard', 'customizable_colorway'],
  sceneTags: ['trap', 'electric', 'shock', 'floor', 'hazard', 'trigger', 'tesla', 'scifi', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the rising capacitor core for electric discharge or status VFX',
    top_stack: 'Center top deck of the floor pad for placing trigger props or pickups',
    slot_1: 'Upper arc discharge zone above the shock grid for burst or lightning VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'cyber_lab', 'arcane_tesla']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padSize: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.00,
      step: 0.10
    },
    hasCornerCoils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armedAmount: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Shock Pad',
      values: { colorway: 'hazard_industrial', accentColor: '', padSize: 1.60, hasCornerCoils: true, armedAmount: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Grid',
      values: { colorway: 'cyber_lab', accentColor: '', padSize: 1.20, hasCornerCoils: false, armedAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overcharged Tesla Array',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', padSize: 2.00, hasCornerCoils: true, armedAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Cyber Surge',
      values: { colorway: 'cyber_lab', accentColor: '#00E5FF', padSize: 1.70, hasCornerCoils: true, armedAmount: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Pulse Plate',
      values: { colorway: 'arcane_tesla', accentColor: '#FF3B6B', padSize: 1.50, hasCornerCoils: false, armedAmount: 0.8, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wall_voltage_breaker',
    'pressure_plate_trigger',
    'tesla_coil_pylon',
    'industrial_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeLightningBoltGeo,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'cyber_lab', 'arcane_tesla'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padSize = clamp(options.padSize, 1.20, 2.00, 1.60);
  const hasCornerCoils = options.hasCornerCoils !== undefined ? Boolean(options.hasCornerCoils) : true;
  const armedAmount = clamp(options.armedAmount, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padSize, hasCornerCoils, armedAmount, nightMode, scale: scaleVal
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
    hazard_industrial: {
      chassis: '#4B535E',
      rubber: '#282C33',
      steel: '#AEB8C4',
      copper: '#D49442',
      ceramic: '#DCE3EA',
      hazard: '#F2B824',
      arc: '#00E5FF'
    },
    cyber_lab: {
      chassis: '#5C6776',
      rubber: '#242934',
      steel: '#C4D0DC',
      copper: '#7B9AB8',
      ceramic: '#E8F0F8',
      hazard: '#2F6FD6',
      arc: '#00E5FF'
    },
    arcane_tesla: {
      chassis: '#3E424E',
      rubber: '#25232C',
      steel: '#8E99A8',
      copper: '#D4A24C',
      ceramic: '#CFC6B8',
      hazard: '#C93B4B',
      arc: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const arcHex = resolveHex(accentColor, pal.arc);

  const S = scaleVal;
  const padW = padSize * S;
  const padD = padSize * S;
  const baseH = 0.16 * S;
  const rimW = 0.17 * S;
  const recessDepth = 0.095 * S;
  const bayHalfW = padW * 0.5 - rimW;
  const bayHalfD = padD * 0.5 - rimW;
  const bayFloorY = baseH - recessDepth;
  const coilOffset = padW * 0.5 - rimW * 0.54;
  const rCoilBase = 0.088 * S;
  const coilH = 0.48 * S;
  const shutterHalfD = Math.max(0.24 * S, bayHalfD - 0.055 * S);
  const shutterW = bayHalfW - 0.012 * S;
  const shutterThick = 0.026 * S;
  const coreStrokeY = 0.14 * S;
  const coreBaseH = 0.15 * S;
  const rRivet = 0.013 * S;
  const rCable = 0.018 * S;

  const L = strictLayout({
    S, padW, padD, baseH, rimW, recessDepth,
    bayHalfW, bayHalfD, bayFloorY,
    coilOffset, rCoilBase, coilH,
    shutterHalfD, shutterW, shutterThick,
    coreStrokeY, coreBaseH, rRivet, rCable,
    hasCornerCoils, armedAmount
  });

  const matChassis = makeMat('mat_floor_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.56,
    metalness: 0.24,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_floor_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_floor_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matCopper = makeMat('mat_floor_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matCeramic = makeMat('mat_floor_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.38,
    metalness: 0.06
  });
  const matHazard = makeMat('mat_floor_hazard', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.46,
    metalness: 0.06
  });
  const matArc = makeMat('mat_floor_arc', 'emissive_core', {
    color: arcHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: arcHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: arcHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: arcHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  registerMaterialEffect(matArc, {
    pulseHz: 2.2,
    pulseAmpRange: [0.75, 1.35]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const aHex = rHex(applied.accentColor, p.arc);
    if (matByName.mat_floor_chassis) matByName.mat_floor_chassis.color.set(p.chassis);
    if (matByName.mat_floor_rubber) matByName.mat_floor_rubber.color.set(p.rubber);
    if (matByName.mat_floor_steel) matByName.mat_floor_steel.color.set(p.steel);
    if (matByName.mat_floor_copper) matByName.mat_floor_copper.color.set(p.copper);
    if (matByName.mat_floor_ceramic) matByName.mat_floor_ceramic.color.set(p.ceramic);
    if (matByName.mat_floor_hazard) matByName.mat_floor_hazard.color.set(p.hazard);
    if (matByName.mat_floor_arc) {
      matByName.mat_floor_arc.color.set(aHex);
      setDayEmissive(matByName.mat_floor_arc, aHex, 0.42);
      setNightEmissive(matByName.mat_floor_arc, aHex, 1.65);
    }
  });

  // 1. Primary Recessed Floor Chassis & Armored Rubber Sub-Base
  const baseGeo = makeRecessedPanel(L.padW, L.baseH, L.padD, L.rimW, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('shock_floor_chassis', baseGeo, matChassis));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rubberFloorGeo = makeRoundedBox(L.bayHalfW * 1.94, 0.024 * S, L.bayHalfD * 1.94, 0.008 * S, 1, 2.6);
  const rubberFloor = markNamedPart(makeMesh('dielectric_bay_floor', rubberFloorGeo, matRubber));
  rubberFloor.position.set(0, L.bayFloorY + 0.004 * S, 0);
  animGroup.add(rubberFloor);
  rubberFloorGeo.dispose();

  // Corner Rubber Bumpers & Perimeter Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.baseH * 0.82, 0.22 * S, 0.022 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.padW * 0.5 - 0.092 * S), L.baseH * 0.41, sz * (L.padD * 0.5 - 0.092 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`rim_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.padW * 0.5 - L.rimW * 0.25), L.baseH + 0.004 * S, sz * (L.padD * 0.5 - L.rimW * 0.85));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Side Conduit Junction Ports & Power Cables (front/back/sides detail)
  const portGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.088 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  const cablePts = [
    [-0.075 * S, 0.055 * S, 0.015 * S],
    [-0.085 * S, 0.042 * S, 0.068 * S],
    [0.0, 0.036 * S, 0.086 * S],
    [0.085 * S, 0.042 * S, 0.068 * S],
    [0.075 * S, 0.055 * S, 0.015 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 14, 8, { capEnds: true });
  for (const [dirTag, px, pz, ry] of [
    ['back', 0, -L.padD * 0.5 - 0.018 * S, Math.PI],
    ['left', L.padW * 0.5 + 0.018 * S, 0, Math.PI * 0.5],
    ['right', -L.padW * 0.5 - 0.018 * S, 0, -Math.PI * 0.5]
  ]) {
    const port = makeMesh(`conduit_port_${dirTag}`, portGeo, matSteel);
    port.position.set(px, 0.056 * S, pz);
    port.rotation.y = ry;
    animGroup.add(port);

    const cable = makeMesh(`conduit_cable_${dirTag}`, cableGeo, matRubber);
    cable.position.set(px, 0, pz);
    cable.rotation.y = ry;
    animGroup.add(cable);
  }
  portGeo.dispose();
  cableGeo.dispose();

  // 2. Interior Conductive Electrode Busbars & Perimeter Glow Strips
  const barCount = 5;
  const barSpan = L.bayHalfD * 1.56;
  const copperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 1.82, 0.022 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < barCount; i++) {
    const t = barCount > 1 ? i / (barCount - 1) - 0.5 : 0;
    const bar = makeMesh(`electrode_bar_${i + 1}`, copperBarGeo, matCopper);
    bar.position.set(0, L.bayFloorY + 0.024 * S, t * barSpan);
    animGroup.add(bar);
  }
  copperBarGeo.dispose();

  const crossRailGeo = makeRoundedBox(0.036 * S, 0.016 * S, L.bayHalfD * 1.78, 0.006 * S, 1, 2.5);
  for (const [idx, rx] of [[1, -L.bayHalfW * 0.52], [2, L.bayHalfW * 0.52]]) {
    const rail = makeMesh(`insulator_rail_${idx}`, crossRailGeo, matSteel);
    rail.position.set(rx, L.bayFloorY + 0.038 * S, 0);
    animGroup.add(rail);
  }
  crossRailGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.bayHalfW * 1.72, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [idx, gz] of [[1, L.bayHalfD - 0.024 * S], [2, -L.bayHalfD + 0.024 * S]]) {
    const strip = makeMesh(`bay_glow_strip_${idx}`, glowStripGeo, matArc, false);
    strip.position.set(0, L.bayFloorY + 0.020 * S, gz);
    animGroup.add(strip);
  }
  glowStripGeo.dispose();

  // 3. Asymmetric Front-Right Voltage Control Box + Articulated Override Lever
  const ctrlX = L.padW * 0.28;
  const ctrlZ = L.padD * 0.5 + 0.032 * S;
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  const ctrlBox = markNamedPart(makeMesh('voltage_control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(ctrlX, 0.072 * S, ctrlZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const statusLed = makeMesh('control_status_led', statusLedGeo, matArc, false);
  statusLed.position.set(ctrlX - 0.042 * S, 0.095 * S, ctrlZ + 0.052 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX + 0.065 * S, 0.095 * S, ctrlZ + 0.046 * S], {
    role: 'switch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: armedAmount
  }));
  const leverAngle = (armedAmount - 0.5) * 1.15;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [leverAngle, 0, 0] });
  const leverStemGeo = makeRoundedBox(0.018 * S, 0.092 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const leverStem = makeMesh('override_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0, 0.038 * S, 0.012 * S);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.3));
  const leverGrip = makeMesh('override_lever_grip', leverGripGeo, matHazard);
  leverGrip.position.set(0, 0.084 * S, 0.012 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 4. Twin Hinged Blast Shutters (Zeroed Rest Pose, Sweep Clear of Corner Coils)
  const openRad = armedAmount * 1.42;
  const shutterPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterThick, L.shutterHalfD * 2.0, 0.009 * S, 1, 2.6));
  const shutterStripeGeo = makeRoundedBox(L.shutterW * 0.72, 0.010 * S, 0.048 * S, 0.004 * S, 1, 2.5);
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.085 * S, 10);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sideTag}_pivot`, animGroup, [sgn * L.bayHalfW, L.baseH - 0.014 * S, 0], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sgn > 0 ? { z: [-105, 0] } : { z: [0, 105] },
      defaultOpenRatio: armedAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_offset`, {
      rot: [0, 0, sgn > 0 ? -openRad : openRad]
    });

    const leafX = -sgn * (L.shutterW * 0.5 + 0.004 * S);
    const panel = markNamedPart(makeMesh(`blast_shutter_${sideTag}`, shutterPanelGeo, matSteel));
    panel.position.set(leafX, 0, 0);
    doorOffset.add(panel);

    for (const [stIdx, sz] of [[1, -L.shutterHalfD * 0.56], [2, 0], [3, L.shutterHalfD * 0.56]]) {
      const stripe = makeMesh(`shutter_rib_${sideTag}_${stIdx}`, shutterStripeGeo, stIdx === 2 ? matHazard : matCopper);
      stripe.position.set(leafX, L.shutterThick * 0.5 + 0.005 * S, sz);
      doorOffset.add(stripe);
    }

    for (const [hkIdx, hz] of [[1, -L.shutterHalfD * 0.62], [2, L.shutterHalfD * 0.62]]) {
      const knuckle = makeMesh(`shutter_hinge_${sideTag}_${hkIdx}`, hingeKnuckleGeo, matRubber);
      knuckle.rotation.x = Math.PI * 0.5;
      knuckle.position.set(sgn * L.bayHalfW, L.baseH - 0.010 * S, hz);
      animGroup.add(knuckle);
    }
  }
  shutterPanelGeo.dispose();
  shutterStripeGeo.dispose();
  hingeKnuckleGeo.dispose();

  // 5. Rising Central Capacitor Core (Standard core_pivot with prismatic_slide)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.016 * S, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.coreStrokeY] },
    defaultOpenRatio: armedAmount
  }));
  const coreSlideOffset = makeOffsetGroup(corePivot, 'core_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, armedAmount * L.coreStrokeY, 0]
  });

  const coreBaseProfile = [
    [0, 0],
    [0.18 * S, 0],
    [0.19 * S, 0.025 * S],
    [0.15 * S, 0.065 * S],
    [0.11 * S, 0.085 * S],
    [0.125 * S, 0.115 * S],
    [0.095 * S, L.coreBaseH],
    [0, L.coreBaseH]
  ];
  const corePedestalGeo = makeLatheProfile(coreBaseProfile, 16);
  const corePedestal = markNamedPart(makeMesh('capacitor_pedestal', corePedestalGeo, matCeramic));
  coreSlideOffset.add(corePedestal);
  corePedestalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.135 * S, 0.016 * S, 10, 20);
  for (const [rIdx, ry] of [[1, 0.048 * S], [2, 0.105 * S]]) {
    const ring = makeMesh(`capacitor_coil_ring_${rIdx}`, coreRingGeo, matCopper);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    coreSlideOffset.add(ring);
  }
  coreRingGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('capacitor_plasma_core', coreCrystalGeo, matArc, false));
  coreCrystal.position.set(0, L.coreBaseH + 0.065 * S, 0);
  coreSlideOffset.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCrownGeo = new THREE.TorusGeometry(0.092 * S, 0.012 * S, 8, 16);
  const coreCrown = makeMesh('capacitor_emitter_crown', coreCrownGeo, matSteel);
  coreCrown.rotation.x = Math.PI * 0.5;
  coreCrown.position.set(0, L.coreBaseH + 0.020 * S, 0);
  coreSlideOffset.add(coreCrown);
  coreCrownGeo.dispose();

  // 6. Structure Knob: 4 Corner Tesla Discharge Pylons + Live Electric Arcs vs Flush Bolt Caps
  const coreTipWorldY = L.bayFloorY + 0.016 * S + armedAmount * L.coreStrokeY + L.coreBaseH + 0.065 * S;
  if (hasCornerCoils) {
    const pylonProfile = [
      [0, 0],
      [L.rCoilBase, 0],
      [L.rCoilBase * 0.94, 0.055 * S],
      [L.rCoilBase * 0.62, 0.085 * S],
      [L.rCoilBase * 0.78, 0.145 * S],
      [L.rCoilBase * 0.54, 0.185 * S],
      [L.rCoilBase * 0.72, 0.245 * S],
      [L.rCoilBase * 0.48, 0.295 * S],
      [L.rCoilBase * 0.64, 0.355 * S],
      [L.rCoilBase * 0.42, L.coilH - 0.06 * S],
      [0, L.coilH - 0.06 * S]
    ];
    const pylonGeo = makeLatheProfile(pylonProfile, 14);
    const coronaTorusGeo = new THREE.TorusGeometry(0.072 * S, 0.022 * S, 10, 18);
    const finialGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const coilTipY = L.baseH - 0.016 * S + L.coilH - 0.035 * S;

    let arcSeed = 17;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * L.coilOffset;
        const cz = sz * L.coilOffset;

        const pylon = markNamedPart(makeMesh(`tesla_pylon_${tag}`, pylonGeo, matCeramic));
        pylon.position.set(cx, L.baseH - 0.016 * S, cz);
        animGroup.add(pylon);

        const corona = makeMesh(`tesla_corona_${tag}`, coronaTorusGeo, matCopper);
        corona.rotation.x = Math.PI * 0.5;
        corona.position.set(cx, coilTipY, cz);
        animGroup.add(corona);

        const finial = makeMesh(`tesla_finial_${tag}`, finialGeo, matSteel);
        finial.position.set(cx, coilTipY + 0.028 * S, cz);
        animGroup.add(finial);

        addCollider({
          name: `col_tesla_pylon_${tag}`,
          type: 'box',
          parentNode: animGroup,
          center: [cx, L.baseH + L.coilH * 0.46, cz],
          halfExtents: [L.rCoilBase * 1.05, L.coilH * 0.5, L.rCoilBase * 1.05],
          layer: 'mechanism'
        });

        if (armedAmount >= 0.3) {
          const arcGeo = makeLightningBoltGeo(
            [0, coreTipWorldY, 0],
            [cx, coilTipY, cz],
            { segments: 9, jaggedness: 0.048 * S, radius: 0.009 * S, branches: 1, seed: arcSeed++, vfxFadeEnds: false }
          );
          const arcMesh = makeMesh(`shock_arc_${tag}`, arcGeo, matArc, false);
          arcMesh.userData.allowFloat = true;
          animGroup.add(arcMesh);
          arcGeo.dispose();
        }
      }
    }
    pylonGeo.dispose();
    coronaTorusGeo.dispose();
    finialGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.012 * S, 1, 2.6));
    const capBoltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.024 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * L.coilOffset;
        const cz = sz * L.coilOffset;

        const cap = makeMesh(`corner_cap_${tag}`, capGeo, matSteel);
        cap.position.set(cx, L.baseH + 0.008 * S, cz);
        animGroup.add(cap);

        const bolt = makeMesh(`corner_cap_bolt_${tag}`, capBoltGeo, matCopper);
        bolt.position.set(cx, L.baseH + 0.026 * S, cz);
        animGroup.add(bolt);
      }
    }
    capGeo.dispose();
    capBoltGeo.dispose();
  }

  // 7. Surface Decals: Front/Rear Hazard Chevron Strips & Circular High-Voltage Badge
  const matHazardDecal = makeCanvasDecal('mat_shock_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    const stripeW = 22;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('hazard_strip_front', baseMesh, matHazardDecal, [L.padW * 0.44, 0.072 * S], {
    face: '+z',
    offsetUV: [-0.14 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('hazard_strip_rear', baseMesh, matHazardDecal, [L.padW * 0.48, 0.072 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matVoltBadge = makeCanvasDecal('mat_voltage_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.hazard;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.18);
    ctx2d.lineTo(w * 0.34, h * 0.54);
    ctx2d.lineTo(w * 0.48, h * 0.54);
    ctx2d.lineTo(w * 0.44, h * 0.82);
    ctx2d.lineTo(w * 0.66, h * 0.46);
    ctx2d.lineTo(w * 0.52, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('control_voltage_badge', ctrlBox, matVoltBadge, [0.075 * S, 0.075 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [-0.045 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', coreSlideOffset, [0, L.coreBaseH + 0.07 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.baseH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + L.coreStrokeY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_shock_floor_base',
    type: 'box',
    parentNode: animGroup,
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