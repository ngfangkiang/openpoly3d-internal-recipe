// Asset: creature_leg_joint | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Articulated biomechanical creature leg joint with condyle hinge, telescoping tendon actuator, and modular chitin armor.

export const meta = {
  id: 'creature_leg_joint',
  name: 'Articulated Creature Leg Joint',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'articulated_joint', 'crafting_component', 'customizable_colorway'],
  sceneTags: ['creature', 'leg', 'joint', 'biomechanical', 'crafting', 'chitin', 'monster_part'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Central condyle bio-core bay for status VFX or energy pickups',
    top_stack: 'Proximal femur socket cuff for attaching upper limb modules or small props',
    slot_1: 'Lateral left mounting boss for auxiliary sensors or crafting attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chitin_carapace',
      options: ['chitin_carapace', 'bone_fossil', 'abyssal_biomech']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jointBulk: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasArmorPlates: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flexAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Armored Chitin Joint',
      values: { colorway: 'chitin_carapace', accentColor: '', jointBulk: 1.0, hasArmorPlates: true, flexAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Bone Specimen',
      values: { colorway: 'bone_fossil', accentColor: '', jointBulk: 0.80, hasArmorPlates: false, flexAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Apex Abyssal Condyle',
      values: { colorway: 'abyssal_biomech', accentColor: '', jointBulk: 1.25, hasArmorPlates: true, flexAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Core',
      values: { colorway: 'abyssal_biomech', accentColor: '#00E5FF', jointBulk: 1.05, hasArmorPlates: true, flexAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flexed Bare Tendon Joint',
      values: { colorway: 'chitin_carapace', accentColor: '#FF9E2C', jointBulk: 1.15, hasArmorPlates: false, flexAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'creature_claw_talon',
    'chitin_carapace_plate',
    'biomech_spine_segment',
    'monster_harvest_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chitin_carapace', 'bone_fossil', 'abyssal_biomech'], 'chitin_carapace');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jointBulk = clamp(options.jointBulk, 0.80, 1.25, 1.0);
  const hasArmorPlates = options.hasArmorPlates !== undefined ? Boolean(options.hasArmorPlates) : true;
  const flexAmount = clamp(options.flexAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jointBulk, hasArmorPlates, flexAmount, nightMode, scale: scaleVal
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
    chitin_carapace: { chitin: '#3B6E5C', bone: '#DDD0B8', sinew: '#6E4538', metal: '#D4A24C', core: '#FF9E2C' },
    bone_fossil:     { chitin: '#7A7265', bone: '#EAE0CE', sinew: '#5A4A3E', metal: '#8E99A8', core: '#FF3B6B' },
    abyssal_biomech: { chitin: '#2E3B52', bone: '#B8C4D0', sinew: '#47364F', metal: '#B0BCC8', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.chitin_carapace;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const B = jointBulk;
  const L = strictLayout({
    S,
    B,
    baseH: 0.095 * S,
    baseW: 0.36 * S * B,
    baseD: 0.42 * S * B,
    tibiaH: 0.36 * S,
    jointY: 0.455 * S,
    femurLen: 0.44 * S,
    rTibia: 0.088 * S * B,
    rFemur: 0.096 * S * B,
    rCondyle: 0.118 * S * B,
    condyleSpan: 0.27 * S * B,
    rPin: 0.044 * S * B,
    rCore: 0.056 * S * B
  });

  const matChitin = makeMat('mat_joint_chitin', 'primary_surface', {
    color: pal.chitin, roughness: 0.44, metalness: 0.06, microKind: 'scales', weathering: roleProfile.weatheringPreset
  });
  const matBone = makeMat('mat_joint_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matCondyle = makeMat('mat_joint_condyle', 'organic_skin', {
    color: pal.bone, roughness: 0.74, metalness: 0.02, microKind: 'horn_bone', aoAxis: 'radial_x'
  });
  const matSinew = makeMat('mat_joint_sinew', 'secondary_trim', {
    color: pal.sinew, roughness: 0.70, metalness: 0.03, microKind: 'hide_wrinkle'
  });
  const matMetal = makeMat('mat_joint_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_joint_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chitin_carapace;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_joint_chitin) matByName.mat_joint_chitin.color.set(p.chitin);
    if (matByName.mat_joint_bone) matByName.mat_joint_bone.color.set(p.bone);
    if (matByName.mat_joint_condyle) matByName.mat_joint_condyle.color.set(p.bone);
    if (matByName.mat_joint_sinew) matByName.mat_joint_sinew.color.set(p.sinew);
    if (matByName.mat_joint_metal) matByName.mat_joint_metal.color.set(p.metal);
    if (matByName.mat_joint_core) {
      matByName.mat_joint_core.color.set(cHex);
      setDayEmissive(matByName.mat_joint_core, cHex, 0.24);
      setNightEmissive(matByName.mat_joint_core, cHex, 1.45);
    }
  });

  // 1. Lower Tarsal Foot Plinth & Splayed Stabilizer Claws (y = 0)
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, 2.4, 0.86));
  const baseMesh = markNamedPart(makeMesh('joint_tarsal_base', baseGeo, matChitin));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const clawSpecs = [
    { tag: 'l', x: 0.13 * S * B, z: 0.16 * S * B, dx: 0.06 * S * B, dz: 0.11 * S * B },
    { tag: 'r', x: -0.13 * S * B, z: 0.16 * S * B, dx: -0.06 * S * B, dz: 0.11 * S * B },
    { tag: 'rear', x: 0, z: -0.17 * S * B, dx: 0, dz: -0.12 * S * B }
  ];
  for (const cs of clawSpecs) {
    const clawGeo = makeTaperedTube(
      [
        [cs.x * 0.7, L.baseH * 0.62, cs.z * 0.72],
        [cs.x + cs.dx * 0.55, L.baseH * 0.44, cs.z + cs.dz * 0.55],
        [cs.x + cs.dx, 0.018 * S, cs.z + cs.dz]
      ],
      [0.044 * S * B, 0.032 * S * B, 0.012 * S * B],
      10, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    const claw = makeMesh(`joint_anchor_claw_${cs.tag}`, clawGeo, matBone);
    animGroup.add(claw);
    clawGeo.dispose();
  }

  const matSpecDecal = makeCanvasDecal('mat_joint_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(38, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EAE0CE';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BIO-JNT 04', 66, h * 0.5, w - 82);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('joint_base_spec_plate', baseMesh, matSpecDecal, [0.18 * S * B, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Lower Tibia Shaft & Anterior Shin Keel
  const tibiaGeo = makeLoftSurface(
    [
      [0, L.baseH - 0.018 * S, 0],
      [0, L.baseH + L.tibiaH * 0.45, 0.015 * S],
      [0, L.jointY - 0.025 * S, 0]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rTibia * 1.28, scaleY: L.rTibia * 1.18 },
      { t: 0.5, profile: 'circle', scaleX: L.rTibia * 0.92, scaleY: L.rTibia * 1.05 },
      { t: 1.0, profile: 'circle', scaleX: L.rTibia * 1.32, scaleY: L.rTibia * 1.22 }
    ],
    { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const tibiaMesh = markNamedPart(makeMesh('joint_lower_tibia', tibiaGeo, matBone));
  animGroup.add(tibiaMesh);
  tibiaGeo.dispose();

  const shinCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.032 * S * B, 0],
      [0.032 * S * B, 0],
      [0.018 * S * B, L.tibiaH * 0.72],
      [0, L.tibiaH * 0.84],
      [-0.018 * S * B, L.tibiaH * 0.72]
    ],
    0.048 * S * B, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const shinCrest = makeMesh('joint_shin_crest', shinCrestGeo, matChitin);
  shinCrest.position.set(0, L.baseH + 0.02 * S, L.rTibia * 0.86);
  animGroup.add(shinCrest);
  shinCrestGeo.dispose();

  const rearAnchorLug = makeMesh(
    'joint_tibia_rear_lug',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S * B, 0.082 * S, 0.095 * S * B, 0.014 * S, 2, 2.5)),
    matMetal
  );
  rearAnchorLug.position.set(0, L.baseH + L.tibiaH * 0.34, -L.rTibia * 1.05);
  animGroup.add(rearAnchorLug);

  // 3. Lower Tibial Yoke Arms, Lateral Condyle Drums & Central Synovial Core
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S * B, 0.16 * S * B, 0.15 * S * B, 0.016 * S, 2, 2.4));
  const condyleGeo = makeLatheProfile(
    [
      [0, -0.042 * S * B],
      [L.rCondyle * 0.88, -0.042 * S * B],
      [L.rCondyle, -0.022 * S * B],
      [L.rCondyle, 0.022 * S * B],
      [L.rCondyle * 0.88, 0.042 * S * B],
      [0, 0.042 * S * B]
    ],
    18
  );
  const pinGeo = makeLatheProfile(
    [
      [0, -0.022 * S * B],
      [L.rPin, -0.022 * S * B],
      [L.rPin * 1.12, 0],
      [L.rPin * 0.78, 0.026 * S * B],
      [0, 0.026 * S * B]
    ],
    14
  );
  const rivetGeo = new THREE.SphereGeometry(0.012 * S * B, 8, 6);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const yoke = makeMesh(`joint_yoke_${sideTag}`, yokeGeo, matChitin);
    yoke.position.set(sgn * (L.condyleSpan * 0.38), L.jointY - 0.048 * S, 0);
    animGroup.add(yoke);

    const condyle = markNamedPart(makeMesh(`joint_condyle_${sideTag}`, condyleGeo, matCondyle));
    condyle.rotation.z = -sgn * Math.PI * 0.5;
    condyle.position.set(sgn * (L.condyleSpan * 0.42), L.jointY, 0);
    animGroup.add(condyle);

    const pin = makeMesh(`joint_hinge_pin_${sideTag}`, pinGeo, matMetal);
    pin.rotation.z = -sgn * Math.PI * 0.5;
    pin.position.set(sgn * (L.condyleSpan * 0.50 + 0.022 * S * B), L.jointY, 0);
    animGroup.add(pin);

    for (const rAng of [-0.65, 0.65]) {
      const rv = makeMesh(`joint_yoke_rivet_${sideTag}_${rAng > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(
        sgn * (L.condyleSpan * 0.48 + 0.012 * S * B),
        L.jointY - 0.055 * S,
        Math.sin(rAng) * 0.052 * S * B
      );
      animGroup.add(rv);
    }
  }
  yokeGeo.dispose(); condyleGeo.dispose(); pinGeo.dispose(); rivetGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.jointY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('joint_synovial_core', coreGeo, matCore, false));
  coreMesh.scale.set(1.35, 0.92, 0.92);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // 4. Articulated Upper Femur & Patella (Zeroed Rest Pose on lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.jointY, 0], {
    role: 'joint_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 20] },
    defaultOpenRatio: flexAmount
  }));
  const jointFlexOffset = makeOffsetGroup(leverPivot, 'joint_flex_offset', {
    rot: [-flexAmount * 1.05, 0, 0]
  });

  const knuckleHubGeo = makeLatheProfile(
    [
      [0, -L.condyleSpan * 0.28],
      [L.rCondyle * 0.84, -L.condyleSpan * 0.28],
      [L.rCondyle * 0.92, 0],
      [L.rCondyle * 0.84, L.condyleSpan * 0.28],
      [0, L.condyleSpan * 0.28]
    ],
    16
  );
  knuckleHubGeo.rotateZ(Math.PI * 0.5);
  const knuckleHub = makeMesh('joint_femur_knuckle', knuckleHubGeo, matSinew);
  jointFlexOffset.add(knuckleHub);
  knuckleHubGeo.dispose();

  const femurGeo = makeLoftSurface(
    [
      [0, 0.015 * S, 0],
      [0, L.femurLen * 0.48, -0.018 * S],
      [0, L.femurLen, -0.042 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: L.rFemur * 1.15, scaleY: L.rFemur * 1.12 },
      { t: 0.52, profile: 'circle', scaleX: L.rFemur * 0.94, scaleY: L.rFemur * 1.04 },
      { t: 1.0, profile: 'circle', scaleX: L.rFemur * 1.24, scaleY: L.rFemur * 1.20 }
    ],
    { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const femurMesh = markNamedPart(makeMesh('joint_upper_femur', femurGeo, matBone));
  jointFlexOffset.add(femurMesh);
  femurGeo.dispose();

  const cuffGeo = makeLatheProfile(
    [
      [0, 0],
      [L.rFemur * 1.32, 0],
      [L.rFemur * 1.38, 0.032 * S],
      [L.rFemur * 1.12, 0.052 * S],
      [0, 0.052 * S]
    ],
    16
  );
  const femurCuff = markNamedPart(makeMesh('joint_proximal_socket_cuff', cuffGeo, matMetal));
  femurCuff.position.set(0, L.femurLen - 0.015 * S, -0.042 * S);
  jointFlexOffset.add(femurCuff);
  cuffGeo.dispose();

  const patellaGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
    0.19 * S * B, 0.21 * S * B, 0.032 * S * B, 0.72, 0.48, { segX: 10, segY: 10, oval: 0.85 }
  ));
  const patellaMesh = markNamedPart(makeMesh('joint_patella_shield', patellaGeo, matChitin));
  patellaMesh.position.set(0, 0.042 * S, L.rCondyle * 0.96);
  patellaMesh.rotation.x = -0.18;
  jointFlexOffset.add(patellaMesh);
  patellaGeo.dispose();

  const femurRearLug = makeMesh(
    'joint_femur_rear_lug',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S * B, 0.075 * S, 0.088 * S * B, 0.014 * S, 2, 2.5)),
    matMetal
  );
  femurRearLug.position.set(0, L.femurLen * 0.56, -L.rFemur * 1.16 - 0.02 * S);
  jointFlexOffset.add(femurRearLug);

  // 5. Coupled Rear Bio-Tendon / Hydraulic Actuator (look_at_pair)
  buildTelescopingPiston(
    'tendon_actuator',
    animGroup,
    [0, L.baseH + L.tibiaH * 0.34, -L.rTibia * 1.26],
    jointFlexOffset,
    [0, L.femurLen * 0.56, -L.rFemur * 1.32 - 0.02 * S],
    [0.034 * S * B, 0.020 * S * B],
    { cylinder: matSinew, rod: matMetal },
    { embed: 0.016 * S, maxStrokeRatio: 1.75 }
  );

  // 6. Optional Modular Chitin Armor Plates, Lateral Spurs & Asymmetric Clamp
  if (hasArmorPlates) {
    const plateSpecs = [
      { idx: 1, y: 0.14 * S, z: L.rFemur * 1.06, w: 0.22 * S * B, h: 0.13 * S * B, tilt: -0.12 },
      { idx: 2, y: 0.25 * S, z: L.rFemur * 1.08, w: 0.20 * S * B, h: 0.12 * S * B, tilt: -0.06 },
      { idx: 3, y: 0.35 * S, z: L.rFemur * 1.04, w: 0.18 * S * B, h: 0.10 * S * B, tilt: 0.02 }
    ];
    for (const ps of plateSpecs) {
      const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
        ps.w, ps.h, 0.024 * S * B, 1.05, 0.28, { segX: 10, segY: 8, oval: 0.62 }
      ));
      const pMesh = makeMesh(`joint_chitin_plate_${ps.idx}`, pGeo, matChitin);
      pMesh.position.set(0, ps.y, ps.z - ps.idx * 0.008 * S);
      pMesh.rotation.x = ps.tilt;
      jointFlexOffset.add(pMesh);
      pGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
      const spurGeo = makeTaperedTube(
        [
          [sgn * (L.condyleSpan * 0.42), 0.015 * S, -0.02 * S],
          [sgn * (L.condyleSpan * 0.62), 0.045 * S, -0.07 * S],
          [sgn * (L.condyleSpan * 0.72), 0.105 * S, -0.14 * S]
        ],
        [0.032 * S * B, 0.022 * S * B, 0.008 * S * B],
        10, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
      );
      const spur = makeMesh(`joint_lateral_spur_${sgn > 0 ? 'l' : 'r'}`, spurGeo, matBone);
      spur.rotation.z = sgn * ((rand() - 0.5) * 0.06);
      jointFlexOffset.add(spur);
      spurGeo.dispose();
    }

    const wrapGeo = wrapRibbonOnSurface(
      () => L.rFemur * 1.12,
      L.femurLen * 0.18,
      L.femurLen * 0.42,
      { turns: 2.0, samples: 28, thickness: 0.014 * S, width: 0.028 * S, embed: 0.004 * S, profile: 'strap' }
    );
    const wrapStrap = makeMesh('joint_femur_binding_strap', wrapGeo, matSinew);
    wrapStrap.position.set(0, 0, -0.016 * S);
    jointFlexOffset.add(wrapStrap);
    wrapGeo.dispose();

    const clampHousing = markNamedPart(makeMesh(
      'joint_asymmetric_clamp_l',
      bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S * B, 0.14 * S, 0.095 * S * B, 0.012 * S, 2, 2.5)),
      matMetal
    ));
    clampHousing.position.set(L.condyleSpan * 0.48, L.jointY + 0.01 * S, 0.055 * S * B);
    animGroup.add(clampHousing);

    const clampLens = makeMesh(
      'joint_clamp_indicator_l',
      new THREE.SphereGeometry(0.018 * S * B, 10, 8),
      matCore,
      false
    );
    clampLens.position.set(L.condyleSpan * 0.52 + 0.012 * S * B, L.jointY + 0.03 * S, 0.068 * S * B);
    animGroup.add(clampLens);
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.jointY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', jointFlexOffset, [0, L.femurLen + 0.035 * S, -0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.condyleSpan * 0.56, L.jointY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseMesh, tibiaMesh], {
    name: 'col_joint_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([femurMesh, patellaMesh], {
    name: 'col_joint_upper',
    type: 'capsule',
    parentNode: jointFlexOffset,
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