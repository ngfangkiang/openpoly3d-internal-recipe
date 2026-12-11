// Asset: damaged_android_torso | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow recessed chest reactor bay + hinged armored access hatch (door_l_pivot) + core_pivot + asymmetric severed shoulder & wiring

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
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'salvage_source', 'customizable_colorway'],
  sceneTags: ['scifi', 'android', 'robot', 'torso', 'damaged', 'debris', 'salvage', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest reactor bay for salvageable power core or diagnostic module',
    top_stack: 'Severed neck collar mount for placing a detached android head or beacon',
    slot_1: 'Damaged left shoulder socket for mounting a salvaged limb or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_ceramic',
      options: ['industrial_ceramic', 'tactical_slate', 'rescue_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    torsoWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.48,
      max: 0.72,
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
      label: 'Ceramic Salvage Unit',
      values: { colorway: 'industrial_ceramic', accentColor: '', torsoWidth: 0.58, hasExposedWiring: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Slate Chassis',
      values: { colorway: 'tactical_slate', accentColor: '', torsoWidth: 0.48, hasExposedWiring: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rescue Hulk',
      values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', torsoWidth: 0.72, hasExposedWiring: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Core Leak (Night)',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', torsoWidth: 0.62, hasExposedWiring: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stripped Amber Frame',
      values: { colorway: 'rescue_amber', accentColor: '#FF3B6B', torsoWidth: 0.64, hasExposedWiring: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'severed_android_head',
    'salvage_power_cell',
    'cybernetic_arm_scrap',
    'industrial_diagnostic_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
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

  const colorway = pick(options.colorway, ['industrial_ceramic', 'tactical_slate', 'rescue_amber'], 'industrial_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const torsoWidth = clamp(options.torsoWidth, 0.48, 0.72, 0.58);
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
    industrial_ceramic: { armor: '#D6DCE2', chassis: '#3A424D', hardware: '#A8B4C0', brass: '#D4A24C', rubber: '#262B32', core: '#00E5FF', stripe: '#F2B83B' },
    tactical_slate:     { armor: '#4C5563', chassis: '#292E36', hardware: '#8F9AA8', brass: '#C49142', rubber: '#1F2329', core: '#00E5FF', stripe: '#E07A2F' },
    rescue_amber:       { armor: '#DF8A2B', chassis: '#373C44', hardware: '#B5C0CC', brass: '#D9A74A', rubber: '#24282E', core: '#FF3B6B', stripe: '#F4F6F8' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_ceramic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const waistH = 0.085 * S;
  const spineH = 0.165 * S;
  const chestW = torsoWidth * S;
  const chestH = 0.44 * S;
  const chestD = 0.34 * S;
  const chestBotY = waistH + spineH;
  const chestCenterY = chestBotY + chestH * 0.5;
  const chestTopY = chestBotY + chestH;
  const chestFrontZ = chestD * 0.5;
  const chestBackZ = -chestD * 0.5;
  const rWaist = chestW * 0.33;
  const rNeck = 0.088 * S;
  const rShoulder = 0.095 * S;
  const rCore = 0.068 * S;
  const hatchW = chestW * 0.58;
  const hatchH = chestH * 0.62;
  const hatchD = 0.028 * S;
  const neckTopY = chestTopY + 0.115 * S;
  const shoulderY = chestTopY - 0.105 * S;

  const L = strictLayout({
    S, waistH, spineH, chestW, chestH, chestD,
    chestBotY, chestCenterY, chestTopY, chestFrontZ, chestBackZ,
    rWaist, rNeck, rShoulder, rCore,
    hatchW, hatchH, hatchD, neckTopY, shoulderY,
    hasExposedWiring
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matArmor = makeMat('mat_android_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_android_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.64, metalness: 0.32,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_android_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_android_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_android_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCore = makeMat('mat_android_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_ceramic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_android_armor) matByName.mat_android_armor.color.set(p.armor);
    if (matByName.mat_android_chassis) matByName.mat_android_chassis.color.set(p.chassis);
    if (matByName.mat_android_hardware) matByName.mat_android_hardware.color.set(p.hardware);
    if (matByName.mat_android_brass) matByName.mat_android_brass.color.set(p.brass);
    if (matByName.mat_android_rubber) matByName.mat_android_rubber.color.set(p.rubber);
    if (matByName.mat_android_core) {
      matByName.mat_android_core.color.set(cHex);
      setDayEmissive(matByName.mat_android_core, cHex, 0.28);
      setNightEmissive(matByName.mat_android_core, cHex, 1.45);
    }
  });

  // 1. Severed Waist Gimbal Base & Articulated Spine Column
  const waistBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rWaist * 1.12, 0],
    [L.rWaist * 1.16, L.waistH * 0.28],
    [L.rWaist * 1.04, L.waistH * 0.72],
    [L.rWaist * 0.94, L.waistH],
    [0, L.waistH]
  ], 16, [1.08, 1.0, 0.82]);
  const waistBase = markNamedPart(makeMesh('waist_gimbal_base', waistBaseGeo, matChassis));
  waistBase.position.set(0, 0, 0);
  animGroup.add(waistBase);
  waistBaseGeo.dispose();

  const waistRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWaist * 2.15, 0.032 * S, L.rWaist * 1.48, 0.008 * S, 1, smoothVal));
  const waistRim = makeMesh('waist_flange_ring', waistRimGeo, matHardware);
  waistRim.position.set(0, L.waistH * 0.45, 0);
  animGroup.add(waistRim);
  waistRimGeo.dispose();

  const spineColGeo = makeLatheProfile([
    [0, 0],
    [L.rWaist * 0.56, 0],
    [L.rWaist * 0.62, L.spineH * 0.25],
    [L.rWaist * 0.50, L.spineH * 0.50],
    [L.rWaist * 0.64, L.spineH * 0.76],
    [L.rWaist * 0.58, L.spineH + 0.025 * S],
    [0, L.spineH + 0.025 * S]
  ], 14, [1.0, 1.0, 0.92]);
  const spineCol = markNamedPart(makeMesh('abdomen_spine_column', spineColGeo, matChassis));
  spineCol.position.set(0, L.waistH - 0.012 * S, -0.015 * S);
  animGroup.add(spineCol);
  spineColGeo.dispose();

  const discGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWaist * 1.28, 0.030 * S, L.rWaist * 0.98, 0.008 * S, 1, smoothVal));
  for (let i = 0; i < 3; i++) {
    const disc = makeMesh(`abdomen_rib_plate_${i + 1}`, discGeo, i === 1 ? matArmor : matRubber);
    disc.position.set(0, L.waistH + (0.035 + i * 0.048) * S, 0.018 * S);
    disc.rotation.x = 0.06;
    animGroup.add(disc);
  }
  discGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `abdomen_piston_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.rWaist * 0.88, L.waistH * 0.75, 0.035 * S],
      [sx * L.chestW * 0.34, L.chestBotY + 0.04 * S, 0.020 * S],
      [0.018 * S, 0.014 * S],
      matHardware,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `abdomen_rear_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.rWaist * 0.72, L.waistH * 0.78, -0.065 * S],
      [sx * L.chestW * 0.28, L.chestBotY + 0.04 * S, -0.085 * S],
      [0.016 * S, 0.016 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Hollow Armored Chest Housing (True +Z Recessed Reactor Bay)
  const chestHousingGeo = makeRecessedPanel(
    L.chestW, L.chestH, L.chestD,
    0.062 * S, L.chestD * 0.62, 0.018 * S,
    { upAxis: '+z' }
  );
  const chestHousing = markNamedPart(makeMesh('torso_chest_housing', chestHousingGeo, matArmor));
  chestHousing.position.set(0, L.chestCenterY, 0);
  animGroup.add(chestHousing);
  chestHousingGeo.dispose();

  // Sculpted Upper Pectoral Collar & Flank Armor Plates
  const collarArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.94, 0.088 * S, L.chestD * 0.92, 0.018 * S, 2, smoothVal, 0.94));
  const collarArch = markNamedPart(makeMesh('chest_clavicle_cowl', collarArchGeo, matArmor));
  collarArch.position.set(0, L.chestTopY + 0.020 * S, -0.008 * S);
  animGroup.add(collarArch);
  collarArchGeo.dispose();

  const flankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.chestD * 0.38, -L.chestH * 0.40],
    [L.chestD * 0.34, -L.chestH * 0.34],
    [L.chestD * 0.42, L.chestH * 0.32],
    [-L.chestD * 0.32, L.chestH * 0.42]
  ], 0.036 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const flank = makeMesh(`torso_flank_plate_${sx > 0 ? 'l' : 'r'}`, flankGeo, matChassis);
    flank.position.set(sx * (L.chestW * 0.5 + 0.008 * S), L.chestCenterY - 0.012 * S, 0);
    animGroup.add(flank);
  }
  flankGeo.dispose();

  // 3. Back-3/4 Polish: Dorsal Spine Carapace, Recessed Cooling Vents & Rear Stencil
  const dorsalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.66, L.chestH * 0.86, 0.068 * S, 0.016 * S, 2, smoothVal, 1.08));
  const dorsalMesh = markNamedPart(makeMesh('dorsal_spine_carapace', dorsalGeo, matArmor));
  dorsalMesh.position.set(0, L.chestCenterY + 0.01 * S, L.chestBackZ - 0.022 * S);
  animGroup.add(dorsalMesh);
  dorsalGeo.dispose();

  const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, -0.028 * S],
    [0.048 * S, -0.028 * S],
    [0.032 * S, 0.032 * S],
    [-0.032 * S, 0.032 * S]
  ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (let i = 0; i < 3; i++) {
    const fin = makeMesh(`dorsal_vertebra_${i + 1}`, spineFinGeo, matHardware);
    fin.position.set(0, L.chestBotY + (0.11 + i * 0.11) * S, L.chestBackZ - 0.056 * S);
    animGroup.add(fin);
  }
  spineFinGeo.dispose();

  const ventGeo = makeRecessedPanel(0.11 * S, 0.18 * S, 0.036 * S, 0.016 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`dorsal_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matChassis);
    vent.position.set(sx * L.chestW * 0.24, L.chestCenterY + 0.04 * S, L.chestBackZ - 0.046 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_android_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-IV // CORE-B4', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('dorsal_serial_stencil', dorsalMesh, matRearDecal, [L.chestW * 0.36, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -L.chestH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Severed Neck Collar & Exposed Optic Pins
  const neckCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.32, 0],
    [L.rNeck * 1.24, 0.055 * S],
    [L.rNeck * 0.96, 0.088 * S],
    [L.rNeck * 0.72, 0.088 * S],
    [L.rNeck * 0.64, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('severed_neck_collar', neckCollarGeo, matChassis));
  neckCollar.position.set(0, L.chestTopY + 0.032 * S, -0.010 * S);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const neckRing = makeMesh('neck_servo_ring', new THREE.TorusGeometry(L.rNeck * 0.98, 0.015 * S, 8, 16), matHardware);
  neckRing.rotation.x = Math.PI / 2;
  neckRing.position.set(0, L.chestTopY + 0.085 * S, -0.010 * S);
  animGroup.add(neckRing);

  const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.052 * S, 8);
  for (const [idx, px, pz] of [[1, -0.028, 0.014], [2, 0.022, -0.018], [3, 0.006, 0.026]]) {
    const pin = makeMesh(`neck_severed_pin_${idx}`, pinGeo, idx === 2 ? matBrass : matHardware);
    pin.position.set(px * S, L.chestTopY + 0.095 * S, -0.010 * S + pz * S);
    pin.rotation.set((rand() - 0.5) * 0.28, 0, (rand() - 0.5) * 0.28);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // 5. Asymmetric Shoulders: Intact Right Pauldron (-X) vs Blown-Out Left Socket (+X)
  const rightJointGeo = makeLatheProfile([
    [0, 0],
    [L.rShoulder * 0.96, 0],
    [L.rShoulder * 1.05, 0.045 * S],
    [L.rShoulder * 0.84, 0.092 * S],
    [0, 0.092 * S]
  ], 14);
  const rightJoint = markNamedPart(makeMesh('shoulder_r_drum', rightJointGeo, matChassis));
  rightJoint.rotation.z = Math.PI * 0.5;
  rightJoint.position.set(-L.chestW * 0.5 + 0.012 * S, L.shoulderY, 0);
  animGroup.add(rightJoint);
  rightJointGeo.dispose();

  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.20 * S, 0.22 * S, 0.032 * S, 0.42, 0.36, { segX: 8, segY: 8, oval: 0.72 }));
  const pauldronR = markNamedPart(makeMesh('shoulder_r_pauldron', pauldronGeo, matArmor));
  pauldronR.position.set(-L.chestW * 0.5 - 0.068 * S, L.shoulderY + 0.025 * S, 0.008 * S);
  pauldronR.rotation.set(0.08, -Math.PI * 0.48, -0.22);
  animGroup.add(pauldronR);
  pauldronGeo.dispose();

  const pauldronTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, smoothVal));
  const pauldronTrim = makeMesh('shoulder_r_guard_trim', pauldronTrimGeo, matHardware);
  pauldronTrim.position.set(-L.chestW * 0.5 - 0.042 * S, L.shoulderY + 0.055 * S, 0);
  pauldronTrim.rotation.z = 0.24;
  animGroup.add(pauldronTrim);
  pauldronTrimGeo.dispose();

  // Blown-out Left Shoulder Socket (+X)
  const leftSocketGeo = makeLatheProfile([
    [0, 0],
    [L.rShoulder * 1.08, 0],
    [L.rShoulder * 1.02, 0.052 * S],
    [L.rShoulder * 0.76, 0.052 * S],
    [L.rShoulder * 0.68, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  const leftSocket = markNamedPart(makeMesh('shoulder_l_damaged_socket', leftSocketGeo, matChassis));
  leftSocket.rotation.z = -Math.PI * 0.5;
  leftSocket.position.set(L.chestW * 0.5 - 0.012 * S, L.shoulderY, 0);
  animGroup.add(leftSocket);
  leftSocketGeo.dispose();

  const leftSocketRing = makeMesh('shoulder_l_bearing_ring', new THREE.TorusGeometry(L.rShoulder * 0.86, 0.016 * S, 8, 16), matBrass);
  leftSocketRing.rotation.y = Math.PI * 0.5;
  leftSocketRing.position.set(L.chestW * 0.5 + 0.036 * S, L.shoulderY, 0);
  animGroup.add(leftSocketRing);

  // 6. Interior Chest Reactor Bay & Standard core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chestCenterY, 0.015 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('reactor_core_cell', coreCrystalGeo, matCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCageRing = makeMesh('reactor_core_ring', new THREE.TorusGeometry(L.rCore * 1.24, 0.012 * S, 8, 16), matBrass);
  coreCageRing.rotation.x = Math.PI * 0.32;
  corePivot.add(coreCageRing);

  const coreMountTop = makeMesh('reactor_cap_top', new THREE.CylinderGeometry(L.rCore * 0.72, L.rCore * 0.85, 0.024 * S, 10), matHardware);
  coreMountTop.position.set(0, L.rCore * 1.15, 0);
  corePivot.add(coreMountTop);
  const coreMountBot = makeMesh('reactor_cap_bot', new THREE.CylinderGeometry(L.rCore * 0.85, L.rCore * 0.72, 0.024 * S, 10), matHardware);
  coreMountBot.position.set(0, -L.rCore * 1.15, 0);
  corePivot.add(coreMountBot);

  const busBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.hatchH * 0.78, 0.036 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const bus = makeMesh(`reactor_busbar_${sx > 0 ? 'l' : 'r'}`, busBarGeo, matChassis);
    bus.position.set(sx * L.hatchW * 0.34, L.chestCenterY, 0.025 * S);
    animGroup.add(bus);
  }
  busBarGeo.dispose();

  // 7. Hinged Chest Access Hatch (door_l_pivot on -X side, swings outward around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hatchW * 0.5, L.chestCenterY, L.chestFrontZ + 0.006 * S], {
    role: 'chest_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.010 * S, 2, smoothVal));
  const hatchMesh = markNamedPart(makeMesh('chest_hatch_plate', hatchGeo, matArmor));
  hatchMesh.position.set(L.hatchW * 0.5, 0, L.hatchD * 0.5);
  doorOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.056 * S, 10);
  for (const [hIdx, hy] of [[1, L.hatchH * 0.28], [2, -L.hatchH * 0.28]]) {
    const knuckle = makeMesh(`chest_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(0, hy, 0.006 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.022 * S, 0.006 * S, 1, smoothVal));
  const latchMesh = makeMesh('chest_hatch_latch', latchGeo, matBrass);
  latchMesh.position.set(L.hatchW - 0.028 * S, 0, L.hatchD + 0.008 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const statusLed = makeMesh('chest_hatch_status_led', statusLedGeo, matCore, false);
  statusLed.position.set(L.hatchW * 0.5, L.hatchH * 0.34, L.hatchD + 0.004 * S);
  doorOffset.add(statusLed);
  statusLedGeo.dispose();

  const matHatchDecal = makeCanvasDecal('mat_android_hatch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 14, h - 22);
      ctx2d.lineTo(x + 26, h);
      ctx2d.lineTo(x + 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-09 // HAZARD', w * 0.5, h * 0.38, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('chest_hatch_stencil', hatchMesh, matHatchDecal, [L.hatchW * 0.72, L.hatchH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 8. Tertiary Rivets & Bolts on Chest Frame
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`chest_frame_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.chestW * 0.44), L.chestCenterY + sy * (L.chestH * 0.42), L.chestFrontZ + 0.006 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 9. Structure Knob: Exposed Severed Wiring, Coolant Hoses & Snapped Shoulder Strut
  if (L.hasExposedWiring) {
    const cableDefs = [
      {
        name: 'shoulder_cable_1',
        mat: matRubber,
        r: 0.014 * S,
        pts: [
          [L.chestW * 0.5 + 0.015 * S, L.shoulderY - 0.01 * S, 0.02 * S],
          [L.chestW * 0.5 + 0.095 * S, L.shoulderY - 0.14 * S, 0.055 * S],
          [L.chestW * 0.5 + 0.070 * S, L.chestBotY - 0.04 * S, 0.095 * S],
          [L.chestW * 0.5 + 0.115 * S, 0.022 * S, 0.125 * S]
        ]
      },
      {
        name: 'shoulder_cable_2',
        mat: matBrass,
        r: 0.010 * S,
        pts: [
          [L.chestW * 0.5 + 0.018 * S, L.shoulderY + 0.02 * S, -0.025 * S],
          [L.chestW * 0.5 + 0.110 * S, L.shoulderY - 0.11 * S, -0.045 * S],
          [L.chestW * 0.5 + 0.088 * S, L.chestBotY + 0.02 * S, -0.068 * S]
        ]
      },
      {
        name: 'waist_severed_hose_l',
        mat: matRubber,
        r: 0.015 * S,
        pts: [
          [L.rWaist * 0.72, L.waistH + 0.03 * S, 0.04 * S],
          [L.rWaist * 1.18, L.waistH * 0.45, 0.11 * S],
          [L.rWaist * 1.48, 0.022 * S, 0.16 * S]
        ]
      },
      {
        name: 'waist_severed_hose_r',
        mat: matBrass,
        r: 0.011 * S,
        pts: [
          [-L.rWaist * 0.68, L.waistH + 0.02 * S, 0.05 * S],
          [-L.rWaist * 1.12, L.waistH * 0.52, 0.12 * S],
          [-L.rWaist * 1.32, 0.020 * S, 0.19 * S]
        ]
      }
    ];
    const ferruleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.026 * S, 8);
    for (const cDef of cableDefs) {
      const cGeo = makeTaperedTube(cDef.pts, [cDef.r, cDef.r * 0.92, cDef.r * 0.85], 12, 8, { profile: 'round', capEnds: true });
      const cMesh = makeMesh(cDef.name, cGeo, cDef.mat);
      animGroup.add(cMesh);
      cGeo.dispose();

      const tip = cDef.pts[cDef.pts.length - 1];
      const ferrule = makeMesh(`${cDef.name}_ferrule`, ferruleGeo, matHardware);
      ferrule.position.set(tip[0], tip[1], tip[2]);
      ferrule.rotation.z = Math.PI * 0.35;
      animGroup.add(ferrule);
    }
    ferruleGeo.dispose();

    makeStrutBetween(
      'shoulder_l_snapped_strut',
      [L.chestW * 0.5 + 0.010 * S, L.shoulderY - 0.025 * S, -0.010 * S],
      [L.chestW * 0.5 + 0.115 * S, L.shoulderY - 0.095 * S, 0.018 * S],
      [0.017 * S, 0.013 * S],
      matHardware,
      { embedA: 0.020 * S, embedB: 0, radialSeg: 8, parent: animGroup }
    );
  }

  // 10. Strongly-Bound Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.chestCenterY, 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.neckTopY, -0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.chestW * 0.5 + 0.045 * S, L.shoulderY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_android_torso',
    type: 'box',
    parentNode: animGroup,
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