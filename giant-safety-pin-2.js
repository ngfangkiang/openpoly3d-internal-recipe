// Asset: giant_safety_pin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Oversized stylized tailor's safety pin with helical torsion coil, open-channel clasp hood,
// articulated needle arm (lever_pivot), threaded craft beads, and stitched swatch tag.

export const meta = {
  id: 'giant_safety_pin',
  name: 'Giant Safety Pin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'spring_hinge_lever', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['safety_pin', 'tailor', 'sewing', 'crafting', 'giant', 'prop', 'hinge', 'metal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center loop cavity between the lower spine and upper needle arm for hanging charms or pickups',
    top_stack: 'Upper needle arm grip collar for stacking small props or status markers',
    slot_1: 'Front clasp catch channel for lock runes or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_steel',
      options: ['polished_steel', 'antique_brass', 'rose_gold_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.80,
      step: 0.05
    },
    beadCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tailor Steel Giant Pin',
      values: { colorway: 'polished_steel', accentColor: '', pinLength: 1.45, beadCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pin',
      values: { colorway: 'polished_steel', accentColor: '', pinLength: 1.10, beadCount: 0, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Beaded Pin',
      values: { colorway: 'antique_brass', accentColor: '', pinLength: 1.80, beadCount: 3, openAmount: 0.55, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Rose Enamel Pin',
      values: { colorway: 'rose_gold_enamel', accentColor: '#00E5FF', pinLength: 1.50, beadCount: 2, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sprung Open Trap Pin',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', pinLength: 1.65, beadCount: 1, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_spool',
    'tailor_pincushion_stool',
    'brass_sewing_thimble',
    'giant_fabric_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_steel', 'antique_brass', 'rose_gold_enamel'], 'polished_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinLength = clamp(options.pinLength, 1.10, 1.80, 1.45);
  const beadCount = clampInt(options.beadCount, 0, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinLength, beadCount, openAmount, nightMode, scale: scaleVal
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
    polished_steel: {
      metal: '#B8C4D0',
      trim: '#D4A24C',
      iron: '#3A414A',
      wood: '#9C6B3F',
      cloth: '#C93B4B',
      gem: '#00E5FF'
    },
    antique_brass: {
      metal: '#D4A24C',
      trim: '#9A6F2B',
      iron: '#423930',
      wood: '#6E4726',
      cloth: '#3B8C5A',
      gem: '#FF9E2C'
    },
    rose_gold_enamel: {
      metal: '#D99B8C',
      trim: '#F0C9A8',
      iron: '#4C3B44',
      wood: '#8A5A44',
      cloth: '#2F6FD6',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalLen = pinLength * S;
  const rWire = 0.036 * S;
  const rCoil = 0.145 * S;
  const coilHalfX = rWire * 1.62;
  const footH = 0.095 * S;
  const coilCenterY = footH + rCoil + rWire * 0.45;
  const spineY = coilCenterY - rCoil;
  const armStartY = coilCenterY + rCoil;
  const coilZ = -totalLen * 0.39;
  const claspZ = totalLen * 0.37;
  const claspLen = 0.31 * S;
  const claspH = 0.255 * S;
  const claspInnerHalfW = rWire + 0.018 * S;
  const cheekThick = 0.024 * S;
  const claspOuterHalfW = claspInnerHalfW + cheekThick;
  const claspNoseThick = 0.048 * S;
  const claspNoseZ = claspZ + claspLen * 0.5 - claspNoseThick * 0.5;
  const needleTipLocalZ = (claspNoseZ - claspNoseThick * 0.5 - 0.026 * S) - coilZ;
  const needleTipLen = 0.115 * S;
  const armEndLocalZ = needleTipLocalZ - needleTipLen + 0.012 * S;
  const armEndLocalY = -0.020 * S;
  const rBead = 0.068 * S;
  const rSpindle = rCoil * 0.52;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalLen, rWire, rCoil, coilHalfX, footH,
    coilCenterY, spineY, armStartY, coilZ, claspZ,
    claspLen, claspH, claspInnerHalfW, cheekThick, claspOuterHalfW,
    claspNoseThick, claspNoseZ, needleTipLocalZ, needleTipLen,
    armEndLocalZ, armEndLocalY, rBead, rSpindle, smoothness, beadCount
  });

  const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_pin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_pin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_pin_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_pin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
    if (matByName.mat_pin_trim) matByName.mat_pin_trim.color.set(p.trim);
    if (matByName.mat_pin_iron) matByName.mat_pin_iron.color.set(p.iron);
    if (matByName.mat_pin_wood) matByName.mat_pin_wood.color.set(p.wood);
    if (matByName.mat_pin_cloth) matByName.mat_pin_cloth.color.set(p.cloth);
    if (matByName.mat_pin_gem) {
      matByName.mat_pin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pin_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_pin_gem, gHex, 1.45);
    }
  });

  // 1. Rear Helical Torsion Spring Coil + Spindle Core + Stabilizer Foot
  const coilPts = [];
  const coilSamples = 38;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const ang = t * Math.PI * 3.0;
    const x = -L.coilHalfX + t * (L.coilHalfX * 2.0);
    const y = L.coilCenterY - Math.cos(ang) * L.rCoil;
    const z = L.coilZ - Math.sin(ang) * L.rCoil;
    coilPts.push([x, y, z]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rWire, lodSeg(42, 24), lodSeg(10, 7), {
    profile: 'round', capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('pin_spring_coil', coilGeo, matMetal));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const spindleHalfLen = L.coilHalfX + L.rWire * 1.15;
  const spindleGeo = makeLatheProfile([
    [0, -spindleHalfLen],
    [L.rSpindle * 0.85, -spindleHalfLen],
    [L.rSpindle, -spindleHalfLen * 0.82],
    [L.rSpindle * 0.78, 0],
    [L.rSpindle, spindleHalfLen * 0.82],
    [L.rSpindle * 0.85, spindleHalfLen],
    [0, spindleHalfLen]
  ], lodSeg(14, 10));
  const spindleMesh = markNamedPart(makeMesh('pin_coil_spindle', spindleGeo, matIron));
  spindleMesh.rotation.z = Math.PI * 0.5;
  spindleMesh.position.set(0, L.coilCenterY, L.coilZ);
  animGroup.add(spindleMesh);
  spindleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.12, 0],
    [L.rSpindle * 1.12, 0.018 * S],
    [L.rSpindle * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`pin_coil_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matTrim);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (spindleHalfLen - 0.006 * S), L.coilCenterY, L.coilZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const coilFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.coilHalfX * 2.0 + L.rWire * 2.6, L.footH, L.rCoil * 1.35, 0.018 * S, 2, L.smoothness, 0.90
  ));
  const coilFoot = markNamedPart(makeMesh('pin_coil_foot', coilFootGeo, matIron));
  coilFoot.position.set(0, L.footH * 0.5, L.coilZ);
  animGroup.add(coilFoot);
  coilFootGeo.dispose();

  // 2. Fixed Lower Spine Wire + End Collars
  const spineEndZ = L.claspZ + L.claspLen * 0.26;
  const spineSpan = spineEndZ - L.coilZ;
  const spinePts = [
    [-L.coilHalfX, L.spineY, L.coilZ - 0.012 * S],
    [-L.coilHalfX * 0.85, L.spineY, L.coilZ + spineSpan * 0.12],
    [-L.coilHalfX * 0.22, L.spineY, L.coilZ + spineSpan * 0.24],
    [0, L.spineY, L.coilZ + spineSpan * 0.40],
    [0, L.spineY, L.coilZ + spineSpan * 0.72],
    [0, L.spineY, spineEndZ]
  ];
  const spineGeo = makeTaperedTube(spinePts, L.rWire, lodSeg(24, 14), lodSeg(10, 7), {
    profile: 'round', capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('pin_lower_spine', spineGeo, matMetal));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rWire * 1.38, -0.026 * S],
    [L.rWire * 1.48, -0.012 * S],
    [L.rWire * 1.48, 0.012 * S],
    [L.rWire * 1.38, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const collarRear = makeMesh('pin_spine_collar_rear', collarGeo, matTrim);
  collarRear.rotation.x = Math.PI * 0.5;
  collarRear.position.set(-L.coilHalfX * 0.96, L.spineY, L.coilZ + spineSpan * 0.09);
  animGroup.add(collarRear);

  const collarFront = makeMesh('pin_spine_collar_front', collarGeo, matTrim);
  collarFront.rotation.x = Math.PI * 0.5;
  collarFront.position.set(0, L.spineY, L.claspZ - L.claspLen * 0.5 - 0.014 * S);
  animGroup.add(collarFront);
  collarGeo.dispose();

  // 3. Front Stamped-Metal Clasp Hood (Open Upper Sweep Channel for Zero Hinge Clip)
  const claspFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspOuterHalfW * 2.0 + 0.044 * S, L.footH, L.claspLen * 0.96, 0.016 * S, 2, L.smoothness, 0.92
  ));
  const claspFoot = markNamedPart(makeMesh('pin_clasp_base_foot', claspFootGeo, matIron));
  claspFoot.position.set(0, L.footH * 0.5, L.claspZ);
  animGroup.add(claspFoot);
  claspFootGeo.dispose();

  const saddleH = 0.072 * S;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspOuterHalfW * 2.0 - 0.012 * S, saddleH, L.claspLen * 0.90, 0.012 * S, 2, L.smoothness
  ));
  const claspSaddle = makeMesh('pin_clasp_saddle', saddleGeo, matMetal);
  claspSaddle.position.set(0, L.footH + saddleH * 0.5 - 0.008 * S, L.claspZ);
  animGroup.add(claspSaddle);
  saddleGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.claspOuterHalfW * 2.0 + 0.008 * S, L.claspH, L.claspNoseThick, 0.018 * S, 2, L.smoothness, 0.92
  ));
  const claspNose = markNamedPart(makeMesh('pin_clasp_nose_dome', noseGeo, matMetal));
  claspNose.position.set(0, L.footH + L.claspH * 0.5 - 0.008 * S, L.claspNoseZ);
  animGroup.add(claspNose);
  noseGeo.dispose();

  const cheekProfile = [
    [-L.claspLen * 0.50, 0],
    [L.claspLen * 0.44, 0],
    [L.claspLen * 0.44, L.claspH * 0.96],
    [L.claspLen * 0.16, L.claspH * 1.02],
    [-L.claspLen * 0.34, L.claspH * 0.84],
    [-L.claspLen * 0.50, L.claspH * 0.48]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cheekProfile, L.cheekThick, 0.006 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const cheekL = markNamedPart(makeMesh('pin_clasp_cheek_l', cheekGeo, matMetal));
  cheekL.position.set(L.claspInnerHalfW + L.cheekThick * 0.5, L.footH - 0.008 * S, L.claspZ);
  animGroup.add(cheekL);

  const cheekR = markNamedPart(makeMesh('pin_clasp_cheek_r', cheekGeo, matMetal));
  cheekR.position.set(-(L.claspInnerHalfW + L.cheekThick * 0.5), L.footH - 0.008 * S, L.claspZ);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  const ribPts = [
    [0, L.claspH * 0.46, -L.claspLen * 0.48],
    [0, L.claspH * 0.84, -L.claspLen * 0.32],
    [0, L.claspH * 1.02, L.claspLen * 0.16],
    [0, L.claspH * 0.96, L.claspLen * 0.44]
  ];
  const ribGeo = makeTaperedTube(ribPts, 0.014 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'round', capEnds: true });
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`pin_clasp_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.claspInnerHalfW + L.cheekThick * 0.55), L.footH - 0.008 * S, L.claspZ);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rx, rz] of [
    [1, 1, -L.claspLen * 0.30],
    [2, 1, L.claspLen * 0.24],
    [3, -1, -L.claspLen * 0.30],
    [4, -1, L.claspLen * 0.24]
  ]) {
    const rivet = makeMesh(`pin_clasp_rivet_${ri}`, rivetGeo, matTrim);
    rivet.position.set(rx * (L.claspOuterHalfW + 0.004 * S), L.footH + 0.036 * S, L.claspZ + rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.056 * S, 0.068 * S],
    [0.056 * S, 0.068 * S],
    [0.048 * S, -0.045 * S],
    [0, -0.076 * S],
    [-0.048 * S, -0.045 * S]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestPlate = markNamedPart(makeMesh('pin_clasp_crest_plate', crestGeo, matTrim));
  crestPlate.position.set(0, L.footH + L.claspH * 0.54, L.claspNoseZ + L.claspNoseThick * 0.5 + 0.005 * S);
  animGroup.add(crestPlate);
  crestGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('pin_clasp_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.footH + L.claspH * 0.56, L.claspNoseZ + L.claspNoseThick * 0.5 + 0.024 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_pin_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 10', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('pin_clasp_stamp_decal', cheekL, matStampDecal, [0.165 * S, 0.082 * S], {
    face: '+x',
    offsetUV: [0.01 * S, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Articulated Upper Needle Arm (Zeroed lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.coilCenterY, L.coilZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.88, 0, 0] });

  const armPts = [
    [L.coilHalfX, L.rCoil, -0.010 * S],
    [L.coilHalfX * 0.82, L.rCoil * 0.96, L.armEndLocalZ * 0.14],
    [L.coilHalfX * 0.20, L.rCoil * 0.72, L.armEndLocalZ * 0.28],
    [0, L.rCoil * 0.42, L.armEndLocalZ * 0.54],
    [0, L.armEndLocalY + 0.035 * S, L.armEndLocalZ * 0.82],
    [0, L.armEndLocalY, L.armEndLocalZ]
  ];
  const armRadii = [L.rWire, L.rWire * 0.98, L.rWire * 0.95, L.rWire * 0.90, L.rWire * 0.82, L.rWire * 0.72];
  const armGeo = makeTaperedTube(armPts, armRadii, lodSeg(24, 14), lodSeg(10, 7), {
    profile: 'round', capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('pin_arm_shaft', armGeo, matMetal));
  leverOffset.add(armMesh);
  armGeo.dispose();

  const armCollarGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rWire * 1.38, -0.024 * S],
    [L.rWire * 1.48, 0],
    [L.rWire * 1.38, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8));
  const armCollar = makeMesh('pin_arm_collar', armCollarGeo, matTrim);
  armCollar.rotation.x = Math.PI * 0.5;
  armCollar.position.set(L.coilHalfX * 0.90, L.rCoil * 0.97, L.armEndLocalZ * 0.11);
  leverOffset.add(armCollar);
  armCollarGeo.dispose();

  const gripRingGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rWire * 1.24, -0.032 * S],
    [L.rWire * 1.56, -0.016 * S],
    [L.rWire * 1.56, 0.016 * S],
    [L.rWire * 1.24, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(14, 10));
  const armGrip = markNamedPart(makeMesh('pin_arm_grip_ring', gripRingGeo, matTrim));
  armGrip.rotation.set(Math.PI * 0.5 + 0.14, 0, 0);
  armGrip.position.set(0, L.rCoil * 0.42, L.armEndLocalZ * 0.54);
  leverOffset.add(armGrip);
  gripRingGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rWire * 0.76, 0],
    [L.rWire * 0.52, L.needleTipLen * 0.42],
    [L.rWire * 0.16, L.needleTipLen * 0.84],
    [0, L.needleTipLen]
  ], lodSeg(12, 8));
  const armTip = markNamedPart(makeMesh('pin_arm_tip', tipGeo, matMetal));
  armTip.rotation.x = Math.PI * 0.5 + 0.10;
  armTip.position.set(0, L.armEndLocalY + 0.002 * S, L.armEndLocalZ - 0.006 * S);
  leverOffset.add(armTip);
  tipGeo.dispose();

  // 5. Asymmetric Stitched Fabric Swatch Tag + Brass Grommet
  const tagZ = L.claspZ - L.claspLen * 0.5 - 0.11 * S;
  const grommetGeo = new THREE.TorusGeometry(L.rWire * 1.32, 0.011 * S, 8, 16);
  const swatchGrommet = makeMesh('pin_swatch_grommet', grommetGeo, matTrim);
  swatchGrommet.position.set(0, L.spineY, tagZ);
  animGroup.add(swatchGrommet);
  grommetGeo.dispose();

  const swatchW = 0.22 * S;
  const swatchH = 0.026 * S;
  const swatchD = 0.16 * S;
  const swatchGeo = makeRoundedBox(swatchW, swatchH, swatchD, 0.008 * S, 2, 2.35);
  const swatchMesh = markNamedPart(makeMesh('pin_swatch_tag', swatchGeo, matCloth));
  swatchMesh.position.set(L.rWire * 1.25 + swatchW * 0.44, L.spineY - 0.026 * S, tagZ);
  swatchMesh.rotation.set(0.04, 0.12, -0.22);
  animGroup.add(swatchMesh);
  swatchGeo.dispose();

  const matSwatchDecal = makeCanvasDecal('mat_pin_swatch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAILOR #10', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('pin_swatch_decal', swatchMesh, matSwatchDecal, [swatchW * 0.72, swatchD * 0.64], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: swatchMesh
  });

  // 6. Optional Threaded Craft Beads along Lower Spine (beadCount: 0..3)
  if (L.beadCount > 0) {
    const beadGeo = makeLatheProfile([
      [0, -0.056 * S],
      [L.rWire * 1.18, -0.056 * S],
      [L.rBead * 0.92, -0.036 * S],
      [L.rBead, 0],
      [L.rBead * 0.92, 0.036 * S],
      [L.rWire * 1.18, 0.056 * S],
      [0, 0.056 * S]
    ], lodSeg(14, 10));
    const spacerGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rWire * 1.44, -0.012 * S],
      [L.rWire * 1.50, 0],
      [L.rWire * 1.44, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(10, 8));

    const beadStartZ = L.coilZ + spineSpan * 0.42;
    const beadSpacing = 0.148 * S;
    for (let bi = 0; bi < L.beadCount; bi++) {
      const bz = beadStartZ + bi * beadSpacing;
      const beadMat = bi % 2 === 0 ? matWood : matCloth;
      const bead = markNamedPart(makeMesh(`pin_craft_bead_${bi + 1}`, beadGeo, beadMat));
      bead.rotation.x = Math.PI * 0.5;
      bead.position.set(0, L.spineY, bz);
      animGroup.add(bead);

      for (const [si, sz] of [[1, -0.064 * S], [2, 0.064 * S]]) {
        const spacer = makeMesh(`pin_bead_spacer_${bi + 1}_${si}`, spacerGeo, matTrim);
        spacer.rotation.x = Math.PI * 0.5;
        spacer.position.set(0, L.spineY, bz + sz);
        animGroup.add(spacer);
      }
    }
    beadGeo.dispose();
    spacerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coilCenterY, (L.coilZ + L.claspZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, L.rCoil * 0.42 + L.rWire * 1.6, L.armEndLocalZ * 0.54], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.claspH * 0.55, L.claspZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_pin_arm',
    type: 'box',
    parentNode: leverOffset,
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