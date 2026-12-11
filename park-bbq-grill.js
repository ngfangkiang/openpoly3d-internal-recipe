// Asset: park_bbq_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'park_bbq_grill',
  name: 'Park BBQ Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['park', 'bbq', 'grill', 'outdoor', 'camping', 'picnic', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of cooking grate for sizzling food props or smoke VFX',
    top_stack: 'Top crown of closed grill hood for resting small props',
    slot_1: 'Side prep shelf or lower utility tray for condiments and grilling tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'park_iron',
      options: ['park_iron', 'forest_enamel', 'heritage_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.88,
      step: 0.02
    },
    hasSideShelf: {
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
      step: 0.05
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
      label: 'Classic Park Iron Grill',
      values: { colorway: 'park_iron', accentColor: '', grillWidth: 0.66, hasSideShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trailside Grill',
      values: { colorway: 'park_iron', accentColor: '', grillWidth: 0.50, hasSideShelf: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage BBQ Station',
      values: { colorway: 'heritage_copper', accentColor: '', grillWidth: 0.88, hasSideShelf: true, openAmount: 0.65, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Embers Open Grill',
      values: { colorway: 'forest_enamel', accentColor: '#FF7A1A', grillWidth: 0.68, hasSideShelf: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Enamel Park Grill',
      values: { colorway: 'forest_enamel', accentColor: '#FF9E2C', grillWidth: 0.78, hasSideShelf: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'park_picnic_table',
    'camping_cooler_box',
    'charcoal_briquette_bag',
    'bbq_tongs_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['park_iron', 'forest_enamel', 'heritage_copper'], 'park_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grillWidth = clamp(options.grillWidth, 0.50, 0.88, 0.66);
  const hasSideShelf = options.hasSideShelf !== undefined ? Boolean(options.hasSideShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grillWidth, hasSideShelf, openAmount, nightMode, scale: scaleVal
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
    park_iron:       { iron: '#383E47', lid: '#444C58', steel: '#B8C4D0', wood: '#9C6B3F', stone: '#868D98', bottle: '#C93B4B', ember: '#FF6A1A' },
    forest_enamel:   { iron: '#353C44', lid: '#2E6F40', steel: '#C2CDD8', wood: '#A47144', stone: '#7E8691', bottle: '#D9822B', ember: '#FF7A1A' },
    heritage_copper: { iron: '#3F3735', lid: '#8F4D34', steel: '#D4A24C', wood: '#7D4E2A', stone: '#8E887E', bottle: '#2F6FD6', ember: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.park_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthW = Math.max(0.56 * S, grillWidth * 0.74 * S);
  const plinthD = 0.54 * S;
  const plinthH = 0.075 * S;
  const postH = 0.62 * S;
  const rPost = 0.052 * S;
  const boxW = grillWidth * S;
  const boxH = 0.24 * S;
  const boxD = 0.48 * S;
  const wallT = 0.036 * S;
  const cavityD = 0.165 * S;
  const boxBotY = plinthH + postH;
  const boxCenterY = boxBotY + boxH * 0.5;
  const rimY = boxBotY + boxH;
  const cavityFloorY = rimY - cavityD;
  const grateY = rimY - 0.026 * S;
  const lidH = 0.11 * S;
  const archH = 0.115 * S;
  const lidHingeY = rimY;
  const lidHingeZ = -boxD * 0.5;
  const shelfW = 0.28 * S;
  const shelfD = boxD * 0.86;
  const shelfY = rimY - 0.042 * S;
  const shelfX = -(boxW * 0.5 + shelfW * 0.5 + 0.016 * S);
  const trayY = plinthH + postH * 0.42;
  const rGauge = 0.038 * S;
  const rChimney = 0.032 * S;
  const rBottle = 0.028 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, postH, rPost,
    boxW, boxH, boxD, wallT, cavityD,
    boxBotY, boxCenterY, rimY, cavityFloorY, grateY,
    lidH, archH, lidHingeY, lidHingeZ,
    shelfW, shelfD, shelfY, shelfX, trayY,
    rGauge, rChimney, rBottle, hasSideShelf
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_grill_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_grill_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle'
  });
  const matLid = makeMat('mat_grill_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.68, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCoal = makeMat('mat_grill_coal', 'stone_mineral', {
    color: '#25282E', roughness: 0.90, metalness: 0.02
  });
  const matBottle = makeMat('mat_grill_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.34, metalness: 0.06
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.park_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grill_stone) matByName.mat_grill_stone.color.set(p.stone);
    if (matByName.mat_grill_iron) matByName.mat_grill_iron.color.set(p.iron);
    if (matByName.mat_grill_lid) matByName.mat_grill_lid.color.set(p.lid);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_bottle) matByName.mat_grill_bottle.color.set(p.bottle);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(eHex);
      setDayEmissive(matByName.mat_grill_ember, eHex, 0.42);
      setNightEmissive(matByName.mat_grill_ember, eHex, 1.65);
    }
  });

  // 1. Concrete Plinth, Anchor Flange & Pedestal Post
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('grill_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.022 * S, 0.22 * S, 0.008 * S, 1, 2.8));
  const flangePlate = makeMesh('grill_base_flange', flangePlateGeo, matIron);
  flangePlate.position.set(0, L.plinthH + 0.009 * S, 0);
  animGroup.add(flangePlate);
  flangePlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`grill_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * 0.078 * S, L.plinthH + 0.022 * S, sz * 0.078 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.48, 0],
    [L.rPost * 1.48, 0.028 * S],
    [L.rPost * 1.15, 0.055 * S],
    [L.rPost, 0.075 * S],
    [L.rPost, L.postH - 0.065 * S],
    [L.rPost * 1.32, L.postH - 0.045 * S],
    [L.rPost * 1.32, L.postH - 0.015 * S],
    [L.rPost * 1.65, L.postH + 0.022 * S],
    [0, L.postH + 0.022 * S]
  ], 16);
  const postMesh = markNamedPart(makeMesh('grill_pedestal_post', postGeo, matIron));
  postMesh.position.set(0, L.plinthH + 0.005 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Mid-Pedestal Ash & Utility Tray
  const trayGeo = makeRecessedPanel(0.32 * S, 0.042 * S, 0.28 * S, 0.018 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('grill_utility_tray', trayGeo, matIron));
  trayMesh.position.set(0, L.trayY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`grill_tray_brace_${sx > 0 ? 'l' : 'r'}`, [sx * L.rPost * 0.85, L.trayY - 0.085 * S, 0], [sx * 0.13 * S, L.trayY - 0.012 * S, 0], 0.012 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 2. Hollow Cast-Iron Firebox & Hardware
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matIron));
  fireboxMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  const cornerStrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.boxH + 0.008 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`grill_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrGeo, matSteel);
      cPost.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.boxCenterY, sz * (L.boxD * 0.5 - 0.012 * S));
      animGroup.add(cPost);

      const rv = makeMesh(`grill_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rv.position.set(sx * (L.boxW * 0.5 - 0.010 * S), L.boxCenterY + L.boxH * 0.30, sz * (L.boxD * 0.5 + 0.008 * S));
      animGroup.add(rv);
    }
  }
  cornerStrGeo.dispose();
  rivetGeo.dispose();

  // Front Ash-Draft Slider & Back Detail Vents
  const draftTrackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const draftTrack = makeMesh('grill_front_draft', draftTrackGeo, matSteel);
  draftTrack.position.set(0, L.boxBotY + 0.052 * S, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(draftTrack);
  draftTrackGeo.dispose();

  const draftKnobGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 8);
  const draftKnob = makeMesh('grill_draft_knob', draftKnobGeo, matWood);
  draftKnob.rotation.x = Math.PI / 2;
  draftKnob.position.set(0.055 * S, L.boxBotY + 0.052 * S, L.boxD * 0.5 + 0.022 * S);
  animGroup.add(draftKnob);
  draftKnobGeo.dispose();

  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  for (const [vi, vx] of [-0.14 * S, 0.14 * S].entries()) {
    const rv = makeMesh(`grill_rear_vent_${vi + 1}`, rearVentGeo, matSteel);
    rv.position.set(vx, L.boxCenterY - 0.02 * S, -(L.boxD * 0.5 + 0.006 * S));
    animGroup.add(rv);
  }
  rearVentGeo.dispose();

  const matParkPlaque = makeCanvasDecal('mat_grill_park_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK GRILL #04', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('HOT SURFACE', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('grill_front_plaque', fireboxMesh, matParkPlaque, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, 0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Charcoal Bed, Briquettes & Glowing Embers
  const innerW = L.boxW - L.wallT * 2 - 0.024 * S;
  const innerD = L.boxD - L.wallT * 2 - 0.024 * S;
  const ashMoundGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.38, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4,
    scaleX: (innerW * 0.46) / (Math.min(innerW, innerD) * 0.38),
    scaleY: 0.24,
    scaleZ: (innerD * 0.44) / (Math.min(innerW, innerD) * 0.38),
    seed: 19
  });
  const ashMound = markNamedPart(makeMesh('grill_charcoal_bed', ashMoundGeo, matCoal));
  ashMound.position.set(0, L.cavityFloorY + 0.026 * S, 0);
  animGroup.add(ashMound);
  ashMoundGeo.dispose();

  const coalChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.032 * S, 0)));
  const coalPositions = [
    [-0.24, 0.02, -0.14], [0.22, 0.02, -0.12], [-0.18, 0.03, 0.14],
    [0.19, 0.025, 0.12], [-0.04, 0.032, -0.16], [0.08, 0.028, 0.16],
    [-0.26, 0.018, 0.02], [0.26, 0.018, -0.01]
  ];
  for (const [ci, [cx, cy, cz]] of coalPositions.entries()) {
    const chunk = makeMesh(`grill_coal_${ci + 1}`, coalChunkGeo, matCoal);
    chunk.position.set(cx * innerW * 1.15, L.cavityFloorY + (0.028 + cy) * S, cz * innerD * 1.15);
    chunk.rotation.set(rand() * 2, rand() * 3, rand() * 2);
    chunk.scale.set(1.1, 0.72, 0.95);
    animGroup.add(chunk);
  }
  coalChunkGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const emberPositions = [
    [-0.08, 0.038, 0.02], [0.06, 0.042, -0.04], [0.00, 0.046, 0.05],
    [-0.14, 0.034, -0.06], [0.13, 0.034, 0.04]
  ];
  for (const [ei, [ex, ey, ez]] of emberPositions.entries()) {
    const emb = makeMesh(`grill_ember_${ei + 1}`, emberGeo, matEmber, false);
    emb.position.set(ex * innerW * 1.25, L.cavityFloorY + (0.022 + ey) * S, ez * innerD * 1.25);
    emb.rotation.set(0.4 * ei, 0.8 * ei, 0.3 * ei);
    emb.scale.set(1.15, 0.65, 1.0);
    animGroup.add(emb);
  }
  emberGeo.dispose();

  // 4. Cooking Grate & Cool-Touch Side Handles
  const grateW = L.boxW - L.wallT * 2 - 0.008 * S;
  const grateD = L.boxD - L.wallT * 2 - 0.008 * S;
  const crossBarGeo = makeRoundedBox(grateW, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (const [bi, bz] of [-grateD * 0.44, 0, grateD * 0.44].entries()) {
    const cb = makeMesh(`grill_grate_cross_${bi + 1}`, crossBarGeo, matSteel);
    cb.position.set(0, L.grateY - 0.008 * S, bz);
    animGroup.add(cb);
  }
  crossBarGeo.dispose();

  const barCount = Math.max(7, Math.round(grateW / (0.048 * S)));
  const grateBarGeo = makeRoundedBox(0.010 * S, 0.010 * S, grateD, 0.003 * S, 1, 2.2);
  for (let i = 0; i < barCount; i++) {
    const t = barCount > 1 ? i / (barCount - 1) : 0.5;
    const gx = (t - 0.5) * (grateW - 0.024 * S);
    const bar = makeMesh(`grill_grate_bar_${i + 1}`, grateBarGeo, matSteel);
    bar.position.set(gx, L.grateY, 0);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const coilGripGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.013 * S, -0.055 * S],
    [0.018 * S, -0.036 * S],
    [0.021 * S, 0],
    [0.018 * S, 0.036 * S],
    [0.013 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const handleX = sx * (L.boxW * 0.5 + 0.048 * S);
    for (const sz of [-0.042 * S, 0.042 * S]) {
      makeStrutBetween(`grill_grate_arm_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * (L.boxW * 0.5 - 0.01 * S), L.boxCenterY + 0.035 * S, sz], [handleX, L.boxCenterY + 0.035 * S, sz], 0.008 * S, matSteel, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });
    }
    const grip = makeMesh(`grill_side_grip_${sx > 0 ? 'l' : 'r'}`, coilGripGeo, matWood);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(handleX, L.boxCenterY + 0.035 * S, 0);
    animGroup.add(grip);
  }
  coilGripGeo.dispose();

  // 5. Rear Hinge Knuckles & Hinged Vaulted Hollow Lid
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.032 * S, 0.007 * S, 1, 2.8));
  for (const [hi, hx] of [-L.boxW * 0.30, L.boxW * 0.30].entries()) {
    const hk = makeMesh(`grill_hinge_knuckle_${hi + 1}`, hingeGeo, matSteel);
    hk.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hk);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.boxW + 0.016 * S;
  const lidD = L.boxD + 0.016 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW + 0.006 * S, L.lidH, lidD, lidD + 0.006 * S, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('grill_lid_hood', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.042 * S, 0.044 * S, L.lidH + 0.012 * S,
    lidD + 0.016 * S, lidD + 0.018 * S, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [bi, bx] of [-L.boxW * 0.30, L.boxW * 0.30].entries()) {
    const band = makeMesh(`grill_lid_band_${bi + 1}`, lidBandGeo, matSteel);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top Chimney Vent Damper
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [L.rChimney * 1.35, 0],
    [L.rChimney * 1.35, 0.014 * S],
    [L.rChimney * 0.85, 0.022 * S],
    [L.rChimney * 0.85, 0.068 * S],
    [L.rChimney * 1.25, 0.076 * S],
    [L.rChimney * 1.25, 0.092 * S],
    [0, 0.092 * S]
  ], 14);
  const chimney = markNamedPart(makeMesh('grill_lid_chimney', chimneyGeo, matSteel));
  chimney.position.set(L.boxW * 0.16, L.lidH + L.archH - 0.018 * S, L.boxD * 0.5);
  lidOffset.add(chimney);
  chimneyGeo.dispose();

  // Front Lid Handle (Wooden Grip + Twin Strut Brackets)
  const handleSpan = Math.min(0.24 * S, L.boxW * 0.38);
  const lidHandleY = 0.044 * S;
  const lidHandleZ = L.boxD + 0.068 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(`grill_lid_handle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * handleSpan * 0.48, lidHandleY, L.boxD - 0.004 * S], [sx * handleSpan * 0.48, lidHandleY, lidHandleZ], 0.009 * S, matSteel, {
      embed: 0.012 * S, radialSeg: 8, parent: lidOffset
    });
  }
  const lidGripGeo = makeLatheProfile([
    [0, -handleSpan * 0.58],
    [0.014 * S, -handleSpan * 0.58],
    [0.020 * S, -handleSpan * 0.42],
    [0.022 * S, 0],
    [0.020 * S, handleSpan * 0.42],
    [0.014 * S, handleSpan * 0.58],
    [0, handleSpan * 0.58]
  ], 12);
  const lidGrip = markNamedPart(makeMesh('grill_lid_handle', lidGripGeo, matWood));
  lidGrip.rotation.z = -Math.PI / 2;
  lidGrip.position.set(0, lidHandleY, lidHandleZ);
  lidOffset.add(lidGrip);
  lidGripGeo.dispose();

  // Round Analog Temperature Gauge on Front Lid Slope
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.12, 0],
    [L.rGauge * 1.12, 0.014 * S],
    [L.rGauge * 0.96, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('grill_temp_gauge', gaugeBezelGeo, matSteel));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(-L.boxW * 0.16, L.lidH * 0.72, L.boxD + 0.002 * S);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_grill_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#383E47';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, -Math.PI * 0.25, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BBQ', cx, cy + rad * 0.46, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12 });
  mountSurfaceDecal('grill_temp_dial_decal', gaugeBezel, matGaugeDial, [L.rGauge * 1.68, L.rGauge * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 6. Optional Wooden Side Prep Shelf, Utensils & Sauce Bottle
  if (L.hasSideShelf) {
    const shelfFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.018 * S, 0.022 * S, L.shelfD + 0.018 * S, 0.006 * S, 1, 2.8));
    const shelfFrame = markNamedPart(makeMesh('grill_side_shelf_frame', shelfFrameGeo, matIron));
    shelfFrame.position.set(L.shelfX, L.shelfY - 0.014 * S, 0);
    animGroup.add(shelfFrame);
    shelfFrameGeo.dispose();

    const slatCount = 3;
    const slatW = (L.shelfW - 0.020 * S) / slatCount;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW - 0.006 * S, 0.022 * S, L.shelfD, 0.005 * S, 1, 2.4));
    for (let i = 0; i < slatCount; i++) {
      const sxPos = L.shelfX + (i - 1) * slatW;
      const slat = makeMesh(`grill_shelf_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(sxPos, L.shelfY + 0.004 * S, 0);
      slat.rotation.z = (rand() - 0.5) * 0.02;
      animGroup.add(slat);
    }
    slatGeo.dispose();

    // Diagonal Structural Struts Bridging Shelf to Firebox & Pedestal
    for (const sz of [-L.shelfD * 0.34, L.shelfD * 0.34]) {
      makeStrutBetween(`grill_shelf_brace_${sz > 0 ? 'f' : 'b'}`, [-(L.boxW * 0.5 - 0.012 * S), L.boxBotY + 0.024 * S, sz], [L.shelfX - L.shelfW * 0.28, L.shelfY - 0.014 * S, sz], 0.011 * S, matIron, {
        embed: 0.016 * S, radialSeg: 8, parent: animGroup
      });
    }

    // Hanging Utensil Bar + Stylized Spatula
    const railX = L.shelfX - L.shelfW * 0.5 - 0.016 * S;
    makeStrutBetween('grill_utensil_rail', [railX, L.shelfY - 0.014 * S, -L.shelfD * 0.38], [railX, L.shelfY - 0.014 * S, L.shelfD * 0.38], 0.007 * S, matSteel, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });
    for (const sz of [-L.shelfD * 0.34, L.shelfD * 0.34]) {
      makeStrutBetween(`grill_rail_standoff_${sz > 0 ? 'f' : 'b'}`, [L.shelfX - L.shelfW * 0.48, L.shelfY - 0.014 * S, sz], [railX, L.shelfY - 0.014 * S, sz], 0.007 * S, matSteel, {
        embed: 0.010 * S, radialSeg: 6, parent: animGroup
      });
    }

    const spatHandleGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    const spatHandle = makeMesh('grill_spatula_handle', spatHandleGeo, matWood);
    spatHandle.position.set(railX - 0.004 * S, L.shelfY - 0.075 * S, 0.045 * S);
    animGroup.add(spatHandle);
    spatHandleGeo.dispose();

    const spatBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0], [0.032 * S, 0], [0.038 * S, -0.095 * S], [-0.038 * S, -0.095 * S]],
      0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const spatBlade = makeMesh('grill_spatula_blade', spatBladeGeo, matSteel);
    spatBlade.position.set(railX - 0.004 * S, L.shelfY - 0.125 * S, 0.045 * S);
    animGroup.add(spatBlade);
    spatBladeGeo.dispose();

    // Stylized BBQ Sauce Squeeze Bottle on Side Shelf
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle * 1.04, 0.095 * S],
      [L.rBottle * 0.56, 0.125 * S],
      [L.rBottle * 0.42, 0.138 * S],
      [L.rBottle * 0.14, 0.172 * S],
      [0, 0.172 * S]
    ], 12);
    const bottle = markNamedPart(makeMesh('grill_sauce_bottle', bottleGeo, matBottle));
    bottle.position.set(L.shelfX - 0.03 * S, L.shelfY + 0.014 * S, -L.shelfD * 0.24);
    animGroup.add(bottle);
    bottleGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, L.hasSideShelf ? [L.shelfX + 0.02 * S, L.shelfY + 0.016 * S, L.shelfD * 0.18] : [0, L.trayY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_grill_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([fireboxMesh, postMesh], {
    name: 'col_grill_body',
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