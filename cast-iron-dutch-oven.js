// Asset: cast_iron_dutch_oven | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Hollow cast-iron/enamel body, hinged flanged camp lid, optional bail handle & simmering stew + embers

export const meta = {
  id: 'cast_iron_dutch_oven',
  name: 'Cast Iron Dutch Oven',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_vessel', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'dutch_oven', 'cookware', 'cast_iron', 'campfire', 'stew', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity for simmering stew, soup pickups, or steam VFX',
    top_stack: 'Top center of lid knob for stacking small camp cookware or embers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'enameled_crimson',
      options: ['enameled_crimson', 'seasoned_cast_iron', 'forest_enamel']
    },
    potDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasStewAndEmbers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBailHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Camp Dutch Oven',
      values: { colorway: 'enameled_crimson', potDiameter: 0.38, hasStewAndEmbers: true, hasBailHandle: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cast Iron Pot',
      values: { colorway: 'seasoned_cast_iron', potDiameter: 0.30, hasStewAndEmbers: false, hasBailHandle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Forest Feast Oven',
      values: { colorway: 'forest_enamel', potDiameter: 0.48, hasStewAndEmbers: true, hasBailHandle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Campfire Simmer',
      values: { colorway: 'seasoned_cast_iron', potDiameter: 0.40, hasStewAndEmbers: true, hasBailHandle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hearthside Enamel Pot',
      values: { colorway: 'forest_enamel', potDiameter: 0.42, hasStewAndEmbers: true, hasBailHandle: false, openAmount: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'cast_iron_skillet',
    'camp_tripod_grill',
    'enamel_camp_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['enameled_crimson', 'seasoned_cast_iron', 'forest_enamel'], 'enameled_crimson');
  const potDiameter = clamp(options.potDiameter, 0.30, 0.48, 0.38);
  const hasStewAndEmbers = options.hasStewAndEmbers !== undefined ? Boolean(options.hasStewAndEmbers) : true;
  const hasBailHandle = options.hasBailHandle !== undefined ? Boolean(options.hasBailHandle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, potDiameter, hasStewAndEmbers, hasBailHandle, openAmount, nightMode, scale: scaleVal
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
    enameled_crimson: {
      outer: '#B8292F',
      interior: '#F2E8D5',
      iron: '#363C44',
      brass: '#D4A24C',
      stew: '#D4732A',
      ember: '#FF7A1A',
      charcoal: '#2A2D33',
      enamelRough: 0.36
    },
    seasoned_cast_iron: {
      outer: '#353B43',
      interior: '#2D323A',
      iron: '#262B32',
      brass: '#C99846',
      stew: '#964722',
      ember: '#FF8C24',
      charcoal: '#23262B',
      enamelRough: 0.56
    },
    forest_enamel: {
      outer: '#2E6F40',
      interior: '#F4ECD8',
      iron: '#333941',
      brass: '#D9A74A',
      stew: '#DC962B',
      ember: '#FF9E2C',
      charcoal: '#2B2E34',
      enamelRough: 0.38
    }
  };
  const pal = PALETTES[colorway] || PALETTES.enameled_crimson;

  const S = scaleVal;
  const rBelly = potDiameter * 0.5 * S;
  const rBot = rBelly * 0.84;
  const rTop = rBelly * 0.96;
  const rRim = rBelly * 1.03;
  const rInner = rBelly * 0.86;
  const footH = 0.044 * S;
  const potBotY = footH;
  const potH = 0.175 * S;
  const potTopY = potBotY + potH;
  const lidHingeY = potTopY + 0.008 * S;
  const lidDomeH = 0.056 * S;
  const lidKnobH = 0.042 * S;
  const lidTopY = lidDomeH + lidKnobH;
  const bailPivotY = potTopY - 0.022 * S;
  const bailH = rBelly * 1.18 + 0.06 * S;
  const stewY = potBotY + potH * 0.70;

  const L = strictLayout({
    S, rBelly, rBot, rTop, rRim, rInner,
    footH, potBotY, potH, potTopY,
    lidHingeY, lidDomeH, lidKnobH, lidTopY,
    bailPivotY, bailH, stewY
  });

  const matOuter = makeMat('mat_oven_outer', 'primary_surface', {
    color: pal.outer,
    roughness: pal.enamelRough,
    metalness: colorway === 'seasoned_cast_iron' ? 0.38 : 0.10,
    hdrMetalness: colorway === 'seasoned_cast_iron' ? 0.72 : 0.14,
    clearcoat: colorway === 'seasoned_cast_iron' ? 0.12 : 0.55,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matInterior = makeMat('mat_oven_interior', 'secondary_trim', {
    color: pal.interior,
    roughness: 0.44,
    metalness: 0.04
  });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.62,
    metalness: 0.46,
    hdrMetalness: 0.82,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_oven_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCharcoal = makeMat('mat_oven_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_oven_ember', 'emissive_core', {
    color: pal.ember,
    roughness: 0.24,
    metalness: 0.05,
    emissive: pal.ember,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: pal.ember,
    dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ember,
    nightEmissiveIntensity: 1.45
  });
  const matStew = makeMat('mat_oven_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.14,
    metalness: 0.04,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.38 : 0.08,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.38
  });
  const matCarrot = makeMat('mat_oven_carrot', 'cloth_accent', {
    color: '#E86A24',
    roughness: 0.48,
    metalness: 0.02
  });
  const matPotato = makeMat('mat_oven_potato', 'wood_natural', {
    color: '#EBD29B',
    roughness: 0.68,
    metalness: 0.02
  });
  const matHerb = makeMat('mat_oven_herb', 'cloth_accent', {
    color: '#469648',
    roughness: 0.54,
    metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.enameled_crimson;
    const isIron = applied.colorway === 'seasoned_cast_iron';
    if (matByName.mat_oven_outer) {
      matByName.mat_oven_outer.color.set(p.outer);
      setBasePbr(matByName.mat_oven_outer, {
        roughness: p.enamelRough,
        metalness: isIron ? 0.38 : 0.10,
        hdrMetalness: isIron ? 0.72 : 0.14
      });
    }
    if (matByName.mat_oven_interior) matByName.mat_oven_interior.color.set(p.interior);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_oven_charcoal) matByName.mat_oven_charcoal.color.set(p.charcoal);
    if (matByName.mat_oven_ember) {
      matByName.mat_oven_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_oven_ember, p.ember, 0.32);
      setNightEmissive(matByName.mat_oven_ember, p.ember, 1.45);
    }
    if (matByName.mat_oven_stew) {
      matByName.mat_oven_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_oven_stew, p.stew, 0.08);
      setNightEmissive(matByName.mat_oven_stew, p.stew, 0.38);
    }
  });

  // 1. Hollow Watertight Outer Cast-Iron / Enamel Pot Body
  const outerProfile = [
    [0, L.potBotY],
    [L.rBot * 0.84, L.potBotY],
    [L.rBot, L.potBotY + 0.014 * S],
    [L.rBelly, L.potBotY + L.potH * 0.44],
    [L.rTop, L.potTopY - 0.018 * S],
    [L.rRim, L.potTopY - 0.006 * S],
    [L.rRim, L.potTopY + 0.004 * S],
    [L.rInner + 0.010 * S, L.potTopY + 0.006 * S],
    [L.rInner + 0.010 * S, L.potBotY + 0.018 * S],
    [L.rInner * 0.80, L.potBotY + 0.014 * S],
    [0, L.potBotY + 0.014 * S]
  ];
  const bodyOuterGeo = makeLatheProfile(outerProfile, 28);
  const bodyOuter = markNamedPart(makeMesh('oven_body_outer', bodyOuterGeo, matOuter));
  animGroup.add(bodyOuter);
  bodyOuterGeo.dispose();

  // 2. Stepped Inner Enamel Bowl Liner (8mm radial clearance from outer shell inner wall)
  const linerProfile = [
    [0, L.potBotY + 0.022 * S],
    [L.rInner * 0.78, L.potBotY + 0.022 * S],
    [L.rInner + 0.002 * S, L.potBotY + 0.032 * S],
    [L.rInner + 0.002 * S, L.potTopY - 0.004 * S],
    [L.rInner - 0.006 * S, L.potTopY - 0.002 * S],
    [L.rInner - 0.006 * S, L.potBotY + 0.036 * S],
    [L.rInner * 0.75, L.potBotY + 0.028 * S],
    [0, L.potBotY + 0.028 * S]
  ];
  const linerGeo = makeLatheProfile(linerProfile, 24);
  const linerMesh = markNamedPart(makeMesh('oven_inner_liner', linerGeo, matInterior));
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Exposed dark cast-iron sealing rim collar
  const rimCollarGeo = new THREE.TorusGeometry((L.rRim + L.rInner) * 0.5, 0.011 * S, 10, 28);
  const rimCollar = markNamedPart(makeMesh('oven_rim_collar', rimCollarGeo, matIron));
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.potTopY + 0.003 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Decorative cast waist rib band
  const bellyBandGeo = new THREE.TorusGeometry(L.rBelly + 0.003 * S, 0.007 * S, 8, 28);
  const bellyBand = makeMesh('oven_belly_band', bellyBandGeo, matOuter);
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.potBotY + L.potH * 0.54, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // 3. Three Chunky Cast-Iron Camp Feet (embedded into pot underside)
  const footProfile = [
    [0, 0],
    [0.019 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.026 * S, L.footH + 0.016 * S],
    [0, L.footH + 0.016 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 12);
  const footAngles = [-Math.PI * 0.5, Math.PI / 6, Math.PI * 5 / 6];
  for (const [fi, ang] of footAngles.entries()) {
    const rFootOrbit = L.rBot * 0.72;
    const foot = makeMesh(`oven_foot_${fi + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * rFootOrbit, 0, Math.sin(ang) * rFootOrbit);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 4. Twin Sculpted Cast Side Loop Handles + Boss Pads + Rivets
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.115 * S, 0.009 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pad = makeMesh(`oven_handle_pad_${tag}`, padGeo, matOuter);
    pad.position.set(sx * (L.rTop - 0.004 * S), L.potTopY - 0.044 * S, 0);
    animGroup.add(pad);

    const loopPts = [
      [sx * (L.rTop - 0.016 * S), L.potTopY - 0.042 * S, -0.044 * S],
      [sx * (L.rTop + 0.046 * S), L.potTopY - 0.036 * S, -0.034 * S],
      [sx * (L.rTop + 0.058 * S), L.potTopY - 0.032 * S, 0],
      [sx * (L.rTop + 0.046 * S), L.potTopY - 0.036 * S, 0.034 * S],
      [sx * (L.rTop - 0.016 * S), L.potTopY - 0.042 * S, 0.044 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.0125 * S, 16, 10, { profile: 'round' });
    const handle = markNamedPart(makeMesh(`oven_handle_${tag}`, loopGeo, matOuter));
    animGroup.add(handle);
    loopGeo.dispose();

    for (const [ri, rz] of [-0.036 * S, 0.036 * S].entries()) {
      const rv = makeMesh(`oven_handle_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rTop + 0.008 * S), L.potTopY - 0.044 * S, rz);
      animGroup.add(rv);
    }
  }
  padGeo.dispose();
  rivetGeo.dispose();

  // 5. Front Heritage Medallion + Decal & Rear Serial Plate (360-degree detail)
  const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.018 * S, 0.012 * S, 2, 2.3));
  const frontBadge = markNamedPart(makeMesh('oven_front_badge', frontBadgeGeo, matBrass));
  frontBadge.position.set(0, L.potBotY + L.potH * 0.54, L.rBelly - 0.002 * S);
  animGroup.add(frontBadge);
  frontBadgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_oven_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 54px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1896', w * 0.5, h * 0.44, w * 0.68);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAST IRON', w * 0.5, h * 0.68, w * 0.66);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });
  mountSurfaceDecal('oven_front_crest', frontBadge, matCrestDecal, [0.044 * S, 0.044 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.014 * S, 0.007 * S, 2, 2.4));
  const rearPlate = makeMesh('oven_rear_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.potBotY + L.potH * 0.42, -(L.rBelly - 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 6. Optional Simmering Stew Interior + Campfire Ember Trivet Bed
  if (hasStewAndEmbers) {
    // Iron campfire trivet ring + 3 spokes beneath pot
    const trivetRingGeo = new THREE.TorusGeometry(L.rBot * 0.72, 0.0085 * S, 8, 24);
    const trivetRing = markNamedPart(makeMesh('oven_trivet_ring', trivetRingGeo, matIron));
    trivetRing.rotation.x = Math.PI / 2;
    trivetRing.position.set(0, 0.011 * S, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    const spokeGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.rBot * 0.72, 0.003 * S, 1, 2.5);
    for (const [si, ang] of footAngles.entries()) {
      const spoke = makeMesh(`oven_trivet_spoke_${si + 1}`, spokeGeo, matIron);
      const rMid = L.rBot * 0.36;
      spoke.position.set(Math.cos(ang) * rMid, 0.010 * S, Math.sin(ang) * rMid);
      spoke.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
      animGroup.add(spoke);
    }
    spokeGeo.dispose();

    // Charcoal chunks & glowing embers nestled under the pot belly
    const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024 * S, 0)));
    for (let ci = 0; ci < 6; ci++) {
      const ang = (ci / 6) * Math.PI * 2 + 0.25;
      const dist = L.rBot * (0.34 + (ci % 2) * 0.16);
      const coal = makeMesh(`oven_charcoal_${ci + 1}`, coalGeo, matCharcoal);
      coal.position.set(Math.cos(ang) * dist, 0.016 * S, Math.sin(ang) * dist);
      coal.scale.set(1.15, 0.65, 0.92);
      coal.rotation.set(rand() * 0.4, ang, rand() * 0.4);
      animGroup.add(coal);
    }
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0));
    for (let ei = 0; ei < 5; ei++) {
      const ang = (ei / 5) * Math.PI * 2 + 0.6;
      const dist = ei === 0 ? 0.0 : L.rBot * 0.28;
      const ember = makeMesh(`oven_ember_${ei + 1}`, emberGeo, matEmber, false);
      ember.position.set(Math.cos(ang) * dist, 0.015 * S, Math.sin(ang) * dist);
      ember.scale.set(1.1, 0.65, 1.0);
      ember.rotation.set(0.3 * ei, ang, 0.2 * ei);
      animGroup.add(ember);
    }
    coalGeo.dispose();
    emberGeo.dispose();

    // Glossy simmering stew broth disc inside pot
    const brothProfile = [
      [0, L.stewY - 0.020 * S],
      [L.rInner - 0.008 * S, L.stewY - 0.020 * S],
      [L.rInner - 0.008 * S, L.stewY],
      [L.rInner * 0.55, L.stewY + 0.004 * S],
      [0, L.stewY + 0.006 * S]
    ];
    const brothGeo = makeLatheProfile(brothProfile, 24);
    const broth = markNamedPart(makeMesh('oven_stew_broth', brothGeo, matStew));
    animGroup.add(broth);
    brothGeo.dispose();

    // Chunky carrots, potatoes & herb leaves embedded in broth
    const carrotGeo = new THREE.CylinderGeometry(0.016 * S, 0.015 * S, 0.012 * S, 10);
    const carrotCoords = [[-0.045, 0.032], [0.052, -0.025], [-0.018, -0.054], [0.036, 0.046]];
    for (const [idx, [cx, cz]] of carrotCoords.entries()) {
      const c = makeMesh(`oven_stew_carrot_${idx + 1}`, carrotGeo, matCarrot);
      c.position.set(cx * S, L.stewY + 0.002 * S, cz * S);
      c.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(c);
    }
    carrotGeo.dispose();

    const potatoGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.024 * S, 0.008 * S, 2, 2.2);
    const potatoCoords = [[0.012, 0.006], [-0.054, -0.018], [0.044, 0.014]];
    for (const [idx, [px, pz]] of potatoCoords.entries()) {
      const p = makeMesh(`oven_stew_potato_${idx + 1}`, potatoGeo, matPotato);
      p.position.set(px * S, L.stewY + 0.001 * S, pz * S);
      p.rotation.set(0.2 * idx, 0.9 * idx, 0.15 * idx);
      animGroup.add(p);
    }
    potatoGeo.dispose();

    const herbGeo = makeBeveledExtrude(
      [[0, -0.014 * S], [0.010 * S, -0.002 * S], [0.006 * S, 0.014 * S], [0, 0.018 * S], [-0.006 * S, 0.014 * S], [-0.010 * S, -0.002 * S]],
      0.005 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    const herbCoords = [[-0.012, 0.022], [0.026, -0.038], [-0.034, 0.008]];
    for (const [idx, [hx, hz]] of herbCoords.entries()) {
      const hb = makeMesh(`oven_stew_herb_${idx + 1}`, herbGeo, matHerb);
      hb.position.set(hx * S, L.stewY + 0.005 * S, hz * S);
      hb.rotation.set(0.08, idx * 2.1, -0.08);
      animGroup.add(hb);
    }
    herbGeo.dispose();
  }

  // 7. Optional Campfire Forged-Iron Bail Handle (Zeroed Pivot + Open-Lid Clearance Tilt)
  if (hasBailHandle) {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.034 * S, 0.028 * S, 0.006 * S, 1, 2.6));
    const earRingGeo = new THREE.TorusGeometry(0.012 * S, 0.004 * S, 6, 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ear = makeMesh(`oven_bail_ear_${tag}`, earGeo, matIron);
      ear.position.set(sx * (L.rRim - 0.006 * S), L.bailPivotY, 0);
      animGroup.add(ear);

      const eRing = makeMesh(`oven_bail_ring_${tag}`, earRingGeo, matIron);
      eRing.rotation.y = Math.PI / 2;
      eRing.position.set(sx * (L.rRim + 0.008 * S), L.bailPivotY + 0.004 * S, 0);
      animGroup.add(eRing);
    }
    earGeo.dispose();
    earRingGeo.dispose();

    const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.bailPivotY + 0.004 * S, 0], {
      role: 'bail_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 110] }
    }));
    // Tilt bail forward when lid is open to guarantee zero hinge sweep collision
    const bailRestRotX = openAmount > 0.05 ? 0.92 : 0.16;
    const bailOffset = makeOffsetGroup(bailPivot, 'bail_offset', { rot: [bailRestRotX, 0, 0] });

    const rBail = L.rRim + 0.012 * S;
    const bailPts = [];
    const bailSteps = 14;
    for (let bi = 0; bi <= bailSteps; bi++) {
      const t = bi / bailSteps;
      const theta = Math.PI * (1 - t);
      const bx = Math.cos(theta) * rBail;
      const by = Math.sin(theta) * L.bailH;
      bailPts.push([bx, by, 0]);
    }
    const bailArchGeo = makeTaperedTube(bailPts, 0.0065 * S, 24, 8, { profile: 'round' });
    const bailArch = markNamedPart(makeMesh('oven_bail_arch', bailArchGeo, matIron));
    bailOffset.add(bailArch);
    bailArchGeo.dispose();

    // Coiled spring-wire comfort grip at top center of bail
    const coilGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
    for (let ci = -2; ci <= 2; ci++) {
      const coil = makeMesh(`oven_bail_grip_${ci + 3}`, coilGeo, matBrass);
      coil.rotation.y = Math.PI / 2;
      coil.position.set(ci * 0.012 * S, L.bailH - Math.abs(ci) * 0.0012 * S, 0);
      bailOffset.add(coil);
    }
    coilGeo.dispose();
  }

  // 8. Articulated Domed & Flanged Camp Lid (Zeroed Rear-Rim Hinge Pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidProfile = [
    [0, 0.014 * S],
    [L.rInner - 0.010 * S, 0.010 * S],
    [L.rInner - 0.010 * S, -0.007 * S],
    [L.rInner + 0.004 * S, -0.006 * S],
    [L.rRim + 0.006 * S, -0.002 * S],
    [L.rRim + 0.008 * S, 0.022 * S],
    [L.rRim - 0.006 * S, 0.024 * S],
    [L.rRim - 0.012 * S, 0.014 * S],
    [L.rRim * 0.72, 0.032 * S],
    [L.rRim * 0.42, 0.048 * S],
    [0, L.lidDomeH]
  ];
  const lidDomeGeo = makeLatheProfile(lidProfile, 28);
  const lidDome = markNamedPart(makeMesh('oven_lid_dome', lidDomeGeo, matOuter));
  lidDome.position.set(0, 0, L.rRim);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  // Concentric stepped cast rings on lid top for crisp top-down detail
  const lidRing1Geo = new THREE.TorusGeometry(L.rRim * 0.68, 0.0055 * S, 8, 28);
  const lidRing1 = makeMesh('oven_lid_ring_1', lidRing1Geo, matOuter);
  lidRing1.rotation.x = Math.PI / 2;
  lidRing1.position.set(0, 0.033 * S, L.rRim);
  lidOffset.add(lidRing1);
  lidRing1Geo.dispose();

  const lidRing2Geo = new THREE.TorusGeometry(L.rRim * 0.38, 0.0048 * S, 8, 24);
  const lidRing2 = makeMesh('oven_lid_ring_2', lidRing2Geo, matOuter);
  lidRing2.rotation.x = Math.PI / 2;
  lidRing2.position.set(0, 0.048 * S, L.rRim);
  lidOffset.add(lidRing2);
  lidRing2Geo.dispose();

  // Four radial flange alignment lugs around lid rim
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const ang = (li / 4) * Math.PI * 2 + Math.PI * 0.25;
    const lug = makeMesh(`oven_lid_lug_${li + 1}`, lugGeo, matIron);
    lug.position.set(Math.cos(ang) * (L.rRim + 0.002 * S), 0.012 * S, L.rRim + Math.sin(ang) * (L.rRim + 0.002 * S));
    lug.rotation.y = -ang;
    lidOffset.add(lug);
  }
  lugGeo.dispose();

  // Brass Escutcheon Washer & Sculpted Lid Knob
  const collarProfile = [
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.009 * S],
    [0, 0.009 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 16);
  const knobCollar = makeMesh('oven_lid_knob_collar', collarGeo, matBrass);
  knobCollar.position.set(0, L.lidDomeH - 0.005 * S, L.rRim);
  lidOffset.add(knobCollar);
  collarGeo.dispose();

  const knobProfile = [
    [0, 0],
    [0.015 * S, 0],
    [0.012 * S, 0.016 * S],
    [0.030 * S, 0.028 * S],
    [0.032 * S, 0.036 * S],
    [0.024 * S, L.lidKnobH],
    [0, L.lidKnobH]
  ];
  const knobGeo = makeLatheProfile(knobProfile, 20);
  const lidKnob = markNamedPart(makeMesh('oven_lid_knob', knobGeo, matBrass));
  lidKnob.position.set(0, L.lidDomeH, L.rRim);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.potBotY + L.potH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.rRim], [0, 0, 0], {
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