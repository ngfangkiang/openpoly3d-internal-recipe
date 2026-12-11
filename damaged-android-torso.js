// Asset: damaged_android_torso | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'damaged_android_torso',
  name: 'Damaged Android Torso',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['scifi', 'cyberpunk', 'android', 'robot', 'debris', 'damaged', 'torso', 'salvage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Exposed chest reactor bay for salvaging power cores or data chips',
    top_stack: 'Severed neck collar mount for attaching a broken android head or beacon',
    slot_1: 'Blown-out right shoulder actuator socket for salvageable cybernetic arm or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titanium_white',
      options: ['titanium_white', 'industrial_yellow', 'stealth_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torsoWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.78,
      step: 0.04
    },
    hasExposedWiring: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Titanium Salvage Unit',
      values: { colorway: 'titanium_white', accentColor: '', torsoWidth: 0.64, hasExposedWiring: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Compact Frame',
      values: { colorway: 'stealth_carbon', accentColor: '', torsoWidth: 0.52, hasExposedWiring: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Husk',
      values: { colorway: 'industrial_yellow', accentColor: '', torsoWidth: 0.78, hasExposedWiring: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Active Core Wreckage',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', torsoWidth: 0.68, hasExposedWiring: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Breached Hazard Chassis',
      values: { colorway: 'industrial_yellow', accentColor: '#FF3B6B', torsoWidth: 0.72, hasExposedWiring: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'severed_android_head',
    'cybernetic_salvage_arm',
    'cracked_power_cell_crate',
    'sparking_conduit_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeCurvedPatch, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titanium_white', 'industrial_yellow', 'stealth_carbon'], 'titanium_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torsoWidth = clamp(options.torsoWidth, 0.52, 0.78, 0.64);
  const hasExposedWiring = options.hasExposedWiring !== undefined ? Boolean(options.hasExposedWiring) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, torsoWidth, hasExposedWiring, openAmount, nightMode, scale: scaleVal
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
    titanium_white:    { armor: '#DCE3EC', chassis: '#323842', steel: '#A8B5C4', copper: '#D48A42', cable: '#4A5568', hazard: '#E8A838', core: '#00E5FF' },
    industrial_yellow: { armor: '#E2AE36', chassis: '#2D3138', steel: '#95A2B2', copper: '#C97A34', cable: '#3D444F', hazard: '#D9483B', core: '#FF9E2C' },
    stealth_carbon:    { armor: '#434B57', chassis: '#232830', steel: '#8B98A8', copper: '#C98544', cable: '#56343E', hazard: '#FF3B6B', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.titanium_white;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const waistH = 0.068 * S;
  const rWaist = torsoWidth * 0.32 * S;
  const abdomenH = 0.24 * S;
  const abdomenW = torsoWidth * 0.56 * S;
  const abdomenD = 0.26 * S;
  const chestW = torsoWidth * S;
  const chestH = 0.44 * S;
  const chestD = 0.34 * S;
  const chestY = waistH + abdomenH + chestH * 0.5 - 0.02 * S;
  const shoulderY = waistH + abdomenH + chestH * 0.72;
  const neckBaseY = waistH + abdomenH + chestH - 0.01 * S;
  const rNeck = 0.105 * S;
  const hatchW = chestW * 0.62;
  const hatchH = chestH * 0.64;
  const hatchD = 0.032 * S;
  const hatchHingeX = -hatchW * 0.5;
  const hatchHingeY = chestY + 0.01 * S;
  const hatchHingeZ = chestD * 0.5 + 0.008 * S;
  const rCore = 0.068 * S;
  const rShoulder = 0.115 * S;

  const L = strictLayout({
    S, waistH, rWaist, abdomenH, abdomenW, abdomenD,
    chestW, chestH, chestD, chestY, shoulderY, neckBaseY, rNeck,
    hatchW, hatchH, hatchD, hatchHingeX, hatchHingeY, hatchHingeZ,
    rCore, rShoulder
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
    color: pal.armor,
    roughness: 0.42,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: weatherMode
  });
  const matChassis = makeMat('mat_chassis_dark', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.84,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber',
    weathering: weatherMode
  });
  const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    weathering: weatherMode
  });
  const matCopper = makeMat('mat_metal_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_cable_jacket', 'cloth_accent', {
    color: pal.cable,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'carbon_weave'
  });
  const matHazard = makeMat('mat_hazard_trim', 'cloth_accent', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.10
  });
  const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
    color: '#9BE4FF',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_core_glow', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titanium_white;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.armor);
    if (matByName.mat_chassis_dark) matByName.mat_chassis_dark.color.set(p.chassis);
    if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
    if (matByName.mat_metal_copper) matByName.mat_metal_copper.color.set(p.copper);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.cable);
    if (matByName.mat_hazard_trim) matByName.mat_hazard_trim.color.set(p.hazard);
    if (matByName.mat_core_glow) {
      matByName.mat_core_glow.color.set(cHex);
      setDayEmissive(matByName.mat_core_glow, cHex, 0.26);
      setNightEmissive(matByName.mat_core_glow, cHex, 1.45);
    }
  });

  // 1. Severed Waist Fracture Collar & Grounded Plinth Base
  const waistProfile = [
    [0, 0],
    [L.rWaist * 1.12, 0],
    [L.rWaist * 1.15, L.waistH * 0.28],
    [L.rWaist * 1.02, L.waistH * 0.65],
    [L.rWaist * 0.94, L.waistH],
    [0, L.waistH]
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile(waistProfile, 16));
  const waistMesh = markNamedPart(makeMesh('waist_fracture_collar', waistGeo, matChassis));
  waistMesh.position.set(0, 0, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const waistRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.abdomenW * 1.16, L.waistH * 0.56, L.abdomenD * 1.18, 0.014 * S, 2, smoothVal));
  const waistRing = makeMesh('waist_clamp_flange', waistRingGeo, matSteel);
  waistRing.position.set(0, L.waistH * 0.48, 0);
  animGroup.add(waistRing);
  waistRingGeo.dispose();

  // 2. Mechanical Abdomen Column + Ribbed Hydraulic Bands + Twin Front Pistons
  const abdomenGeo = makeRoundedBox(L.abdomenW, L.abdomenH, L.abdomenD, 0.024 * S, { segments: 2, smoothness: smoothVal, taper: 1.10 });
  const abdomenMesh = markNamedPart(makeMesh('abdomen_core', abdomenGeo, matChassis));
  abdomenMesh.position.set(0, L.waistH + L.abdomenH * 0.48, -0.01 * S);
  animGroup.add(abdomenMesh);
  abdomenGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const frac = 0.24 + i * 0.26;
    const ribW = L.abdomenW * (0.98 + i * 0.08);
    const ribD = L.abdomenD * (1.02 + i * 0.05);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.036 * S, ribD, 0.012 * S, 2, smoothVal));
    const ribMesh = makeMesh(`abdomen_rib_${i + 1}`, ribGeo, i === 1 ? matArmor : matSteel);
    ribMesh.position.set(0, L.waistH + L.abdomenH * frac, 0.004 * S);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  for (const sx of [-1, 1]) {
    const pBot = [sx * (L.abdomenW * 0.44), L.waistH * 0.72, L.abdomenD * 0.46];
    const pTop = [sx * (L.chestW * 0.30), L.chestY - L.chestH * 0.42, L.chestD * 0.34];
    makeStrutBetween(`abdomen_piston_${sx > 0 ? 'l' : 'r'}`, pBot, pTop, [0.018 * S, 0.014 * S], matSteel, {
      embed: 0.018 * S,
      radialSeg: 10,
      parent: animGroup
    });
  }

  // 3. Primary Hollow Chest Chassis (Recessed Reactor Bay — Zero Z-Fighting)
  const chestGeo = makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.056 * S, L.chestD * 0.56, 0.024 * S, { upAxis: '+z' });
  const chestMesh = markNamedPart(makeMesh('chest_chassis', chestGeo, matArmor));
  chestMesh.position.set(0, L.chestY, 0);
  animGroup.add(chestMesh);
  chestGeo.dispose();

  // Upper Shoulder Yoke & Clavicle Armor Plates
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 1.04, 0.105 * S, L.chestD * 0.96, 0.026 * S, { segments: 2, smoothness: smoothVal, taper: 0.90 }));
  const yokeMesh = markNamedPart(makeMesh('shoulder_yoke', yokeGeo, matArmor));
  yokeMesh.position.set(0, L.chestY + L.chestH * 0.46, -0.008 * S);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const clavGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.28, 0.044 * S, L.chestD * 0.52, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const clav = makeMesh(`clavicle_plate_${sx > 0 ? 'l' : 'r'}`, clavGeo, matSteel);
    clav.position.set(sx * (L.chestW * 0.27), L.chestY + L.chestH * 0.54, 0.03 * S);
    clav.rotation.z = -sx * 0.14;
    animGroup.add(clav);

    const tieRing = makeMesh(`shoulder_eyebolt_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14), matCopper);
    tieRing.position.set(sx * (L.chestW * 0.34), L.chestY + L.chestH * 0.58, -0.04 * S);
    tieRing.rotation.y = sx * 0.35;
    animGroup.add(tieRing);
  }
  clavGeo.dispose();

  // Side Rib Armor Fins
  const sideFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.chestH * 0.62, L.chestD * 0.72, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`chest_side_plate_${sx > 0 ? 'l' : 'r'}`, sideFinGeo, matChassis);
    fin.position.set(sx * (L.chestW * 0.5 + 0.008 * S), L.chestY - 0.02 * S, -0.01 * S);
    animGroup.add(fin);
  }
  sideFinGeo.dispose();

  // 4. Severed Neck Collar Ring + Exposed Cervical Spine & Wire Stubs
  const neckProfile = [
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck * 1.14, 0.048 * S],
    [L.rNeck * 0.96, 0.072 * S],
    [L.rNeck * 0.74, 0.072 * S],
    [L.rNeck * 0.68, 0.022 * S],
    [0, 0.022 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile(neckProfile, 16));
  const neckMesh = markNamedPart(makeMesh('severed_neck_collar', neckGeo, matSteel));
  neckMesh.position.set(0, L.neckBaseY, -0.01 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const spinePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.048 * S, 0.010 * S, 1, 2.8));
  const spinePost = makeMesh('neck_cervical_stump', spinePostGeo, matChassis);
  spinePost.position.set(0.006 * S, L.neckBaseY + 0.056 * S, -0.024 * S);
  spinePost.rotation.set(0.14, 0.08, -0.18);
  animGroup.add(spinePost);
  spinePostGeo.dispose();

  const neckWireDefs = [
    { pts: [[0.03 * S, L.neckBaseY + 0.02 * S, 0.015 * S], [0.055 * S, L.neckBaseY + 0.09 * S, 0.032 * S], [0.072 * S, L.neckBaseY + 0.13 * S, 0.018 * S]], mat: matCopper },
    { pts: [[-0.028 * S, L.neckBaseY + 0.02 * S, 0.022 * S], [-0.046 * S, L.neckBaseY + 0.082 * S, 0.052 * S], [-0.036 * S, L.neckBaseY + 0.115 * S, 0.078 * S]], mat: matHazard },
    { pts: [[0.004 * S, L.neckBaseY + 0.02 * S, 0.034 * S], [0.012 * S, L.neckBaseY + 0.075 * S, 0.058 * S], [0.024 * S, L.neckBaseY + 0.098 * S, 0.066 * S]], mat: matCore }
  ];
  for (let i = 0; i < neckWireDefs.length; i++) {
    const wGeo = makeTaperedTube(neckWireDefs[i].pts, [0.010 * S, 0.008 * S, 0.005 * S], 10, 6);
    const wMesh = makeMesh(`neck_wire_stub_${i + 1}`, wGeo, neckWireDefs[i].mat, false);
    animGroup.add(wMesh);
    wGeo.dispose();
  }

  // 5. Interior Reactor Cavity Details & Core Pivot (Energy Core Contract)
  const bayBackZ = L.chestD * 0.5 - L.chestD * 0.56 + 0.018 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `reactor_busbar_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.chestW * 0.22), L.chestY - L.chestH * 0.26, bayBackZ + 0.022 * S],
      [sx * (L.chestW * 0.22), L.chestY + L.chestH * 0.26, bayBackZ + 0.022 * S],
      [0.013 * S, 0.013 * S],
      matCopper,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chestY + 0.01 * S, bayBackZ + 0.075 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));

  const coreRing = makeMesh('reactor_containment_ring', new THREE.TorusGeometry(L.rCore * 1.38, 0.016 * S, 8, 18), matSteel);
  corePivot.add(coreRing);

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreGem = markNamedPart(makeMesh('reactor_energy_core', coreGemGeo, matCore, false));
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rCore * 1.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const lensMesh = makeMesh('reactor_glass_dome', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, 0.01 * S);
  corePivot.add(lensMesh);
  lensGeo.dispose();

  // 6. Hinged Front Chest Access Hatch (door_l_pivot on -X edge, swings outward +Z via -Y)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hatchHingeX, L.hatchHingeY, L.hatchHingeZ], {
    role: 'chest_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.42, 0] });

  const hatchPts = [
    [0, L.hatchH * 0.5],
    [L.hatchW * 0.86, L.hatchH * 0.5],
    [L.hatchW, L.hatchH * 0.26],
    [L.hatchW, -L.hatchH * 0.34],
    [L.hatchW * 0.78, -L.hatchH * 0.5],
    [0, -L.hatchH * 0.5]
  ];
  const hatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchPts, L.hatchD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const hatchMesh = markNamedPart(makeMesh('chest_access_hatch', hatchGeo, matArmor));
  hatchMesh.position.set(0, 0, L.hatchD * 0.5);
  doorLOffset.add(hatchMesh);
  hatchGeo.dispose();

  // Hinge Knuckles Bridging Door to Chest Rim
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.046 * S, 8);
  for (const sy of [-1, 1]) {
    const knuckle = makeMesh(`hatch_hinge_knuckle_${sy > 0 ? 'top' : 'bot'}`, knuckleGeo, matSteel);
    knuckle.position.set(0, sy * (L.hatchH * 0.28), 0);
    doorLOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // High-Contrast Manual Release Handle & Diagnostic Status Strip
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const handleMesh = markNamedPart(makeMesh('hatch_release_handle', handleGeo, matHazard));
  handleMesh.position.set(L.hatchW * 0.84, -0.02 * S, L.hatchD + 0.010 * S);
  doorLOffset.add(handleMesh);
  handleGeo.dispose();

  const ledGeo = makeRoundedBox(0.075 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const ledMesh = makeMesh('hatch_status_led', ledGeo, matCore, false);
  ledMesh.position.set(L.hatchW * 0.36, L.hatchH * 0.34, L.hatchD + 0.004 * S);
  doorLOffset.add(ledMesh);
  ledGeo.dispose();

  // Crisp 512px Chest Stencil Decal (Explicit maxWidth on fillText)
  const matChestDecal = makeCanvasDecal('mat_chest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 34, 42, 0.88)';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    // Top caution hazard stripe
    ctx2d.fillStyle = '#E8A838';
    for (let sx = 28; sx < w - 44; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 28);
      ctx2d.lineTo(sx + 22, 28);
      ctx2d.lineTo(sx + 8, 56);
      ctx2d.lineTo(sx - 14, 56);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('UNIT-09', 40, 128, w - 80);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CORE BAY // DMG', 40, 174, w - 80);
    // Cracked diagonal damage slash
    ctx2d.strokeStyle = '#181C22';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, 22);
    ctx2d.lineTo(w * 0.58, 118);
    ctx2d.lineTo(w * 0.64, 185);
    ctx2d.stroke();
  }, { width: 512, height: 224, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('chest_hatch_stencil', hatchMesh, matChestDecal, [L.hatchW * 0.68, L.hatchH * 0.44], {
    face: '+z',
    offsetUV: [-0.025 * S, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 7. Hero Asymmetry — Left Intact/Sheared Shoulder (+X) vs Right Blown-Out Socket (-X)
  // Left Shoulder (+X): Ball Joint + Cracked Pauldron + Sheared Upper Arm Stump
  const shoulderBallGeo = new THREE.SphereGeometry(L.rShoulder * 0.78, 12, 10);
  const shoulderBallL = makeMesh('shoulder_joint_l', shoulderBallGeo, matChassis);
  shoulderBallL.position.set(L.chestW * 0.5 + 0.045 * S, L.shoulderY - 0.03 * S, 0);
  animGroup.add(shoulderBallL);
  shoulderBallGeo.dispose();

  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.24 * S, 0.028 * S, 1.8, 1.4, { segX: 10, segY: 8, oval: 0.35 }));
  const pauldronL = markNamedPart(makeMesh('shoulder_pauldron_l', pauldronGeo, matArmor));
  pauldronL.position.set(L.chestW * 0.5 + 0.105 * S, L.shoulderY + 0.025 * S, 0);
  pauldronL.rotation.set(0.08, Math.PI * 0.5, -0.32);
  animGroup.add(pauldronL);
  pauldronGeo.dispose();

  const armStumpGeo = makeRoundedBox(0.115 * S, 0.21 * S, 0.115 * S, 0.024 * S, { segments: 2, smoothness: smoothVal, taper: 0.86 });
  const armStumpL = markNamedPart(makeMesh('sheared_arm_stump_l', armStumpGeo, matSteel));
  armStumpL.position.set(L.chestW * 0.5 + 0.095 * S, L.shoulderY - 0.155 * S, 0.01 * S);
  armStumpL.rotation.set(0.12, 0, 0.22);
  animGroup.add(armStumpL);
  armStumpGeo.dispose();

  for (const [ri, rx, rz] of [[1, -0.022, 0.018], [2, 0.024, -0.016]]) {
    makeStrutBetween(
      `arm_stump_rebar_${ri}`,
      [L.chestW * 0.5 + (0.115 + rx) * S, L.shoulderY - 0.23 * S, (0.02 + rz) * S],
      [L.chestW * 0.5 + (0.135 + rx * 1.4) * S, L.shoulderY - 0.31 * S, (0.035 + rz * 1.3) * S],
      [0.009 * S, 0.007 * S],
      matCopper,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Right Shoulder (-X): Blown-Out Rotary Actuator Socket + Radial Pistons
  const socketProfile = [
    [0, 0],
    [L.rShoulder * 1.02, 0],
    [L.rShoulder * 1.02, 0.048 * S],
    [L.rShoulder * 0.72, 0.052 * S],
    [L.rShoulder * 0.68, 0.018 * S],
    [0, 0.018 * S]
  ];
  const socketRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(socketProfile, 16));
  const socketRingR = markNamedPart(makeMesh('blown_shoulder_socket_r', socketRingGeo, matSteel));
  socketRingR.rotation.z = Math.PI * 0.5;
  socketRingR.position.set(-L.chestW * 0.5 - 0.004 * S, L.shoulderY - 0.03 * S, 0);
  animGroup.add(socketRingR);
  socketRingGeo.dispose();

  const innerHubGeo = new THREE.CylinderGeometry(L.rShoulder * 0.42, L.rShoulder * 0.46, 0.042 * S, 10);
  const innerHubR = makeMesh('shoulder_actuator_hub_r', innerHubGeo, matChassis);
  innerHubR.rotation.z = Math.PI * 0.5;
  innerHubR.position.set(-L.chestW * 0.5 - 0.026 * S, L.shoulderY - 0.03 * S, 0);
  animGroup.add(innerHubR);
  innerHubGeo.dispose();

  // 8. Back-3/4 Polish: Segmented Spine, Recessed Heat-Sink Vents & Dorsal Battery Pack
  for (let i = 0; i < 5; i++) {
    const vy = L.waistH + 0.07 * S + i * 0.125 * S;
    const vw = (0.095 + (i > 2 ? 0.022 : 0)) * S;
    const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(vw, 0.078 * S, 0.068 * S, 0.014 * S, 2, smoothVal));
    const vert = makeMesh(`back_spine_seg_${i + 1}`, vertGeo, i % 2 === 0 ? matSteel : matChassis);
    vert.position.set(0, vy, -L.chestD * 0.5 - 0.018 * S);
    animGroup.add(vert);
    vertGeo.dispose();
  }

  const ventGeo = makeRecessedPanel(0.14 * S, 0.16 * S, 0.042 * S, 0.020 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`back_heatsink_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matChassis);
    vent.position.set(sx * (L.chestW * 0.28), L.chestY - 0.04 * S, -L.chestD * 0.5 - 0.010 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Asymmetric Dorsal Battery Pack on Back-Left (+X, -Z)
  const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.24 * S, 0.11 * S, 0.018 * S, 2, smoothVal));
  const dorsalPack = markNamedPart(makeMesh('dorsal_battery_pack', packGeo, matArmor));
  dorsalPack.position.set(L.chestW * 0.22, L.chestY + 0.08 * S, -L.chestD * 0.5 - 0.052 * S);
  dorsalPack.rotation.z = -0.06;
  animGroup.add(dorsalPack);
  packGeo.dispose();

  const packLedGeo = makeRoundedBox(0.018 * S, 0.09 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const packLed = makeMesh('dorsal_pack_led', packLedGeo, matCore, false);
  packLed.position.set(L.chestW * 0.29, L.chestY + 0.08 * S, -L.chestD * 0.5 - 0.106 * S);
  packLed.rotation.z = -0.06;
  animGroup.add(packLed);
  packLedGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D48A42';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HV CELL', w * 0.5, 96, w - 56);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('480V DC', w * 0.5, 152, w - 56);
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('dorsal_pack_badge', dorsalPack, matBackDecal, [0.12 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [-0.015 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Structure Knob: Exposed Dangling Cables, Waist Hoses & Floor Debris Shards
  if (hasExposedWiring) {
    const rCable = 0.014 * S;
    const shoulderX = -L.chestW * 0.5 - 0.03 * S;
    const shoulderCableDefs = [
      {
        pts: [
          [shoulderX, L.shoulderY - 0.02 * S, 0.02 * S],
          [shoulderX - 0.12 * S, L.shoulderY - 0.16 * S, 0.06 * S],
          [shoulderX - 0.18 * S, L.shoulderY * 0.36, 0.11 * S],
          [shoulderX - 0.24 * S, 0.022 * S, 0.18 * S]
        ],
        mat: matCable
      },
      {
        pts: [
          [shoulderX, L.shoulderY - 0.05 * S, -0.02 * S],
          [shoulderX - 0.10 * S, L.shoulderY - 0.22 * S, -0.05 * S],
          [shoulderX - 0.15 * S, L.shoulderY * 0.30, -0.09 * S],
          [shoulderX - 0.22 * S, 0.020 * S, -0.14 * S]
        ],
        mat: matHazard
      },
      {
        pts: [
          [shoulderX, L.shoulderY - 0.04 * S, 0.0],
          [shoulderX - 0.09 * S, L.shoulderY - 0.19 * S, 0.01 * S],
          [shoulderX - 0.13 * S, L.shoulderY * 0.44, 0.03 * S]
        ],
        mat: matCopper
      }
    ];
    for (let i = 0; i < shoulderCableDefs.length; i++) {
      const cGeo = makeTaperedTube(shoulderCableDefs[i].pts, [rCable * 1.1, rCable, rCable * 0.85, rCable * 0.7], 16, 7);
      const cMesh = makeMesh(`severed_shoulder_cable_${i + 1}`, cGeo, shoulderCableDefs[i].mat);
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    // Torn Waist Hydraulic Hoses Resting on Floor (y >= 0.018 * S)
    const waistCableDefs = [
      {
        pts: [
          [L.rWaist * 0.82, L.waistH * 0.65, L.rWaist * 0.45],
          [L.rWaist * 1.35, L.waistH * 0.50, L.rWaist * 0.95],
          [L.rWaist * 1.75, 0.018 * S, L.rWaist * 1.18]
        ],
        mat: matCable
      },
      {
        pts: [
          [-L.rWaist * 0.78, L.waistH * 0.65, L.rWaist * 0.55],
          [-L.rWaist * 1.28, L.waistH * 0.45, L.rWaist * 1.05],
          [-L.rWaist * 1.62, 0.018 * S, L.rWaist * 1.28]
        ],
        mat: matCopper
      }
    ];
    for (let i = 0; i < waistCableDefs.length; i++) {
      const hGeo = makeTaperedTube(waistCableDefs[i].pts, [0.015 * S, 0.013 * S, 0.011 * S], 12, 7);
      const hMesh = makeMesh(`waist_conduit_hose_${i + 1}`, hGeo, waistCableDefs[i].mat);
      animGroup.add(hMesh);
      hGeo.dispose();
    }

    // Grounded Floor Debris Shards (Flat on y = 0, spaced cleanly outside waist collar)
    const shard1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, -0.05 * S], [0.09 * S, -0.03 * S], [0.06 * S, 0.06 * S], [-0.05 * S, 0.07 * S]],
      0.020 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const shard1 = markNamedPart(makeMesh('floor_armor_shard_1', shard1Geo, matArmor));
    shard1.position.set(L.rWaist + 0.15 * S, 0.010 * S, 0.14 * S);
    shard1.rotation.y = 0.45 + (rand() - 0.5) * 0.12;
    animGroup.add(shard1);
    shard1Geo.dispose();

    const shard2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.06 * S, -0.04 * S], [0.07 * S, -0.05 * S], [0.05 * S, 0.05 * S], [-0.04 * S, 0.04 * S]],
      0.018 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const shard2 = makeMesh('floor_armor_shard_2', shard2Geo, matSteel);
    shard2.position.set(-(L.rWaist + 0.14 * S), 0.009 * S, 0.19 * S);
    shard2.rotation.y = -0.62 + (rand() - 0.5) * 0.12;
    animGroup.add(shard2);
    shard2Geo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chestY + 0.01 * S, bayBackZ + 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.neckBaseY + 0.072 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.chestW * 0.5 - 0.052 * S, L.shoulderY - 0.03 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([waistMesh, abdomenMesh, chestMesh, yokeMesh, dorsalPack], {
    name: 'col_android_torso_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hatchMesh, {
    name: 'col_chest_hatch',
    type: 'box',
    parentNode: doorLOffset,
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