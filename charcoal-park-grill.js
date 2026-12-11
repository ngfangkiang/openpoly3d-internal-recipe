// Asset: charcoal_park_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Deluxe public park pedestal charcoal grill with hollow firebox, vaulted hood, ash drawer, and side prep shelf.

export const meta = {
  id: 'charcoal_park_grill',
  name: 'Charcoal Park Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['park', 'camping', 'outdoor', 'grill', 'bbq', 'charcoal', 'picnic', 'cooking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cooking grate inside the firebox for food props or smoke VFX',
    top_stack: 'Crown of the closed grill hood for stacking small props or status icons',
    slot_1: 'Wooden side prep shelf surface for plates, condiments, or utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'park_cast_iron',
      options: ['park_cast_iron', 'forest_green_enamel', 'rustic_bronze']
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasSideShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEmbersAndFood: {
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
      label: 'Classic Park Grill',
      values: { colorway: 'park_cast_iron', grillWidth: 0.76, hasSideShelf: true, hasEmbersAndFood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Grill',
      values: { colorway: 'forest_green_enamel', grillWidth: 0.58, hasSideShelf: false, hasEmbersAndFood: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Picnic BBQ Station',
      values: { colorway: 'rustic_bronze', grillWidth: 1.02, hasSideShelf: true, hasEmbersAndFood: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Night Embers',
      values: { colorway: 'park_cast_iron', grillWidth: 0.82, hasSideShelf: true, hasEmbersAndFood: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Pit Grill',
      values: { colorway: 'forest_green_enamel', grillWidth: 0.94, hasSideShelf: false, hasEmbersAndFood: true, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'park_picnic_table',
    'camping_cooler_box',
    'outdoor_trash_bin',
    'charcoal_bag_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['park_cast_iron', 'forest_green_enamel', 'rustic_bronze'], 'park_cast_iron');
  const grillWidth = clamp(options.grillWidth, 0.58, 1.02, 0.76);
  const hasSideShelf = options.hasSideShelf !== undefined ? Boolean(options.hasSideShelf) : true;
  const hasEmbersAndFood = options.hasEmbersAndFood !== undefined ? Boolean(options.hasEmbersAndFood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, grillWidth, hasSideShelf, hasEmbersAndFood, openAmount, nightMode, scale: scaleVal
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
    park_cast_iron:      { body: '#363C44', darkIron: '#252A30', steel: '#B8C4D0', brass: '#D4A24C', wood: '#9C6B3F', concrete: '#8A9098', bottle: '#C93B4B', ember: '#FF6B1A' },
    forest_green_enamel: { body: '#2B5B44', darkIron: '#283036', steel: '#C2CDD8', brass: '#DCAA52', wood: '#A87444', concrete: '#8E939A', bottle: '#E09F3E', ember: '#FF781F' },
    rustic_bronze:       { body: '#5C4033', darkIron: '#362A24', steel: '#AEB8C2', brass: '#E0AE54', wood: '#7D4E2B', concrete: '#8F8A82', bottle: '#B83B3B', ember: '#FF5E14' }
  };
  const pal = PALETTES[colorway] || PALETTES.park_cast_iron;

  const S = scaleVal;
  const padW = 0.52 * S;
  const padH = 0.068 * S;
  const padD = 0.52 * S;
  const rFlange = 0.125 * S;
  const flangeH = 0.024 * S;
  const rPost = 0.050 * S;
  const postBotY = padH - 0.004 * S;
  const postTopY = 0.70 * S;
  const postH = postTopY - postBotY;
  const boxW = grillWidth * S;
  const boxH = 0.22 * S;
  const boxD = 0.48 * S;
  const wallT = 0.036 * S;
  const boxBotY = postTopY + 0.012 * S;
  const boxTopY = boxBotY + boxH;
  const boxFloorY = boxBotY + boxH * 0.22;
  const grateY = boxTopY - 0.022 * S;
  const hoodH = 0.115 * S;
  const hoodArchH = 0.105 * S;
  const hingeY = boxTopY;
  const hingeZ = -boxD * 0.5;
  const shelfW = 0.28 * S;
  const shelfD = boxD * 0.84;
  const shelfTopY = boxTopY - 0.024 * S;
  const shelfCenterX = -boxW * 0.5 - shelfW * 0.5 - 0.012 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, padW, padH, padD, rFlange, flangeH, rPost, postBotY, postTopY, postH,
    boxW, boxH, boxD, wallT, boxBotY, boxTopY, boxFloorY, grateY,
    hoodH, hoodArchH, hingeY, hingeZ, shelfW, shelfD, shelfTopY, shelfCenterX, sm
  });

  const matConcrete = makeMat('mat_grill_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02, weathering: 'subtle'
  });
  const matBody = makeMat('mat_grill_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.68,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_grill_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_grill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matCharcoal = makeMat('mat_grill_charcoal', 'stone_mineral', {
    color: '#2B2E33', roughness: 0.90, metalness: 0.02
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.36, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
  });
  const matMeat = makeMat('mat_grill_food_meat', 'organic_skin', {
    color: '#8B4226', roughness: 0.48, metalness: 0.04
  });
  const matCorn = makeMat('mat_grill_food_corn', 'organic_skin', {
    color: '#EAB938', roughness: 0.44, metalness: 0.03
  });
  const matBottle = makeMat('mat_grill_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.34, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.park_cast_iron;
    if (matByName.mat_grill_concrete) matByName.mat_grill_concrete.color.set(p.concrete);
    if (matByName.mat_grill_body) matByName.mat_grill_body.color.set(p.body);
    if (matByName.mat_grill_iron) matByName.mat_grill_iron.color.set(p.darkIron);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.brass);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_bottle) matByName.mat_grill_bottle.color.set(p.bottle);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_grill_ember, p.ember, 0.32);
      setNightEmissive(matByName.mat_grill_ember, p.ember, 1.55);
    }
  });

  // 1. Concrete Park Anchor Pad & Steel Mounting Flange
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.016 * S, 2, L.sm, 0.96));
  const padMesh = markNamedPart(makeMesh('park_concrete_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.65],
    [L.rFlange * 0.88, L.flangeH],
    [L.rPost * 1.32, L.flangeH],
    [L.rPost * 1.18, L.flangeH * 1.65],
    [0, L.flangeH * 1.65]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('pedestal_base_flange', flangeGeo, matDarkIron));
  flangeMesh.position.set(0, L.postBotY, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rBolt = L.rFlange * 0.72;
    const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * rBolt, L.padH + L.flangeH * 0.85, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Heavy Pedestal Post + Swivel Lock Collar + Under-Firebox Cradle
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.06, 0],
    [L.rPost * 1.06, L.postH * 0.36],
    [L.rPost * 1.24, L.postH * 0.38],
    [L.rPost * 1.24, L.postH * 0.52],
    [L.rPost, L.postH * 0.54],
    [L.rPost, L.postH * 0.90],
    [L.rPost * 1.48, L.postH * 0.94],
    [L.rPost * 1.56, L.postH],
    [0, L.postH]
  ], 18);
  const postMesh = markNamedPart(makeMesh('pedestal_post', postGeo, matDarkIron));
  postMesh.position.set(0, L.postBotY + L.flangeH * 0.6, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const lockStemGeo = makeRoundedBox(0.065 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const lockStem = makeMesh('post_swivel_stem', lockStemGeo, matSteel);
  lockStem.position.set(L.rPost * 1.2 + 0.024 * S, L.postBotY + L.flangeH * 0.6 + L.postH * 0.45, 0);
  animGroup.add(lockStem);
  lockStemGeo.dispose();

  const lockBarGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.095 * S, 0.006 * S, 1, 2.4);
  const lockBar = makeMesh('post_swivel_t_handle', lockBarGeo, matBrass);
  lockBar.position.set(L.rPost * 1.2 + 0.056 * S, L.postBotY + L.flangeH * 0.6 + L.postH * 0.45, 0);
  animGroup.add(lockBar);
  lockBarGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.56, 0.040 * S, L.boxD * 0.62, 0.008 * S, 1, L.sm));
  const cradleMesh = makeMesh('firebox_support_cradle', cradleGeo, matDarkIron);
  cradleMesh.position.set(0, L.boxBotY - 0.010 * S, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strut = makeStrutBetween(
        `pedestal_gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * L.rPost * 0.65, L.postTopY - 0.14 * S, sz * L.rPost * 0.65],
        [sx * L.boxW * 0.24, L.boxBotY + 0.005 * S, sz * L.boxD * 0.26],
        0.012 * S, matDarkIron, { embed: 0.014 * S, radialSeg: 8 }
      );
      animGroup.add(strut);
    }
  }

  // 3. Hollow Cast-Iron Firebox + Corner Brackets + Front Draft Vent + Safety Plaque
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.78, 0.014 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.boxH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`firebox_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matDarkIron);
      corner.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.boxBotY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rv = makeMesh(`firebox_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.boxBotY + L.boxH * ry, sz * (L.boxD * 0.5 + 0.010 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front draft vent plate + louvers + slider tab
  const ventW = Math.min(L.boxW * 0.34, 0.24 * S);
  const ventPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventW, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const ventPlate = markNamedPart(makeMesh('firebox_front_vent', ventPlateGeo, matSteel));
  ventPlate.position.set(-L.boxW * 0.16, L.boxBotY + L.boxH * 0.52, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(ventPlate);
  ventPlateGeo.dispose();

  const louverGeo = makeRoundedBox(ventW * 0.14, 0.042 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (let i = -1; i <= 1; i++) {
    const lv = makeMesh(`vent_slot_${i + 2}`, louverGeo, matDarkIron);
    lv.position.set(-L.boxW * 0.16 + i * (ventW * 0.25), L.boxBotY + L.boxH * 0.52, L.boxD * 0.5 + 0.014 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const ventKnobGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const ventKnob = makeMesh('vent_slider_knob', ventKnobGeo, matBrass);
  ventKnob.position.set(-L.boxW * 0.16 + ventW * 0.44, L.boxBotY + L.boxH * 0.52, L.boxD * 0.5 + 0.018 * S);
  animGroup.add(ventKnob);
  ventKnobGeo.dispose();

  // Rear ventilation strip for back_34 visual richness
  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.48, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const rearVent = makeMesh('firebox_rear_vent', rearVentGeo, matDarkIron);
  rearVent.position.set(0, L.boxBotY + L.boxH * 0.52, -L.boxD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // Park safety & asset ID plaque decal on right-front firebox face
  const matPlaqueDecal = makeCanvasDecal('mat_grill_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK GRILL', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HOT SURFACE', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('grill_front_plaque', fireboxMesh, matPlaqueDecal, [0.16 * S, 0.08 * S], {
    face: '+z',
    offsetUV: [L.boxW * 0.20, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sliding Ash Cleanout Drawer (Prismatic Slide Joint)
  const ashPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.boxBotY - 0.018 * S, L.boxD * 0.26], {
    role: 'ash_drawer',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.14 * S] },
    defaultOpenRatio: 0
  }));
  const ashOffset = makeOffsetGroup(ashPivot, 'ash_drawer_offset', [0, 0, 0], [0, 0, 0]);

  const ashTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.42, 0.028 * S, L.boxD * 0.42, 0.006 * S, 1, 2.4));
  const ashTray = markNamedPart(makeMesh('ash_cleanout_tray', ashTrayGeo, matDarkIron));
  ashTray.position.set(0, 0, 0);
  ashOffset.add(ashTray);
  ashTrayGeo.dispose();

  const ashPullGeo = makeRoundedBox(0.088 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.2);
  const ashPull = makeMesh('ash_drawer_handle', ashPullGeo, matSteel);
  ashPull.position.set(0, -0.002 * S, L.boxD * 0.21 + 0.012 * S);
  ashOffset.add(ashPull);
  ashPullGeo.dispose();

  // 5. Fixed Heavy-Duty Steel Cooking Grate (Zero Z-Fighting Cross-Rail Offset)
  const innerW = L.boxW - L.wallT * 2 - 0.012 * S;
  const innerD = L.boxD - L.wallT * 2 - 0.012 * S;
  const crossRailGeo = makeRoundedBox(innerW, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (const [ci, cz] of [[1, -innerD * 0.34], [2, innerD * 0.34]]) {
    const rail = makeMesh(`grate_cross_rail_${ci}`, crossRailGeo, matDarkIron);
    rail.position.set(0, L.grateY - 0.009 * S, cz);
    animGroup.add(rail);
  }
  crossRailGeo.dispose();

  const rodCount = Math.max(7, Math.round(grillWidth * 10));
  const rGrateRod = 0.0065 * S;
  const rodGeo = makeLatheProfile([
    [0, -innerD * 0.5],
    [rGrateRod, -innerD * 0.5],
    [rGrateRod, innerD * 0.5],
    [0, innerD * 0.5]
  ], 8);
  for (let i = 0; i < rodCount; i++) {
    const t = rodCount > 1 ? i / (rodCount - 1) : 0.5;
    const rx = (t - 0.5) * (innerW - 0.024 * S);
    const rod = makeMesh(`grate_rod_${i + 1}`, rodGeo, matSteel);
    rod.rotation.x = Math.PI * 0.5;
    rod.position.set(rx, L.grateY, 0);
    animGroup.add(rod);
  }
  rodGeo.dispose();

  // 6. Charcoal Ember Bed & Sizzling Grill Food (Structure Knob)
  if (hasEmbersAndFood) {
    const coalBedGeo = makeSmoothBlob(innerW * 0.34, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2,
      scaleX: 1.15, scaleY: 0.24, scaleZ: (innerD / innerW) * 1.05, seed: 19
    });
    const coalBed = markNamedPart(makeMesh('charcoal_bed_mound', coalBedGeo, matCharcoal));
    coalBed.position.set(0, L.boxFloorY + 0.028 * S, 0);
    animGroup.add(coalBed);
    coalBedGeo.dispose();

    const briqGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.028 * S, 0)));
    const briqOffsets = [
      [-0.28, 0.05, 0.14, true],
      [-0.12, 0.06, -0.10, false],
      [0.02, 0.07, 0.04, true],
      [0.16, 0.06, -0.14, true],
      [0.26, 0.05, 0.12, false],
      [-0.20, 0.05, -0.18, true],
      [0.08, 0.06, 0.18, false]
    ];
    for (let i = 0; i < briqOffsets.length; i++) {
      const [bx, by, bz, isHot] = briqOffsets[i];
      const briq = makeMesh(`charcoal_briquette_${i + 1}`, briqGeo, isHot ? matEmber : matCharcoal, !isHot);
      briq.position.set(bx * innerW * 0.85, L.boxFloorY + by * S, bz * innerD * 0.85);
      briq.rotation.set(rand() * 0.8, rand() * 3.1, rand() * 0.6);
      animGroup.add(briq);
    }
    briqGeo.dispose();

    // Sizzling patties on left-center of grate
    const pattyGeo = makeLatheProfile([
      [0, 0],
      [0.044 * S, 0],
      [0.052 * S, 0.008 * S],
      [0.050 * S, 0.020 * S],
      [0.036 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    for (const [pi, px, pz] of [[1, -innerW * 0.24, 0.06 * S], [2, -innerW * 0.18, -0.07 * S]]) {
      const patty = makeMesh(`grilled_patty_${pi}`, pattyGeo, matMeat);
      patty.position.set(px, L.grateY + rGrateRod - 0.002 * S, pz);
      animGroup.add(patty);
    }
    pattyGeo.dispose();

    // Sizzling sausages on center-right
    const sausageGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.125 * S, 0.012 * S, 2, 2.2);
    for (const [si, sx, rotY] of [[1, innerW * 0.05, 0.16], [2, innerW * 0.14, -0.12]]) {
      const sg = makeMesh(`grilled_sausage_${si}`, sausageGeo, matMeat);
      sg.position.set(sx, L.grateY + rGrateRod + 0.011 * S, 0.02 * S);
      sg.rotation.y = rotY;
      animGroup.add(sg);
    }
    sausageGeo.dispose();

    // Sweetcorn cob on far right
    const cornGeo = makeLatheProfile([
      [0, -0.068 * S],
      [0.018 * S, -0.062 * S],
      [0.026 * S, -0.025 * S],
      [0.027 * S, 0.025 * S],
      [0.016 * S, 0.064 * S],
      [0, 0.070 * S]
    ], 12);
    const corn = makeMesh('grilled_sweetcorn', cornGeo, matCorn);
    corn.rotation.set(Math.PI * 0.5, 0, -0.22);
    corn.position.set(innerW * 0.29, L.grateY + rGrateRod + 0.022 * S, -0.02 * S);
    animGroup.add(corn);
    cornGeo.dispose();
  }

  // 7. Hinged Vaulted Grill Hood (Zeroed Rest Pose + Hollow Interior + Thermometer Dial)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.hoodH, L.boxD, L.boxD * 0.94, L.hoodArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const hoodMesh = markNamedPart(makeMesh('grill_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.boxD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.048 * S, L.hoodH + 0.012 * S, L.boxD + 0.018 * S, L.boxD * 0.94 + 0.018 * S, L.hoodArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [[1, -L.boxW * 0.42], [2, L.boxW * 0.42]]) {
    const band = makeMesh(`hood_trim_band_${bi}`, bandGeo, matDarkIron);
    band.position.set(bx, L.hoodH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Rear heavy-duty barrel hinges (back_34 detail)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.016 * S, -0.026 * S],
    [0.016 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  for (const [hi, hx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const hb = makeMesh(`hood_rear_hinge_${hi}`, hingeBarrelGeo, matSteel);
    hb.rotation.z = Math.PI * 0.5;
    hb.position.set(hx, L.hingeY, L.hingeZ - 0.010 * S);
    animGroup.add(hb);
  }
  hingeBarrelGeo.dispose();

  // Front cool-touch spring-coil handle on hood
  const handleW = Math.min(L.boxW * 0.46, 0.34 * S);
  const handleArmGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.2);
  for (const [ai, ax] of [[1, -handleW * 0.48], [2, handleW * 0.48]]) {
    const arm = makeMesh(`hood_handle_arm_${ai}`, handleArmGeo, matDarkIron);
    arm.position.set(ax, L.hoodH * 0.38, L.boxD + 0.028 * S);
    lidOffset.add(arm);
  }
  handleArmGeo.dispose();

  const coilPairs = [[0, -handleW * 0.52], [0.011 * S, -handleW * 0.52]];
  const ribSteps = 9;
  for (let i = 0; i <= ribSteps; i++) {
    const yPos = ((i / ribSteps) - 0.5) * handleW * 0.88;
    const rCoil = (i % 2 === 0 ? 0.019 : 0.013) * S;
    coilPairs.push([rCoil, yPos]);
  }
  coilPairs.push([0.011 * S, handleW * 0.52], [0, handleW * 0.52]);
  const coilGeo = makeLatheProfile(coilPairs, 12);
  const coilHandle = markNamedPart(makeMesh('hood_coil_handle', coilGeo, matSteel));
  coilHandle.rotation.z = Math.PI * 0.5;
  coilHandle.position.set(0, L.hoodH * 0.38, L.boxD + 0.058 * S);
  lidOffset.add(coilHandle);
  coilGeo.dispose();

  // Circular Brass Thermometer Dial Gauge on hood front face
  const rGauge = 0.040 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [rGauge, -0.012 * S],
    [rGauge, 0.012 * S],
    [rGauge * 0.84, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('hood_thermometer_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.hoodH * 0.96, L.boxD - 0.008 * S);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_grill_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.8, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.35, Math.PI * 1.80);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.80, Math.PI * 2.20);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#22262B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#22262B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('420°F', cx, cy + rad * 0.54, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });

  mountSurfaceDecal('hood_thermometer_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Top Rotary Exhaust Damper Vent (top_down focal detail)
  const rVent = 0.056 * S;
  const topVentGeo = makeLatheProfile([
    [0, 0],
    [rVent, 0],
    [rVent, 0.014 * S],
    [rVent * 0.82, 0.022 * S],
    [rVent * 0.24, 0.022 * S],
    [rVent * 0.24, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const topVent = markNamedPart(makeMesh('hood_top_exhaust_vent', topVentGeo, matSteel));
  topVent.position.set(L.boxW * 0.18, L.hoodH + L.hoodArchH - 0.012 * S, L.boxD * 0.5);
  lidOffset.add(topVent);
  topVentGeo.dispose();

  const ventTabGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const ventTab = makeMesh('hood_vent_tab', ventTabGeo, matBrass);
  ventTab.position.set(L.boxW * 0.18 + rVent * 0.92, L.hoodH + L.hoodArchH + 0.004 * S, L.boxD * 0.5);
  lidOffset.add(ventTab);
  ventTabGeo.dispose();

  // 8. Asymmetric Wooden Side Prep Shelf + Hanging BBQ Tools + Sauce Bottle (Structure Knob)
  if (hasSideShelf) {
    const shelfFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.022 * S, L.shelfD, 0.005 * S, 1, 2.4));
    const shelfFrame = markNamedPart(makeMesh('side_shelf_frame', shelfFrameGeo, matDarkIron));
    shelfFrame.position.set(L.shelfCenterX, L.shelfTopY - 0.018 * S, 0);
    animGroup.add(shelfFrame);
    shelfFrameGeo.dispose();

    const slatW = (L.shelfW - 0.032 * S) / 3;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW - 0.008 * S, 0.018 * S, L.shelfD - 0.024 * S, 0.005 * S, 1, 2.4));
    for (let i = 0; i < 3; i++) {
      const sx = L.shelfCenterX + (i - 1) * slatW;
      const slat = makeMesh(`side_shelf_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(sx, L.shelfTopY - 0.004 * S, 0);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    for (const [bi, bz] of [[1, -L.shelfD * 0.34], [2, L.shelfD * 0.34]]) {
      const brace = makeStrutBetween(
        `shelf_brace_${bi}`,
        [-L.boxW * 0.5 + 0.006 * S, L.boxBotY + 0.035 * S, bz],
        [L.shelfCenterX - L.shelfW * 0.28, L.shelfTopY - 0.020 * S, bz],
        0.010 * S, matDarkIron, { embed: 0.014 * S, radialSeg: 8 }
      );
      animGroup.add(brace);
    }

    // Front tool rail + hanging spatula & tongs
    const railX = L.shelfCenterX - L.shelfW * 0.5 - 0.022 * S;
    const toolRailGeo = makeRoundedBox(0.012 * S, 0.012 * S, L.shelfD * 0.84, 0.004 * S, 1, 2.2);
    const toolRail = makeMesh('shelf_tool_rail', toolRailGeo, matSteel);
    toolRail.position.set(railX, L.shelfTopY - 0.018 * S, 0);
    animGroup.add(toolRail);
    toolRailGeo.dispose();

    for (const [ti, tz] of [[1, -L.shelfD * 0.36], [2, L.shelfD * 0.36]]) {
      const stub = makeStrutBetween(
        `tool_rail_stub_${ti}`,
        [L.shelfCenterX - L.shelfW * 0.45, L.shelfTopY - 0.018 * S, tz],
        [railX, L.shelfTopY - 0.018 * S, tz],
        0.006 * S, matSteel, { embed: 0.010 * S, radialSeg: 6 }
      );
      animGroup.add(stub);
    }

    // Hanging BBQ Spatula
    const spatHandleGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.2);
    const spatHandle = makeMesh('bbq_spatula_handle', spatHandleGeo, matWood);
    spatHandle.position.set(railX - 0.008 * S, L.shelfTopY - 0.085 * S, 0.06 * S);
    animGroup.add(spatHandle);
    spatHandleGeo.dispose();

    const spatNeckGeo = makeRoundedBox(0.006 * S, 0.11 * S, 0.014 * S, 0.002 * S, 1, 2.0);
    const spatNeck = makeMesh('bbq_spatula_neck', spatNeckGeo, matSteel);
    spatNeck.position.set(railX - 0.008 * S, L.shelfTopY - 0.19 * S, 0.06 * S);
    animGroup.add(spatNeck);
    spatNeckGeo.dispose();

    const spatBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.088 * S, 0.068 * S, 0.003 * S, 1, 2.2));
    const spatBlade = makeMesh('bbq_spatula_blade', spatBladeGeo, matSteel);
    spatBlade.position.set(railX - 0.008 * S, L.shelfTopY - 0.275 * S, 0.06 * S);
    animGroup.add(spatBlade);
    spatBladeGeo.dispose();

    // Hanging BBQ Tongs
    for (const [gi, dz] of [[1, -0.012 * S], [2, 0.012 * S]]) {
      const tongArm = makeStrutBetween(
        `bbq_tongs_arm_${gi}`,
        [railX - 0.008 * S, L.shelfTopY - 0.028 * S, -0.065 * S],
        [railX - 0.008 * S, L.shelfTopY - 0.24 * S, -0.065 * S + dz * 1.4],
        0.0055 * S, matSteel, { embed: 0.006 * S, radialSeg: 6 }
      );
      animGroup.add(tongArm);
    }

    // BBQ Sauce Squeeze Bottle sitting flush on prep shelf
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.030 * S, 0.014 * S],
      [0.030 * S, 0.105 * S],
      [0.022 * S, 0.125 * S],
      [0.018 * S, 0.132 * S],
      [0.018 * S, 0.146 * S],
      [0.006 * S, 0.172 * S],
      [0, 0.174 * S]
    ], 14);
    const bottle = markNamedPart(makeMesh('bbq_sauce_bottle', bottleGeo, matBottle));
    bottle.position.set(L.shelfCenterX + 0.02 * S, L.shelfTopY + 0.004 * S, -0.06 * S);
    animGroup.add(bottle);
    bottleGeo.dispose();

    addSocket('slot_1', animGroup, [L.shelfCenterX, L.shelfTopY + 0.006 * S, 0.07 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // 9. Standard Sockets & Tight Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH + 0.015 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(padMesh, { name: 'col_grill_pad', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(fireboxMesh, { name: 'col_grill_firebox', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(hoodMesh, { name: 'col_grill_hood', type: 'box', parentNode: lidOffset, layer: 'prop' });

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