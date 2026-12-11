// Asset: tactical_steel_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Reactive AR500 spring-hinged knockdown tactical steel silhouette target with optional side bonus paddles & hit-sense LED beacon.
// Rig: hinge_mechanism (lever_pivot knockdown hinge + optional door_l/r_pivot side paddles) | Align: bottom-only

export const meta = {
  id: 'tactical_steel_target',
  name: 'Tactical Steel Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reactive_target', 'hinged_knockdown', 'hit_indicator', 'customizable_colorway'],
  sceneTags: ['tactical', 'target', 'shooting_range', 'steel', 'reactive', 'trigger', 'training'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear sled ballast bay for counterweight blocks or telemetry power packs',
    top_stack: 'Upper mast beacon mount for status indicators or range flags',
    slot_1: 'Front center-mass A-zone anchor for bullet spark or hit-marker VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'range_steel',
      options: ['range_steel', 'hazard_ops', 'arctic_spec']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.10,
      max: 1.75,
      step: 0.05
    },
    hasSidePaddles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownRatio: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Range AR500 Target',
      values: { colorway: 'range_steel', accentColor: '', targetHeight: 1.42, hasSidePaddles: true, knockdownRatio: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact CQB Popper',
      values: { colorway: 'arctic_spec', accentColor: '', targetHeight: 1.10, hasSidePaddles: false, knockdownRatio: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Tactical Array',
      values: { colorway: 'hazard_ops', accentColor: '', targetHeight: 1.75, hasSidePaddles: true, knockdownRatio: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Ops Hit Beacon',
      values: { colorway: 'hazard_ops', accentColor: '#00E5FF', targetHeight: 1.50, hasSidePaddles: true, knockdownRatio: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Knockdown Plate',
      values: { colorway: 'range_steel', accentColor: '#FF9E2C', targetHeight: 1.35, hasSidePaddles: false, knockdownRatio: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sandbag_barricade',
    'ammo_crate_tactical',
    'range_timer_console',
    'dueling_tree_target'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['range_steel', 'hazard_ops', 'arctic_spec'], 'range_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetHeight = clamp(options.targetHeight, 1.10, 1.75, 1.42);
  const hasSidePaddles = options.hasSidePaddles !== undefined ? Boolean(options.hasSidePaddles) : true;
  const knockdownRatio = clamp(options.knockdownRatio, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetHeight, hasSidePaddles, knockdownRatio, nightMode, scale: scaleVal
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
    range_steel: {
      base: '#383F49',
      plate: '#DCE3EA',
      hardware: '#B8C4D0',
      rubber: '#24282E',
      accent: '#E05A2B',
      beacon: '#FF5722',
      decalInk: '#252B33'
    },
    hazard_ops: {
      base: '#2D323A',
      plate: '#E8B931',
      hardware: '#D4A24C',
      rubber: '#1F2329',
      accent: '#D93838',
      beacon: '#FF9E2C',
      decalInk: '#1D2026'
    },
    arctic_spec: {
      base: '#465260',
      plate: '#EAF2F8',
      hardware: '#C5D2DF',
      rubber: '#2A313A',
      accent: '#2F6FD6',
      beacon: '#00E5FF',
      decalInk: '#1E2D3D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.range_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = targetHeight * S;
  const baseW = 0.66 * S;
  const skidW = 0.082 * S;
  const skidH = 0.066 * S;
  const skidD = 0.76 * S;
  const footH = 0.032 * S;
  const hingeY = footH + 0.145 * S;
  const hingeZ = -0.04 * S;
  const plateH = Math.min(0.68, (targetHeight - 0.38) * 0.62) * S;
  const plateW = plateH * 0.66;
  const plateThick = 0.028 * S;
  const plateCenterY = totalH - hingeY - plateH * 0.5 - 0.055 * S;
  const mastW = 0.072 * S;
  const mastD = 0.060 * S;
  const mastH = plateCenterY + plateH * 0.44;
  const rAxle = 0.018 * S;
  const rPaddle = 0.095 * S;
  const paddlePivotX = plateW * 0.5 + 0.095 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, totalH, baseW, skidW, skidH, skidD, footH, hingeY, hingeZ,
    plateH, plateW, plateThick, plateCenterY, mastW, mastD, mastH,
    rAxle, rPaddle, paddlePivotX, smoothness
  });

  const matBase = makeMat('mat_target_base', 'primary_surface', {
    color: pal.base,
    roughness: 0.58,
    metalness: 0.42,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matPlate = makeMat('mat_target_plate', 'secondary_trim', {
    color: pal.plate,
    roughness: 0.44,
    metalness: 0.34,
    hdrMetalness: 0.64,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_target_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_target_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_target_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.48,
    metalness: 0.12,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_target_glass', 'glass_clear', {
    color: '#A8DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_target_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.range_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_target_base) matByName.mat_target_base.color.set(p.base);
    if (matByName.mat_target_plate) matByName.mat_target_plate.color.set(p.plate);
    if (matByName.mat_target_hardware) matByName.mat_target_hardware.color.set(p.hardware);
    if (matByName.mat_target_rubber) matByName.mat_target_rubber.color.set(p.rubber);
    if (matByName.mat_target_accent) matByName.mat_target_accent.color.set(p.accent);
    if (matByName.mat_target_beacon) {
      matByName.mat_target_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_target_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_target_beacon, bHex, 1.45);
    }
  });

  // ---- Primary Base: Heavy H-Frame Armored Sled ----
  const baseGroup = markNamedPart(K.makeGroup('target_sled_base'));
  animGroup.add(baseGroup);

  const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.125 * S, 0.010 * S, 2, L.smoothness);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.012 * S, 2, L.smoothness, 0.94));
  const boltHeadGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const skidX = sx * (L.baseW * 0.5 - L.skidW * 0.5);
    const skid = makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matBase);
    skid.position.set(skidX, L.footH + L.skidH * 0.5 - 0.006 * S, 0);
    baseGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(skidX, L.footH * 0.5, sz * (L.skidD * 0.5 - 0.075 * S));
      baseGroup.add(foot);

      const stakeBolt = makeMesh(`base_stake_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltHeadGeo, matHardware);
      stakeBolt.position.set(skidX, L.footH + L.skidH - 0.002 * S, sz * (L.skidD * 0.5 - 0.075 * S));
      baseGroup.add(stakeBolt);
    }
  }
  footGeo.dispose();
  skidGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.skidW * 1.1, L.skidH * 0.88, 0.095 * S, 0.010 * S, 2, L.smoothness));
  const frontCross = makeMesh('base_crossbar_front', crossBarGeo, matBase);
  frontCross.position.set(0, L.footH + L.skidH * 0.44 - 0.004 * S, L.skidD * 0.34);
  baseGroup.add(frontCross);

  const rearCross = makeMesh('base_crossbar_rear', crossBarGeo, matBase);
  rearCross.position.set(0, L.footH + L.skidH * 0.44 - 0.004 * S, -L.skidD * 0.36);
  baseGroup.add(rearCross);
  crossBarGeo.dispose();

  // Center recessed actuator housing & ballast tray
  const housingGeo = makeRecessedPanel(0.30 * S, 0.092 * S, 0.34 * S, 0.032 * S, 0.052 * S, 0.010 * S, { upAxis: '+y' });
  const housingMesh = markNamedPart(makeMesh('actuator_housing', housingGeo, matBase));
  housingMesh.position.set(0, L.footH + 0.044 * S, -0.02 * S);
  baseGroup.add(housingMesh);
  housingGeo.dispose();

  // Front angled ricochet spall-deflector shield
  const deflectorPts = [
    [-0.08 * S, 0.0],
    [0.08 * S, 0.0],
    [0.06 * S, 0.028 * S],
    [-0.05 * S, 0.165 * S],
    [-0.082 * S, 0.155 * S]
  ];
  const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflectorPts, L.baseW * 0.72, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.008 * S,
    bevelSegments: 2
  }));
  const deflectorMesh = markNamedPart(makeMesh('spall_deflector', deflectorGeo, matBase));
  deflectorMesh.position.set(0, L.footH + 0.018 * S, L.skidD * 0.30);
  baseGroup.add(deflectorMesh);
  deflectorGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_target_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B931';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 10, h);
      ctx2d.lineTo(i - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(28, 18, w - 56, h - 36);
    ctx2d.strokeStyle = '#E8B931';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 22, w - 64, h - 44);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANGE LIVE // AR500', w * 0.5, h * 0.5, w - 84);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('base_hazard_stencil', frontCross, matHazardDecal, [0.34 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: baseGroup
  });

  // Rear rubberized knockdown bumper stop pad
  const stopCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.09 * S, 0.008 * S, 2, L.smoothness));
  const stopCradle = makeMesh('rear_bumper_cradle', stopCradleGeo, matHardware);
  stopCradle.position.set(0, L.footH + L.skidH + 0.008 * S, -L.skidD * 0.36);
  baseGroup.add(stopCradle);
  stopCradleGeo.dispose();

  const stopPadGeo = makeRoundedBox(0.15 * S, 0.034 * S, 0.072 * S, 0.010 * S, 2, L.smoothness);
  const stopPad = markNamedPart(makeMesh('rear_knockdown_bumper', stopPadGeo, matRubber));
  stopPad.position.set(0, L.footH + L.skidH + 0.034 * S, -L.skidD * 0.36);
  baseGroup.add(stopPad);
  stopPadGeo.dispose();

  // Twin heavy hinge clevis cheeks + horizontal axle pin + torsion spring coils
  const cheekPts = [
    [-0.075 * S, 0.0],
    [0.075 * S, 0.0],
    [0.052 * S, 0.125 * S],
    [0.0, 0.148 * S],
    [-0.052 * S, 0.125 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.022 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hinge_clevis_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBase);
    cheek.position.set(sx * 0.074 * S, L.footH + 0.038 * S, L.hingeZ);
    baseGroup.add(cheek);
  }
  cheekGeo.dispose();

  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, 0.205 * S, 12);
  const axleMesh = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matHardware));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  baseGroup.add(axleMesh);
  axleGeo.dispose();

  for (const sx of [-1, 1]) {
    const coilPts = [];
    const turns = 3.5;
    const steps = 28;
    const xStart = sx * 0.028 * S;
    const xEnd = sx * 0.060 * S;
    const rCoil = L.rAxle + 0.011 * S;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const ang = u * turns * Math.PI * 2;
      coilPts.push([
        xStart + (xEnd - xStart) * u,
        L.hingeY + Math.cos(ang) * rCoil,
        L.hingeZ + Math.sin(ang) * rCoil
      ]);
    }
    const springGeo = makeTaperedTube(coilPts, 0.0055 * S, { tubularSeg: 28, radialSeg: 6 });
    const springMesh = makeMesh(`torsion_spring_${sx > 0 ? 'l' : 'r'}`, springGeo, matHardware);
    baseGroup.add(springMesh);
    springGeo.dispose();
  }

  // Optional side armored spall-guard wings on the base when hasSidePaddles is active
  if (hasSidePaddles) {
    const wingPts = [
      [0.0, 0.0],
      [0.14 * S, 0.0],
      [0.10 * S, 0.095 * S],
      [0.0, 0.115 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.022 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`base_spall_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matAccent);
      wing.position.set(sx * (L.baseW * 0.5 - 0.01 * S), L.footH + 0.018 * S, L.skidD * 0.24);
      if (sx < 0) wing.rotation.y = Math.PI;
      baseGroup.add(wing);
    }
    wingGeo.dispose();
  }

  // ---- Articulated Spring-Loaded Target Mast & Silhouette (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_knockdown_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: knockdownRatio
  }));
  const targetOffset = makeOffsetGroup(leverPivot, 'target_knockdown_offset', {
    rot: [-knockdownRatio * 1.38, 0, 0]
  });

  // Hinge knuckle collar on mast base
  const knuckleGeo = new THREE.CylinderGeometry(L.rAxle * 1.65, L.rAxle * 1.65, 0.052 * S, 12);
  const knuckleMesh = makeMesh('mast_hinge_knuckle', knuckleGeo, matBase);
  knuckleMesh.rotation.z = Math.PI * 0.5;
  knuckleMesh.position.set(0, 0, 0);
  targetOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  // Main tubular steel riser mast
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.mastH, L.mastD, 0.010 * S, 2, L.smoothness));
  const mastMesh = markNamedPart(makeMesh('target_riser_mast', mastGeo, matBase));
  mastMesh.position.set(0, L.mastH * 0.5 + 0.006 * S, 0);
  targetOffset.add(mastMesh);
  mastGeo.dispose();

  // Lower mast shock-collar & gusset flange
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.026 * S, 0.068 * S, L.mastD + 0.024 * S, 0.008 * S, 2, L.smoothness));
  const collarMesh = makeMesh('mast_reinforce_collar', collarGeo, matAccent);
  collarMesh.position.set(0, 0.11 * S, 0);
  targetOffset.add(collarMesh);
  collarGeo.dispose();

  // Hero AR500 IPSC Humanoid Octagon Silhouette Plate
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const silhouettePts = [
    [-hw * 0.72, -hh],
    [hw * 0.72, -hh],
    [hw, -hh * 0.68],
    [hw, hh * 0.36],
    [hw * 0.42, hh * 0.60],
    [hw * 0.36, hh],
    [-hw * 0.36, hh],
    [-hw * 0.42, hh * 0.60],
    [-hw, hh * 0.36],
    [-hw, -hh * 0.68]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(silhouettePts, L.plateThick, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('ar500_silhouette_plate', plateGeo, matPlate));
  plateMesh.position.set(0, L.plateCenterY, L.mastD * 0.5 + L.plateThick * 0.5 + 0.012 * S);
  targetOffset.add(plateMesh);
  plateGeo.dispose();

  // Heavy carriage-bolt standoffs connecting plate to mast (perimeter-mounted so front decal stays 100% unobstructed)
  const plateBackZ = L.mastD * 0.5 + 0.012 * S;
  const plateFrontZ = plateBackZ + L.plateThick;
  const standoffGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.028 * S, 8);
  const boltDomeGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const [bi, bx, by] of [
    [1, 0, L.plateCenterY + hh * 0.78],
    [2, 0, L.plateCenterY - hh * 0.72]
  ]) {
    const so = makeMesh(`plate_standoff_${bi}`, standoffGeo, matHardware);
    so.rotation.x = Math.PI * 0.5;
    so.position.set(bx, by, plateBackZ - 0.006 * S);
    targetOffset.add(so);

    const dome = makeMesh(`plate_carriage_bolt_${bi}`, boltDomeGeo, matHardware);
    dome.position.set(bx, by, plateFrontZ + 0.002 * S);
    targetOffset.add(dome);
  }
  standoffGeo.dispose();
  boltDomeGeo.dispose();

  // Rear diagonal recoil brace struts (back_34 engineering polish)
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `plate_rear_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.022 * S, L.plateCenterY - hh * 0.85, -L.mastD * 0.35],
      [sx * hw * 0.55, L.plateCenterY + hh * 0.12, plateBackZ + 0.004 * S],
      [0.012 * S, 0.010 * S],
      matBase,
      { embed: 0.012 * S, parent: targetOffset }
    );
  }

  // Front 512x512 IPSC Scoring Zone & Impact Splatter Decal
  const matTargetDecal = makeCanvasDecal('mat_target_zone_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([14, 10]);
    ctx2d.strokeRect(w * 0.14, h * 0.08, w * 0.72, h * 0.82);
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(w * 0.28, h * 0.22, w * 0.44, h * 0.46);

    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, w * 0.12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.28);
    ctx2d.lineTo(w * 0.5, h * 0.62);
    ctx2d.moveTo(w * 0.34, h * 0.45);
    ctx2d.lineTo(w * 0.66, h * 0.45);
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    // Subtle metallic impact marks
    ctx2d.fillStyle = 'rgba(40, 48, 58, 0.55)';
    for (const [ix, iy, ir] of [[0.46, 0.41, 10], [0.55, 0.48, 12], [0.49, 0.52, 8], [0.62, 0.34, 9]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * ix, h * iy, ir, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A-ZONE', w * 0.5, h * 0.16, w * 0.64);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AR500 · 10MM', w * 0.5, h * 0.80, w * 0.68);
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('target_ipsc_zones', plateMesh, matTargetDecal, [L.plateW * 0.78, L.plateH * 0.62], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: targetOffset
  });

  // Top Hit-Indicator LED Beacon Module + Roll Cage
  const beaconBaseY = L.plateCenterY + hh + 0.018 * S;
  const beaconCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.088 * S, 0.010 * S, 2, L.smoothness));
  const beaconCollar = markNamedPart(makeMesh('hit_beacon_housing', beaconCollarGeo, matBase));
  beaconCollar.position.set(0, beaconBaseY, -0.004 * S);
  targetOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = new THREE.SphereGeometry(0.032 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const beaconCore = markNamedPart(makeMesh('hit_beacon_led', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, beaconBaseY + 0.018 * S, -0.004 * S);
  targetOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = new THREE.SphereGeometry(0.040 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const beaconGlass = makeMesh('hit_beacon_dome', beaconGlassGeo, matGlass, false);
  beaconGlass.position.set(0, beaconBaseY + 0.018 * S, -0.004 * S);
  targetOffset.add(beaconGlass);
  beaconGlassGeo.dispose();

  const guardPts = [
    [-0.056 * S, beaconBaseY + 0.008 * S, -0.004 * S],
    [-0.052 * S, beaconBaseY + 0.068 * S, -0.004 * S],
    [0.0, beaconBaseY + 0.078 * S, -0.004 * S],
    [0.052 * S, beaconBaseY + 0.068 * S, -0.004 * S],
    [0.056 * S, beaconBaseY + 0.008 * S, -0.004 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.007 * S, { tubularSeg: 14, radialSeg: 6 });
  const guardMesh = makeMesh('hit_beacon_rollbar', guardGeo, matHardware);
  targetOffset.add(guardMesh);
  guardGeo.dispose();

  // Rear Telemetry Sensor & Battery Pack (asymmetric whip antenna + back_34 readout)
  const packGeo = makeRecessedPanel(0.165 * S, 0.195 * S, 0.072 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' });
  const packMesh = markNamedPart(makeMesh('rear_telemetry_pack', packGeo, matBase));
  packMesh.position.set(0, L.plateCenterY - 0.04 * S, -L.mastD * 0.5 - 0.028 * S);
  targetOffset.add(packMesh);
  packGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_target_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4859';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 28, w - 48, 22);
    ctx2d.fillStyle = '#3FB950';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(24 + i * 32, 68, 22, 26);
    }
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIT-SENSE RF', w * 0.5, h - 34, w - 36);
  }, { width: 256, height: 160, roughness: 0.30, metalness: 0.10, transparent: false });
  mountSurfaceDecal('rear_telemetry_screen', packMesh, matRearDecal, [0.118 * S, 0.088 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.004 * S,
    parent: targetOffset
  });

  // Asymmetric left-side tactical RF stub antenna on rear telemetry pack
  const antPts = [
    [0.062 * S, L.plateCenterY + 0.045 * S, -L.mastD * 0.5 - 0.032 * S],
    [0.068 * S, L.plateCenterY + 0.165 * S, -L.mastD * 0.5 - 0.042 * S],
    [0.072 * S, L.plateCenterY + 0.255 * S, -L.mastD * 0.5 - 0.048 * S]
  ];
  const antGeo = makeTaperedTube(antPts, [0.009 * S, 0.006 * S, 0.004 * S], { tubularSeg: 10, radialSeg: 6 });
  const antMesh = markNamedPart(makeMesh('telemetry_rf_antenna', antGeo, matRubber));
  targetOffset.add(antMesh);
  antGeo.dispose();

  // ---- Conditional Structure Knob: Twin Hinged Side Bonus Paddles ----
  if (hasSidePaddles) {
    const armY = L.plateCenterY + 0.02 * S;
    const armZ = -0.012 * S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paddlePivotX * 2 + 0.02 * S, 0.042 * S, 0.038 * S, 0.007 * S, 2, L.smoothness));
    const barMesh = markNamedPart(makeMesh('paddle_crossbar', barGeo, matBase));
    barMesh.position.set(0, armY, armZ);
    targetOffset.add(barMesh);
    barGeo.dispose();

    const discPts = [];
    const discSegs = 16;
    for (let i = 0; i < discSegs; i++) {
      const a = (i / discSegs) * Math.PI * 2;
      discPts.push([Math.cos(a) * L.rPaddle, Math.sin(a) * L.rPaddle]);
    }
    const paddleDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.022 * S, 0.005 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const paddleHubGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.072 * S, 10);
    const paddleStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, L.smoothness));

    const matPaddleDecal = makeCanvasDecal('mat_paddle_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.accent;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F2F5F8';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#252B33';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.10 });

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const pPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, targetOffset, [sx * L.paddlePivotX, armY, armZ], {
        role: 'bonus_paddle_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: sx > 0 ? [0, 80] : [-80, 0] }
      }));

      const hub = makeMesh(`paddle_knuckle_${side}`, paddleHubGeo, matHardware);
      hub.position.set(0, 0, 0);
      pPivot.add(hub);

      const stem = makeMesh(`paddle_stem_${side}`, paddleStemGeo, matBase);
      stem.position.set(sx * 0.044 * S, 0, 0.012 * S);
      pPivot.add(stem);

      const disc = markNamedPart(makeMesh(`bonus_paddle_${side}`, paddleDiscGeo, matAccent));
      disc.position.set(sx * (0.072 * S + L.rPaddle * 0.78), 0, 0.024 * S);
      pPivot.add(disc);

      mountSurfaceDecal(`paddle_bullseye_${side}`, disc, matPaddleDecal, [L.rPaddle * 1.72, L.rPaddle * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: pPivot
      });
    }

    paddleDiscGeo.dispose();
    paddleHubGeo.dispose();
    paddleStemGeo.dispose();
  }

  boltHeadGeo.dispose();

  // ---- Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + 0.068 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', targetOffset, [0, beaconBaseY + 0.082 * S, -0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', targetOffset, [0, L.plateCenterY, plateFrontZ + 0.008 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plateMesh, {
    name: 'col_target_plate',
    type: 'box',
    parentNode: targetOffset,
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