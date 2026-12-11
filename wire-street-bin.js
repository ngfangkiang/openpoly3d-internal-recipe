// Asset: wire_street_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tapered municipal wire-mesh street bin with cast-iron plinth, hinged funnel lid, and optional trash liner.
// Rig: hinge_mechanism (lid_pivot at rear collar rim) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'wire_street_bin',
  name: 'Wire Street Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['street', 'urban', 'bin', 'trash', 'wire', 'prop', 'municipal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wire bin cavity for trash bags, cans, or small pickup items',
    top_stack: 'Top rim of closed funnel lid for stacking cups, flyers, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_green',
      options: ['municipal_green', 'galvanized_steel', 'midnight_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasTrashBag: {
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
      label: 'Municipal Green Wire Bin',
      values: { colorway: 'municipal_green', accentColor: '', binHeight: 0.86, ribCount: 12, hasTrashBag: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Park Bin',
      values: { colorway: 'galvanized_steel', accentColor: '', binHeight: 0.68, ribCount: 8, hasTrashBag: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Heavy-Duty Street Bin',
      values: { colorway: 'midnight_iron', accentColor: '#FF9E2C', binHeight: 1.08, ribCount: 16, hasTrashBag: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Smart-Sensor Bin',
      values: { colorway: 'midnight_iron', accentColor: '#00E5FF', binHeight: 0.90, ribCount: 12, hasTrashBag: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Empty Service Bin',
      values: { colorway: 'galvanized_steel', accentColor: '#56A846', binHeight: 0.78, ribCount: 10, hasTrashBag: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'urban_street_bollard',
    'park_timber_bench',
    'sidewalk_fire_hydrant',
    'recycling_sorting_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_green', 'galvanized_steel', 'midnight_iron'], 'municipal_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.68, 1.08, 0.86);
  const ribCount = clampInt(options.ribCount, 8, 16, 12);
  const hasTrashBag = options.hasTrashBag !== undefined ? Boolean(options.hasTrashBag) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, binHeight, ribCount, hasTrashBag, openAmount, nightMode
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
    municipal_green: { paint: '#2E6F40', iron: '#353C46', steel: '#B4C0CC', bag: '#2D343E', badge: '#E6F2EA', led: '#56A846' },
    galvanized_steel: { paint: '#8D99A6', iron: '#3E4652', steel: '#C2CDD8', bag: '#34495E', badge: '#F2F6FA', led: '#FF9E2C' },
    midnight_iron: { paint: '#2F3640', iron: '#232830', steel: '#9AA6B4', bag: '#3B4252', badge: '#DCE4EC', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const rBot = 0.195;
  const rTop = 0.255;
  const footH = 0.034;
  const panH = 0.056;
  const collarH = 0.068;
  const domeH = 0.102;
  const basketBotY = footH + panH * 0.55;
  const basketTopY = binHeight - domeH - collarH * 0.45;
  const collarCenterY = basketTopY + collarH * 0.35;
  const lidHingeY = collarCenterY + collarH * 0.42;
  const lidHingeZ = -(rTop + 0.022);
  const rHole = rTop * 0.54;
  const rWire = 0.0068;
  const rHoop = 0.0092;

  const L = strictLayout({
    binHeight, ribCount, hasTrashBag, openAmount,
    rBot, rTop, footH, panH, collarH, domeH,
    basketBotY, basketTopY, collarCenterY, lidHingeY, lidHingeZ,
    rHole, rWire, rHoop
  });

  const matPaint = makeMat('mat_bin_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.72, metalness: 0.36, hdrMetalness: 0.68,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.38, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_bin_paper', 'primary_surface', {
    color: '#EFE9DC', roughness: 0.88, metalness: 0.0
  });
  const matCupLid = makeMat('mat_bin_cup_lid', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.05
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_paint) matByName.mat_bin_paint.color.set(p.paint);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.16);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.45);
    }
  });

  const segRing = lodSeg(24, 14);
  const segTube = lodSeg(6, 5);
  const evalBasketR = (t) => L.rBot + (L.rTop - L.rBot) * t;
  const evalBasketY = (t) => L.basketBotY + (L.basketTopY - L.basketBotY) * t;

  const plinthPts = [
    [0, 0],
    [L.rBot + 0.026, 0],
    [L.rBot + 0.030, 0.012],
    [L.rBot + 0.018, L.footH],
    [L.rBot + 0.012, L.footH + L.panH],
    [L.rBot - 0.016, L.footH + L.panH],
    [L.rBot - 0.022, L.footH + 0.018],
    [0, L.footH + 0.018]
  ];
  const plinthGeo = makeLatheProfile(plinthPts, segRing, null, 38);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matIron));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.024, 0.072, 0.007, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.014, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rTab = L.rBot + 0.034;
    const tab = makeMesh(`bin_anchor_tab_${i + 1}`, tabGeo, matIron);
    tab.position.set(Math.sin(ang) * rTab, 0.012, Math.cos(ang) * rTab);
    tab.rotation.y = ang;
    animGroup.add(tab);

    const bolt = makeMesh(`bin_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.sin(ang) * (rTab + 0.012), 0.027, Math.cos(ang) * (rTab + 0.012));
    animGroup.add(bolt);
  }
  tabGeo.dispose();
  boltGeo.dispose();

  const hoopFracs = [0.06, 0.36, 0.68, 0.94];
  for (const [hi, frac] of hoopFracs.entries()) {
    const rH = evalBasketR(frac) + 0.006;
    const yH = evalBasketY(frac);
    const hoopGeo = new THREE.TorusGeometry(rH, L.rHoop, 7, segRing);
    const hoop = markNamedPart(makeMesh(`bin_wire_hoop_${hi + 1}`, hoopGeo, hi === 0 || hi === 3 ? matPaint : matSteel));
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, yH, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  for (let i = 0; i < L.ribCount; i++) {
    const ang = (i * Math.PI * 2) / L.ribCount;
    const nx = Math.sin(ang);
    const nz = Math.cos(ang);
    const ribPts = [
      [nx * (L.rBot - 0.002), L.basketBotY - 0.016, nz * (L.rBot - 0.002)],
      [nx * (evalBasketR(0.35) + 0.002), evalBasketY(0.35), nz * (evalBasketR(0.35) + 0.002)],
      [nx * (evalBasketR(0.70) + 0.003), evalBasketY(0.70), nz * (evalBasketR(0.70) + 0.003)],
      [nx * (L.rTop + 0.001), L.collarCenterY + 0.004, nz * (L.rTop + 0.001)]
    ];
    const ribGeo = makeTaperedTube(ribPts, L.rWire, 6, segTube, { capEnds: true });
    const rib = makeMesh(`bin_wire_rib_${i + 1}`, ribGeo, matPaint);
    animGroup.add(rib);
    ribGeo.dispose();

    const nextAng = ((i + 1) * Math.PI * 2) / L.ribCount;
    const rLow = evalBasketR(0.36) + 0.001;
    const yLow = evalBasketY(0.36);
    const rHigh = evalBasketR(0.68) + 0.001;
    const yHigh = evalBasketY(0.68);
    const pA1 = [Math.sin(ang) * rLow, yLow, Math.cos(ang) * rLow];
    const pB1 = [Math.sin(nextAng) * rHigh, yHigh, Math.cos(nextAng) * rHigh];
    const pA2 = [Math.sin(nextAng) * rLow, yLow, Math.cos(nextAng) * rLow];
    const pB2 = [Math.sin(ang) * rHigh, yHigh, Math.cos(ang) * rHigh];
    makeStrutBetween(`bin_mesh_diag_a_${i + 1}`, pA1, pB1, L.rWire * 0.68, matSteel, { embed: 0.008, radialSeg: 5, parent: animGroup });
    makeStrutBetween(`bin_mesh_diag_b_${i + 1}`, pA2, pB2, L.rWire * 0.68, matSteel, { embed: 0.008, radialSeg: 5, parent: animGroup });
  }

  const cBot = L.collarCenterY - L.collarH * 0.5;
  const cTop = L.collarCenterY + L.collarH * 0.5;
  const collarPts = [
    [L.rTop - 0.015, cBot],
    [L.rTop + 0.018, cBot],
    [L.rTop + 0.024, cBot + 0.012],
    [L.rTop + 0.024, cTop - 0.012],
    [L.rTop + 0.016, cTop],
    [L.rTop - 0.015, cTop],
    [L.rTop - 0.018, cTop - 0.010],
    [L.rTop - 0.018, cBot + 0.010],
    [L.rTop - 0.015, cBot]
  ];
  const collarGeo = makeLatheProfile(collarPts, segRing, null, 40);
  const collarMesh = markNamedPart(makeMesh('bin_top_collar', collarGeo, matPaint));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const badgeY = evalBasketY(0.68);
  const badgeZ = evalBasketR(0.68) + 0.012;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185, 0.112, 0.022, 0.008, 2, 2.5));
  const badgePlate = markNamedPart(makeMesh('bin_front_badge_plate', badgeGeo, matIron));
  badgePlate.position.set(0, badgeY, badgeZ);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`bin_badge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    rv.position.set(sx * 0.074, badgeY + 0.036, badgeZ + 0.011);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bin_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E6F40';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(w * 0.5 - 8, h * 0.36 - 9, 16, 18);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP CLEAN', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('bin_front_decal', badgePlate, matBadgeDecal, [0.158, 0.086], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.026, 0.020, 0.006, 1, 2.8));
  const ledBezel = markNamedPart(makeMesh('bin_status_bezel', ledBezelGeo, matIron));
  ledBezel.position.set(0, L.collarCenterY, L.rTop + 0.024);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.056, 0.011, 0.010, 0.003, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('bin_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.collarCenterY, L.rTop + 0.032);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.052, 0.036, 0.008, 1, 2.8));
  const rearClamp = markNamedPart(makeMesh('bin_rear_clamp', rearClampGeo, matIron));
  rearClamp.position.set(0, evalBasketY(0.36), -(evalBasketR(0.36) + 0.014));
  animGroup.add(rearClamp);
  rearClampGeo.dispose();

  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.044, 0.042, 0.008, 1, 2.8));
  const hingeBlock = markNamedPart(makeMesh('bin_rear_hinge_block', hingeBlockGeo, matIron));
  hingeBlock.position.set(0, L.collarCenterY + 0.008, L.lidHingeZ + 0.008);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.112, 10);
  const hingePin = makeMesh('bin_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  if (L.hasTrashBag) {
    const bagTopY = L.collarCenterY - 0.012;
    const bagPts = [
      [0, L.footH + 0.022],
      [L.rBot * 0.82, L.footH + 0.024],
      [L.rBot * 0.88, evalBasketY(0.25)],
      [evalBasketR(0.55) * 0.86, evalBasketY(0.55)],
      [L.rTop * 0.87, bagTopY - 0.03],
      [L.rTop * 0.90, bagTopY],
      [L.rTop * 0.74, bagTopY - 0.04],
      [L.rTop * 0.56, bagTopY - 0.13],
      [0, bagTopY - 0.145]
    ];
    const bagGeo = makeLatheProfile(bagPts, lodSeg(18, 12), null, 60);
    const bagMesh = markNamedPart(makeMesh('bin_trash_bag', bagGeo, matBag));
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const cuffGeo = new THREE.TorusGeometry(L.rTop * 0.89, 0.014, 7, segRing);
    const cuffMesh = makeMesh('bin_bag_cuff', cuffGeo, matBag);
    cuffMesh.rotation.x = Math.PI / 2;
    cuffMesh.position.set(0, bagTopY + 0.004, 0);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const cupPts = [
      [0, 0],
      [0.028, 0],
      [0.039, 0.095],
      [0.042, 0.102],
      [0, 0.102]
    ];
    const cupGeo = makeLatheProfile(cupPts, 12, null, 35);
    const cupMesh = markNamedPart(makeMesh('bin_litter_cup', cupGeo, matPaper));
    cupMesh.position.set(-0.042, bagTopY - 0.125, 0.028);
    cupMesh.rotation.set(0.38, 0.4, -0.32);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupTopGeo = new THREE.CylinderGeometry(0.043, 0.041, 0.014, 12);
    const cupTop = makeMesh('bin_litter_cup_lid', cupTopGeo, matCupLid);
    cupTop.position.set(-0.042, bagTopY - 0.125, 0.028);
    cupTop.rotation.set(0.38, 0.4, -0.32);
    cupTop.translateY(0.102);
    animGroup.add(cupTop);
    cupTopGeo.dispose();

    const wadGeo = makeSmoothBlob(0.042, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 19 });
    const wad1 = makeMesh('bin_litter_wad_1', wadGeo, matPaper);
    wad1.position.set(0.046, bagTopY - 0.102, -0.022);
    animGroup.add(wad1);

    const wad2 = makeMesh('bin_litter_wad_2', wadGeo, matPaper);
    wad2.position.set(0.012, bagTopY - 0.112, 0.052);
    wad2.scale.set(0.82, 0.78, 0.86);
    animGroup.add(wad2);
    wadGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidPts = [
    [L.rTop - 0.012, 0.0],
    [L.rTop + 0.022, 0.0],
    [L.rTop + 0.024, 0.022],
    [L.rTop - 0.010, L.domeH * 0.65],
    [L.rHole + 0.020, L.domeH],
    [L.rHole, L.domeH],
    [L.rHole - 0.008, L.domeH - 0.016],
    [L.rHole + 0.006, L.domeH - 0.026],
    [L.rTop - 0.024, 0.020],
    [L.rTop - 0.012, 0.0]
  ];
  const lidDomeGeo = makeLatheProfile(lidPts, segRing, null, 42);
  const lidDome = markNamedPart(makeMesh('bin_lid_dome', lidDomeGeo, matPaint));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const innerLipGeo = new THREE.TorusGeometry(L.rHole + 0.006, 0.011, 8, segRing);
  const innerLip = makeMesh('bin_lid_aperture_rim', innerLipGeo, matSteel);
  innerLip.rotation.x = Math.PI / 2;
  innerLip.position.set(0, L.domeH - 0.004, lidCenterZ);
  lidOffset.add(innerLip);
  innerLipGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.024, 0.048, 0.006, 1, 2.8));
  const hingeLeaf = makeMesh('bin_lid_hinge_leaf', hingeLeafGeo, matSteel);
  hingeLeaf.position.set(0, 0.008, 0.016);
  lidOffset.add(hingeLeaf);
  hingeLeafGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.020, 0.032, 0.007, 1, 2.6));
  const handleBar = markNamedPart(makeMesh('bin_lid_handle', handleBarGeo, matRubber));
  handleBar.position.set(0, 0.020, lidCenterZ + L.rTop + 0.024);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  const snufferGeo = new THREE.CylinderGeometry(0.036, 0.040, 0.014, 12);
  const snuffer = makeMesh('bin_lid_snuffer_plate', snufferGeo, matSteel);
  snuffer.position.set(L.rTop * 0.56, L.domeH * 0.54, lidCenterZ - L.rTop * 0.42);
  snuffer.rotation.set(-0.34, 0, -0.44);
  lidOffset.add(snuffer);
  snufferGeo.dispose();

  addSocket('interior_socket', animGroup, [0, evalBasketY(0.52), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + 0.004, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wire_street_bin',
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