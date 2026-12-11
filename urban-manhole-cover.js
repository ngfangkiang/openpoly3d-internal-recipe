// Asset: urban_manhole_cover | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged cast-iron street manhole cover on an octagonal concrete collar with hollow utility vault,
// interior access rungs, glowing telemetry beacon, embossed municipal crest, and optional reflective road studs.

export const meta = {
  id: 'urban_manhole_cover',
  name: 'Urban Manhole Cover',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'manhole', 'sewer', 'hatch', 'utility', 'industrial', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed utility vault center for steam VFX, sewer pickups, or trigger beacons',
    top_stack: 'Top center of hinged manhole lid for traffic cones, crates, or street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'copper_heritage', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coverDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasHazardStuds: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Cast-Iron Cover',
      values: { colorway: 'municipal_iron', accentColor: '', coverDiameter: 0.86, hasHazardStuds: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Hatch',
      values: { colorway: 'municipal_iron', accentColor: '', coverDiameter: 0.68, hasHazardStuds: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Access Lid',
      values: { colorway: 'hazard_industrial', accentColor: '', coverDiameter: 1.08, hasHazardStuds: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Sewer Maintenance',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', coverDiameter: 0.90, hasHazardStuds: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Bronze Open Hatch',
      values: { colorway: 'copper_heritage', accentColor: '#00E5FF', coverDiameter: 1.00, hasHazardStuds: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'striped_traffic_cone',
    'cast_iron_fire_hydrant',
    'street_storm_drain_grate',
    'folding_road_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'copper_heritage', 'hazard_industrial'], 'municipal_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coverDiameter = clamp(options.coverDiameter, 0.68, 1.08, 0.86);
  const hasHazardStuds = options.hasHazardStuds !== undefined ? Boolean(options.hasHazardStuds) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, coverDiameter, hasHazardStuds, openAmount, nightMode, scale: scaleVal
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
    municipal_iron: {
      collar: '#7A828E',
      vault: '#3A404A',
      iron: '#434B57',
      trim: '#A8B5C4',
      hazard: '#E8A828',
      glow: '#FF9E2C'
    },
    copper_heritage: {
      collar: '#8A8378',
      vault: '#3B3632',
      iron: '#5B4A3E',
      trim: '#D4A24C',
      hazard: '#C97A34',
      glow: '#00E5FF'
    },
    hazard_industrial: {
      collar: '#69707B',
      vault: '#2E333B',
      iron: '#363D47',
      trim: '#C2CCD8',
      hazard: '#F2B824',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rLid = coverDiameter * 0.5 * S;
  const rShaft = rLid * 0.84;
  const rFrameOuter = rLid + 0.075 * S;
  const rCollar = rFrameOuter + 0.145 * S;
  const collarH = 0.095 * S;
  const frameH = 0.044 * S;
  const lidThick = 0.046 * S;
  const lidDomeH = 0.012 * S;
  const vaultFloorY = 0.016 * S;
  const lidHingeY = collarH + 0.018 * S;
  const lidHingeZ = -(rLid + 0.022 * S);
  const L = strictLayout({
    S, rLid, rShaft, rFrameOuter, rCollar, collarH, frameH,
    lidThick, lidDomeH, vaultFloorY, lidHingeY, lidHingeZ,
    hasHazardStuds: hasHazardStuds ? 1 : 0
  });

  const matCollar = makeMat('mat_concrete_collar', 'stone_mineral', {
    color: pal.collar,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matVault = makeMat('mat_vault_brick', 'stone_mineral', {
    color: pal.vault,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_cast_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lid_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_hazard_paint', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.06
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_concrete_collar) matByName.mat_concrete_collar.color.set(p.collar);
    if (matByName.mat_vault_brick) matByName.mat_vault_brick.color.set(p.vault);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_lid_trim) matByName.mat_lid_trim.color.set(p.trim);
    if (matByName.mat_hazard_paint) matByName.mat_hazard_paint.color.set(p.hazard);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
  });

  const makeRingPts = (count, radius, startAng = 0, cw = false) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = startAng + (cw ? -1 : 1) * (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Primary Base: Hollow Octagonal Concrete Collar Slab
  const collarOuter = makeRingPts(8, L.rCollar, Math.PI / 8, false);
  const collarHole = makeRingPts(24, L.rShaft, 0, true);
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    collarOuter, L.collarH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [collarHole] }
  ));
  const collarMesh = markNamedPart(makeMesh('concrete_collar_base', collarGeo, matCollar));
  collarMesh.position.set(0, L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Stepped Cast-Iron Frame Ring (embedded into concrete collar, proud by 24mm)
  const frameOuter = makeRingPts(28, L.rFrameOuter, 0, false);
  const frameHole = makeRingPts(24, L.rShaft, 0, true);
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    frameOuter, L.frameH, 0.008 * S,
    { axis: 'y', bevelSegments: 2, holes: [frameHole] }
  ));
  const frameMesh = markNamedPart(makeMesh('iron_frame_ring', frameGeo, matIron));
  frameMesh.position.set(0, L.collarH + L.frameH * 0.5 - 0.018 * S, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // 3. Recessed Utility Vault Floor & Interior Details (visible when lid opens)
  const vaultFloorGeo = new THREE.CylinderGeometry(L.rShaft + 0.015 * S, L.rShaft + 0.015 * S, L.vaultFloorY, 24);
  const vaultFloor = markNamedPart(makeMesh('vault_floor_slab', vaultFloorGeo, matVault));
  vaultFloor.position.set(0, L.vaultFloorY * 0.5, 0);
  animGroup.add(vaultFloor);
  vaultFloorGeo.dispose();

  const pipeLen = L.rShaft * 1.92;
  const vaultPipe = makeMesh(
    'vault_utility_pipe',
    new THREE.CylinderGeometry(0.036 * S, 0.036 * S, pipeLen, 12),
    matIron
  );
  vaultPipe.rotation.z = Math.PI * 0.5;
  vaultPipe.position.set(0, L.vaultFloorY + 0.026 * S, 0.08 * S);
  animGroup.add(vaultPipe);

  const sensorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.085 * S, 0.010 * S, 2, 2.4));
  const sensorBox = markNamedPart(makeMesh('vault_sensor_housing', sensorBoxGeo, matTrim));
  sensorBox.position.set(0, L.vaultFloorY + 0.032 * S, -0.09 * S);
  animGroup.add(sensorBox);
  sensorBoxGeo.dispose();

  const sensorLens = makeMesh(
    'vault_sensor_beacon',
    new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.022 * S, 14),
    matGlow,
    false
  );
  sensorLens.position.set(0, L.vaultFloorY + 0.058 * S, -0.09 * S);
  animGroup.add(sensorLens);

  // Access Ladder Rungs anchored to rear vault wall
  for (const [idx, ry] of [L.vaultFloorY + 0.036 * S, L.collarH - 0.018 * S].entries()) {
    const rungW = L.rShaft * 0.42;
    const rungZ = -(L.rShaft - 0.048 * S);
    const rung = makeStrutBetween(
      `vault_ladder_rung_${idx + 1}`,
      [-rungW, ry, rungZ],
      [rungW, ry, rungZ],
      0.010 * S,
      matHazard,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    rung.userData.aoOccluder = false;
  }

  // 4. Rear Heavy Hinge Knuckles & Pin + Front Locking Latch
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.088 * S, 0.010 * S, 2, 2.4));
  for (const [kIdx, sx] of [-1, 1].entries()) {
    const knuckle = makeMesh(`hinge_knuckle_${kIdx + 1}`, knuckleGeo, matIron);
    knuckle.position.set(sx * 0.095 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePin = makeStrutBetween(
    'hinge_steel_pin',
    [-0.135 * S, L.lidHingeY, L.lidHingeZ],
    [0.135 * S, L.lidHingeY, L.lidHingeZ],
    0.014 * S,
    matTrim,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(hingePin);

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.072 * S, 0.009 * S, 2, 2.4));
  const frontLatch = markNamedPart(makeMesh('front_latch_housing', latchGeo, matTrim));
  frontLatch.position.set(0, L.collarH + 0.018 * S, L.rFrameOuter - 0.020 * S);
  animGroup.add(frontLatch);
  latchGeo.dispose();

  const latchBolt = makeMesh('front_latch_bolt', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 8), matHazard);
  latchBolt.position.set(0, L.collarH + 0.038 * S, L.rFrameOuter - 0.020 * S);
  animGroup.add(latchBolt);

  // 5. Four Corner Anchor Bolts on Concrete Collar
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.024 * S, 6);
  const boltRad = L.rFrameOuter + 0.068 * S;
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bolt = makeMesh(`collar_anchor_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * boltRad, L.collarH + 0.006 * S, Math.sin(a) * boltRad);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 6. Optional Structure Knob: Reflective Hazard Road Studs & Side Curb Guards
  if (hasHazardStuds) {
    const studBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.072 * S, 0.010 * S, 2, 2.3, 0.84));
    const studLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const studRad = L.rCollar - 0.072 * S;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5 + Math.PI * 0.25;
      const sx = Math.cos(a) * studRad;
      const sz = Math.sin(a) * studRad;
      const yaw = Math.atan2(sx, sz);

      const stud = makeMesh(`hazard_road_stud_${i + 1}`, studBodyGeo, matHazard);
      stud.position.set(sx, L.collarH + 0.012 * S, sz);
      stud.rotation.y = yaw;
      animGroup.add(stud);

      const lens = makeMesh(`hazard_stud_lens_${i + 1}`, studLensGeo, matGlow, false);
      lens.position.set(
        sx + Math.sin(yaw) * 0.032 * S,
        L.collarH + 0.016 * S,
        sz + Math.cos(yaw) * 0.032 * S
      );
      lens.rotation.y = yaw;
      animGroup.add(lens);
    }
    studBodyGeo.dispose();
    studLensGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, L.rLid * 0.68, 0.012 * S, 2, 2.3));
    for (const [gIdx, sx] of [-1, 1].entries()) {
      const guard = makeMesh(`side_curb_guard_${gIdx + 1}`, guardGeo, matHazard);
      guard.position.set(sx * (L.rFrameOuter + 0.056 * S), L.collarH + 0.016 * S, 0);
      animGroup.add(guard);
    }
    guardGeo.dispose();
  }

  // 7. Articulated Hinged Manhole Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidPairs = [
    [0, -L.lidThick * 0.5],
    [L.rLid * 0.86, -L.lidThick * 0.5],
    [L.rLid * 0.88, -L.lidThick * 0.14],
    [L.rLid, -L.lidThick * 0.14],
    [L.rLid, L.lidThick * 0.34],
    [L.rLid * 0.95, L.lidThick * 0.5],
    [L.rLid * 0.36, L.lidThick * 0.5 + L.lidDomeH],
    [0, L.lidThick * 0.5 + L.lidDomeH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidPairs, 28));
  const lidMesh = markNamedPart(makeMesh('manhole_lid_disc', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hinge Arm bridging lid disc to rear hinge pin (zero gap at all open angles)
  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.036 * S, 0.13 * S, 0.008 * S, 2, 2.4));
  const hingeArm = makeMesh('lid_hinge_arm', hingeArmGeo, matIron);
  hingeArm.position.set(0, 0.002 * S, 0.048 * S);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  // Top-Down Sculpted Foundry Tread Rings, Radial Spokes & Pry Keyholes
  const outerRingGeo = new THREE.TorusGeometry(L.rLid * 0.86, 0.011 * S, 8, 28);
  const outerRing = makeMesh('lid_outer_tread_ring', outerRingGeo, matTrim);
  outerRing.rotation.x = Math.PI * 0.5;
  outerRing.position.set(0, L.lidThick * 0.5 + 0.004 * S, lidCenterZ);
  lidOffset.add(outerRing);
  outerRingGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rLid * 0.38, 0.010 * S, 8, 24);
  const innerRing = makeMesh('lid_inner_emblem_ring', innerRingGeo, matTrim);
  innerRing.rotation.x = Math.PI * 0.5;
  innerRing.position.set(0, L.lidThick * 0.5 + L.lidDomeH + 0.003 * S, lidCenterZ);
  lidOffset.add(innerRing);
  innerRingGeo.dispose();

  const spokeLen = L.rLid * 0.44;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, spokeLen, 0.005 * S, 1, 2.6));
  const spokeRad = L.rLid * 0.62;
  for (let i = 0; i < 8; i++) {
    const a = i * (Math.PI * 0.25);
    const spoke = makeMesh(`lid_tread_spoke_${i + 1}`, spokeGeo, matIron);
    spoke.position.set(
      Math.sin(a) * spokeRad,
      L.lidThick * 0.5 + 0.007 * S,
      lidCenterZ + Math.cos(a) * spokeRad
    );
    spoke.rotation.y = a;
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Twin Keyhole Pry Slots + Front Recessed Pull Handle Bar
  const keySlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (const [kIdx, sx] of [-1, 1].entries()) {
    const slot = makeMesh(`lid_pry_keyhole_${kIdx + 1}`, keySlotGeo, matVault);
    slot.position.set(sx * L.rLid * 0.64, L.lidThick * 0.5 + 0.006 * S, lidCenterZ);
    lidOffset.add(slot);
  }
  keySlotGeo.dispose();

  const pullHandle = makeStrutBetween(
    'lid_front_pull_handle',
    [-0.075 * S, L.lidThick * 0.5 + 0.012 * S, lidCenterZ + L.rLid * 0.72],
    [0.075 * S, L.lidThick * 0.5 + 0.012 * S, lidCenterZ + L.rLid * 0.72],
    0.010 * S,
    matHazard,
    { embed: 0.006 * S, radialSeg: 8, parent: lidOffset }
  );
  markNamedPart(pullHandle);

  // Underside Cast-Iron Cross-Ribs (for clean open-state underside detail)
  const underRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLid * 1.44, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const underRibX = makeMesh('lid_under_rib_x', underRibGeo, matIron);
  underRibX.position.set(0, -L.lidThick * 0.5 - 0.006 * S, lidCenterZ);
  lidOffset.add(underRibX);

  const underRibZ = makeMesh('lid_under_rib_z', underRibGeo, matIron);
  underRibZ.rotation.y = Math.PI * 0.5;
  underRibZ.position.set(0, -L.lidThick * 0.5 - 0.006 * S, lidCenterZ);
  lidOffset.add(underRibZ);
  underRibGeo.dispose();

  // Circular Municipal Crest Decal on Center Boss
  const matCrestDecal = makeCanvasDecal('mat_manhole_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#333A44';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#C8D2DE';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8A828';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO', cx, cy - 26, w * 0.56);

    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('04', cx, cy + 12, w * 0.48);

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('UTILITY', cx, cy + 46, w * 0.52);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.38,
    metalness: 0.35
  });
  const crestDiam = L.rLid * 0.64;
  mountSurfaceDecal('lid_center_crest', lidMesh, matCrestDecal, [crestDiam, crestDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.collarH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick * 0.5 + L.lidDomeH + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(collarMesh, {
    name: 'col_manhole_collar',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_manhole_lid',
    type: 'box',
    parentNode: lidOffset,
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