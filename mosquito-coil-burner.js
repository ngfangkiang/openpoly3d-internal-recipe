// Asset: mosquito_coil_burner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Tabletop hinged mosquito coil burner with vented dome lid, spiral coil, ember, and bail handle.

export const meta = {
  id: 'mosquito_coil_burner',
  name: 'Mosquito Coil Burner',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'smoke_emitter', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'mosquito', 'coil', 'burner', 'summer', 'incense', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of ash tray above the spiral coil for smoke trail VFX or incense refills',
    top_stack: 'Top finial apex of the hinged vented lid for small lightweight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enamel_sage',
      options: ['enamel_sage', 'cast_iron_night', 'terracotta_summer']
    },
    burnerDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.17,
      max: 0.28,
      step: 0.01
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.4,
      step: 0.05
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLitCoil: {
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Enamel Sage Burner',
      values: { colorway: 'enamel_sage', burnerDiameter: 0.22, scale: 1.0, hasCarryHandle: true, hasLitCoil: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Cast Iron',
      values: { colorway: 'cast_iron_night', burnerDiameter: 0.17, scale: 0.8, hasCarryHandle: false, hasLitCoil: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Terracotta Burner',
      values: { colorway: 'terracotta_summer', burnerDiameter: 0.28, scale: 1.35, hasCarryHandle: true, hasLitCoil: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Glowing Campfire Ember',
      values: { colorway: 'cast_iron_night', burnerDiameter: 0.23, scale: 1.05, hasCarryHandle: true, hasLitCoil: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Tabletop Terracotta',
      values: { colorway: 'terracotta_summer', burnerDiameter: 0.25, scale: 1.0, hasCarryHandle: false, hasLitCoil: true, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_brass_lantern',
    'foldable_camp_stool',
    'enamel_camping_mug',
    'bamboo_picnic_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enamel_sage', 'cast_iron_night', 'terracotta_summer'], 'enamel_sage');
  const burnerDiameter = clamp(options.burnerDiameter, 0.17, 0.28, 0.22);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasLitCoil = options.hasLitCoil !== undefined ? Boolean(options.hasLitCoil) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, burnerDiameter, scale: scaleVal, hasCarryHandle, hasLitCoil, openAmount, nightMode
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
    enamel_sage:       { body: '#5C8A6D', iron: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', coil: '#3F6E42', ash: '#B8BDC2', ember: '#FF5A1F' },
    cast_iron_night:   { body: '#3B424D', iron: '#2A2F38', brass: '#D9A952', wood: '#7D512D', coil: '#36613A', ash: '#AEB4BA', ember: '#FF4D1A' },
    terracotta_summer: { body: '#C46847', iron: '#4A3A32', brass: '#E0B158', wood: '#8E5B32', coil: '#467848', ash: '#C4C0B8', ember: '#FF6B24' }
  };
  const pal = PALETTES[colorway] || PALETTES.enamel_sage;

  const S = scaleVal;
  const rRim = burnerDiameter * 0.5 * S;
  const rBase = rRim * 0.80;
  const footH = 0.018 * S;
  const rFoot = 0.014 * S;
  const basinH = 0.056 * S;
  const rimY = footH + basinH;
  const floorY = footH + 0.012 * S;
  const lidDomeH = 0.044 * S;
  const rLidCap = rRim * 0.66;
  const finialH = 0.024 * S;
  const lidTopY = lidDomeH + finialH;
  const coilY = floorY + 0.024 * S;
  const rCoilMin = 0.012 * S;
  const rCoilMax = rRim * 0.76;
  const rHandle = rRim + 0.016 * S;

  const L = strictLayout({
    S, rRim, rBase, footH, rFoot, basinH, rimY, floorY,
    lidDomeH, rLidCap, finialH, lidTopY, coilY, rCoilMin, rCoilMax, rHandle,
    hasCarryHandle, hasLitCoil
  });

  const bodyRough = colorway === 'cast_iron_night' ? 0.58 : (colorway === 'terracotta_summer' ? 0.72 : 0.42);
  const matBody = makeMat('mat_burner_body', 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: colorway === 'cast_iron_night' ? 0.24 : 0.06,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_burner_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_burner_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCoil = makeMat('mat_coil_green', 'stone_mineral', {
    color: pal.coil, roughness: 0.88, metalness: 0.0
  });
  const matAsh = makeMat('mat_ash_bed', 'stone_mineral', {
    color: pal.ash, roughness: 0.91, metalness: 0.0
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: pal.ember, roughness: 0.14, metalness: 0.05,
    emissive: pal.ember, emissiveIntensity: nightMode ? 2.1 : 0.55,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.55,
    nightEmissive: '#FF5500', nightEmissiveIntensity: 2.1
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enamel_sage;
    if (matByName.mat_burner_body) matByName.mat_burner_body.color.set(p.body);
    if (matByName.mat_burner_iron) matByName.mat_burner_iron.color.set(p.iron);
    if (matByName.mat_burner_brass) matByName.mat_burner_brass.color.set(p.brass);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_coil_green) matByName.mat_coil_green.color.set(p.coil);
    if (matByName.mat_ash_bed) matByName.mat_ash_bed.color.set(p.ash);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(p.ember);
      setDayEmissive(matByName.mat_ember_core, p.ember, 0.55);
      setNightEmissive(matByName.mat_ember_core, '#FF5500', 2.1);
    }
  });

  const radialSeg = lodSeg(28, 18);

  const basinPairs = [
    [0, L.footH],
    [L.rBase * 0.86, L.footH],
    [L.rBase, L.footH + 0.006 * S],
    [L.rRim * 0.97, L.footH + L.basinH * 0.48],
    [L.rRim, L.rimY - 0.004 * S],
    [L.rRim * 0.96, L.rimY],
    [L.rRim * 0.89, L.rimY],
    [L.rRim * 0.86, L.floorY + 0.008 * S],
    [L.rBase * 0.80, L.floorY],
    [0, L.floorY]
  ];
  const basinGeo = makeLatheProfile(basinPairs, radialSeg);
  const basinMesh = markNamedPart(makeMesh('burner_basin', basinGeo, matBody));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rRim * 0.985, 0.0048 * S, 8, radialSeg);
  const rimBand = markNamedPart(makeMesh('burner_brass_rim', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.rimY - 0.002 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const footPairs = [
    [0, 0],
    [L.rFoot * 0.72, 0],
    [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.85, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const footGeo = makeLatheProfile(footPairs, lodSeg(14, 10));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const fx = Math.cos(ang) * L.rBase * 0.76;
    const fz = Math.sin(ang) * L.rBase * 0.76;
    const foot = makeMesh(`burner_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const stud = makeMesh(`burner_stud_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.cos(ang) * (L.rRim * 0.97), L.footH + L.basinH * 0.52, Math.sin(ang) * (L.rRim * 0.97));
    animGroup.add(stud);
  }
  footGeo.dispose();

  const pinPairs = [
    [0, L.floorY - 0.003 * S],
    [0.015 * S, L.floorY - 0.003 * S],
    [0.013 * S, L.floorY + 0.004 * S],
    [0.0048 * S, L.floorY + 0.007 * S],
    [0.0036 * S, L.coilY + 0.005 * S],
    [0.0014 * S, L.coilY + 0.011 * S],
    [0, L.coilY + 0.012 * S]
  ];
  const pinGeo = makeLatheProfile(pinPairs, lodSeg(12, 8));
  const pinMesh = markNamedPart(makeMesh('coil_holder_pin', pinGeo, matBrass));
  animGroup.add(pinMesh);
  pinGeo.dispose();

  if (L.hasLitCoil) {
    const ashPairs = [
      [0, L.floorY - 0.002 * S],
      [L.rBase * 0.76, L.floorY - 0.002 * S],
      [L.rBase * 0.72, L.floorY + 0.0045 * S],
      [L.rBase * 0.35, L.floorY + 0.006 * S],
      [0, L.floorY + 0.005 * S]
    ];
    const ashGeo = makeLatheProfile(ashPairs, lodSeg(18, 12));
    const ashMesh = markNamedPart(makeMesh('burner_ash_bed', ashGeo, matAsh));
    animGroup.add(ashMesh);
    ashGeo.dispose();

    const coilPts = [];
    const totalTurns = 3.15;
    const sampleCount = 52;
    const maxAngle = totalTurns * Math.PI * 2;
    for (let i = 0; i <= sampleCount; i++) {
      const t = i / sampleCount;
      const theta = t * maxAngle;
      const rad = L.rCoilMin + (L.rCoilMax - L.rCoilMin) * t;
      coilPts.push([Math.cos(theta) * rad, L.coilY, Math.sin(theta) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0042 * S, lodSeg(64, 38), 6, {
      profile: 'rect',
      aspect: 1.45,
      normalHint: [0, 1, 0]
    });
    const coilMesh = markNamedPart(makeMesh('mosquito_spiral_coil', coilGeo, matCoil));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const tipA = coilPts[coilPts.length - 1];
    const tipPrev = coilPts[coilPts.length - 2];
    const dx = tipA[0] - tipPrev[0];
    const dz = tipA[2] - tipPrev[2];
    const dLen = Math.hypot(dx, dz) || 1;
    const tx = dx / dLen;
    const tz = dz / dLen;

    const emberPts = [
      tipA,
      [tipA[0] + tx * 0.005 * S, L.coilY, tipA[2] + tz * 0.005 * S],
      [tipA[0] + tx * 0.010 * S, L.coilY - 0.0008 * S, tipA[2] + tz * 0.010 * S]
    ];
    const emberGeo = makeTaperedTube(emberPts, [0.0043 * S, 0.0040 * S, 0.0032 * S], 6, 6, {
      profile: 'round',
      normalHint: [0, 1, 0]
    });
    const emberMesh = markNamedPart(makeMesh('coil_glowing_ember', emberGeo, matEmber, false));
    animGroup.add(emberMesh);
    emberGeo.dispose();

    const charTipPts = [
      emberPts[2],
      [emberPts[2][0] + tx * 0.007 * S, L.coilY - 0.0018 * S, emberPts[2][2] + tz * 0.007 * S]
    ];
    const charGeo = makeTaperedTube(charTipPts, [0.0031 * S, 0.0022 * S], 4, 6, {
      profile: 'round',
      normalHint: [0, 1, 0]
    });
    const charMesh = makeMesh('coil_charred_ash_tip', charGeo, matAsh);
    animGroup.add(charMesh);
    charGeo.dispose();
  }

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0.015 * S, -0.016 * S], [0, -0.022 * S], [-0.015 * S, -0.016 * S]],
    0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('burner_front_clasp', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.rimY - 0.014 * S, L.rRim + 0.002 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const claspKnobGeo = new THREE.SphereGeometry(0.0062 * S, 10, 8);
  const claspKnob = makeMesh('burner_clasp_stud', claspKnobGeo, matIron);
  claspKnob.position.set(0, L.rimY - 0.014 * S, L.rRim + 0.008 * S);
  animGroup.add(claspKnob);
  claspKnobGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.036 * S, 10);
  const hingeKnuckle = markNamedPart(makeMesh('burner_rear_hinge', hingeKnuckleGeo, matBrass));
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.rimY, -L.rRim - 0.002 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.020 * S, 0.010 * S, 0.002 * S, 1, 2.5));
  for (const [idx, sx] of [-0.011 * S, 0.011 * S].entries()) {
    const strap = makeMesh(`burner_hinge_strap_${idx + 1}`, strapGeo, matIron);
    strap.position.set(sx, L.rimY - 0.010 * S, -L.rRim - 0.001 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_burner_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KATORI', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('NO. 08', w * 0.5, h * 0.74, w - 36);
  }, { width: 192, height: 96, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('burner_front_badge', basinMesh, matBadgeDecal, [0.056 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidPairs = [
    [0, L.lidDomeH - 0.006 * S],
    [L.rLidCap * 0.92, L.lidDomeH - 0.006 * S],
    [L.rRim * 0.91, 0.008 * S],
    [L.rRim * 0.94, 0],
    [L.rRim * 1.02, 0],
    [L.rRim * 1.03, 0.010 * S],
    [L.rRim * 0.90, L.lidDomeH * 0.64],
    [L.rLidCap, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPairs, radialSeg);
  const lidMesh = markNamedPart(makeMesh('burner_vented_lid', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.rRim);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCollarGeo = new THREE.TorusGeometry(L.rRim * 1.015, 0.0042 * S, 8, radialSeg);
  const lidCollar = makeMesh('lid_brass_collar', lidCollarGeo, matBrass);
  lidCollar.rotation.x = Math.PI * 0.5;
  lidCollar.position.set(0, 0.004 * S, L.rRim);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.005 * S, L.rRim * 0.62, 0.0018 * S, 1, 2.4));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const rib = makeMesh(`lid_vent_rib_${i + 1}`, ribGeo, matBrass);
    rib.position.set(Math.sin(a) * L.rRim * 0.36, L.lidDomeH + 0.0015 * S, L.rRim + Math.cos(a) * L.rRim * 0.36);
    rib.rotation.y = a;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const finialPairs = [
    [0, L.lidDomeH - 0.003 * S],
    [0.019 * S, L.lidDomeH - 0.003 * S],
    [0.016 * S, L.lidDomeH + 0.004 * S],
    [0.007 * S, L.lidDomeH + 0.009 * S],
    [0.013 * S, L.lidDomeH + 0.017 * S],
    [0.009 * S, L.lidTopY - 0.002 * S],
    [0, L.lidTopY]
  ];
  const finialGeo = makeLatheProfile(finialPairs, lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('lid_lotus_finial', finialGeo, matBrass));
  finialMesh.position.set(0, 0, L.rRim);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.007 * S, 0.002 * S, 1, 2.6));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, 0.002 * S, L.rRim * 2.025);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const matVentDecal = makeCanvasDecal('mat_lid_vent_filigree', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * rOuter * 0.62, cy + Math.sin(a) * rOuter * 0.62);
      ctx2d.rotate(a);
      ctx2d.fillStyle = '#1D2126';
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, rOuter * 0.16, rOuter * 0.065, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();
      ctx2d.restore();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.25 });
  const ventDecalDia = L.rLidCap * 1.78;
  mountSurfaceDecal('lid_top_vent_pattern', lidMesh, matVentDecal, [ventDecalDia, ventDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  if (L.hasCarryHandle) {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, 0.020 * S, 0.003 * S, 1, 2.5));
    for (const [idx, sx] of [-1, 1].entries()) {
      const ear = makeMesh(`handle_ear_${idx === 0 ? 'r' : 'l'}`, earGeo, matBrass);
      ear.position.set(sx * (L.rRim + 0.003 * S), L.rimY - 0.012 * S, 0);
      animGroup.add(ear);

      const earRiv = makeMesh(`handle_ear_rivet_${idx === 0 ? 'r' : 'l'}`, rivetGeo, matIron);
      earRiv.position.set(sx * (L.rRim + 0.009 * S), L.rimY - 0.012 * S, 0);
      animGroup.add(earRiv);
    }
    earGeo.dispose();

    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.rimY - 0.010 * S, 0], {
      role: 'carry_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 70] }
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.98, 0, 0] });

    const bailPts = [];
    const bailSegs = 18;
    for (let i = 0; i <= bailSegs; i++) {
      const a = Math.PI - (i / bailSegs) * Math.PI;
      bailPts.push([Math.cos(a) * L.rHandle, Math.sin(a) * (L.rHandle * 0.92), 0]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0036 * S, lodSeg(26, 16), 8, { profile: 'round' });
    const bailMesh = markNamedPart(makeMesh('carry_bail_wire', bailGeo, matBrass));
    handleOffset.add(bailMesh);
    bailGeo.dispose();

    const gripLen = 0.068 * S;
    const gripPairs = [
      [0, -gripLen * 0.5],
      [0.0085 * S, -gripLen * 0.5],
      [0.0115 * S, -gripLen * 0.25],
      [0.0125 * S, 0],
      [0.0115 * S, gripLen * 0.25],
      [0.0085 * S, gripLen * 0.5],
      [0, gripLen * 0.5]
    ];
    const gripGeo = makeLatheProfile(gripPairs, lodSeg(16, 10));
    const gripMesh = markNamedPart(makeMesh('carry_wood_grip', gripGeo, matWood));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0, L.rHandle * 0.92, 0);
    handleOffset.add(gripMesh);
    gripGeo.dispose();

    const ferruleGeo = new THREE.CylinderGeometry(0.0092 * S, 0.0092 * S, 0.006 * S, 10);
    for (const [idx, sx] of [-1, 1].entries()) {
      const ferrule = makeMesh(`grip_ferrule_${idx === 0 ? 'r' : 'l'}`, ferruleGeo, matBrass);
      ferrule.rotation.z = Math.PI * 0.5;
      ferrule.position.set(sx * (gripLen * 0.5 + 0.002 * S), L.rHandle * 0.92, 0);
      handleOffset.add(ferrule);
    }
    ferruleGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.coilY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_burner_body',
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