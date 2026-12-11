// Asset: bear_proof_food_canister | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow-cavity polycarbonate bear-proof food canister with hinged screw-lock lid,
// rubber impact bumpers, anti-bear thumb latches, interior trail rations, and pack-lash carry rig.

export const meta = {
  id: 'bear_proof_food_canister',
  name: 'Bear-Proof Food Canister',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bear_canister', 'food_storage', 'backpacking', 'survival', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside canister cavity for trail rations, freeze-dried meals, or camp supplies',
    top_stack: 'Flat top of closed lid for stacking camp mugs, stoves, or headlamps',
    slot_1: 'Side carry-rig attachment point for carabiners, bear bells, or trail tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_cobalt',
      options: ['alpine_cobalt', 'ranger_amber', 'stealth_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasRationsPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryRig: {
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
      label: 'Alpine Cobalt Expedition Canister',
      values: { colorway: 'alpine_cobalt', accentColor: '', canisterHeight: 0.36, hasRationsPack: true, hasCarryRig: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Solo Weekend Canister',
      values: { colorway: 'stealth_carbon', accentColor: '', canisterHeight: 0.26, hasRationsPack: false, hasCarryRig: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Ranger Open Ration Vault',
      values: { colorway: 'ranger_amber', accentColor: '', canisterHeight: 0.46, hasRationsPack: true, hasCarryRig: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Camp High-Vis Canister',
      values: { colorway: 'alpine_cobalt', accentColor: '#00E5FF', canisterHeight: 0.38, hasRationsPack: true, hasCarryRig: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ranger Field Canister w/ Rig',
      values: { colorway: 'ranger_amber', accentColor: '#FF9E2C', canisterHeight: 0.32, hasRationsPack: false, hasCarryRig: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_propane_stove',
    'insulated_camp_mug',
    'led_camping_lantern',
    'trail_hydration_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_cobalt', 'ranger_amber', 'stealth_carbon'], 'alpine_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.26, 0.46, 0.36);
  const hasRationsPack = options.hasRationsPack !== undefined ? Boolean(options.hasRationsPack) : true;
  const hasCarryRig = options.hasCarryRig !== undefined ? Boolean(options.hasCarryRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasRationsPack, hasCarryRig, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_cobalt:  { body: '#2B6CB0', lid: '#24303E', rubber: '#2E343D', metal: '#B8C4D0', strap: '#D96B27', glow: '#FF9E2C', pouchA: '#C93B4B', pouchB: '#3B8C5A' },
    ranger_amber:   { body: '#C27428', lid: '#2D3A2E', rubber: '#33302B', metal: '#D4A24C', strap: '#2F6FD6', glow: '#FFCA3A', pouchA: '#3B8C5A', pouchB: '#2F6FD6' },
    stealth_carbon: { body: '#3E4652', lid: '#232830', rubber: '#262A31', metal: '#9AA7B5', strap: '#C93B4B', glow: '#00E5FF', pouchA: '#D96B27', pouchB: '#4E8C62' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.014;
  const lidH = 0.052;
  const bodyH = canisterHeight - lidH;
  const rOuter = 0.126;
  const rBase = 0.114;
  const rNeck = 0.106;
  const wallThick = 0.014;
  const rInner = rNeck - wallThick;
  const rLid = 0.122;
  const rLidInner = rNeck - 0.004;
  const lidInnerY = 0.022;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -rLid;

  const L = strictLayout({
    canisterHeight, footH, lidH, bodyH, rOuter, rBase, rNeck, wallThick,
    rInner, rLid, rLidInner, lidInnerY, lidHingeY, lidHingeZ,
    hasRationsPack, hasCarryRig
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_canister_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.56, metalness: 0.04,
    microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_canister_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_canister_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_canister_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matPouchA = makeMat('mat_ration_pouch_a', 'cloth_accent', {
    color: pal.pouchA, roughness: 0.52, metalness: 0.12
  });
  const matPouchB = makeMat('mat_ration_pouch_b', 'cloth_accent', {
    color: pal.pouchB, roughness: 0.54, metalness: 0.10
  });
  const matFoil = makeMat('mat_ration_foil', 'metal_hardware', {
    color: '#D8DFE6', roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_lid) matByName.mat_canister_lid.color.set(p.lid);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_canister_metal) matByName.mat_canister_metal.color.set(p.metal);
    if (matByName.mat_canister_strap) matByName.mat_canister_strap.color.set(p.strap);
    if (matByName.mat_ration_pouch_a) matByName.mat_ration_pouch_a.color.set(p.pouchA);
    if (matByName.mat_ration_pouch_b) matByName.mat_ration_pouch_b.color.set(p.pouchB);
    if (matByName.mat_canister_glow) {
      matByName.mat_canister_glow.color.set(gHex);
      setDayEmissive(matByName.mat_canister_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_canister_glow, gHex, 1.35);
    }
  });

  // 1. Primary Hollow Polycarbonate Drum Body
  const drumPts = [
    [0, 0],
    [L.rBase, 0],
    [L.rOuter, 0.018],
    [L.rOuter, L.bodyH * 0.24],
    [L.rOuter + 0.005, L.bodyH * 0.27],
    [L.rOuter, L.bodyH * 0.30],
    [L.rOuter, L.bodyH * 0.72],
    [L.rOuter + 0.005, L.bodyH * 0.75],
    [L.rOuter, L.bodyH * 0.78],
    [L.rOuter, L.bodyH - 0.032],
    [L.rNeck + 0.006, L.bodyH - 0.020],
    [L.rNeck, L.bodyH - 0.016],
    [L.rNeck + 0.004, L.bodyH - 0.010],
    [L.rNeck, L.bodyH - 0.005],
    [L.rNeck, L.bodyH],
    [L.rInner, L.bodyH],
    [L.rInner, L.wallThick + 0.008],
    [L.rInner - 0.010, L.wallThick],
    [0, L.wallThick]
  ];
  const bodyGeo = makeLatheProfile(drumPts, lodSeg(28, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH, 0);
  bodyMesh.userData._isConcave = true;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Bottom & Upper Vulcanized Rubber Impact Bumpers + Anti-Roll Feet
  const makeBumperGeo = (rIn, rOut, h) => makeLatheProfile([
    [rIn, 0], [rOut - 0.004, 0], [rOut, h * 0.25], [rOut, h * 0.75], [rOut - 0.004, h], [rIn, h], [rIn, 0]
  ], lodSeg(24, 14), null, 40);

  const botBumperGeo = makeBumperGeo(L.rBase - 0.006, L.rOuter + 0.009, 0.028);
  const botBumper = markNamedPart(makeMesh('canister_base_bumper', botBumperGeo, matRubber));
  botBumper.position.set(0, L.footH + 0.002, 0);
  animGroup.add(botBumper);
  botBumperGeo.dispose();

  const topBumperGeo = makeBumperGeo(L.rNeck + 0.002, L.rOuter + 0.008, 0.024);
  const topBumper = markNamedPart(makeMesh('canister_upper_bumper', topBumperGeo, matRubber));
  topBumper.position.set(0, L.footH + L.bodyH - 0.044, 0);
  animGroup.add(topBumper);
  topBumperGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.footH + 0.008, 0.036, 0.006, 2, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pad = makeMesh(`canister_foot_pad_${i + 1}`, footPadGeo, matRubber);
    pad.position.set(Math.cos(ang) * (L.rBase - 0.014), (L.footH + 0.008) * 0.5, Math.sin(ang) * (L.rBase - 0.014));
    pad.rotation.y = -ang + Math.PI / 2;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // 3. High-Visibility Silicone Rim Seal Gasket
  const gasketGeo = new THREE.TorusGeometry(L.rNeck - 0.002, 0.0055, 8, lodSeg(24, 14));
  const gasketMesh = markNamedPart(makeMesh('canister_gasket_ring', gasketGeo, matGlow, false));
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.lidHingeY - 0.003, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4. Front Anti-Bear Recessed Security Latch Assembly (+Z)
  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.056, 0.026, 0.007, 2, 2.4));
  const latchHousing = markNamedPart(makeMesh('canister_latch_housing', latchHousingGeo, matLid));
  latchHousing.position.set(0, L.lidHingeY - 0.032, L.rOuter + 0.004);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const latchTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022, 0.014], [0.022, 0.014], [0.016, -0.014], [-0.016, -0.014]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const latchTab = markNamedPart(makeMesh('canister_latch_tab', latchTabGeo, matGlow, false));
  latchTab.position.set(0, L.lidHingeY - 0.026, L.rOuter + 0.015);
  animGroup.add(latchTab);
  latchTabGeo.dispose();

  const coinLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.006, 0.010, 0.002, 1, 2.5));
  const coinLock = makeMesh('canister_latch_coin_slot', coinLockGeo, matMetal);
  coinLock.position.set(0, L.lidHingeY - 0.044, L.rOuter + 0.016);
  animGroup.add(coinLock);
  coinLockGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055, 8, 6);
  for (const sx of [-1, 1]) {
    const rF = makeMesh(`canister_latch_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rF.position.set(sx * 0.027, L.lidHingeY - 0.032, L.rOuter + 0.016);
    animGroup.add(rF);
  }

  // 5. Rear Heavy-Duty Tether Hinge Clevis (-Z)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.042, 0.026, 0.006, 2, 2.5));
  const hingeBase = markNamedPart(makeMesh('canister_rear_hinge_base', hingeBaseGeo, matMetal));
  hingeBase.position.set(0, L.lidHingeY - 0.018, -L.rOuter - 0.001);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0075, 0.0075, 0.076, 10);
  const hingePin = makeMesh('canister_rear_hinge_pin', hingePinGeo, matMetal);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  for (const sx of [-1, 1]) {
    const rB = makeMesh(`canister_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rB.position.set(sx * 0.022, L.lidHingeY - 0.026, -L.rOuter - 0.012);
    animGroup.add(rB);
  }
  rivetGeo.dispose();

  // 6. Front & Back Expedition Graphic Decals
  const matFrontDecal = makeCanvasDecal('mat_canister_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 22, w, 22);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 34, w - 28, h - 66);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(76, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath();
    ctx2d.arc(76, h * 0.5 + 6, 14, 0, Math.PI * 2);
    ctx2d.fill();
    for (const [ox, oy] of [[-13, -12], [0, -17], [13, -12]]) {
      ctx2d.beginPath();
      ctx2d.arc(76 + ox, h * 0.5 + oy, 5.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BEAR-VAULT', 128, h * 0.40, w - 152);
    ctx2d.fillStyle = '#C8D6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('IGBC CERTIFIED  11.5L', 128, h * 0.64, w - 152);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.08 });

  const labelH = Math.min(0.115, L.bodyH * 0.38);
  mountSurfaceDecal('canister_front_label', bodyMesh, matFrontDecal, [0.165, labelH], {
    face: '+z',
    offsetUV: [0, -0.008],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_canister_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA7B5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP STORAGE SPEC', w * 0.5, 42, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PLACE 60M FROM TENT', w * 0.5, 86, w - 36);
    ctx2d.fillText('5-7 DAY RATION CAPACITY', w * 0.5, 122, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(44, 152, w - 88, 8);
  }, { width: 384, height: 192, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('canister_back_spec_decal', bodyMesh, matBackDecal, [0.135, Math.min(0.082, L.bodyH * 0.28)], {
    face: '-z',
    offsetUV: [0, -0.010],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Optional Interior Trail Rations (Structure Knob 1)
  if (hasRationsPack) {
    const innerFloorY = L.footH + L.wallThick;
    const availH = L.bodyH - L.wallThick - 0.016;
    const pouchH = Math.min(0.145, availH * 0.86);

    const pouchGeo = makeRoundedBox(0.088, pouchH, 0.032, 0.008, 2, 2.3, 0.92);
    const pouch1 = markNamedPart(makeMesh('ration_meal_pouch_1', pouchGeo, matPouchA));
    pouch1.position.set(-0.022, innerFloorY + pouchH * 0.5, -0.026);
    pouch1.rotation.set(0.06, 0.28 + (rand() - 0.5) * 0.06, -0.04);
    animGroup.add(pouch1);

    const pouch2 = makeMesh('ration_meal_pouch_2', pouchGeo, matPouchB);
    pouch2.position.set(0.016, innerFloorY + pouchH * 0.5, -0.002);
    pouch2.rotation.set(-0.04, -0.22 + (rand() - 0.5) * 0.06, 0.05);
    animGroup.add(pouch2);
    pouchGeo.dispose();

    const jarH = Math.min(0.095, availH * 0.65);
    const rJar = 0.032;
    const jarGeo = makeLatheProfile([
      [0, 0], [rJar * 0.92, 0], [rJar, 0.008], [rJar, jarH - 0.014], [rJar * 0.82, jarH], [0, jarH]
    ], 14, null, 40);
    const jarMesh = makeMesh('ration_trailmix_jar', jarGeo, matStrap);
    jarMesh.position.set(-0.034, innerFloorY, 0.034);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const jarCapGeo = makeLatheProfile([
      [0, 0], [rJar * 0.88, 0], [rJar * 0.88, 0.016], [rJar * 0.80, 0.020], [0, 0.020]
    ], 14, null, 40);
    const jarCap = makeMesh('ration_trailmix_cap', jarCapGeo, matLid);
    jarCap.position.set(-0.034, innerFloorY + jarH - 0.003, 0.034);
    animGroup.add(jarCap);
    jarCapGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, Math.min(0.088, availH * 0.62), 0.016, 0.004, 1, 2.5));
    for (let bi = 0; bi < 2; bi++) {
      const bar = makeMesh(`ration_energy_bar_${bi + 1}`, barGeo, matFoil);
      bar.position.set(0.036 + bi * 0.014, innerFloorY + Math.min(0.088, availH * 0.62) * 0.5, 0.036 - bi * 0.020);
      bar.rotation.set(0.05, 0.35 + bi * 0.4, -0.06);
      animGroup.add(bar);
    }
    barGeo.dispose();
  }

  // 8. Optional External Pack-Lash Carry Rig (Structure Knob 2)
  if (hasCarryRig) {
    const strapYs = [L.footH + L.bodyH * 0.27, L.footH + L.bodyH * 0.75];
    const rStrap = L.rOuter + 0.0065;
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.028, 0.014, 0.003, 1, 2.6));

    for (let si = 0; si < strapYs.length; si++) {
      const sy = strapYs[si];
      const ringPts = [];
      const nPts = 24;
      for (let k = 0; k < nPts; k++) {
        const a = (k / nPts) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rStrap, sy, Math.sin(a) * rStrap]);
      }
      const strapGeo = makeTaperedTube(ringPts, 0.012, {
        closed: true, profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0], tubularSeg: 32, radialSeg: 8
      });
      const strapMesh = markNamedPart(makeMesh(`canister_lash_strap_${si + 1}`, strapGeo, matStrap));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      const buckle = makeMesh(`canister_strap_buckle_${si + 1}`, buckleGeo, matMetal);
      buckle.position.set(rStrap + 0.003, sy, 0);
      buckle.rotation.y = Math.PI / 2;
      animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric Side Carry Handle + Anodized Carabiner (+X)
    const cordPts = [
      [L.rOuter + 0.004, strapYs[0], 0],
      [L.rOuter + 0.028, (strapYs[0] + strapYs[1]) * 0.42, 0.008],
      [L.rOuter + 0.032, (strapYs[0] + strapYs[1]) * 0.58, -0.006],
      [L.rOuter + 0.004, strapYs[1], 0]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0055, { tubularSeg: 18, radialSeg: 8 });
    const cordMesh = markNamedPart(makeMesh('canister_paracord_handle', cordGeo, matStrap));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const caraPts = [
      [0, 0.026, 0], [0.014, 0.020, 0], [0.015, -0.018, 0],
      [0, -0.026, 0], [-0.013, -0.016, 0], [-0.013, 0.018, 0]
    ];
    const caraGeo = makeTaperedTube(caraPts, 0.0038, { closed: true, tubularSeg: 20, radialSeg: 8 });
    const caraMesh = markNamedPart(makeMesh('canister_side_carabiner', caraGeo, matGlow, false));
    caraMesh.position.set(L.rOuter + 0.024, strapYs[1] - 0.022, 0);
    caraMesh.rotation.set(0, Math.PI / 2, 0.14);
    animGroup.add(caraMesh);
    caraGeo.dispose();

    const gateMesh = makeStrutBetween(
      'canister_carabiner_gate',
      [L.rOuter + 0.024, strapYs[1] - 0.006, 0.013],
      [L.rOuter + 0.024, strapYs[1] - 0.036, 0.012],
      0.0028, matMetal, { embed: 0.003, parent: animGroup }
    );
    gateMesh.castShadow = false;
  }

  // 9. Articulated Screw-Lock Hinged Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidPts = [
    [0, L.lidInnerY],
    [L.rLidInner, L.lidInnerY],
    [L.rLidInner, 0],
    [L.rLid, 0],
    [L.rLid + 0.003, 0.010],
    [L.rLid + 0.003, L.lidH * 0.68],
    [L.rLid * 0.92, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidPts, lodSeg(28, 16), null, 38);
  const lidMesh = markNamedPart(makeMesh('canister_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.lidH * 0.64, 0.016, 0.004, 1, 2.5));
  for (let fi = 0; fi < 8; fi++) {
    const a = (fi / 8) * Math.PI * 2 + Math.PI / 8;
    const flute = makeMesh(`canister_lid_flute_${fi + 1}`, fluteGeo, matRubber);
    flute.position.set(Math.cos(a) * (L.rLid + 0.002), L.lidH * 0.42, L.rLid + Math.sin(a) * (L.rLid + 0.002));
    flute.rotation.y = -a;
    lidOffset.add(flute);
  }
  fluteGeo.dispose();

  const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.022, 0.032, 0.005, 1, 2.5));
  const hingeArm = makeMesh('canister_lid_hinge_arm', hingeArmGeo, matMetal);
  hingeArm.position.set(0, 0.012, 0.010);
  lidOffset.add(hingeArm);
  hingeArmGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.016, 0.018, 0.004, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tTab = makeMesh(`canister_lid_thumb_tab_${sx > 0 ? 'l' : 'r'}`, thumbTabGeo, matGlow, false);
    tTab.position.set(sx * 0.042, 0.012, L.rLid * 2 - 0.004);
    tTab.rotation.y = sx * -0.28;
    lidOffset.add(tTab);
  }
  thumbTabGeo.dispose();

  // Top-Down Circular Lid Instruction Medallion Decal
  const matTopDecal = makeCanvasDecal('mat_canister_lid_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C8D6E5';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([18, 12]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS & TWIST', cx, cy - 34, w * 0.64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BEAR-PROOF LOCK', cx, cy + 12, w * 0.64);
    ctx2d.fillStyle = '#9AA7B5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ALIGN TABS TO OPEN', cx, cy + 54, w * 0.60);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.44, metalness: 0.08 });

  const topDecalDia = L.rLid * 1.56;
  mountSurfaceDecal('canister_lid_top_decal', lidMesh, matTopDecal, [topDecalDia, topDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  // 10. Hardware Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.wallThick + (L.bodyH - L.wallThick) * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rOuter + 0.024, L.footH + L.bodyH * 0.62, 0], [0, Math.PI / 2, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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