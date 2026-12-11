// Asset: enamel_dutch_oven | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'enamel_dutch_oven',
  name: 'Enamel Dutch Oven',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['camping', 'cookware', 'dutch_oven', 'enamel', 'cozy', 'kitchen', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity for simmering stew props, ladles, or steam VFX',
    top_stack: 'Top center of lid knob for stacking small props or kitchen accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'flame_orange',
      options: ['flame_orange', 'cobalt_blue', 'sage_olive', 'cream_linen']
    },
    potDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasStewContent: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodenTrivet: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Volcanic Flame Cocotte',
      values: { colorway: 'flame_orange', potDiameter: 0.42, scale: 1.0, hasStewContent: true, hasWoodenTrivet: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cream Pot',
      values: { colorway: 'cream_linen', potDiameter: 0.34, scale: 0.8, hasStewContent: false, hasWoodenTrivet: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Cobalt Feast Oven',
      values: { colorway: 'cobalt_blue', potDiameter: 0.54, scale: 1.25, hasStewContent: true, hasWoodenTrivet: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Hearth Simmer Night',
      values: { colorway: 'flame_orange', potDiameter: 0.44, scale: 1.0, hasStewContent: true, hasWoodenTrivet: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Sage Braiser',
      values: { colorway: 'sage_olive', potDiameter: 0.50, scale: 1.0, hasStewContent: false, hasWoodenTrivet: true, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'camping_cast_iron_skillet',
    'camp_tripod_cooking_fire',
    'wooden_camp_ladle_set',
    'enamel_camping_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['flame_orange', 'cobalt_blue', 'sage_olive', 'cream_linen'], 'flame_orange');
  const potDiameter = clamp(options.potDiameter, 0.34, 0.54, 0.42);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasStewContent = options.hasStewContent !== undefined ? Boolean(options.hasStewContent) : true;
  const hasWoodenTrivet = options.hasWoodenTrivet !== undefined ? Boolean(options.hasWoodenTrivet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, potDiameter, scale: scaleVal, hasStewContent, hasWoodenTrivet, openAmount, nightMode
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
    flame_orange: { enamel: '#D94B26', interior: '#F4E9D4', iron: '#343A42', brass: '#D8A64A', wood: '#9C6B3F', stew: '#B85422', ember: '#FF9E2C' },
    cobalt_blue:  { enamel: '#2658A8', interior: '#F2ECE0', iron: '#2F3640', brass: '#D8A64A', wood: '#8B5E38', stew: '#A9491E', ember: '#FF9E2C' },
    sage_olive:   { enamel: '#5A7D56', interior: '#F5EDD9', iron: '#353C38', brass: '#D4A24C', wood: '#9A6C42', stew: '#B45A26', ember: '#FFB347' },
    cream_linen:  { enamel: '#EFE5D1', interior: '#FBF5E8', iron: '#3A3F47', brass: '#C9963E', wood: '#825632', stew: '#AC4E20', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.flame_orange;

  const S = scaleVal;
  const rRim = (potDiameter * 0.5) * S;
  const rBelly = rRim * 1.03;
  const rBase = rRim * 0.84;
  const wallT = 0.018 * S;
  const rInner = rRim - wallT;
  const potH = (0.21 + (potDiameter - 0.34) * 0.22) * S;
  const trivetFootH = 0.012 * S;
  const trivetRingH = 0.022 * S;
  const trivetPadH = 0.010 * S;
  const trivetTopY = hasWoodenTrivet ? (trivetFootH + trivetRingH + trivetPadH) : 0;
  const potBaseY = hasWoodenTrivet ? (trivetTopY - 0.004 * S) : 0;
  const rimH = 0.014 * S;
  const lidHingeY = potBaseY + potH;
  const lidHingeZ = -(rRim + 0.006 * S);
  const lidDomeH = 0.056 * S;
  const knobH = 0.046 * S;
  const rKnobCap = 0.030 * S;
  const rTrivet = rRim * 1.04;

  const L = strictLayout({
    S, rRim, rBelly, rBase, wallT, rInner, potH,
    trivetFootH, trivetRingH, trivetPadH, trivetTopY, potBaseY,
    rimH, lidHingeY, lidHingeZ, lidDomeH, knobH, rKnobCap, rTrivet,
    hasStewContent, hasWoodenTrivet
  });

  const matEnamel = makeMat('mat_oven_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    surfaceFinish: 'glossy',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matInterior = makeMat('mat_oven_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.30,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.62,
    metalness: 0.44,
    hdrMetalness: 0.72
  });
  const matBrass = makeMat('mat_oven_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_trivet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_trivet_feet', 'wood_natural', {
    color: '#5C3B22',
    roughness: 0.84,
    metalness: 0.02
  });
  const matStew = makeMat('mat_stew_broth', 'organic_skin', {
    color: pal.stew,
    roughness: 0.16,
    metalness: 0.04,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.0,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 0.28
  });
  const matCarrot = makeMat('mat_stew_carrot', 'cloth_accent', {
    color: '#E87424',
    roughness: 0.48,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', {
    color: '#EBD39B',
    roughness: 0.54,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', {
    color: '#4B8E42',
    roughness: 0.64,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_simmer_ember', 'emissive_core', {
    color: pal.ember,
    roughness: 0.18,
    metalness: 0.08,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.flame_orange;
    if (matByName.mat_oven_enamel) matByName.mat_oven_enamel.color.set(p.enamel);
    if (matByName.mat_oven_interior) matByName.mat_oven_interior.color.set(p.interior);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
    if (matByName.mat_stew_broth) {
      matByName.mat_stew_broth.color.set(p.stew);
      setDayEmissive(matByName.mat_stew_broth, p.ember, 0.0);
      setNightEmissive(matByName.mat_stew_broth, p.ember, 0.28);
    }
    if (matByName.mat_simmer_ember) {
      matByName.mat_simmer_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_simmer_ember, p.ember, 0.12);
      setNightEmissive(matByName.mat_simmer_ember, p.ember, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Optional Slatted Hardwood Trivet Base
  if (L.hasWoodenTrivet) {
    const trivetRingGeo = makeLatheProfile([
      [0, 0],
      [L.rTrivet * 0.94, 0],
      [L.rTrivet, L.trivetRingH * 0.25],
      [L.rTrivet, L.trivetRingH * 0.78],
      [L.rTrivet * 0.95, L.trivetRingH],
      [0, L.trivetRingH]
    ], radialSeg, null, 40);
    const trivetRing = markNamedPart(makeMesh('trivet_base_disk', trivetRingGeo, matWood));
    trivetRing.position.set(0, L.trivetFootH, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.trivetFootH + 0.004 * S, 0.052 * S, 0.008 * S, 2, 2.3);
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTrivet * 1.48, L.trivetPadH, 0.044 * S, 0.007 * S, 2, 2.4));
    const pinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const fx = Math.cos(ang) * (L.rTrivet * 0.72);
      const fz = Math.sin(ang) * (L.rTrivet * 0.72);
      const foot = makeMesh(`trivet_foot_${i + 1}`, footGeo, matWoodDark);
      foot.position.set(fx, L.trivetFootH * 0.5, fz);
      foot.rotation.y = -ang;
      animGroup.add(foot);

      const pin = makeMesh(`trivet_brass_pin_${i + 1}`, pinGeo, matBrass);
      pin.position.set(Math.cos(ang) * (L.rTrivet * 0.84), L.trivetFootH + L.trivetRingH + 0.003 * S, Math.sin(ang) * (L.rTrivet * 0.84));
      animGroup.add(pin);
    }

    for (const [si, zOff] of [[1, -0.072 * S], [2, 0.0], [3, 0.072 * S]]) {
      const slat = makeMesh(`trivet_slat_${si}`, slatGeo, matWood);
      slat.position.set(0, L.trivetFootH + L.trivetRingH + L.trivetPadH * 0.45, zOff);
      animGroup.add(slat);
    }
    footGeo.dispose();
    slatGeo.dispose();
    pinGeo.dispose();
  }

  // 2. Dutch Oven Pot Body (Watertight Exterior Enamel + Hollow Cream Interior + Cast-Iron Rim & Base)
  const basePlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.88, 0],
    [L.rBase * 0.90, 0.007 * S],
    [0, 0.007 * S]
  ], radialSeg, null, 35);
  const basePlate = markNamedPart(makeMesh('dutch_oven_base_ring', basePlateGeo, matIron));
  basePlate.position.set(0, L.potBaseY, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const bodyOuterGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rBase * 0.92, 0.005 * S],
    [L.rBase, 0.016 * S],
    [L.rBelly * 0.96, L.potH * 0.16],
    [L.rBelly, L.potH * 0.48],
    [L.rRim * 1.01, L.potH * 0.82],
    [L.rRim, L.potH - L.rimH * 0.6],
    [L.rInner + 0.004 * S, L.potH - L.rimH * 0.6],
    [L.rInner + 0.004 * S, L.wallT * 0.55],
    [0, L.wallT * 0.55]
  ], radialSeg, null, 42);
  const bodyMesh = markNamedPart(makeMesh('dutch_oven_body', bodyOuterGeo, matEnamel));
  bodyMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(bodyMesh);
  bodyOuterGeo.dispose();

  const interiorGeo = makeLatheProfile([
    [0, L.wallT * 0.85],
    [L.rBase * 0.82, L.wallT * 0.85],
    [L.rInner - 0.002 * S, L.potH * 0.18],
    [L.rInner - 0.002 * S, L.potH - L.rimH * 0.35],
    [L.rInner - 0.008 * S, L.potH - L.rimH * 0.35],
    [L.rInner - 0.008 * S, L.wallT * 1.15],
    [L.rBase * 0.78, L.wallT * 1.05],
    [0, L.wallT * 1.05]
  ], radialSeg, null, 40);
  const interiorMesh = markNamedPart(makeMesh('dutch_oven_interior', interiorGeo, matInterior));
  interiorMesh.position.set(0, L.potBaseY, 0);
  interiorMesh.userData.aoOccluder = false;
  animGroup.add(interiorMesh);
  interiorGeo.dispose();

  const rimGeo = makeLatheProfile([
    [L.rInner - 0.004 * S, L.potH - L.rimH * 0.55],
    [L.rRim + 0.008 * S, L.potH - L.rimH * 0.55],
    [L.rRim + 0.011 * S, L.potH - L.rimH * 0.12],
    [L.rRim + 0.006 * S, L.potH + 0.003 * S],
    [L.rInner - 0.002 * S, L.potH + 0.003 * S],
    [L.rInner - 0.006 * S, L.potH - L.rimH * 0.25],
    [L.rInner - 0.004 * S, L.potH - L.rimH * 0.55]
  ], radialSeg, null, 38);
  const rimMesh = markNamedPart(makeMesh('dutch_oven_rim', rimGeo, matIron));
  rimMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 3. Sculpted Side Loop Handles (+X / -X) with Cast-In Bolsters
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.030 * S, 0.088 * S, 0.008 * S, 2, 2.4));
  const handleY = L.potBaseY + L.potH * 0.73;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bolster = makeMesh(`dutch_oven_bolster_${tag}`, bolsterGeo, matEnamel);
    bolster.position.set(sx * (L.rRim - 0.004 * S), handleY, 0);
    animGroup.add(bolster);

    const loopPts = [
      [sx * (L.rRim - 0.016 * S), handleY - 0.004 * S, -0.044 * S],
      [sx * (L.rRim + 0.032 * S), handleY + 0.006 * S, -0.052 * S],
      [sx * (L.rRim + 0.058 * S), handleY + 0.012 * S, -0.024 * S],
      [sx * (L.rRim + 0.058 * S), handleY + 0.012 * S, 0.024 * S],
      [sx * (L.rRim + 0.032 * S), handleY + 0.006 * S, 0.052 * S],
      [sx * (L.rRim - 0.016 * S), handleY - 0.004 * S, 0.044 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, [0.012 * S, 0.013 * S, 0.014 * S, 0.014 * S, 0.013 * S, 0.012 * S], {
      tubularSeg: 18, radialSeg: 10, profile: 'round', capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`dutch_oven_handle_${tag}`, loopGeo, matEnamel));
    animGroup.add(handleMesh);
    loopGeo.dispose();
  }
  bolsterGeo.dispose();

  // 4. Front & Rear Embossed Culinary Medallion Decals
  const matFrontBadge = makeCanvasDecal('mat_oven_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 32, 24, 0.85)';
    ctx2d.beginPath();
    ctx2d.roundRect(12, 16, w - 24, h - 32, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E4B858';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COCOTTE', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#E4B858';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CAST IRON · 26', w * 0.5, h * 0.72, w - 72);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('dutch_oven_front_badge', bodyMesh, matFrontBadge, [0.13 * S, 0.064 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStamp = makeCanvasDecal('mat_oven_rear_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 240, 212, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(255, 240, 212, 0.88)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('26', w * 0.5, h * 0.52, w * 0.55);
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.25, clipCircle: true });

  mountSurfaceDecal('dutch_oven_rear_stamp', bodyMesh, matRearStamp, [0.062 * S, 0.062 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Hearty Stew Content & Simmer Ember Indicators
  if (L.hasStewContent) {
    const stewY = L.potBaseY + L.potH * 0.68;
    const stewGeo = makeSmoothBlob(L.rInner * 0.94, {
      wSeg: 16, hSeg: 10, amp: 0.03, freq: 3.2, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
    });
    const stewMesh = markNamedPart(makeMesh('dutch_oven_stew', stewGeo, matStew));
    stewMesh.position.set(0, stewY, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const carrotGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.005 * S],
      [0.022 * S, 0.011 * S],
      [0, 0.011 * S]
    ], 12, null, 35);
    const carrotCoords = [
      [-0.065, 0.042, 0.22],
      [0.058, -0.036, -0.35],
      [-0.018, -0.072, 0.45],
      [0.072, 0.052, -0.18]
    ];
    for (const [ci, [cx, cz, tilt]] of carrotCoords.entries()) {
      const carrot = makeMesh(`stew_carrot_${ci + 1}`, carrotGeo, matCarrot);
      carrot.position.set(cx * S, stewY + 0.010 * S, cz * S);
      carrot.rotation.set(tilt, ci * 1.1, tilt * 0.5);
      animGroup.add(carrot);
    }
    carrotGeo.dispose();

    const potatoGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 23
    });
    const potatoCoords = [
      [0.022, 0.055],
      [-0.078, -0.024],
      [0.006, -0.012]
    ];
    for (const [pi, [px, pz]] of potatoCoords.entries()) {
      const potChunk = makeMesh(`stew_potato_${pi + 1}`, potatoGeo, matPotato);
      potChunk.position.set(px * S, stewY + 0.012 * S, pz * S);
      potChunk.rotation.y = pi * 1.4;
      animGroup.add(potChunk);
    }
    potatoGeo.dispose();

    const herbGeo = makeCurvedPatch(0.034 * S, 0.018 * S, 0.003 * S, 0.22, 0.15, { segX: 4, segY: 3, oval: 0.85 });
    for (const [hi, [hx, hz, hyRot]] of [[-0.028, 0.018, 0.5], [0.042, 0.014, 2.2], [-0.008, -0.045, 3.8]].entries()) {
      const herb = makeMesh(`stew_herb_${hi + 1}`, herbGeo, matHerb);
      herb.position.set(hx * S, stewY + 0.021 * S, hz * S);
      herb.rotation.set(-Math.PI * 0.45, hyRot, 0.15);
      animGroup.add(herb);
    }
    herbGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [bi, [bx, bz]] of [[-0.045, -0.052], [0.064, -0.008], [-0.012, 0.072]].entries()) {
      const bubble = makeMesh(`stew_simmer_bubble_${bi + 1}`, bubbleGeo, matEmber, false);
      bubble.position.set(bx * S, stewY + 0.014 * S, bz * S);
      animGroup.add(bubble);
    }
    bubbleGeo.dispose();
  }

  // Localized hearth ember bead ring tucked cleanly under the base curve (<= 10% emissive accent)
  const emberBeadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let ei = 0; ei < 6; ei++) {
    const eAng = (ei / 6) * Math.PI * 2 + 0.25;
    const bead = makeMesh(`hearth_ember_${ei + 1}`, emberBeadGeo, matEmber, false);
    bead.position.set(Math.cos(eAng) * (L.rBase * 0.90), L.potBaseY + 0.008 * S, Math.sin(eAng) * (L.rBase * 0.90));
    animGroup.add(bead);
  }
  emberBeadGeo.dispose();

  // 6. Articulated Hinged Lid (Zeroed Rest Pose on lid_pivot; preview openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Stepped concentric French-cocotte lid dome (recessed underside so stew never clips)
  const lidDomeGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rInner * 0.88, 0.012 * S],
    [L.rInner * 0.94, 0.002 * S],
    [L.rRim + 0.005 * S, 0.002 * S],
    [L.rRim + 0.009 * S, 0.014 * S],
    [L.rRim * 0.88, 0.022 * S],
    [L.rRim * 0.84, 0.028 * S],
    [L.rRim * 0.68, 0.033 * S],
    [L.rRim * 0.64, 0.040 * S],
    [L.rRim * 0.44, 0.046 * S],
    [L.rRim * 0.38, 0.052 * S],
    [L.rRim * 0.22, L.lidDomeH],
    [0, L.lidDomeH]
  ], radialSeg, null, 36);
  const lidMesh = markNamedPart(makeMesh('dutch_oven_lid', lidDomeGeo, matEnamel));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidDomeGeo.dispose();

  // Cast-iron lid lip rim & underside cream basting liner
  const lidRimGeo = makeLatheProfile([
    [L.rInner * 0.92, -0.005 * S],
    [L.rRim + 0.010 * S, -0.005 * S],
    [L.rRim + 0.012 * S, 0.006 * S],
    [L.rInner * 0.92, 0.006 * S],
    [L.rInner * 0.92, -0.005 * S]
  ], radialSeg, null, 38);
  const lidRimMesh = markNamedPart(makeMesh('dutch_oven_lid_rim', lidRimGeo, matIron));
  lidRimMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRimMesh);
  lidRimGeo.dispose();

  const lidUnderGeo = makeLatheProfile([
    [0, 0.007 * S],
    [L.rInner * 0.86, 0.007 * S],
    [L.rInner * 0.86, 0.013 * S],
    [0, 0.013 * S]
  ], radialSeg, null, 35);
  const lidUnderMesh = makeMesh('dutch_oven_lid_underside', lidUnderGeo, matInterior);
  lidUnderMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidUnderMesh);
  lidUnderGeo.dispose();

  // Rear cast-iron alignment hinge tab
  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.5));
  const hingeTab = makeMesh('dutch_oven_hinge_tab', hingeTabGeo, matIron);
  hingeTab.position.set(0, 0.002 * S, 0.004 * S);
  lidOffset.add(hingeTab);
  hingeTabGeo.dispose();

  // Sculpted Brass Lid Knob + Escutcheon Collar + Top Medallion Decal
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobCap * 1.18, 0],
    [L.rKnobCap * 1.08, 0.008 * S],
    [0, 0.008 * S]
  ], 20, null, 35);
  const knobCollar = makeMesh('dutch_oven_knob_collar', collarGeo, matBrass);
  knobCollar.position.set(0, L.lidDomeH - 0.003 * S, lidCenterZ);
  lidOffset.add(knobCollar);
  collarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnobCap * 0.56, 0],
    [L.rKnobCap * 0.48, L.knobH * 0.36],
    [L.rKnobCap * 0.96, L.knobH * 0.66],
    [L.rKnobCap, L.knobH * 0.84],
    [L.rKnobCap * 0.88, L.knobH],
    [0, L.knobH]
  ], 22, null, 36);
  const knobMesh = markNamedPart(makeMesh('dutch_oven_lid_knob', knobGeo, matBrass));
  knobMesh.position.set(0, L.lidDomeH + 0.002 * S, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const matKnobCrest = makeCanvasDecal('mat_knob_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B88432';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF0C2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★', w * 0.5, h * 0.52, w * 0.5);
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.52, clipCircle: true });

  mountSurfaceDecal('dutch_oven_knob_crest', knobMesh, matKnobCrest, [L.rKnobCap * 1.48, L.rKnobCap * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH + 0.002 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dutch_oven_body',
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