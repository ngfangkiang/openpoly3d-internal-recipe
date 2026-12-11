// Asset: sidewalk_cellar_doors | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Double-leaf hinged steel sidewalk cellar bulkhead doors with recessed concrete stairwell, brass padlock, and optional safety bollards.

export const meta = {
  id: 'sidewalk_cellar_doors',
  name: 'Sidewalk Cellar Doors',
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
  affordances: ['placeable_floor', 'openable_container', 'level_transition_hatch', 'customizable_colorway'],
  sceneTags: ['urban', 'sidewalk', 'cellar', 'doors', 'hatch', 'street', 'bulkhead', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cellar stairwell cavity for pickups, fog VFX, or basement triggers',
    top_stack: 'Top center of left steel door leaf for small urban props when closed',
    slot_1: 'Front-right sidewalk concrete apron corner for traffic cones, crates, or street clutter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_steel',
      options: ['urban_steel', 'rustic_brownstone', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    doorWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasSafetyRails: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Urban Steel',
      values: { colorway: 'urban_steel', accentColor: '', doorWidth: 1.38, hasSafetyRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Hatch',
      values: { colorway: 'rustic_brownstone', accentColor: '', doorWidth: 1.05, hasSafetyRails: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Industrial Bulkhead',
      values: { colorway: 'industrial_hazard', accentColor: '', doorWidth: 1.75, hasSafetyRails: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lit Night Cellar Access',
      values: { colorway: 'urban_steel', accentColor: '#FF9E2C', doorWidth: 1.45, hasSafetyRails: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brownstone Entry',
      values: { colorway: 'rustic_brownstone', accentColor: '#00E5FF', doorWidth: 1.60, hasSafetyRails: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_fire_hydrant',
    'sidewalk_ventilation_grate',
    'street_safety_bollard',
    'wall_mounted_bulkhead_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_steel', 'rustic_brownstone', 'industrial_hazard'], 'urban_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const doorWidth = clamp(options.doorWidth, 1.05, 1.75, 1.38);
  const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, doorWidth, hasSafetyRails, openAmount, nightMode, scale: scaleVal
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
    urban_steel:       { door: '#5C6672', frame: '#363D47', concrete: '#8E949B', step: '#747A82', safety: '#E6A825', brass: '#D4A24C', glow: '#FF9E2C' },
    rustic_brownstone: { door: '#4F5A54', frame: '#3A3532', concrete: '#96877B', step: '#786B61', safety: '#C85A32', brass: '#C99642', glow: '#FFB347' },
    industrial_hazard: { door: '#4B535E', frame: '#2B3038', concrete: '#848A92', step: '#6B7178', safety: '#F2B824', brass: '#D8AB4E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const innerW = (doorWidth - 0.14) * S;
  const innerD = 1.26 * S;
  const apronBorder = 0.24 * S;
  const apronW = innerW + apronBorder * 2;
  const apronD = innerD + apronBorder * 2;
  const apronH = 0.22 * S;
  const cavityDepth = 0.17 * S;
  const cavityFloorY = apronH - cavityDepth;
  const railW = 0.078 * S;
  const frameH = 0.046 * S;
  const frameW = innerW + railW * 2;
  const frameTopY = apronH + frameH - 0.008 * S;
  const leafThick = 0.036 * S;
  const hingeX = innerW * 0.5 + 0.036 * S;
  const hingeY = frameTopY + 0.006 * S + leafThick * 0.5;
  const leafW = hingeX - 0.006 * S;
  const leafD = innerD + 0.072 * S;
  const rHinge = 0.022 * S;
  const rBolt = 0.014 * S;
  const rBollard = 0.042 * S;
  const rPipe = 0.024 * S;
  const rBeacon = 0.034 * S;
  const bollardH = 0.58 * S;
  const rearRailZ = -leafD * 0.5 - 0.115 * S;
  const openRad = openAmount * (102 * Math.PI / 180);

  const L = strictLayout({
    S, smooth, innerW, innerD, apronBorder, apronW, apronD, apronH,
    cavityDepth, cavityFloorY, railW, frameH, frameW, frameTopY,
    leafThick, hingeX, hingeY, leafW, leafD, rHinge, rBolt, rBollard,
    rPipe, rBeacon, bollardH, rearRailZ, openRad, hasSafetyRails
  });

  const matConcrete = makeMat('mat_cellar_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStep = makeMat('mat_cellar_step', 'stone_mineral', {
    color: pal.step, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matDoor = makeMat('mat_cellar_door', 'primary_surface', {
    color: pal.door, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_cellar_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matSafety = makeMat('mat_cellar_safety', 'secondary_trim', {
    color: pal.safety, roughness: 0.42, metalness: 0.14, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cellar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_cellar_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.48, depthWrite: false
  });
  const matGlow = makeMat('mat_cellar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cellar_concrete) matByName.mat_cellar_concrete.color.set(p.concrete);
    if (matByName.mat_cellar_step) matByName.mat_cellar_step.color.set(p.step);
    if (matByName.mat_cellar_door) matByName.mat_cellar_door.color.set(p.door);
    if (matByName.mat_cellar_frame) matByName.mat_cellar_frame.color.set(p.frame);
    if (matByName.mat_cellar_safety) matByName.mat_cellar_safety.color.set(p.safety);
    if (matByName.mat_cellar_brass) matByName.mat_cellar_brass.color.set(p.brass);
    if (matByName.mat_cellar_glow) {
      matByName.mat_cellar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cellar_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cellar_glow, gHex, 1.45);
    }
  });

  // 1. Concrete Sidewalk Apron with True Recessed Stairwell Cavity
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, L.apronBorder, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const apronMesh = markNamedPart(makeMesh('cellar_concrete_apron', apronGeo, matConcrete));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Sidewalk curb lip on front edge (+Z)
  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW + 0.016 * S, 0.042 * S, 0.068 * S, 0.010 * S, 2, L.smooth));
  const curbMesh = makeMesh('cellar_front_curb', curbGeo, matStep);
  curbMesh.position.set(0, 0.021 * S, L.apronD * 0.5 + 0.022 * S);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Interior descending concrete steps inside hollow cavity
  const stepW = L.innerW - 0.024 * S;
  const stepD = L.innerD * 0.26;
  const stepSpecs = [
    { idx: 1, h: 0.115 * S, z: L.innerD * 0.34 },
    { idx: 2, h: 0.075 * S, z: L.innerD * 0.06 },
    { idx: 3, h: 0.038 * S, z: -L.innerD * 0.22 }
  ];
  for (const st of stepSpecs) {
    const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, st.h, stepD, 0.008 * S, 1, 2.6));
    const stMesh = makeMesh(`cellar_step_${st.idx}`, stGeo, matStep);
    stMesh.position.set(0, L.cavityFloorY + st.h * 0.5, st.z);
    animGroup.add(stMesh);
    stGeo.dispose();
  }

  // Interior bulkhead cellar lamp mounted on inner rear wall (-Z)
  const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const lampBase = markNamedPart(makeMesh('cellar_interior_lamp_base', lampBaseGeo, matFrame));
  lampBase.position.set(0, L.cavityFloorY + L.cavityDepth * 0.62, -L.innerD * 0.5 + 0.022 * S);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampCoreGeo = makeRoundedBox(0.11 * S, 0.038 * S, 0.028 * S, 0.008 * S, 2, 2.2);
  const lampCore = makeMesh('cellar_interior_lamp_core', lampCoreGeo, matGlow, false);
  lampCore.position.set(0, L.cavityFloorY + L.cavityDepth * 0.62, -L.innerD * 0.5 + 0.044 * S);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampCageGeo = makeRoundedBox(0.135 * S, 0.052 * S, 0.042 * S, 0.012 * S, 2, 2.2);
  const lampCage = makeMesh('cellar_interior_lamp_glass', lampCageGeo, matGlass, false);
  lampCage.position.set(0, L.cavityFloorY + L.cavityDepth * 0.62, -L.innerD * 0.5 + 0.046 * S);
  animGroup.add(lampCage);
  lampCageGeo.dispose();

  // 2. Heavy Steel Curb Frame (4 non-overlapping rails seated on apron)
  const frameY = L.apronH + L.frameH * 0.5 - 0.008 * S;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.railW, 0.009 * S, 2, L.smooth));
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = markNamedPart(makeMesh(`cellar_frame_${tag}`, fbRailGeo, matFrame));
    rail.position.set(0, frameY, sz * (L.innerD * 0.5 + L.railW * 0.5));
    animGroup.add(rail);
  }
  fbRailGeo.dispose();

  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.frameH, L.innerD - 0.004 * S, 0.009 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = markNamedPart(makeMesh(`cellar_frame_${tag}`, lrRailGeo, matFrame));
    rail.position.set(sx * (L.innerW * 0.5 + L.railW * 0.5), frameY, 0);
    animGroup.add(rail);
  }
  lrRailGeo.dispose();

  // Anchor bolts around steel curb perimeter
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.006 * S],
    [L.rBolt, 0.007 * S], [L.rBolt * 0.92, 0.018 * S], [0, 0.020 * S]
  ], 6);
  const boltCoords = [
    [-L.frameW * 0.44, L.innerD * 0.5 + L.railW * 0.5],
    [0, L.innerD * 0.5 + L.railW * 0.5],
    [L.frameW * 0.44, L.innerD * 0.5 + L.railW * 0.5],
    [-L.frameW * 0.44, -L.innerD * 0.5 - L.railW * 0.5],
    [0, -L.innerD * 0.5 - L.railW * 0.5],
    [L.frameW * 0.44, -L.innerD * 0.5 - L.railW * 0.5]
  ];
  for (const [bIdx, [bx, bz]] of boltCoords.entries()) {
    const bolt = makeMesh(`cellar_anchor_bolt_${bIdx + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.frameTopY - 0.003 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Double Hinged Steel Cellar Doors (door_l_pivot on +X, door_r_pivot on -X)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'door_hinge_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, -L.openRad] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.hingeY, 0], {
    role: 'door_hinge_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, L.openRad] });

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafThick, L.leafD, 0.009 * S, 2, L.smooth));
  const ribZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, L.leafD - 0.14 * S, 0.004 * S, 1, 2.5));
  const ribXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.12 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [L.rHinge, -0.055 * S], [L.rHinge, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.068 * S, 0.004 * S, 1, 2.6));
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.6));

  let doorLLeaf = null;
  let doorRLeaf = null;

  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const dirIn = isLeft ? -1 : 1;
    const host = isLeft ? doorLOffset : doorROffset;
    const cx = dirIn * L.leafW * 0.5;

    const leaf = markNamedPart(makeMesh(`door_${side}_leaf`, leafGeo, matDoor));
    leaf.position.set(cx, 0, 0);
    host.add(leaf);
    if (isLeft) doorLLeaf = leaf; else doorRLeaf = leaf;

    // Raised tread stiffening ribs (offset cleanly above top surface)
    for (const [rIdx, rxFrac] of [[-0.28], [0.28]].entries()) {
      const ribZ = makeMesh(`door_${side}_rib_z_${rIdx + 1}`, ribZGeo, matFrame);
      ribZ.position.set(cx + rxFrac * L.leafW, L.leafThick * 0.5 + 0.004 * S, 0);
      host.add(ribZ);
    }
    for (const [rIdx, rzFrac] of [[-0.36], [0.0], [0.36]].entries()) {
      const ribX = makeMesh(`door_${side}_rib_x_${rIdx + 1}`, ribXGeo, matFrame);
      ribX.position.set(cx, L.leafThick * 0.5 + 0.010 * S, rzFrac * L.leafD);
      host.add(ribX);
    }

    // 3 Heavy barrel hinges along the outer hinge axis
    for (const [hIdx, hz] of [-L.leafD * 0.36, 0, L.leafD * 0.36].entries()) {
      const knuckle = makeMesh(`hinge_${side}_knuckle_${hIdx + 1}`, hingeKnuckleGeo, matFrame);
      knuckle.rotation.x = Math.PI * 0.5;
      knuckle.position.set(0, 0.004 * S, hz);
      host.add(knuckle);

      const strap = makeMesh(`hinge_${side}_strap_${hIdx + 1}`, hingeStrapGeo, matFrame);
      strap.position.set(dirIn * 0.062 * S, L.leafThick * 0.5 + 0.006 * S, hz);
      host.add(strap);
    }

    // U-shaped forged steel pull handle near front inner edge
    const handleX = dirIn * (L.leafW - 0.13 * S);
    const handleZ = L.leafD * 0.34;
    for (const [mIdx, mz] of [-0.065 * S, 0.065 * S].entries()) {
      const mnt = makeMesh(`door_${side}_handle_mount_${mIdx + 1}`, handleMountGeo, matFrame);
      mnt.position.set(handleX, L.leafThick * 0.5 + 0.006 * S, handleZ + mz);
      host.add(mnt);
    }
    const handleBarGeo = makeTaperedTube([
      [handleX, L.leafThick * 0.5 + 0.006 * S, handleZ - 0.065 * S],
      [handleX, L.leafThick * 0.5 + 0.056 * S, handleZ - 0.058 * S],
      [handleX, L.leafThick * 0.5 + 0.062 * S, handleZ],
      [handleX, L.leafThick * 0.5 + 0.056 * S, handleZ + 0.058 * S],
      [handleX, L.leafThick * 0.5 + 0.006 * S, handleZ + 0.065 * S]
    ], 0.011 * S, 12, 8);
    const handleBar = markNamedPart(makeMesh(`door_${side}_handle`, handleBarGeo, matBrass));
    host.add(handleBar);
    handleBarGeo.dispose();
  }
  leafGeo.dispose(); ribZGeo.dispose(); ribXGeo.dispose();
  hingeKnuckleGeo.dispose(); hingeStrapGeo.dispose(); handleMountGeo.dispose();

  // Center weather-seal astragal overlap flange on left door leaf (stepped +10mm above leaf top)
  const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, L.leafD + 0.008 * S, 0.004 * S, 1, 2.5));
  const astragal = markNamedPart(makeMesh('door_l_astragal', astragalGeo, matFrame));
  astragal.position.set(-L.leafW - 0.004 * S, L.leafThick * 0.5 + 0.010 * S, 0);
  doorLOffset.add(astragal);
  astragalGeo.dispose();

  // Central padlock hasp staple & heavy brass padlock (mounted on left leaf so it tracks cleanly when opened)
  const haspPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.082 * S, 0.005 * S, 1, 2.6));
  const haspPlate = makeMesh('cellar_hasp_plate', haspPlateGeo, matFrame);
  haspPlate.position.set(-L.leafW + 0.018 * S, L.leafThick * 0.5 + 0.018 * S, L.leafD * 0.42);
  doorLOffset.add(haspPlate);
  haspPlateGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  const padlockBody = markNamedPart(makeMesh('cellar_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(-L.leafW - 0.006 * S, L.leafThick * 0.5 + 0.048 * S, L.leafD * 0.44);
  padlockBody.rotation.x = 0.25;
  doorLOffset.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = makeTaperedTube([
    [-L.leafW - 0.022 * S, L.leafThick * 0.5 + 0.068 * S, L.leafD * 0.435],
    [-L.leafW - 0.022 * S, L.leafThick * 0.5 + 0.104 * S, L.leafD * 0.428],
    [-L.leafW - 0.006 * S, L.leafThick * 0.5 + 0.114 * S, L.leafD * 0.425],
    [-L.leafW + 0.010 * S, L.leafThick * 0.5 + 0.104 * S, L.leafD * 0.428],
    [-L.leafW + 0.010 * S, L.leafThick * 0.5 + 0.068 * S, L.leafD * 0.435]
  ], 0.008 * S, 10, 8);
  const shackle = makeMesh('cellar_padlock_shackle', shackleGeo, matFrame);
  doorLOffset.add(shackle);
  shackleGeo.dispose();

  // 4. Canvas Decals (Caution stripe on front curb + Stencil on left door leaf)
  const matCautionDecal = makeCanvasDecal('mat_cellar_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B824';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION  CELLAR', w * 0.5, h * 0.52, w * 0.60);
  }, { width: 512, height: 128, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('cellar_caution_decal', apronMesh, matCautionDecal, [L.innerW * 0.78, 0.13 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matDoorStencil = makeCanvasDecal('mat_cellar_door_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, h * 0.68, w - 48);
  }, { width: 320, height: 160, roughness: 0.55, metalness: 0.10 });

  mountSurfaceDecal('cellar_door_stencil', doorLLeaf, matDoorStencil, [L.leafW * 0.66, 0.28 * S], {
    face: '+y',
    offsetUV: [0, 0.12 * S],
    surfaceOffset: 0.015 * S,
    parent: doorLOffset
  });

  // 5. Optional Structure: Rear Safety Bollards, Bumper Bar & Asymmetric Utility Standpipe Beacon
  if (L.hasSafetyRails) {
    const bollardGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.022 * S],
      [L.rBollard, 0.028 * S], [L.rBollard, L.bollardH - 0.04 * S],
      [L.rBollard * 0.86, L.bollardH - 0.012 * S], [0, L.bollardH]
    ], 12);
    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.12, 0], [L.rBollard * 1.12, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const bollardSpanX = L.frameW * 0.44;
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * bollardSpanX;
      const bollard = markNamedPart(makeMesh(`cellar_bollard_${bTag}`, bollardGeo, matSafety));
      bollard.position.set(bx, L.apronH - 0.008 * S, L.rearRailZ);
      animGroup.add(bollard);

      const collar = makeMesh(`cellar_bollard_band_${bTag}`, collarGeo, matFrame);
      collar.position.set(bx, L.apronH + L.bollardH * 0.68, L.rearRailZ);
      animGroup.add(collar);
    }
    bollardGeo.dispose();
    collarGeo.dispose();

    // Horizontal safety guard rails bridging the two rear bollards (strictly behind door sweep)
    makeStrutBetween('cellar_guard_rail_top',
      [-bollardSpanX, L.apronH + L.bollardH * 0.78, L.rearRailZ],
      [bollardSpanX, L.apronH + L.bollardH * 0.78, L.rearRailZ],
      0.022 * S, matSafety, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween('cellar_guard_rail_mid',
      [-bollardSpanX, L.apronH + L.bollardH * 0.42, L.rearRailZ],
      [bollardSpanX, L.apronH + L.bollardH * 0.42, L.rearRailZ],
      0.018 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    // Asymmetric Urban Utility Standpipe & Night Beacon on rear-left corner (+X, -Z)
    const pipeX = L.apronW * 0.5 - 0.105 * S;
    const pipeZ = L.rearRailZ;
    const pipeH = 0.44 * S;
    const pipeGeo = makeLatheProfile([
      [0, 0], [L.rPipe * 1.55, 0], [L.rPipe * 1.55, 0.022 * S],
      [L.rPipe, 0.026 * S], [L.rPipe, pipeH], [L.rPipe * 1.32, pipeH + 0.014 * S],
      [L.rPipe * 1.32, pipeH + 0.044 * S], [0, pipeH + 0.048 * S]
    ], 10);
    const standpipe = markNamedPart(makeMesh('cellar_utility_standpipe', pipeGeo, matFrame));
    standpipe.position.set(pipeX, L.apronH - 0.008 * S, pipeZ);
    animGroup.add(standpipe);
    pipeGeo.dispose();

    const valveWheel = makeMesh('cellar_valve_wheel', new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 14), matBrass);
    valveWheel.rotation.y = Math.PI * 0.5;
    valveWheel.position.set(pipeX + 0.036 * S, L.apronH + pipeH * 0.58, pipeZ);
    animGroup.add(valveWheel);

    makeStrutBetween('cellar_valve_stem',
      [pipeX, L.apronH + pipeH * 0.58, pipeZ],
      [pipeX + 0.036 * S, L.apronH + pipeH * 0.58, pipeZ],
      0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const beaconCore = makeMesh('cellar_beacon_glow', new THREE.SphereGeometry(L.rBeacon * 0.72, 10, 8), matGlow, false);
    beaconCore.position.set(pipeX, L.apronH + pipeH + 0.068 * S, pipeZ);
    animGroup.add(beaconCore);

    const beaconDome = makeMesh('cellar_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlass, false);
    beaconDome.position.set(pipeX, L.apronH + pipeH + 0.068 * S, pipeZ);
    animGroup.add(beaconDome);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', doorLOffset, [-L.leafW * 0.5, L.leafThick * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.apronW * 0.5 + 0.12 * S, L.apronH, L.apronD * 0.5 - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(apronMesh, {
    name: 'col_cellar_apron',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorLLeaf, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'mechanism'
  });
  addAutoCollider(doorRLeaf, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorROffset,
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