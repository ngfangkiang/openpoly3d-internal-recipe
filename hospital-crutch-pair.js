// Asset: hospital_crutch_pair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Paired clinical underarm crutches with telescoping height extension, ergonomic rubber pads, contoured grips, and clip-on care pouch.

export const meta = {
  id: 'hospital_crutch_pair',
  name: 'Hospital Crutch Pair',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'adjustable_height', 'medical_prop', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'crutch', 'orthopedic', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left crutch contoured handgrip anchor for character hand IK or small clip-on accessories',
    grip_r: 'Right crutch contoured handgrip anchor for character hand IK or small clip-on accessories',
    pouch_slot: 'Clip-on care pouch top opening for small medical supplies or bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinic_teal',
      options: ['clinic_teal', 'sterile_white', 'ortho_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crutchHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.26,
      min: 1.05,
      max: 1.45,
      step: 0.05
    },
    hasCarryPouch: {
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
      step: 0.2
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinic Teal Pair',
      values: { colorway: 'clinic_teal', accentColor: '', crutchHeight: 1.26, hasCarryPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Sterile Pair',
      values: { colorway: 'sterile_white', accentColor: '', crutchHeight: 1.05, hasCarryPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Extended Ortho',
      values: { colorway: 'ortho_amber', accentColor: '', crutchHeight: 1.45, hasCarryPouch: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Safety',
      values: { colorway: 'clinic_teal', accentColor: '#00E5FF', crutchHeight: 1.30, hasCarryPouch: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Ward Pair',
      values: { colorway: 'sterile_white', accentColor: '#FF9E2C', crutchHeight: 1.20, hasCarryPouch: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_wheelchair_folding',
    'clinic_iv_drip_stand',
    'hospital_examination_bed',
    'medical_supply_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinic_teal', 'sterile_white', 'ortho_amber'], 'clinic_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crutchHeight = clamp(options.crutchHeight, 1.05, 1.45, 1.26);
  const hasCarryPouch = options.hasCarryPouch !== undefined ? Boolean(options.hasCarryPouch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, crutchHeight, hasCarryPouch, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinic_teal:   { metal: '#BCC8D4', polymer: '#2B8E94', rubber: '#4E5863', pouch: '#2D6F8E', trim: '#D8E3EC', bottle: '#EBF4F8', glow: '#00E5FF' },
    sterile_white: { metal: '#C5CFD9', polymer: '#E8EEF2', rubber: '#5B6470', pouch: '#3A74B8', trim: '#98A8B8', bottle: '#F2F7FA', glow: '#3FB950' },
    ortho_amber:   { metal: '#B8C2CC', polymer: '#D6892C', rubber: '#454C55', pouch: '#526575', trim: '#E5C47A', bottle: '#F7F1E3', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinic_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const crutchH = crutchHeight * S;
  const extensionStroke = 0.14 * S;
  const tipH = 0.068 * S;
  const collarBaseY = 0.28 * S;
  const lowerTubeTopY = 0.48 * S;
  const padCoreH = 0.032 * S;
  const upperSpanH = crutchH - collarBaseY - padCoreH;
  const gripLocalY = crutchH * 0.62 - collarBaseY;
  const pairHalfGap = 0.168 * S;
  const pairStaggerZ = 0.022 * S;
  const rTipBot = 0.031 * S;
  const rTipTop = 0.0165 * S;
  const rInner = 0.0112 * S;
  const rCollar = 0.0185 * S;
  const rRail = 0.0095 * S;
  const rGrip = 0.0175 * S;
  const rPad = 0.023 * S;

  const L = strictLayout({
    S, crutchH, extensionStroke, tipH, collarBaseY, lowerTubeTopY,
    padCoreH, upperSpanH, gripLocalY, pairHalfGap, pairStaggerZ,
    rTipBot, rTipTop, rInner, rCollar, rRail, rGrip, rPad,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matMetal = makeMat('mat_crutch_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matPolymer = makeMat('mat_crutch_polymer', 'primary_surface', {
    color: pal.polymer, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_crutch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPouch = makeMat('mat_crutch_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_crutch_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBottle = makeMat('mat_crutch_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.14, metalness: 0.06, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matGlow = makeMat('mat_crutch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinic_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crutch_metal) matByName.mat_crutch_metal.color.set(p.metal);
    if (matByName.mat_crutch_polymer) matByName.mat_crutch_polymer.color.set(p.polymer);
    if (matByName.mat_crutch_rubber) matByName.mat_crutch_rubber.color.set(p.rubber);
    if (matByName.mat_crutch_pouch) matByName.mat_crutch_pouch.color.set(p.pouch);
    if (matByName.mat_crutch_trim) matByName.mat_crutch_trim.color.set(p.trim);
    if (matByName.mat_crutch_glow) {
      matByName.mat_crutch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crutch_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_crutch_glow, gHex, 1.40);
    }
  });

  const matScaleDecal = makeCanvasDecal('mat_crutch_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F8FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B8E94';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, 22, 18, 52);
    ctx2d.fillRect(11, 39, 52, 18);
    ctx2d.fillStyle = '#24303C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORTHO-04', 78, h * 0.38, w - 92);
    ctx2d.fillStyle = '#526273';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CLINIC SPEC', 78, h * 0.70, w - 92);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.05 });

  const matPouchDecal = makeCanvasDecal('mat_crutch_pouch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D0DCE6';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.5 - 12, 24, 24, 62);
    ctx2d.fillRect(w * 0.5 - 31, 43, 62, 24);
    ctx2d.fillStyle = '#2A3846';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARE KIT', w * 0.5, h - 26, w - 36);
  }, { width: 160, height: 140, roughness: 0.65, metalness: 0.02 });

  // Shared watertight procedural geometries
  const tipGeo = makeLatheProfile([
    [0, 0], [L.rTipBot, 0], [L.rTipBot * 1.02, 0.012 * S], [L.rTipBot * 0.86, 0.020 * S],
    [L.rTipBot * 0.90, 0.028 * S], [L.rTipTop * 1.15, 0.052 * S], [L.rTipTop, L.tipH], [0, L.tipH]
  ], 14);

  const lowerShaftGeo = makeLatheProfile([
    [0, L.tipH - 0.018 * S], [L.rInner, L.tipH - 0.018 * S],
    [L.rInner, L.lowerTubeTopY], [0, L.lowerTubeTopY]
  ], 12);

  const collarGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rCollar * 0.88, -0.024 * S], [L.rCollar, -0.014 * S],
    [L.rCollar, 0.036 * S], [L.rCollar * 0.92, 0.046 * S], [0, 0.046 * S]
  ], 14);

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, L.smoothness));

  const railHalfXBot = 0.020 * S;
  const railHalfXGrip = 0.058 * S;
  const railHalfXTop = 0.084 * S;

  const railGeoL = makeTaperedTube([
    [-railHalfXBot, 0.052 * S, 0],
    [-railHalfXBot * 1.45, 0.14 * S, 0],
    [-railHalfXGrip, L.gripLocalY, 0],
    [-railHalfXTop * 0.94, L.upperSpanH * 0.84, 0],
    [-railHalfXTop, L.upperSpanH + 0.016 * S, 0]
  ], [L.rRail * 1.04, L.rRail, L.rRail, L.rRail * 0.98, L.rRail * 0.96], 18, 10, { capEnds: true });

  const railGeoR = makeTaperedTube([
    [railHalfXBot, 0.052 * S, 0],
    [railHalfXBot * 1.45, 0.14 * S, 0],
    [railHalfXGrip, L.gripLocalY, 0],
    [railHalfXTop * 0.94, L.upperSpanH * 0.84, 0],
    [railHalfXTop, L.upperSpanH + 0.016 * S, 0]
  ], [L.rRail * 1.04, L.rRail, L.rRail, L.rRail * 0.98, L.rRail * 0.96], 18, 10, { capEnds: true });

  const gripLen = railHalfXGrip * 2.0 + 0.022 * S;
  const gripCoreGeo = makeLatheProfile([
    [0, -gripLen * 0.5], [0.0085 * S, -gripLen * 0.5],
    [0.0085 * S, gripLen * 0.5], [0, gripLen * 0.5]
  ], 10);

  const gripFoamHalf = railHalfXGrip - 0.011 * S;
  const gripFoamGeo = makeLatheProfile([
    [0, -gripFoamHalf],
    [L.rGrip * 0.96, -gripFoamHalf],
    [L.rGrip * 1.08, -gripFoamHalf * 0.72],
    [L.rGrip * 0.98, -gripFoamHalf * 0.35],
    [L.rGrip * 1.12, 0],
    [L.rGrip * 0.98, gripFoamHalf * 0.35],
    [L.rGrip * 1.08, gripFoamHalf * 0.72],
    [L.rGrip * 0.96, gripFoamHalf],
    [0, gripFoamHalf]
  ], 14);

  const wingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.006 * S, 0.019 * S], [0.006 * S, 0.019 * S], [0.011 * S, 0.007 * S],
    [0.011 * S, -0.007 * S], [0.006 * S, -0.019 * S], [-0.006 * S, -0.019 * S],
    [-0.011 * S, -0.007 * S], [-0.011 * S, 0.007 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));

  const padCoreGeo = makeTaperedTube([
    [-railHalfXTop - 0.014 * S, L.upperSpanH + 0.012 * S, 0],
    [-railHalfXTop * 0.5, L.upperSpanH + 0.005 * S, 0],
    [0, L.upperSpanH + 0.002 * S, 0],
    [railHalfXTop * 0.5, L.upperSpanH + 0.005 * S, 0],
    [railHalfXTop + 0.014 * S, L.upperSpanH + 0.012 * S, 0]
  ], [0.013 * S, 0.014 * S, 0.014 * S, 0.014 * S, 0.013 * S], 14, 10, {
    profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0], capEnds: true
  });

  const padFoamGeo = makeTaperedTube([
    [-railHalfXTop - 0.024 * S, L.upperSpanH + 0.026 * S, 0],
    [-railHalfXTop * 0.52, L.upperSpanH + 0.019 * S, 0],
    [0, L.upperSpanH + 0.015 * S, 0],
    [railHalfXTop * 0.52, L.upperSpanH + 0.019 * S, 0],
    [railHalfXTop + 0.024 * S, L.upperSpanH + 0.026 * S, 0]
  ], [L.rPad * 0.78, L.rPad * 1.06, L.rPad * 0.98, L.rPad * 1.06, L.rPad * 0.78], 18, 12, {
    profile: 'round', aspect: 1.32, normalHint: [0, 1, 0], capEnds: true
  });

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(railHalfXTop * 1.88, 0.036 * S, 0.022 * S, 0.006 * S, 2, L.smoothness));
  const safetyRingGeo = new THREE.TorusGeometry(L.rCollar * 0.96, 0.0055 * S, 8, 16);
  const detentHoleGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, L.rInner * 2.15, 8);
  const pushPinGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, L.rCollar * 2.35, 8);

  const extOffsets = {};
  const crutchRoots = {};

  const pairSpecs = [
    { tag: 'l', x: -L.pairHalfGap, z: L.pairStaggerZ, yaw: 0.13 },
    { tag: 'r', x: L.pairHalfGap, z: -L.pairStaggerZ, yaw: -0.15 }
  ];

  for (const spec of pairSpecs) {
    const tag = spec.tag;
    const cRoot = makeGroup(`crutch_root_${tag}`);
    cRoot.position.set(spec.x, 0, spec.z);
    cRoot.rotation.y = spec.yaw;
    animGroup.add(cRoot);
    crutchRoots[tag] = cRoot;

    // Static ground-contact lower assembly
    const tipMesh = markNamedPart(makeMesh(`crutch_tip_${tag}`, tipGeo, matRubber));
    const lowerShaft = markNamedPart(makeMesh(`crutch_lower_shaft_${tag}`, lowerShaftGeo, matMetal));
    cRoot.add(tipMesh, lowerShaft);

    for (const [hi, hy] of [0.115, 0.155, 0.195, 0.235].entries()) {
      const hole = makeMesh(`crutch_index_hole_${tag}_${hi + 1}`, detentHoleGeo, matRubber, false);
      hole.rotation.x = Math.PI * 0.5;
      hole.position.set(0, hy * S, 0);
      cRoot.add(hole);
    }

    // Telescoping prismatic height-extension joint
    const extPivot = markNamedPart(mountPivotAtLocal(`extension_${tag}_pivot`, cRoot, [0, L.collarBaseY, 0], {
      role: 'height_extension',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, L.extensionStroke] },
      defaultOpenRatio: openAmount
    }));
    const extOff = makeOffsetGroup(extPivot, `extension_${tag}_offset`, {
      pos: [0, openAmount * L.extensionStroke, 0]
    });
    extOffsets[tag] = extOff;

    const collarMesh = markNamedPart(makeMesh(`crutch_collar_${tag}`, collarGeo, matPolymer));
    const pushPin = makeMesh(`crutch_push_pin_${tag}`, pushPinGeo, matTrim);
    pushPin.rotation.x = Math.PI * 0.5;
    pushPin.position.set(0, 0.010 * S, 0);

    const safetyRing = makeMesh(`crutch_safety_ring_${tag}`, safetyRingGeo, matGlow, false);
    safetyRing.rotation.x = Math.PI * 0.5;
    safetyRing.position.set(0, 0.044 * S, 0);

    const yokeMesh = markNamedPart(makeMesh(`crutch_yoke_${tag}`, yokeGeo, matPolymer));
    yokeMesh.position.set(0, 0.082 * S, 0);

    const railL = makeMesh(`crutch_rail_a_${tag}`, railGeoL, matMetal);
    const railR = makeMesh(`crutch_rail_b_${tag}`, railGeoR, matMetal);

    const gripCore = makeMesh(`crutch_grip_core_${tag}`, gripCoreGeo, matTrim);
    gripCore.rotation.z = -Math.PI * 0.5;
    gripCore.position.set(0, L.gripLocalY, 0);

    const gripFoam = markNamedPart(makeMesh(`crutch_grip_foam_${tag}`, gripFoamGeo, matRubber));
    gripFoam.rotation.z = -Math.PI * 0.5;
    gripFoam.position.set(0, L.gripLocalY, 0);

    const nutL = makeMesh(`crutch_wingnut_a_${tag}`, wingNutGeo, matPolymer);
    nutL.position.set(-railHalfXGrip - 0.014 * S, L.gripLocalY, 0);
    const nutR = makeMesh(`crutch_wingnut_b_${tag}`, wingNutGeo, matPolymer);
    nutR.position.set(railHalfXGrip + 0.014 * S, L.gripLocalY, 0);

    const crossBar = markNamedPart(makeMesh(`crutch_crossbar_${tag}`, crossBarGeo, matPolymer));
    crossBar.position.set(0, L.upperSpanH - 0.078 * S, 0);

    const padCore = makeMesh(`crutch_pad_core_${tag}`, padCoreGeo, matPolymer);
    const padFoam = markNamedPart(makeMesh(`crutch_pad_foam_${tag}`, padFoamGeo, matRubber));

    extOff.add(
      collarMesh, pushPin, safetyRing, yokeMesh,
      railL, railR, gripCore, gripFoam, nutL, nutR,
      crossBar, padCore, padFoam
    );

    // Front and rear clinical badge decals on the upper crossbar
    mountSurfaceDecal(`crutch_badge_front_${tag}`, crossBar, matScaleDecal, [0.115 * S, 0.028 * S], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: extOff
    });
    mountSurfaceDecal(`crutch_badge_back_${tag}`, crossBar, matScaleDecal, [0.115 * S, 0.028 * S], {
      face: '-z', surfaceOffset: 0.0035 * S, parent: extOff
    });
  }

  // Optional asymmetric clinic carry pouch (left crutch) + clip-on night light & ID tag (right crutch)
  if (hasCarryPouch) {
    const extL = extOffsets.l;
    const extR = extOffsets.r;
    const pouchY = L.gripLocalY - 0.145 * S;
    const pouchW = 0.128 * S;
    const pouchH = 0.148 * S;
    const pouchD = 0.056 * S;
    const pouchZ = 0.036 * S;

    const pouchBodyGeo = makeRecessedPanel(pouchW, pouchH, pouchD, 0.011 * S, pouchH * 0.70, 0.007 * S, { upAxis: '+y' });
    const pouchBody = markNamedPart(makeMesh('crutch_pouch_body', pouchBodyGeo, matPouch));
    pouchBody.position.set(0, pouchY, pouchZ);
    extL.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(pouchW * 0.94, 0.022 * S, pouchD * 0.85, 0.006 * S, 2, L.smoothness);
    const pouchFlap = makeMesh('crutch_pouch_trim', pouchFlapGeo, matPolymer);
    pouchFlap.position.set(0, pouchY - pouchH * 0.5 + 0.014 * S, pouchZ + 0.003 * S);
    extL.add(pouchFlap);
    pouchFlapGeo.dispose();

    // Twin wrap-around mounting straps bridging the pouch to the rails (visible from back_34)
    const strapGeo = makeRoundedBox(pouchW * 0.86, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    const buckleGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 12);
    for (const [si, sy] of [pouchY + 0.038 * S, pouchY - 0.036 * S].entries()) {
      const strap = makeMesh(`crutch_pouch_strap_${si + 1}`, strapGeo, matRubber);
      strap.position.set(0, sy, 0.006 * S);
      const buckle = makeMesh(`crutch_pouch_buckle_${si + 1}`, buckleGeo, matTrim);
      buckle.position.set(0, sy, -0.012 * S);
      extL.add(strap, buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    // Tucked clinic water/medicine bottle inside the hollow pouch pocket
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.021 * S, 0], [0.022 * S, 0.095 * S],
      [0.015 * S, 0.112 * S], [0.015 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const bottleCapGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.017 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('crutch_pouch_bottle', bottleGeo, matBottle));
    bottle.position.set(-0.022 * S, pouchY - 0.028 * S, pouchZ);
    bottle.rotation.z = 0.06;
    const bottleCap = makeMesh('crutch_pouch_bottle_cap', bottleCapGeo, matPolymer);
    bottleCap.position.set(-0.029 * S, pouchY + 0.094 * S, pouchZ);
    bottleCap.rotation.z = 0.06;
    extL.add(bottle, bottleCap);
    bottleGeo.dispose();
    bottleCapGeo.dispose();

    mountSurfaceDecal('crutch_pouch_cross_decal', pouchBody, matPouchDecal, [0.072 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: extL
    });

    // Right crutch asymmetric clip-on safety LED light & rear patient ID tag
    const lightY = L.gripLocalY - 0.115 * S;
    const lightBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.032 * S, 0.007 * S, 2, L.smoothness));
    const lightBody = markNamedPart(makeMesh('crutch_clip_light_body', lightBodyGeo, matPolymer));
    lightBody.position.set(railHalfXGrip * 0.90, lightY, 0.012 * S);
    const lightLens = makeMesh('crutch_clip_light_lens', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 10), matGlow, false);
    lightLens.rotation.x = Math.PI * 0.5;
    lightLens.position.set(railHalfXGrip * 0.90, lightY, 0.028 * S);

    const idTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.008 * S, 0.003 * S, 1, 2.5));
    const idTag = makeMesh('crutch_patient_id_tag', idTagGeo, matTrim);
    idTag.position.set(-railHalfXGrip * 0.88, lightY - 0.025 * S, -0.016 * S);
    idTag.rotation.set(0.08, 0, 0.06);
    extR.add(lightBody, lightLens, idTag);
    lightBodyGeo.dispose();
    idTagGeo.dispose();

    addSocket('pouch_slot', extL, [0, pouchY + pouchH * 0.5, pouchZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // Dispose shared geometries
  tipGeo.dispose();
  lowerShaftGeo.dispose();
  collarGeo.dispose();
  yokeGeo.dispose();
  railGeoL.dispose();
  railGeoR.dispose();
  gripCoreGeo.dispose();
  gripFoamGeo.dispose();
  wingNutGeo.dispose();
  padCoreGeo.dispose();
  padFoamGeo.dispose();
  crossBarGeo.dispose();
  safetyRingGeo.dispose();
  detentHoleGeo.dispose();
  pushPinGeo.dispose();

  // Interactive handgrip sockets on the moving upper frames
  addSocket('grip_l', extOffsets.l, [0, L.gripLocalY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });
  addSocket('grip_r', extOffsets.r, [0, L.gripLocalY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });

  // Analytical colliders per crutch
  addAutoCollider(crutchRoots.l, {
    name: 'col_crutch_l', type: 'box', parentNode: crutchRoots.l, layer: 'prop'
  });
  addAutoCollider(crutchRoots.r, {
    name: 'col_crutch_r', type: 'box', parentNode: crutchRoots.r, layer: 'prop'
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