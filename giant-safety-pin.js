// Asset: giant_safety_pin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized giant crafting safety pin with helical spring coil, open-channel clasp hood,
// zeroed lever_pivot needle arm, tactile grip sleeve, and optional tailor's cloth tag + enamel beads.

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
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_mechanism', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'tailor', 'safety_pin', 'giant', 'prop', 'hardware', 'sewing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of safety pin loop for threading fabric rolls, rings, or glowing crafting pickups',
    top_stack: 'Upper spine of hinged needle arm for attaching hanging charms or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'antique_brass', 'rose_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinLength: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.50,
      step: 0.05
    },
    hasFabricTag: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Steel Pin',
      values: { colorway: 'brushed_steel', accentColor: '', pinLength: 1.18, hasFabricTag: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Pin',
      values: { colorway: 'antique_brass', accentColor: '', pinLength: 0.90, hasFabricTag: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Rose Atelier Pin',
      values: { colorway: 'rose_atelier', accentColor: '', pinLength: 1.50, hasFabricTag: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Unlatched Pin',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', pinLength: 1.25, hasFabricTag: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide-Open Tailor Pin',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', pinLength: 1.35, hasFabricTag: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_wooden_spool',
    'tailor_brass_shears',
    'giant_pincushion_stool',
    'giant_sewing_thimble'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'antique_brass', 'rose_atelier'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinLength = clamp(options.pinLength, 0.90, 1.50, 1.18);
  const hasFabricTag = options.hasFabricTag !== undefined ? Boolean(options.hasFabricTag) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinLength, hasFabricTag, openAmount, nightMode, scale: scaleVal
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
    brushed_steel: {
      metal: '#B8C4D0', trim: '#46505E', brass: '#D4A24C',
      grip: '#5A3A22', cloth: '#C93B4B', clothAlt: '#FFF6E5',
      beadA: '#2F6FD6', beadB: '#FF9E2C', gem: '#00E5FF'
    },
    antique_brass: {
      metal: '#D4A24C', trim: '#5E4528', brass: '#E8C06A',
      grip: '#47301E', cloth: '#3B8C5A', clothAlt: '#F2E5C6',
      beadA: '#C93B4B', beadB: '#FFF6E5', gem: '#FF9E2C'
    },
    rose_atelier: {
      metal: '#D89A8E', trim: '#5B3F46', brass: '#E5BE7A',
      grip: '#4B3A42', cloth: '#2F6FD6', clothAlt: '#FCECE8',
      beadA: '#FF3B6B', beadB: '#E2C285', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalLen = pinLength * S;
  const rWire = 0.032 * S;
  const rCoil = 0.145 * S;
  const coilY = rCoil + rWire;
  const coilX = -totalLen * 0.5 + rCoil + rWire;
  const claspLen = 0.25 * S;
  const claspH = 0.30 * S;
  const claspX = totalLen * 0.5 - claspLen * 0.5;
  const spineY = 0.056 * S;
  const rGrip = 0.046 * S;
  const rNeedle = rWire * 0.86;
  const claspCatchY = coilY + rCoil * 0.62;
  const claspChannelHalfZ = rNeedle * 1.55;
  const claspWallT = 0.022 * S;
  const pinSpan = claspX - coilX;
  const openMaxRad = 0.84;

  const L = strictLayout({
    S, totalLen, rWire, rCoil, coilY, coilX, claspLen, claspH, claspX,
    spineY, rGrip, rNeedle, claspCatchY, claspChannelHalfZ, claspWallT,
    pinSpan, openMaxRad, hasFabricTag
  });

  const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_pin_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.35
  });
  const matCloth = makeMat('mat_pin_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.42
  });
  const matClothAlt = makeMat('mat_pin_cloth_alt', 'cloth_accent', {
    color: pal.clothAlt, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.36
  });
  const matBeadA = makeMat('mat_pin_bead_a', 'primary_surface', {
    color: pal.beadA, roughness: 0.36, metalness: 0.08
  });
  const matBeadB = makeMat('mat_pin_bead_b', 'primary_surface', {
    color: pal.beadB, roughness: 0.36, metalness: 0.08
  });
  const matGem = makeMat('mat_pin_lock_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
    if (matByName.mat_pin_trim) matByName.mat_pin_trim.color.set(p.trim);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_grip) matByName.mat_pin_grip.color.set(p.grip);
    if (matByName.mat_pin_cloth) matByName.mat_pin_cloth.color.set(p.cloth);
    if (matByName.mat_pin_cloth_alt) matByName.mat_pin_cloth_alt.color.set(p.clothAlt);
    if (matByName.mat_pin_bead_a) matByName.mat_pin_bead_a.color.set(p.beadA);
    if (matByName.mat_pin_bead_b) matByName.mat_pin_bead_b.color.set(p.beadB);
    if (matByName.mat_pin_lock_gem) {
      matByName.mat_pin_lock_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pin_lock_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_pin_lock_gem, gHex, 1.35);
    }
  });

  // 1. Helical Spring Coil (-X anchor)
  const coilPts = [];
  const coilSteps = lodSeg(34, 20);
  const coilTurns = 1.75;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = -Math.PI * 0.5 + t * Math.PI * 2 * coilTurns;
    const zOff = (t - 0.5) * L.rWire * 2.15;
    coilPts.push([
      L.coilX + Math.cos(ang) * L.rCoil,
      L.coilY + Math.sin(ang) * L.rCoil,
      zOff
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rWire, lodSeg(36, 20), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('pin_spring_coil', coilGeo, matMetal));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const hubHalfZ = L.rWire * 2.4;
  const hubGeo = makeLatheProfile([
    [0, -hubHalfZ],
    [L.rCoil * 0.56, -hubHalfZ],
    [L.rCoil * 0.64, -hubHalfZ * 0.78],
    [L.rCoil * 0.52, -hubHalfZ * 0.45],
    [L.rCoil * 0.52, hubHalfZ * 0.45],
    [L.rCoil * 0.64, hubHalfZ * 0.78],
    [L.rCoil * 0.56, hubHalfZ],
    [0, hubHalfZ]
  ], lodSeg(18, 12));
  const coilHub = markNamedPart(makeMesh('pin_coil_hub', hubGeo, matTrim));
  coilHub.rotation.x = Math.PI * 0.5;
  coilHub.position.set(L.coilX, L.coilY, 0);
  animGroup.add(coilHub);
  hubGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoil * 0.34, 0],
    [L.rCoil * 0.30, 0.016 * S],
    [L.rCoil * 0.14, 0.026 * S],
    [0, 0.028 * S]
  ], lodSeg(14, 10)));
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const cap = makeMesh(`pin_coil_cap_${sideTag}`, capGeo, matBrass);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(L.coilX, L.coilY, sz * (hubHalfZ - 0.004 * S));
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 2. Lower Spine Bar & Tactile Grip Sleeve
  const spineZStart = -L.rWire * 1.08;
  const spinePts = [
    [L.coilX, L.rWire, spineZStart],
    [L.coilX + L.pinSpan * 0.14, L.spineY, spineZStart * 0.35],
    [L.coilX + L.pinSpan * 0.50, L.spineY, 0],
    [L.coilX + L.pinSpan * 0.86, L.spineY, 0],
    [L.claspX + L.claspLen * 0.08, L.spineY + 0.010 * S, 0]
  ];
  const spineGeo = makeTaperedTube(spinePts, L.rWire, lodSeg(24, 14), lodSeg(12, 8), {
    profile: 'round', capEnds: true
  });
  const spineMesh = markNamedPart(makeMesh('pin_lower_spine', spineGeo, matMetal));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rWire * 1.32, -0.024 * S],
    [L.rWire * 1.42, -0.012 * S],
    [L.rWire * 1.42, 0.012 * S],
    [L.rWire * 1.32, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(14, 10)));
  const ferruleL = makeMesh('pin_spine_collar_l', ferruleGeo, matBrass);
  ferruleL.rotation.z = -Math.PI * 0.5;
  ferruleL.position.set(L.coilX + L.pinSpan * 0.14, L.spineY, spineZStart * 0.35);
  animGroup.add(ferruleL);

  const ferruleR = makeMesh('pin_spine_collar_r', ferruleGeo, matBrass);
  ferruleR.rotation.z = -Math.PI * 0.5;
  ferruleR.position.set(L.claspX - L.claspLen * 0.44, L.spineY + 0.004 * S, 0);
  animGroup.add(ferruleR);
  ferruleGeo.dispose();

  const gripLen = Math.min(0.28 * S, L.pinSpan * 0.34);
  const gripCenterX = L.coilX + L.pinSpan * 0.42;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rGrip * 0.88, -gripLen * 0.5],
    [L.rGrip, -gripLen * 0.40],
    [L.rGrip * 0.94, -gripLen * 0.22],
    [L.rGrip, -gripLen * 0.08],
    [L.rGrip, gripLen * 0.08],
    [L.rGrip * 0.94, gripLen * 0.22],
    [L.rGrip, gripLen * 0.40],
    [L.rGrip * 0.88, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], lodSeg(16, 10));
  const gripMesh = markNamedPart(makeMesh('pin_grip_sleeve', gripGeo, matGrip));
  gripMesh.rotation.z = -Math.PI * 0.5;
  gripMesh.position.set(gripCenterX, L.spineY, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripRingGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rGrip * 1.06, -0.012 * S],
    [L.rGrip * 1.08, 0],
    [L.rGrip * 1.06, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  for (const [rTag, sx] of [['l', -1], ['r', 1]]) {
    const ring = makeMesh(`pin_grip_ring_${rTag}`, gripRingGeo, matTrim);
    ring.rotation.z = -Math.PI * 0.5;
    ring.position.set(gripCenterX + sx * (gripLen * 0.5 + 0.006 * S), L.spineY, 0);
    animGroup.add(ring);
  }
  gripRingGeo.dispose();

  // 3. Open-Channel Clasp Hood Guard (+X, zero sweep interference for lever_pivot)
  const claspHalfL = L.claspLen * 0.5;
  const claspTotalZ = (L.claspChannelHalfZ + L.claspWallT) * 2;
  const saddleH = 0.092 * S;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.claspLen * 0.94, saddleH, claspTotalZ, 0.016 * S, 2, 2.4));
  const claspSaddle = markNamedPart(makeMesh('clasp_base_saddle', saddleGeo, matTrim));
  claspSaddle.position.set(L.claspX, saddleH * 0.5, 0);
  animGroup.add(claspSaddle);
  saddleGeo.dispose();

  const cheekPts = [
    [-claspHalfL * 0.95, 0.04 * S],
    [claspHalfL * 0.65, 0.04 * S],
    [claspHalfL * 1.02, L.claspH * 0.34],
    [claspHalfL * 0.96, L.claspH * 0.84],
    [claspHalfL * 0.42, L.claspH * 1.04],
    [-claspHalfL * 0.72, L.claspH * 0.96],
    [-claspHalfL * 1.00, L.claspH * 0.62]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.claspWallT, 0.007 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const cheekCenterZ = L.claspChannelHalfZ + L.claspWallT * 0.5;
  const cheekF = markNamedPart(makeMesh('clasp_cheek_f', cheekGeo, matMetal));
  cheekF.position.set(L.claspX, 0.012 * S, cheekCenterZ);
  animGroup.add(cheekF);

  const cheekB = markNamedPart(makeMesh('clasp_cheek_b', cheekGeo, matMetal));
  cheekB.position.set(L.claspX, 0.012 * S, -cheekCenterZ);
  animGroup.add(cheekB);
  cheekGeo.dispose();

  const noseCapW = 0.064 * S;
  const noseCapH = L.claspH * 0.74;
  const noseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(noseCapW, noseCapH, claspTotalZ * 0.96, 0.018 * S, 2, 2.3));
  const noseCap = markNamedPart(makeMesh('clasp_nose_cap', noseCapGeo, matBrass));
  noseCap.position.set(L.claspX + claspHalfL * 0.82, saddleH * 0.6 + noseCapH * 0.5, 0);
  animGroup.add(noseCap);
  noseCapGeo.dispose();

  const catchH = 0.036 * S;
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.claspLen * 0.44, catchH, L.claspChannelHalfZ * 1.85, 0.008 * S, 1, 2.6));
  const catchLip = makeMesh('clasp_catch_lip', catchGeo, matBrass);
  catchLip.position.set(L.claspX + claspHalfL * 0.06, L.claspCatchY - L.rNeedle - catchH * 0.52, 0);
  animGroup.add(catchLip);
  catchGeo.dispose();

  const rRivet = 0.015 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 10, 8);
  const cheekOuterZ = L.claspChannelHalfZ + L.claspWallT;
  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    const riv = makeMesh(`clasp_rivet_${sideTag}`, rivetGeo, matBrass);
    riv.position.set(L.claspX - claspHalfL * 0.56, L.claspH * 0.34, sz * (cheekOuterZ + 0.003 * S));
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.038 * S, 0.014 * S],
    [0.026 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(16, 10)));
  const lockBezel = markNamedPart(makeMesh('clasp_lock_bezel', bezelGeo, matBrass));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(L.claspX + claspHalfL * 0.14, L.claspH * 0.68, cheekOuterZ - 0.002 * S);
  animGroup.add(lockBezel);
  bezelGeo.dispose();

  const lockGem = markNamedPart(makeMesh('clasp_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0))), matGem, false));
  lockGem.position.set(L.claspX + claspHalfL * 0.14, L.claspH * 0.68, cheekOuterZ + 0.016 * S);
  animGroup.add(lockGem);

  const matHallmark = makeCanvasDecal('mat_clasp_hallmark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#E5BE7A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E5BE7A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 01', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('clasp_hallmark_f', cheekF, matHallmark, [0.115 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [-0.010 * S, -0.036 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('clasp_hallmark_b', cheekB, matHallmark, [0.115 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [0.006 * S, 0.008 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Articulated Needle Arm (Zeroed lever_pivot at spring coil axis)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.coilX, L.coilY, 0], {
    role: 'pin_needle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 52] },
    defaultOpenRatio: openAmount
  }));
  const needleOffset = makeOffsetGroup(leverPivot, 'needle_open_offset', {
    rot: [0, 0, openAmount * L.openMaxRad]
  });

  const needleStartY = L.rCoil;
  const needleTipLocalX = L.pinSpan + claspHalfL * 0.22;
  const needleTipLocalY = L.claspCatchY - L.coilY;
  const needleStartZ = L.rWire * 1.06;
  const needlePts = [
    [-0.018 * S, needleStartY, needleStartZ],
    [L.pinSpan * 0.14, needleStartY * 0.96, needleStartZ * 0.32],
    [L.pinSpan * 0.55, needleStartY * 0.78 + needleTipLocalY * 0.22, 0],
    [needleTipLocalX - 0.11 * S, needleTipLocalY + 0.006 * S, 0]
  ];
  const needleGeo = makeTaperedTube(
    needlePts,
    [L.rWire * 0.96, L.rNeedle, L.rNeedle * 0.92, L.rNeedle * 0.74],
    lodSeg(24, 14),
    lodSeg(12, 8),
    { profile: 'round', capEnds: true }
  );
  const needleShaft = markNamedPart(makeMesh('needle_shaft', needleGeo, matMetal));
  needleOffset.add(needleShaft);
  needleGeo.dispose();

  const tipLen = 0.125 * S;
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rNeedle * 0.76, 0],
    [L.rNeedle * 0.56, tipLen * 0.45],
    [L.rNeedle * 0.22, tipLen * 0.82],
    [0, tipLen]
  ], lodSeg(14, 10));
  const needleTip = markNamedPart(makeMesh('needle_tip_cone', tipGeo, matBrass));
  const tipSlopeAng = Math.atan2(needleTipLocalY - (needleStartY * 0.78 + needleTipLocalY * 0.22), needleTipLocalX - L.pinSpan * 0.55);
  needleTip.rotation.z = -Math.PI * 0.5 + tipSlopeAng;
  needleTip.position.set(needleTipLocalX - 0.118 * S, needleTipLocalY + 0.007 * S, 0);
  needleOffset.add(needleTip);
  tipGeo.dispose();

  const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rWire * 1.24, -0.022 * S],
    [L.rWire * 1.34, 0],
    [L.rWire * 1.24, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(14, 10)));
  const needleCollar = makeMesh('needle_shoulder_collar', shoulderGeo, matBrass);
  needleCollar.rotation.z = -Math.PI * 0.5 + tipSlopeAng;
  needleCollar.position.set(L.pinSpan * 0.15, needleStartY * 0.955, needleStartZ * 0.28);
  needleOffset.add(needleCollar);
  shoulderGeo.dispose();

  const thumbGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const thumbGrip = markNamedPart(makeMesh('needle_thumb_grip', thumbGripGeo, matTrim));
  const thumbX = L.pinSpan * 0.62;
  const thumbY = needleStartY * 0.72 + needleTipLocalY * 0.28;
  thumbGrip.position.set(thumbX, thumbY + L.rNeedle * 0.78, 0);
  thumbGrip.rotation.z = tipSlopeAng;
  needleOffset.add(thumbGrip);
  thumbGripGeo.dispose();

  // 5. Optional Tailor's Fabric Ribbon Tag & Enamel Beads (structure toggle)
  if (L.hasFabricTag) {
    const tagAnchorX = L.coilX - L.rCoil;
    const tagAnchorY = L.coilY;

    const grommet = makeMesh('fabric_grommet_ring', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 16), matBrass);
    grommet.rotation.y = Math.PI * 0.28;
    grommet.position.set(tagAnchorX - 0.026 * S, tagAnchorY - 0.008 * S, 0);
    animGroup.add(grommet);

    const loopPts = [
      [tagAnchorX - 0.018 * S, tagAnchorY + 0.014 * S, 0.014 * S],
      [tagAnchorX - 0.068 * S, tagAnchorY - 0.004 * S, 0.022 * S],
      [tagAnchorX - 0.095 * S, tagAnchorY - 0.026 * S, 0.008 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.016 * S, 10, 8, { profile: 'strap', aspect: 0.45, capEnds: true });
    const ribbonLoop = makeMesh('fabric_ribbon_loop', loopGeo, matCloth);
    animGroup.add(ribbonLoop);
    loopGeo.dispose();

    const tailW = 0.115 * S;
    const tailH = 0.145 * S;
    const tailGeoA = makeSubdividedSheet(tailW, tailH, 0.010 * S, {
      segX: 6, segY: 8, topWidthRatio: 0.62, bottomWidthRatio: 1.08,
      curveZ: 0.024 * S, slopeZ: 0.045 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const ribbonTailA = markNamedPart(makeMesh('fabric_ribbon_tail_a', tailGeoA, matCloth));
    ribbonTailA.position.set(tagAnchorX - 0.098 * S, tagAnchorY - 0.018 * S, 0.008 * S);
    ribbonTailA.rotation.set(0.08, -0.35, -0.22);
    animGroup.add(ribbonTailA);
    tailGeoA.dispose();

    const tailGeoB = makeSubdividedSheet(tailW * 0.78, tailH * 0.82, 0.009 * S, {
      segX: 5, segY: 6, topWidthRatio: 0.64, bottomWidthRatio: 1.0,
      curveZ: -0.018 * S, slopeZ: -0.036 * S, pleatAmp: 0.004 * S, pleatCount: 2, centered: false
    });
    const ribbonTailB = makeMesh('fabric_ribbon_tail_b', tailGeoB, matClothAlt);
    ribbonTailB.position.set(tagAnchorX - 0.092 * S, tagAnchorY - 0.020 * S, -0.012 * S);
    ribbonTailB.rotation.set(-0.06, -0.20, -0.18);
    animGroup.add(ribbonTailB);
    tailGeoB.dispose();

    const matTagDecal = makeCanvasDecal('mat_fabric_tag_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 6;
      ctx2d.setLineDash([10, 8]);
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TAILOR', w * 0.5, h * 0.40, w - 40);
      ctx2d.fillStyle = '#E5BE7A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('XL PIN', w * 0.5, h * 0.70, w - 40);
    }, { width: 128, height: 128, roughness: 0.82, metalness: 0.02 });

    mountSurfaceDecal('fabric_tag_decal', ribbonTailA, matTagDecal, [tailW * 0.72, tailH * 0.58], {
      face: '+z',
      offsetUV: [0, -tailH * 0.08],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const rBead = 0.047 * S;
    const beadGeo = makeLatheProfile([
      [0, -0.028 * S],
      [rBead * 0.65, -0.028 * S],
      [rBead, -0.012 * S],
      [rBead, 0.012 * S],
      [rBead * 0.65, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(14, 10));
    const beadStartX = gripCenterX + gripLen * 0.5 + 0.054 * S;
    const beadMats = [matBeadA, matBrass, matBeadB];
    for (let i = 0; i < 3; i++) {
      const bead = makeMesh(`charm_bead_${i + 1}`, beadGeo, beadMats[i]);
      bead.rotation.z = -Math.PI * 0.5;
      bead.position.set(beadStartX + i * 0.056 * S, L.spineY, 0);
      animGroup.add(bead);
    }
    beadGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.coilX + L.pinSpan * 0.48, L.coilY * 0.92, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', needleOffset, [thumbX, thumbY + L.rNeedle * 1.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_safety_pin_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(needleOffset, {
    name: 'col_safety_pin_needle',
    type: 'box',
    parentNode: needleOffset,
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