// Asset: bear_canister_food | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Bear-resistant polycarbonate food canister with rear-hinged lid, cam latch, packed camp rations, and carry harness.

export const meta = {
  id: 'bear_canister_food',
  name: 'Bear-Resistant Food Canister',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bear_canister', 'food_storage', 'survival', 'backpacking'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow canister cavity for trail rations or small survival pickups',
    top_stack: 'Flat top center of the canister lid for stacking camp mugs, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_blue',
      options: ['ranger_blue', 'alpine_amber', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasFoodRations: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryHarness: {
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
      label: 'Ranger Blue Canister',
      values: { colorway: 'ranger_blue', accentColor: '', canisterHeight: 0.34, hasFoodRations: true, hasCarryHarness: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Solo Ultralight Empty',
      values: { colorway: 'carbon_stealth', accentColor: '', canisterHeight: 0.26, hasFoodRations: false, hasCarryHarness: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expedition Tall Packed',
      values: { colorway: 'alpine_amber', accentColor: '', canisterHeight: 0.44, hasFoodRations: true, hasCarryHarness: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Camp Open',
      values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', canisterHeight: 0.36, hasFoodRations: true, hasCarryHarness: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Alpine Bare Open',
      values: { colorway: 'alpine_amber', accentColor: '#00E5FF', canisterHeight: 0.30, hasFoodRations: true, hasCarryHarness: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'camp_propane_stove',
    'insulated_water_canteen',
    'camp_lantern_led',
    'hiking_backpack_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_blue', 'alpine_amber', 'carbon_stealth'], 'ranger_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.26, 0.44, 0.34);
  const hasFoodRations = options.hasFoodRations !== undefined ? Boolean(options.hasFoodRations) : true;
  const hasCarryHarness = options.hasCarryHarness !== undefined ? Boolean(options.hasCarryHarness) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasFoodRations, hasCarryHarness, openAmount, nightMode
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
    ranger_blue:    { body: '#2F6FD6', lid: '#2C3542', rubber: '#333A44', strap: '#D97B29', hardware: '#B8C4D0', beacon: '#FF9E2C', pouch: '#E6D4B8', bar: '#C93B4B', apple: '#D94336', jar: '#56A846' },
    alpine_amber:   { body: '#D9862B', lid: '#3B332C', rubber: '#2E2B28', strap: '#3B8C5A', hardware: '#D4A24C', beacon: '#00E5FF', pouch: '#EDE0C8', bar: '#2F6FD6', apple: '#E04F3E', jar: '#C93B4B' },
    carbon_stealth: { body: '#464E59', lid: '#262B33', rubber: '#1F2329', strap: '#C93B4B', hardware: '#9AA6B4', beacon: '#FF9E2C', pouch: '#DFCFAF', bar: '#E0A62B', apple: '#56A846', jar: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rBody = 0.128;
  const rBase = 0.134;
  const wallThick = 0.014;
  const rInner = rBody - wallThick;
  const innerFloorY = 0.028;
  const bumperH = 0.032;
  const bodyH = canisterHeight;
  const lidBaseH = 0.034;
  const lidDomeH = 0.018;
  const lidTotalH = lidBaseH + lidDomeH;
  const lidHingeY = bodyH;
  const lidHingeZ = -(rBody + 0.008);
  const availH = bodyH - innerFloorY - 0.014;
  const rLidFlat = rBody * 0.72;
  const rJar = 0.035;

  const L = strictLayout({
    rBody, rBase, wallThick, rInner, innerFloorY, bumperH, bodyH,
    lidBaseH, lidDomeH, lidTotalH, lidHingeY, lidHingeZ, availH, rLidFlat, rJar,
    hasFoodRations, hasCarryHarness
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_canister_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_canister_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matHardware = makeMat('mat_canister_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBeacon = makeMat('mat_canister_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.4 : 0.14,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.14,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matReflective = makeMat('mat_canister_reflective', 'emissive_core', {
    color: '#F5E6B8', roughness: 0.20, metalness: 0.25,
    emissive: beaconHex, emissiveIntensity: nightMode ? 0.95 : 0.06,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.06,
    nightEmissive: beaconHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matPouch = makeMat('mat_food_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.70, metalness: 0.06, microTexture: true, microKind: 'cloth_fold'
  });
  const matBar = makeMat('mat_food_bar', 'secondary_trim', {
    color: pal.bar, roughness: 0.42, metalness: 0.10
  });
  const matApple = makeMat('mat_food_apple', 'organic_skin', {
    color: pal.apple, roughness: 0.36, metalness: 0.02
  });
  const matJar = makeMat('mat_food_jar', 'primary_surface', {
    color: pal.jar, roughness: 0.32, metalness: 0.06
  });
  const matWoodStem = makeMat('mat_food_stem', 'wood_natural', {
    color: '#6E4726', roughness: 0.78, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_lid) matByName.mat_canister_lid.color.set(p.lid);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_canister_strap) matByName.mat_canister_strap.color.set(p.strap);
    if (matByName.mat_canister_hardware) matByName.mat_canister_hardware.color.set(p.hardware);
    if (matByName.mat_food_pouch) matByName.mat_food_pouch.color.set(p.pouch);
    if (matByName.mat_food_bar) matByName.mat_food_bar.color.set(p.bar);
    if (matByName.mat_food_apple) matByName.mat_food_apple.color.set(p.apple);
    if (matByName.mat_food_jar) matByName.mat_food_jar.color.set(p.jar);
    if (matByName.mat_canister_beacon) {
      matByName.mat_canister_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_canister_beacon, bHex, 0.14);
      setNightEmissive(matByName.mat_canister_beacon, bHex, 1.4);
    }
    if (matByName.mat_canister_reflective) {
      setDayEmissive(matByName.mat_canister_reflective, bHex, 0.06);
      setNightEmissive(matByName.mat_canister_reflective, bHex, 0.95);
    }
  });

  const bodyPts = [
    [0, 0.008],
    [L.rBody - 0.010, 0.008],
    [L.rBody, 0.022],
    [L.rBody, L.bodyH - 0.020],
    [L.rBody - 0.004, L.bodyH - 0.006],
    [L.rBody - 0.006, L.bodyH],
    [L.rInner, L.bodyH],
    [L.rInner, L.innerFloorY + 0.006],
    [L.rInner - 0.008, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const bodyGeo = makeLatheProfile(bodyPts, lodSeg(28, 16), null, 38);
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matBody));
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperPts = [
    [0, 0],
    [L.rBase - 0.008, 0],
    [L.rBase, 0.006],
    [L.rBase, L.bumperH - 0.006],
    [L.rBody + 0.002, L.bumperH],
    [L.rBody - 0.004, L.bumperH],
    [L.rBody - 0.004, 0.009],
    [0, 0.009]
  ];
  const bumperGeo = makeLatheProfile(bumperPts, lodSeg(28, 16), null, 35);
  const bumperMesh = markNamedPart(makeMesh('canister_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const ribGeo = new THREE.TorusGeometry(L.rBody + 0.002, 0.0065, 8, lodSeg(28, 16));
  for (const [rIdx, ryFrac] of [[1, 0.20], [2, 0.85]]) {
    const rib = makeMesh(`canister_rib_${rIdx}`, ribGeo, matLid);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, L.bodyH * ryFrac, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const reflectGeo = new THREE.TorusGeometry(L.rBody + 0.0035, 0.0035, 6, lodSeg(28, 16));
  const reflectRing = markNamedPart(makeMesh('canister_reflective_band', reflectGeo, matReflective, false));
  reflectRing.rotation.x = Math.PI / 2;
  reflectRing.position.set(0, L.bodyH * 0.78, 0);
  animGroup.add(reflectRing);
  reflectGeo.dispose();

  const dMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.032, 0.026, 0.005, 1, 2.8));
  for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
    const dMount = makeMesh(`side_d_ring_mount_${tag}`, dMountGeo, matLid);
    dMount.position.set(sx * (L.rBody + 0.004), L.bodyH * 0.78, 0);
    animGroup.add(dMount);
  }
  dMountGeo.dispose();

  const latchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.052, 0.022, 0.006, 1, 2.8));
  const latchHousing = markNamedPart(makeMesh('latch_housing', latchHousingGeo, matLid));
  latchHousing.position.set(0, L.bodyH - 0.030, L.rBody + 0.005);
  animGroup.add(latchHousing);
  latchHousingGeo.dispose();

  const dialGeo = new THREE.CylinderGeometry(0.016, 0.017, 0.012, 14);
  const dialMesh = markNamedPart(makeMesh('latch_turn_dial', dialGeo, matHardware));
  dialMesh.rotation.x = Math.PI / 2;
  dialMesh.position.set(0, L.bodyH - 0.032, L.rBody + 0.016);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.007, 10, 8);
  const beaconMesh = markNamedPart(makeMesh('latch_beacon_led', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0.022, L.bodyH - 0.016, L.rBody + 0.015);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.028, 0.022, 0.005, 1, 2.8));
  const hingeBase = markNamedPart(makeMesh('hinge_knuckle_base', hingeBaseGeo, matLid));
  hingeBase.position.set(0, L.bodyH - 0.014, L.lidHingeZ + 0.004);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.072, 10);
  const hingePin = makeMesh('hinge_pin', hingePinGeo, matHardware);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_canister_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, h - 22, w, 22);
    ctx2d.strokeStyle = '#262B33';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BEAR RESISTANT', w * 0.5, 32, w - 28);
    ctx2d.fillStyle = '#262B33';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 24, h * 0.48 - 22, 11, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 24, h * 0.48 - 22, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.48 + 7, 13, 9, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FOOD STORAGE', w * 0.5, h - 34, w - 28);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('canister_front_label', bodyMesh, matFrontDecal, [0.135, Math.min(0.11, L.bodyH * 0.34)], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.04],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (L.hasCarryHarness) {
    const strapLoopPts = [];
    const loopSteps = 20;
    const strapY = L.bodyH * 0.29;
    const rStrap = L.rBody + 0.0055;
    for (let i = 0; i < loopSteps; i++) {
      const a = (i / loopSteps) * Math.PI * 2;
      strapLoopPts.push([Math.cos(a) * rStrap, strapY, Math.sin(a) * rStrap]);
    }
    const cinchGeo = makeTaperedTube(strapLoopPts, 0.011, { closed: true, profile: 'strap', aspect: 0.32, tubularSeg: 24, radialSeg: 8 });
    const cinchMesh = markNamedPart(makeMesh('harness_cinch_strap', cinchGeo, matStrap));
    animGroup.add(cinchMesh);
    cinchGeo.dispose();

    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const vPts = [
        [sx * (L.rBody + 0.004), L.bumperH - 0.004, 0],
        [sx * (L.rBody + 0.006), L.bodyH * 0.42, 0],
        [sx * (L.rBody + 0.005), L.bodyH * 0.78, 0]
      ];
      const vGeo = makeTaperedTube(vPts, 0.010, { profile: 'strap', aspect: 0.32, tubularSeg: 10, radialSeg: 8, widthHint: [0, 0, 1] });
      const vMesh = makeMesh(`harness_vertical_strap_${tag}`, vGeo, matStrap);
      animGroup.add(vMesh);
      vGeo.dispose();
    }

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.032, 0.040, 0.005, 1, 2.8));
    const buckleMesh = markNamedPart(makeMesh('harness_side_buckle', buckleGeo, matLid));
    buckleMesh.position.set(L.rBody + 0.010, strapY, 0);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const carabinerLoop = markNamedPart(makeMesh('harness_carabiner', new THREE.TorusGeometry(0.022, 0.0042, 8, 16), matHardware));
    carabinerLoop.scale.set(0.72, 1.25, 1.0);
    carabinerLoop.rotation.y = Math.PI / 2;
    carabinerLoop.rotation.z = 0.14;
    carabinerLoop.position.set(-(L.rBody + 0.018), L.bodyH * 0.78 - 0.022, 0.006);
    animGroup.add(carabinerLoop);

    const gateGeo = new THREE.CylinderGeometry(0.0032, 0.0032, 0.024, 6);
    const gateMesh = makeMesh('harness_carabiner_gate', gateGeo, matBeacon, false);
    gateMesh.position.set(-(L.rBody + 0.019), L.bodyH * 0.78 - 0.022, 0.020);
    animGroup.add(gateMesh);
    gateGeo.dispose();
  }

  if (L.hasFoodRations) {
    const pouchH = Math.min(0.185, L.availH * 0.85);
    const pouchGeo = makeRoundedBox(0.092, pouchH, 0.042, 0.010, 2, 2.4, 0.92);
    const pouchMesh = markNamedPart(makeMesh('ration_meal_pouch', pouchGeo, matPouch));
    pouchMesh.position.set(-0.022, L.innerFloorY + pouchH * 0.5, -0.028);
    pouchMesh.rotation.set(0.04, 0.22, -0.04);
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const sealGeo = makeRoundedBox(0.088, 0.012, 0.008, 0.002, 1, 2.6);
    const sealMesh = makeMesh('ration_pouch_seal', sealGeo, matBar);
    sealMesh.position.set(-0.020, L.innerFloorY + pouchH - 0.004, -0.026);
    sealMesh.rotation.set(0.04, 0.22, -0.04);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const jarH = Math.min(0.132, L.availH * 0.64);
    const jarPts = [
      [0, 0], [L.rJar - 0.004, 0], [L.rJar, 0.008],
      [L.rJar, jarH - 0.024], [L.rJar * 0.76, jarH - 0.012],
      [L.rJar * 0.76, jarH], [0, jarH]
    ];
    const jarGeo = makeLatheProfile(jarPts, 16, null, 35);
    const jarMesh = markNamedPart(makeMesh('ration_trail_jar', jarGeo, matJar));
    jarMesh.position.set(0.048, L.innerFloorY, 0.024);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const jarCapGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.82, 0], [L.rJar * 0.82, 0.018], [L.rJar * 0.74, 0.022], [0, 0.022]
    ], 16, null, 35);
    const jarCap = makeMesh('ration_jar_cap', jarCapGeo, matLid);
    jarCap.position.set(0.048, L.innerFloorY + jarH - 0.006, 0.024);
    animGroup.add(jarCap);
    jarCapGeo.dispose();

    const bar1Geo = makeRoundedBox(0.076, 0.020, 0.030, 0.005, 1, 2.5);
    const bar1 = markNamedPart(makeMesh('ration_energy_bar_1', bar1Geo, matBar));
    bar1.position.set(-0.026, L.innerFloorY + 0.010, 0.044);
    bar1.rotation.y = -0.18;
    animGroup.add(bar1);
    bar1Geo.dispose();

    const bar2Geo = makeRoundedBox(0.072, 0.018, 0.028, 0.005, 1, 2.5);
    const bar2 = makeMesh('ration_energy_bar_2', bar2Geo, matStrap);
    bar2.position.set(-0.024, L.innerFloorY + 0.029, 0.042);
    bar2.rotation.y = 0.10;
    animGroup.add(bar2);
    bar2Geo.dispose();

    const appleGeo = makeSmoothBlob(0.028, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 11 });
    const appleMesh = markNamedPart(makeMesh('ration_camp_apple', appleGeo, matApple));
    appleMesh.position.set(-0.022, L.innerFloorY + 0.064, 0.040);
    animGroup.add(appleMesh);
    appleGeo.dispose();

    const stemGeo = new THREE.CylinderGeometry(0.0022, 0.0032, 0.014, 6);
    const stemMesh = makeMesh('ration_apple_stem', stemGeo, matWoodStem);
    stemMesh.position.set(-0.022, L.innerFloorY + 0.092, 0.040);
    stemMesh.rotation.z = 0.22;
    animGroup.add(stemMesh);
    stemGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidPts = [
    [0, L.lidBaseH * 0.72],
    [L.rInner - 0.004, L.lidBaseH * 0.72],
    [L.rInner - 0.004, -0.006],
    [L.rBody + 0.006, -0.006],
    [L.rBody + 0.008, 0.006],
    [L.rBody + 0.006, L.lidBaseH],
    [L.rLidFlat, L.lidTotalH],
    [0, L.lidTotalH]
  ];
  const lidGeo = makeLatheProfile(lidPts, lodSeg(28, 16), null, 36);
  const lidMesh = markNamedPart(makeMesh('canister_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050, 0.024, 0.022, 0.005, 1, 2.8));
  const hingeLid = makeMesh('hinge_knuckle_lid', hingeLidGeo, matLid);
  hingeLid.position.set(0, 0.012, 0.006);
  lidOffset.add(hingeLid);
  hingeLidGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, 0.014, 0.004, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('lid_hasp_tab', haspGeo, matHardware));
  haspMesh.position.set(0, -0.008, lidCenterZ + L.rBody + 0.008);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.022, 0.026, 0.004, 1, 2.6));
  const lugCount = 6;
  for (let i = 0; i < lugCount; i++) {
    const ang = (i / lugCount) * Math.PI * 2 + Math.PI / 6;
    const lug = makeMesh(`lid_grip_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(
      Math.cos(ang) * (L.rBody + 0.004),
      L.lidBaseH * 0.56,
      lidCenterZ + Math.sin(ang) * (L.rBody + 0.004)
    );
    lug.rotation.y = -ang + Math.PI / 2;
    lidOffset.add(lug);
  }
  lugGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_lid_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#262B33';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOCKED', cx, cy - 16, w * 0.68);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('BEAR SAFE', cx, cy + 28, w * 0.68);
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  const emblemDiam = L.rLidFlat * 2 * 0.84;
  mountSurfaceDecal('lid_top_emblem', lidMesh, matTopDecal, [emblemDiam, emblemDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.045, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTotalH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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