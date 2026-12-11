// Asset: bomb_drop_cradle | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy steel A-frame ordnance drop gantry with articulated C-jaws, coupled hydraulic pistons, release console, and optional inert drop canister.
export const meta = {
  id: 'bomb_drop_cradle',
  name: 'Bomb Drop Cradle',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_clamp', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['industrial', 'ordnance', 'cradle', 'gantry', 'trigger', 'hazard', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the drop bay cradle for mounting an inert canister, payload, or pickup',
    top_stack: 'Top center of the gantry spine beam for crane hooks, beacons, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_steel',
      options: ['hazard_steel', 'olive_ordnance', 'arctic_gantry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasPayload: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardRails: {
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
      label: 'Hazard Steel Loaded',
      values: { colorway: 'hazard_steel', accentColor: '', hasPayload: true, hasGuardRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stripped Rack',
      values: { colorway: 'olive_ordnance', accentColor: '', hasPayload: false, hasGuardRails: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Release Active',
      values: { colorway: 'olive_ordnance', accentColor: '', hasPayload: true, hasGuardRails: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Standby Bay',
      values: { colorway: 'arctic_gantry', accentColor: '#00E5FF', hasPayload: true, hasGuardRails: false, openAmount: 0.35, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Empty Gantry',
      values: { colorway: 'arctic_gantry', accentColor: '#FF9E2C', hasPayload: false, hasGuardRails: true, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ordnance_transport_cart',
    'armory_ammo_crate',
    'runway_warning_beacon',
    'hydraulic_release_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_steel', 'olive_ordnance', 'arctic_gantry'], 'hazard_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasPayload = options.hasPayload !== undefined ? Boolean(options.hasPayload) : true;
  const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasPayload, hasGuardRails, openAmount, nightMode, scale: S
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
    hazard_steel:   { frame: '#4C5664', iron: '#2F3640', payload: '#596370', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C', lever: '#C93B4B' },
    olive_ordnance: { frame: '#4D5C43', iron: '#2D342B', payload: '#3E4B39', brass: '#C99E48', rubber: '#212521', glow: '#FF3B6B', lever: '#D9534F' },
    arctic_gantry:  { frame: '#B8C4D0', iron: '#3A4452', payload: '#6E7E91', brass: '#D4A24C', rubber: '#252B33', glow: '#00E5FF', lever: '#E0485A' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smoothness: Math.max(2.4, Math.min(2.65, roleProfile.smoothness || 2.55)),
    skidX: 0.62 * S,
    skidW: 0.16 * S,
    skidH: 0.085 * S,
    skidD: 1.32 * S,
    padH: 0.026 * S,
    uprightZ: 0.50 * S,
    topBeamW: 1.30 * S,
    topBeamH: 0.18 * S,
    topBeamD: 0.94 * S,
    topBeamY: 1.24 * S,
    hingeX: 0.18 * S,
    hingeY: 1.12 * S,
    ribZ: 0.25 * S,
    payloadY: 0.81 * S,
    rPayload: 0.215 * S,
    payloadLen: 1.14 * S,
    pistonTopX: 0.52 * S,
    pistonTopY: 1.20 * S,
    rPiston: 0.034 * S,
    rBeacon: 0.068 * S,
    rGauge: 0.068 * S,
    rRail: 0.022 * S,
    hasPayload,
    hasGuardRails
  });

  const matFrame = makeMat('mat_cradle_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_cradle_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matPayload = makeMat('mat_cradle_payload', 'primary_surface', {
    color: pal.payload, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.74,
    microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_cradle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matChrome = makeMat('mat_cradle_chrome', 'metal_hardware', {
    color: '#D8E2EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cradle_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLeverGrip = makeMat('mat_cradle_lever_grip', 'cloth_accent', {
    color: pal.lever, roughness: 0.56, metalness: 0.06, microKind: 'knurled_grip'
  });
  const matBeacon = makeMat('mat_cradle_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cradle_frame) matByName.mat_cradle_frame.color.set(p.frame);
    if (matByName.mat_cradle_iron) matByName.mat_cradle_iron.color.set(p.iron);
    if (matByName.mat_cradle_payload) matByName.mat_cradle_payload.color.set(p.payload);
    if (matByName.mat_cradle_brass) matByName.mat_cradle_brass.color.set(p.brass);
    if (matByName.mat_cradle_rubber) matByName.mat_cradle_rubber.color.set(p.rubber);
    if (matByName.mat_cradle_lever_grip) matByName.mat_cradle_lever_grip.color.set(p.lever);
    if (matByName.mat_cradle_beacon) {
      matByName.mat_cradle_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_cradle_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_cradle_beacon, gHex, 1.50);
    }
  });

  // 1. Floor Skids, Rubber Pads & Cross-Tie Beams
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.016 * S, 2, L.smoothness));
  const padGeo = makeRoundedBox(L.skidW + 0.014 * S, L.padH, 0.22 * S, 0.008 * S, 1, 2.5);
  const boltGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.007 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`cradle_skid_${tagX}`, skidGeo, matIron));
    skid.position.set(sx * L.skidX, L.padH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`cradle_foot_pad_${tagX}_${tagZ}`, padGeo, matRubber);
      pad.position.set(sx * L.skidX, L.padH * 0.5, sz * (L.skidD * 0.38));
      animGroup.add(pad);

      const bolt = makeMesh(`cradle_skid_bolt_${tagX}_${tagZ}`, boltGeo, matBrass);
      bolt.position.set(sx * L.skidX, L.padH + L.skidH + 0.009 * S, sz * (L.skidD * 0.44));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose(); padGeo.dispose(); boltGeo.dispose();

  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2 - L.skidW * 0.6, L.skidH * 0.76, 0.11 * S, 0.014 * S, 2, L.smoothness));
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`cradle_cross_tie_${sz > 0 ? 'f' : 'b'}`, tieGeo, matFrame);
    tie.position.set(0, L.padH + L.skidH * 0.48, sz * (L.skidD * 0.42));
    animGroup.add(tie);
  }
  tieGeo.dispose();

  // 2. A-Frame Uprights, Side Braces & Gusset Plates
  const gussetPts = [[0, 0], [0.16 * S, 0], [0, 0.18 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `cradle_upright_${tagX}_${tagZ}`,
        [sx * L.skidX, L.padH + L.skidH * 0.6, sz * L.uprightZ],
        [sx * (L.topBeamW * 0.43), L.topBeamY - L.topBeamH * 0.25, sz * (L.topBeamD * 0.42)],
        [0.052 * S, 0.044 * S],
        matFrame,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const gusset = makeMesh(`cradle_gusset_${tagX}_${tagZ}`, gussetGeo, matIron);
      gusset.position.set(sx * (L.skidX - 0.06 * S), L.padH + L.skidH * 0.85, sz * (L.uprightZ - 0.02 * S));
      if (sx > 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }

    // Side X-brace bar between front and rear uprights
    makeStrutBetween(
      `cradle_side_brace_${tagX}`,
      [sx * (L.skidX - 0.03 * S), L.padH + 0.56 * S, -L.uprightZ * 0.92],
      [sx * (L.skidX - 0.03 * S), L.padH + 0.56 * S, L.uprightZ * 0.92],
      0.026 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  gussetGeo.dispose();

  // 3. Top Spine Crossbeam, Lifting Lugs, Rear Service Recess & Stencil Decals
  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBeamW, L.topBeamH, L.topBeamD, 0.024 * S, 2, L.smoothness));
  const topBeam = markNamedPart(makeMesh('cradle_top_beam', topBeamGeo, matFrame));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const ribCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBeamW * 0.86, 0.042 * S, L.topBeamD * 0.62, 0.012 * S, 1, 2.6));
  const ribCap = makeMesh('cradle_top_spine_cap', ribCapGeo, matIron);
  ribCap.position.set(0, L.topBeamY + L.topBeamH * 0.5 + 0.016 * S, 0);
  animGroup.add(ribCap);
  ribCapGeo.dispose();

  const lugRingGeo = new THREE.TorusGeometry(0.058 * S, 0.015 * S, 8, 16);
  for (const sz of [-1, 1]) {
    const lug = makeMesh(`cradle_lifting_lug_${sz > 0 ? 'f' : 'b'}`, lugRingGeo, matBrass);
    lug.position.set(0, L.topBeamY + L.topBeamH * 0.5 + 0.064 * S, sz * (L.topBeamD * 0.24));
    animGroup.add(lug);
  }
  lugRingGeo.dispose();

  // Rear recessed service panel (back_34 detail)
  const rearBayGeo = makeRecessedPanel(0.46 * S, 0.11 * S, 0.045 * S, 0.024 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = makeMesh('cradle_rear_service_bay', rearBayGeo, matIron);
  rearBay.position.set(0, L.topBeamY, -L.topBeamD * 0.5 - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Front hazard stencil decal
  const matHazardDecal = makeCanvasDecal('mat_cradle_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.35, h * 0.24);
      ctx2d.lineTo(x - h * 0.35, h * 0.24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DROP BAY 04', w * 0.5, h * 0.64, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('cradle_front_stencil', topBeam, matHazardDecal, [0.46 * S, 0.12 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Shackle Release Housing & Sway Braces
  const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.62 * S, 0.016 * S, 2, L.smoothness));
  const shackleHousing = markNamedPart(makeMesh('cradle_shackle_housing', shackleGeo, matIron));
  shackleHousing.position.set(0, L.topBeamY - L.topBeamH * 0.5 - 0.042 * S, 0);
  animGroup.add(shackleHousing);
  shackleGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.32 * S], [0.042 * S, -0.32 * S], [0.042 * S, 0.32 * S], [0, 0.32 * S]], 10);
  knuckleGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cradle_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.position.set(sx * L.hingeX, L.hingeY, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 5. Articulated Drop Jaws (door_l_pivot, door_r_pivot) + Coupled Hydraulic Pistons
  const jawPtsL = [
    [-0.045 * S, 0.050 * S],
    [0.068 * S, 0.075 * S],
    [0.132 * S, -0.010 * S],
    [0.168 * S, -0.220 * S],
    [0.128 * S, -0.465 * S],
    [-0.018 * S, -0.575 * S],
    [-0.132 * S, -0.555 * S],
    [-0.124 * S, -0.480 * S],
    [-0.010 * S, -0.492 * S],
    [0.068 * S, -0.395 * S],
    [0.088 * S, -0.220 * S],
    [0.052 * S, -0.045 * S],
    [-0.045 * S, -0.025 * S]
  ];
  const jawPtsR = jawPtsL.map(([px, py]) => [-px, py]).reverse();
  const jawGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPtsL, 0.058 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const jawGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPtsR, 0.058 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.058 * S, L.ribZ * 2 + 0.08 * S, 0.010 * S, 1, 2.6));
  const jawPadGeo = makeRoundedBox(0.032 * S, 0.14 * S, L.ribZ * 1.72, 0.008 * S, 1, 2.5);

  const openRad = openAmount * 0.78;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
    role: 'cradle_jaw_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, openRad] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.hingeY, 0], {
    role: 'cradle_jaw_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-52, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, -openRad] });

  for (const sz of [-1, 1]) {
    const tagZ = sz > 0 ? 'f' : 'b';
    const ribL = makeMesh(`cradle_jaw_rib_l_${tagZ}`, jawGeoL, matIron);
    ribL.position.set(0, 0, sz * L.ribZ);
    doorLOffset.add(ribL);

    const ribR = makeMesh(`cradle_jaw_rib_r_${tagZ}`, jawGeoR, matIron);
    ribR.position.set(0, 0, sz * L.ribZ);
    doorROffset.add(ribR);
  }
  const jawRailL = markNamedPart(makeMesh('cradle_jaw_rail_l', railGeo, matBrass));
  jawRailL.position.set(0.115 * S, -0.31 * S, 0);
  const jawPadL = makeMesh('cradle_jaw_pad_l', jawPadGeo, matRubber);
  jawPadL.position.set(0.066 * S, -0.29 * S, 0);
  doorLOffset.add(jawRailL, jawPadL);

  const jawRailR = markNamedPart(makeMesh('cradle_jaw_rail_r', railGeo, matBrass));
  jawRailR.position.set(-0.115 * S, -0.31 * S, 0);
  const jawPadR = makeMesh('cradle_jaw_pad_r', jawPadGeo, matRubber);
  jawPadR.position.set(-0.066 * S, -0.29 * S, 0);
  doorROffset.add(jawRailR, jawPadR);

  jawGeoL.dispose(); jawGeoR.dispose(); railGeo.dispose(); jawPadGeo.dispose();

  // Coupled telescoping hydraulic pistons bridging top beam to articulated jaws
  buildTelescopingPiston(
    'jaw_piston_l',
    animGroup, [L.pistonTopX, L.pistonTopY, 0],
    doorLOffset, [0.118 * S, -0.14 * S, 0],
    [L.rPiston, L.rPiston * 0.56],
    { cylinder: matIron, rod: matChrome },
    { embed: 0.02 * S, maxStrokeRatio: 0.72 }
  );
  buildTelescopingPiston(
    'jaw_piston_r',
    animGroup, [-L.pistonTopX, L.pistonTopY, 0],
    doorROffset, [-0.118 * S, -0.14 * S, 0],
    [L.rPiston, L.rPiston * 0.56],
    { cylinder: matIron, rod: matChrome },
    { embed: 0.02 * S, maxStrokeRatio: 0.72 }
  );

  // 6. Optional Cradled Inert Drop Canister (hasPayload structure knob)
  if (L.hasPayload) {
    const halfLen = L.payloadLen * 0.5;
    const bodyProfile = [
      [0, -halfLen],
      [L.rPayload * 0.34, -halfLen + 0.06 * S],
      [L.rPayload * 0.72, -halfLen * 0.52],
      [L.rPayload, -halfLen * 0.12],
      [L.rPayload, halfLen * 0.36],
      [L.rPayload * 0.84, halfLen * 0.70],
      [L.rPayload * 0.44, halfLen * 0.92],
      [0, halfLen]
    ];
    const bodyGeo = makeLatheProfile(bodyProfile, 16);
    bodyGeo.rotateX(Math.PI * 0.5);
    const payloadBody = markNamedPart(makeMesh('cradle_payload_body', bodyGeo, matPayload));
    payloadBody.position.set(0, L.payloadY, 0);
    animGroup.add(payloadBody);
    bodyGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rPayload + 0.006 * S, 0.012 * S, 8, 18);
    for (const bz of [-0.12 * S, 0.22 * S]) {
      const band = makeMesh(`cradle_payload_band_${bz > 0 ? 'f' : 'b'}`, bandGeo, matBrass);
      band.position.set(0, L.payloadY, bz);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const noseCapGeo = makeLatheProfile([[0, 0], [L.rPayload * 0.42, 0], [L.rPayload * 0.32, 0.048 * S], [0, 0.056 * S]], 12);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = makeMesh('cradle_payload_nose', noseCapGeo, matBrass);
    noseCap.position.set(0, L.payloadY, halfLen - 0.036 * S);
    animGroup.add(noseCap);
    noseCapGeo.dispose();

    // 4 Tail stabilizer fins
    const finPts = [[0, 0], [0.16 * S, 0.02 * S], [0.14 * S, 0.14 * S], [0, 0.11 * S]];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
      const fin = makeMesh(`cradle_payload_fin_${fi + 1}`, finGeo, matIron);
      fin.position.set(Math.cos(ang) * (L.rPayload * 0.42), L.payloadY + Math.sin(ang) * (L.rPayload * 0.42), -halfLen + 0.06 * S);
      fin.rotation.z = ang - Math.PI * 0.5;
      animGroup.add(fin);
    }
    finGeo.dispose();

    // Solid suspension shackle stem connecting payload top directly into shackleHousing
    makeStrutBetween(
      'cradle_payload_shackle_stem',
      [0, L.payloadY + L.rPayload * 0.85, 0],
      [0, L.topBeamY - L.topBeamH * 0.45, 0],
      0.032 * S,
      matBrass,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 7. Asymmetric Right-Side Release Control Box, Circular Pressure Dial & Lever
  const consoleBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.16 * S, 0.016 * S, 2, L.smoothness));
  const consoleBox = markNamedPart(makeMesh('cradle_control_box', consoleBoxGeo, matFrame));
  consoleBox.position.set(-L.skidX - 0.06 * S, L.padH + 0.72 * S, L.uprightZ * 0.88);
  animGroup.add(consoleBox);
  consoleBoxGeo.dispose();

  const dialBezelGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.024 * S], [L.rGauge, 0.028 * S], [0, 0.028 * S]], 16);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('cradle_gauge_bezel', dialBezelGeo, matBrass);
  dialBezel.position.set(-L.skidX - 0.06 * S, L.padH + 0.77 * S, L.uprightZ * 0.88 + 0.075 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_cradle_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.26);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.6);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('cradle_pressure_dial', dialBezel, matDialDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.skidX - 0.15 * S, L.padH + 0.72 * S, L.uprightZ * 0.88], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.85, 0, 0] });
  makeStrutBetween('cradle_lever_arm', [0, 0, 0], [-0.04 * S, 0.20 * S, 0.04 * S], 0.015 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: leverOffset });
  const gripGeo = makeLatheProfile([[0, -0.055 * S], [0.026 * S, -0.055 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]], 10);
  gripGeo.rotateZ(Math.PI * 0.5);
  const leverGrip = makeMesh('cradle_lever_grip', gripGeo, matLeverGrip);
  leverGrip.position.set(-0.04 * S, 0.20 * S, 0.04 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // 8. Asymmetric Left-Top Warning Status Beacon
  const beaconPedGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.045 * S], [L.rBeacon * 0.88, 0.065 * S], [0, 0.065 * S]], 12);
  const beaconPed = makeMesh('cradle_beacon_base', beaconPedGeo, matIron);
  beaconPed.position.set(L.topBeamW * 0.36, L.topBeamY + L.topBeamH * 0.5 - 0.008 * S, L.topBeamD * 0.22);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('cradle_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matBeacon, false));
  beaconDome.position.set(L.topBeamW * 0.36, L.topBeamY + L.topBeamH * 0.5 + 0.075 * S, L.topBeamD * 0.22);
  animGroup.add(beaconDome);

  // 9. Optional Outer Safety Guard Rails (hasGuardRails structure knob)
  if (L.hasGuardRails) {
    for (const sx of [-1, 1]) {
      const tagX = sx > 0 ? 'l' : 'r';
      const railX = sx * (L.skidX + 0.13 * S);
      makeStrutBetween(`cradle_guard_rail_${tagX}`, [railX, L.padH + 0.28 * S, -L.uprightZ * 0.95], [railX, L.padH + 0.28 * S, L.uprightZ * 0.95], L.rRail, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
      for (const sz of [-1, 1]) {
        const tagZ = sz > 0 ? 'f' : 'b';
        makeStrutBetween(`cradle_guard_post_${tagX}_${tagZ}`, [sx * (L.skidX + 0.04 * S), L.padH + L.skidH * 0.6, sz * (L.uprightZ * 0.88)], [railX, L.padH + 0.28 * S, sz * (L.uprightZ * 0.88)], L.rRail * 0.85, matIron, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
      }
    }
  }

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.payloadY, 0], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topBeamY + L.topBeamH * 0.5 + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cradle_main',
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