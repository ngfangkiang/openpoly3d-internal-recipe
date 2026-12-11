// Asset: warehouse_security_barrier | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'warehouse_security_barrier',
  name: 'Warehouse Security Barrier',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'access_control', 'hazard_signage'],
  sceneTags: ['warehouse', 'logistics', 'barrier', 'security', 'gate', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular snap seam (-1, 0, 0) for adjacent fence or warehouse barrier tiles',
    snap_right: 'Right 2m modular snap seam (+1, 0, 0) for adjacent fence or warehouse barrier tiles',
    top_stack: 'Top housing deck mount for auxiliary sensors, cameras, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'logistics_blue', 'security_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.24,
      step: 0.06
    },
    hasSafetySkirt: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccessKiosk: {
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
      label: 'Hazard Checkpoint Closed',
      values: { colorway: 'hazard_amber', accentColor: '', barrierHeight: 1.04, hasSafetySkirt: true, hasAccessKiosk: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Boom Gate',
      values: { colorway: 'logistics_blue', accentColor: '', barrierHeight: 0.88, hasSafetySkirt: false, hasAccessKiosk: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Raised Freight Gate',
      values: { colorway: 'hazard_amber', accentColor: '', barrierHeight: 1.24, hasSafetySkirt: true, hasAccessKiosk: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Security Active',
      values: { colorway: 'security_crimson', accentColor: '#00E5FF', barrierHeight: 1.10, hasSafetySkirt: true, hasAccessKiosk: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Blue Kiosk Open Lane',
      values: { colorway: 'logistics_blue', accentColor: '#FF9E2C', barrierHeight: 1.00, hasSafetySkirt: false, hasAccessKiosk: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'warehouse_loading_dock_door',
    'warehouse_security_booth',
    'industrial_safety_bollard_row'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'logistics_blue', 'security_crimson'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.88, 1.24, 1.04);
  const hasSafetySkirt = options.hasSafetySkirt !== undefined ? Boolean(options.hasSafetySkirt) : true;
  const hasAccessKiosk = options.hasAccessKiosk !== undefined ? Boolean(options.hasAccessKiosk) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, hasSafetySkirt, hasAccessKiosk, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hazard_amber:     { primary: '#E8A828', trim: '#2E343D', concrete: '#7D848E', steel: '#B6C2CE', boom: '#F4F7FA', stripe: '#D63B3B', glow: '#FF9E2C', glass: '#FFB84D' },
    logistics_blue:   { primary: '#2F6FD6', trim: '#2B323C', concrete: '#7A818B', steel: '#C0CBD6', boom: '#F2F6FA', stripe: '#E8A828', glow: '#00E5FF', glass: '#7CE4FF' },
    security_crimson: { primary: '#C93B4B', trim: '#282D35', concrete: '#737A84', steel: '#B2BECB', boom: '#F4F6F9', stripe: '#C93B4B', glow: '#FF3B6B', glass: '#FF758F' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const curbH = 0.085;
  const curbD = 0.54;
  const cabW = 0.36;
  const cabD = 0.32;
  const cabX = -0.68;
  const cabZ = -0.05;
  const cabPlinthH = 0.045;
  const cabH = barrierHeight + 0.12;
  const cabTopY = curbH + cabPlinthH + cabH;
  const hingeX = cabX;
  const hingeY = curbH + cabPlinthH + barrierHeight * 0.84;
  const hingeZ = 0.19;
  const boomLen = 1.54;
  const boomH = 0.088;
  const boomD = 0.046;
  const catchX = 0.82;
  const catchZ = hingeZ;
  const kioskX = -0.26;
  const kioskZ = 0.36;
  const sm = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.8, 2.55);

  const L = strictLayout({
    tileW: 2.0,
    curbH,
    curbD,
    cabW,
    cabD,
    cabX,
    cabZ,
    cabPlinthH,
    cabH,
    cabTopY,
    hingeX,
    hingeY,
    hingeZ,
    boomLen,
    boomH,
    boomD,
    catchX,
    catchZ,
    kioskX,
    kioskZ,
    sm
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.cabTopY]
  });
  const matPrimary = makeMat('mat_barrier_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', aoYRange: [0, L.cabTopY]
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.24, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBoom = makeMat('mat_barrier_boom', 'primary_surface', {
    color: pal.boom, roughness: 0.38, metalness: 0.18
  });
  const matStripeAccent = makeMat('mat_barrier_stripe_accent', 'cloth_accent', {
    color: pal.stripe, roughness: 0.44, metalness: 0.08
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_barrier_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_primary) matByName.mat_barrier_primary.color.set(p.primary);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_boom) matByName.mat_barrier_boom.color.set(p.boom);
    if (matByName.mat_barrier_stripe_accent) matByName.mat_barrier_stripe_accent.color.set(p.stripe);
    if (matByName.mat_barrier_glass) matByName.mat_barrier_glass.color.set(p.glass);
    if (matByName.mat_barrier_glow) {
      matByName.mat_barrier_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrier_glow, gHex, 1.55);
    }
  });

  // 1. Seamless 2.000m Concrete Threshold Curb & Tread Plate
  const curbGeo = makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: L.sm, flatAxes: ['x'] });
  const curbMesh = markNamedPart(makeMesh('barrier_curb_base', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const treadGeo = makeRoundedBox(L.tileW - 0.010, 0.014, L.curbD - 0.08, 0.004, 1, L.sm);
  const treadMesh = makeMesh('curb_tread_plate', treadGeo, matTrim);
  treadMesh.position.set(0, L.curbH + 0.005, 0);
  animGroup.add(treadMesh);
  treadGeo.dispose();

  const curbLipGeo = makeRoundedBox(L.tileW - 0.012, 0.032, 0.024, 0.006, 1, L.sm);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const lip = makeMesh(`curb_bumper_${tag}`, curbLipGeo, matTrim);
    lip.position.set(0, L.curbH * 0.55, sz * (L.curbD * 0.5 + 0.006));
    animGroup.add(lip);
  }
  curbLipGeo.dispose();

  // 2. Motorized Barrier Housing Cabinet (Left Side)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06, L.cabPlinthH, L.cabD + 0.06, 0.010, 1, L.sm));
  const cabPlinth = markNamedPart(makeMesh('cabinet_base_plinth', plinthGeo, matTrim));
  cabPlinth.position.set(L.cabX, L.curbH + L.cabPlinthH * 0.5, L.cabZ);
  animGroup.add(cabPlinth);
  plinthGeo.dispose();

  const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(L.cabX + sx * (L.cabW * 0.5 + 0.012), L.curbH + L.cabPlinthH + 0.006, L.cabZ + sz * (L.cabD * 0.5 + 0.012));
      animGroup.add(bolt);
    }
  }

  const cabBodyGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.024, { segments: 2, smoothness: L.sm, taper: 0.95 });
  const cabBody = markNamedPart(makeMesh('cabinet_body', cabBodyGeo, matPrimary));
  cabBody.position.set(L.cabX, L.curbH + L.cabPlinthH + L.cabH * 0.5, L.cabZ);
  animGroup.add(cabBody);
  cabBodyGeo.dispose();

  const hoodH = 0.056;
  const cabHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.045, hoodH, L.cabD + 0.045, 0.016, 2, L.sm));
  const cabHood = markNamedPart(makeMesh('cabinet_top_cap', cabHoodGeo, matTrim));
  cabHood.position.set(L.cabX, L.cabTopY + hoodH * 0.42, L.cabZ);
  animGroup.add(cabHood);
  cabHoodGeo.dispose();

  const doorH = L.cabH * 0.52;
  const doorGeo = makeRecessedPanel(L.cabW * 0.72, doorH, 0.036, 0.022, 0.018, 0.008, { upAxis: '+z' });
  const cabDoor = markNamedPart(makeMesh('cabinet_service_door', doorGeo, matTrim));
  cabDoor.position.set(L.cabX, L.curbH + L.cabPlinthH + doorH * 0.5 + 0.06, L.cabZ + L.cabD * 0.5 + 0.004);
  animGroup.add(cabDoor);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.022, 0.022, 0.005, 1, L.sm));
  const doorLatch = makeMesh('cabinet_door_latch', latchGeo, matSteel);
  doorLatch.position.set(L.cabX + L.cabW * 0.22, L.curbH + L.cabPlinthH + doorH * 0.5 + 0.06, L.cabZ + L.cabD * 0.5 + 0.024);
  animGroup.add(doorLatch);
  latchGeo.dispose();

  const statusBarGeo = makeRoundedBox(L.cabW * 0.78, 0.034, 0.024, 0.008, 1, L.sm);
  const statusBar = markNamedPart(makeMesh('cabinet_status_bar', statusBarGeo, matGlow, false));
  statusBar.position.set(L.cabX, L.cabTopY - 0.068, L.cabZ + L.cabD * 0.5 + 0.008);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // Rear Service Vent & Conduit Box (Back-3/4 Detail)
  const ventGeo = makeRecessedPanel(L.cabW * 0.70, L.cabH * 0.44, 0.034, 0.022, 0.018, 0.008, { upAxis: '-z' });
  const cabVent = markNamedPart(makeMesh('cabinet_rear_vent', ventGeo, matTrim));
  cabVent.position.set(L.cabX, L.curbH + L.cabPlinthH + L.cabH * 0.58, L.cabZ - L.cabD * 0.5 - 0.004);
  animGroup.add(cabVent);
  ventGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.56, 0.016, 0.018, 0.004, 1, L.sm);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`cabinet_vent_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(L.cabX, L.curbH + L.cabPlinthH + L.cabH * 0.45 + i * 0.072, L.cabZ - L.cabD * 0.5 - 0.012);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.056, 0.010, 1, L.sm));
  const jBox = makeMesh('cabinet_rear_junction_box', jBoxGeo, matSteel);
  jBox.position.set(L.cabX - 0.06, L.curbH + L.cabPlinthH + 0.16, L.cabZ - L.cabD * 0.5 - 0.024);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const matCabinetDecal = makeCanvasDecal('mat_cabinet_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A828';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - 36, 44);
      ctx2d.lineTo(x - 36, 44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 52, w - 20, h - 62);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECURITY', w * 0.5, h * 0.56, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GATE 04', w * 0.5, h * 0.78, w - 40);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('cabinet_front_plate', cabDoor, matCabinetDecal, [L.cabW * 0.56, doorH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 3. Warning Strobe Beacon Assembly (Top of Cabinet)
  const beaconBaseY = L.cabTopY + hoodH * 0.85;
  const collarGeo = makeLatheProfile([
    [0, 0], [0.072, 0], [0.068, 0.032], [0.056, 0.048], [0, 0.048]
  ], 16);
  const beaconCollar = markNamedPart(makeMesh('beacon_base_collar', collarGeo, matTrim));
  beaconCollar.position.set(L.cabX, beaconBaseY, L.cabZ);
  animGroup.add(beaconCollar);
  collarGeo.dispose();

  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_rotor_pivot', animGroup, [L.cabX, beaconBaseY + 0.048, L.cabZ], {
    role: 'beacon_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 48, spinAxis: 'y' }
  }));

  const coreBulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034, 0)));
  const coreBulb = markNamedPart(makeMesh('beacon_emissive_core', coreBulbGeo, matGlow, false));
  coreBulb.position.set(0, 0.048, 0);
  beaconPivot.add(coreBulb);
  coreBulbGeo.dispose();

  const reflectorGeo = makeBeveledExtrude(
    [[-0.028, 0], [0.028, 0], [0.022, 0.064], [-0.022, 0.064]],
    0.012, 0.003, { axis: 'z', cornerRadius: 0.004 }
  );
  const reflector = makeMesh('beacon_reflector', reflectorGeo, matSteel);
  reflector.position.set(0, 0.012, -0.026);
  beaconPivot.add(reflector);
  reflectorGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0], [0.054, 0], [0.056, 0.068], [0.048, 0.105], [0.026, 0.124], [0, 0.128]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('beacon_dome_glass', domeGeo, matGlass, false));
  beaconDome.position.set(L.cabX, beaconBaseY + 0.042, L.cabZ);
  animGroup.add(beaconDome);
  domeGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(0.068, 0.007, 6, 16);
  const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matTrim);
  cageRing.rotation.x = Math.PI * 0.5;
  cageRing.position.set(L.cabX, beaconBaseY + 0.12, L.cabZ);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const cx = Math.cos(ang) * 0.066;
    const cz = Math.sin(ang) * 0.066;
    makeStrutBetween(
      `beacon_cage_bar_${i + 1}`,
      [L.cabX + cx, beaconBaseY + 0.02, L.cabZ + cz],
      [L.cabX + cx, beaconBaseY + 0.128, L.cabZ + cz],
      0.006, matTrim, { embed: 0.008, parent: animGroup }
    );
  }

  // 4. Crash-Guard Steel Hoop Bollard (Left-Side Cabinet Protection)
  const bollardPts = [
    [-0.93, L.curbH - 0.015, 0.16],
    [-0.93, L.curbH + 0.34, 0.16],
    [-0.93, L.curbH + 0.42, 0.06],
    [-0.93, L.curbH + 0.42, -0.14],
    [-0.93, L.curbH + 0.34, -0.22],
    [-0.93, L.curbH - 0.015, -0.22]
  ];
  const bollardGeo = makeTaperedTube(bollardPts, 0.024, 20, 10);
  const bollardMesh = markNamedPart(makeMesh('guard_bollard_hoop', bollardGeo, matPrimary));
  animGroup.add(bollardMesh);
  bollardGeo.dispose();

  // 5. Mechanical Drive Shaft & Hinged Boom Arm Assembly (Zeroed Rest Pose)
  const shaftGeo = makeLatheProfile([
    [0, 0], [0.066, 0], [0.066, 0.022], [0.036, 0.024], [0.036, 0.095], [0, 0.095]
  ], 16);
  const driveShaft = markNamedPart(makeMesh('boom_trunnion_shaft', shaftGeo, matSteel));
  driveShaft.rotation.x = Math.PI * 0.5;
  driveShaft.position.set(L.hingeX, L.hingeY, L.cabZ + L.cabD * 0.5 - 0.008);
  animGroup.add(driveShaft);
  shaftGeo.dispose();

  const boomPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'barrier_boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 85] },
    defaultOpenRatio: openAmount
  }));
  const boomOff = makeOffsetGroup(boomPivot, 'boom_open_offset', { rot: [0, 0, openAmount * 1.43] });

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.145, 0.088, 0.014, 2, L.sm));
  const boomClamp = markNamedPart(makeMesh('boom_clamp_bracket', clampGeo, matTrim));
  boomClamp.position.set(0.02, 0, 0);
  boomOff.add(boomClamp);
  clampGeo.dispose();

  for (const sx of [-0.06, 0.09]) {
    for (const sy of [-0.042, 0.042]) {
      const cb = makeMesh(`clamp_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      cb.rotation.x = Math.PI * 0.5;
      cb.position.set(sx, sy, 0.045);
      boomOff.add(cb);
    }
  }
  boltGeo.dispose();

  const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.082, 0.014, 2, L.sm));
  const counterweight = markNamedPart(makeMesh('boom_counterweight', cwGeo, matTrim));
  counterweight.position.set(-0.15, 0, 0);
  boomOff.add(counterweight);
  cwGeo.dispose();

  const cwCapGeo = makeRoundedBox(0.028, 0.14, 0.072, 0.008, 1, L.sm);
  const cwCap = makeMesh('boom_counterweight_cap', cwCapGeo, matPrimary);
  cwCap.position.set(-0.222, 0, 0);
  boomOff.add(cwCap);
  cwCapGeo.dispose();

  const boomGeo = makeRoundedBox(L.boomLen, L.boomH, L.boomD, 0.012, 2, L.sm);
  const boomBar = markNamedPart(makeMesh('boom_arm_bar', boomGeo, matBoom));
  boomBar.position.set(L.boomLen * 0.5 + 0.02, 0, 0);
  boomOff.add(boomBar);
  boomGeo.dispose();

  const bumperGeo = makeRoundedBox(L.boomLen - 0.04, 0.022, L.boomD * 0.72, 0.006, 1, L.sm);
  const boomBumper = makeMesh('boom_rubber_bumper', bumperGeo, matTrim);
  boomBumper.position.set(L.boomLen * 0.5 + 0.02, -L.boomH * 0.5 - 0.006, 0);
  boomOff.add(boomBumper);
  bumperGeo.dispose();

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.boomH + 0.012, L.boomD + 0.010, 0.010, 1, L.sm));
  const boomTipCap = markNamedPart(makeMesh('boom_tip_cap', tipCapGeo, matStripeAccent));
  boomTipCap.position.set(L.boomLen + 0.036, 0, 0);
  boomOff.add(boomTipCap);
  tipCapGeo.dispose();

  const boomLedGeo = makeRoundedBox(L.boomLen * 0.86, 0.014, 0.012, 0.003, 1, L.sm);
  const boomLed = makeMesh('boom_led_strip', boomLedGeo, matGlow, false);
  boomLed.position.set(L.boomLen * 0.52, -L.boomH * 0.34, L.boomD * 0.5 + 0.004);
  boomOff.add(boomLed);
  boomLedGeo.dispose();

  const matStripeDecal = makeCanvasDecal('mat_boom_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const step = 64;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + step * 0.48, 0);
      ctx2d.lineTo(x + step * 0.48 - h * 0.55, h);
      ctx2d.lineTo(x - h * 0.55, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 64, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('boom_stripe_front', boomBar, matStripeDecal, [L.boomLen * 0.90, L.boomH * 0.62], {
    face: '+z',
    offsetUV: [0.02, 0.006],
    surfaceOffset: 0.0035,
    parent: boomOff
  });
  mountSurfaceDecal('boom_stripe_back', boomBar, matStripeDecal, [L.boomLen * 0.90, L.boomH * 0.62], {
    face: '-z',
    offsetUV: [0.02, 0.006],
    surfaceOffset: 0.0035,
    parent: boomOff
  });

  // Mid-Boom Octagonal STOP Sign
  const rSign = 0.105;
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(a) * rSign, Math.sin(a) * rSign]);
  }
  const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.016, 0.004, { axis: 'z', cornerRadius: 0.006 }));
  const stopSign = markNamedPart(makeMesh('boom_stop_sign', stopGeo, matStripeAccent));
  stopSign.position.set(0.76, 0, L.boomD * 0.5 + 0.010);
  boomOff.add(stopSign);
  stopGeo.dispose();

  const matStopDecal = makeCanvasDecal('mat_stop_sign_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#C92A38';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });

  mountSurfaceDecal('boom_stop_sign_face', stopSign, matStopDecal, [rSign * 1.66, rSign * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035,
    parent: boomOff
  });

  // Conditional Under-Boom Safety Skirt Lattice
  if (hasSafetySkirt) {
    const skirtDrop = 0.36;
    const skirtStartX = 0.24;
    const skirtEndX = 1.32;
    const skirtSpan = skirtEndX - skirtStartX;
    const railGeo = makeRoundedBox(skirtSpan + 0.04, 0.026, 0.022, 0.006, 1, L.sm);
    const botRail = markNamedPart(makeMesh('skirt_bottom_rail', railGeo, matBoom));
    botRail.position.set((skirtStartX + skirtEndX) * 0.5, -skirtDrop, 0);
    boomOff.add(botRail);
    railGeo.dispose();

    const picketGeo = makeRoundedBox(0.024, skirtDrop + 0.012, 0.018, 0.005, 1, L.sm);
    const pinGeo = new THREE.SphereGeometry(0.011, 8, 6);
    const picketCount = 7;
    for (let i = 0; i < picketCount; i++) {
      const px = skirtStartX + (i / (picketCount - 1)) * skirtSpan;
      const picket = makeMesh(`skirt_picket_${i + 1}`, picketGeo, i % 2 === 0 ? matBoom : matStripeAccent);
      picket.position.set(px, -skirtDrop * 0.5 - 0.015, 0);
      boomOff.add(picket);

      const pinTop = makeMesh(`skirt_pin_top_${i + 1}`, pinGeo, matSteel);
      pinTop.position.set(px, -L.boomH * 0.5 - 0.012, 0.012);
      boomOff.add(pinTop);
    }
    picketGeo.dispose();
    pinGeo.dispose();
  }

  // 6. Right-Side Catch Fork Receiver Post & Photoelectric Sensor
  const catchPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.036, 0.18, 0.008, 1, L.sm));
  const catchPlinth = makeMesh('catch_post_plinth', catchPlinthGeo, matTrim);
  catchPlinth.position.set(L.catchX, L.curbH + 0.018, L.catchZ);
  animGroup.add(catchPlinth);
  catchPlinthGeo.dispose();

  const postH = L.hingeY - L.curbH - 0.058;
  const catchPostGeo = makeRoundedBox(0.088, postH, 0.088, 0.014, 1, L.sm);
  const catchPost = markNamedPart(makeMesh('catch_post_column', catchPostGeo, matPrimary));
  catchPost.position.set(L.catchX, L.curbH + 0.026 + postH * 0.5, L.catchZ);
  animGroup.add(catchPost);
  catchPostGeo.dispose();

  const forkBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.032, 0.13, 0.008, 1, L.sm));
  const forkBase = makeMesh('catch_fork_base', forkBaseGeo, matTrim);
  forkBase.position.set(L.catchX, L.hingeY - L.boomH * 0.5 - 0.032, L.catchZ);
  animGroup.add(forkBase);
  forkBaseGeo.dispose();

  const forkArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.125, 0.024, 0.006, 1, L.sm));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const forkArm = makeMesh(`catch_fork_arm_${tag}`, forkArmGeo, matTrim);
    forkArm.position.set(L.catchX, L.hingeY - 0.006, L.catchZ + sz * 0.054);
    forkArm.rotation.x = sz * 0.16;
    animGroup.add(forkArm);
  }
  forkArmGeo.dispose();

  const sensorGeo = makeRoundedBox(0.036, 0.068, 0.048, 0.008, 1, L.sm);
  const sensorCatch = makeMesh('catch_ir_sensor', sensorGeo, matTrim);
  sensorCatch.position.set(L.catchX - 0.052, L.curbH + 0.44, L.catchZ);
  animGroup.add(sensorCatch);

  const sensorCab = makeMesh('cabinet_ir_sensor', sensorGeo, matTrim);
  sensorCab.position.set(L.cabX + L.cabW * 0.5 + 0.016, L.curbH + 0.44, L.cabZ + 0.06);
  animGroup.add(sensorCab);
  sensorGeo.dispose();

  // 7. Conditional RFID Access Keypad & Intercom Kiosk Post
  if (hasAccessKiosk) {
    const kBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.034, 0.16, 0.008, 1, L.sm));
    const kBase = markNamedPart(makeMesh('kiosk_base_plate', kBaseGeo, matTrim));
    kBase.position.set(L.kioskX, 0.017, L.kioskZ);
    animGroup.add(kBase);
    kBaseGeo.dispose();

    const kTopY = Math.min(L.cabTopY - 0.04, 1.06);
    const neckPts = [
      [L.kioskX, 0.022, L.kioskZ],
      [L.kioskX, kTopY - 0.22, L.kioskZ],
      [L.kioskX, kTopY - 0.12, L.kioskZ + 0.06],
      [L.kioskX, kTopY - 0.08, L.kioskZ + 0.10]
    ];
    const neckGeo = makeTaperedTube(neckPts, 0.028, 16, 10);
    const kNeck = markNamedPart(makeMesh('kiosk_gooseneck_post', neckGeo, matTrim));
    animGroup.add(kNeck);
    neckGeo.dispose();

    const conduitPts = [
      [L.cabX + 0.08, 0.018, L.cabZ + L.cabD * 0.5 - 0.02],
      [L.cabX + 0.20, 0.018, L.kioskZ],
      [L.kioskX, 0.018, L.kioskZ]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.018, 12, 8);
    const conduit = makeMesh('kiosk_floor_conduit', conduitGeo, matSteel);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const headGeo = makeRecessedPanel(0.20, 0.26, 0.11, 0.020, 0.022, 0.010, { upAxis: '+z' });
    const kHead = markNamedPart(makeMesh('kiosk_reader_head', headGeo, matPrimary));
    kHead.position.set(L.kioskX, kTopY - 0.06, L.kioskZ + 0.13);
    kHead.rotation.x = -0.22;
    animGroup.add(kHead);
    headGeo.dispose();

    const matKioskScreen = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141B24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.fillRect(16, 18, w - 32, 74);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TAP BADGE', w * 0.5, 55, w - 48);
      ctx2d.fillStyle = '#334155';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillRect(36 + c * 64, 114 + r * 42, 48, 30);
        }
      }
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(36, 246, w - 72, 34);
    }, {
      width: 256, height: 300, transparent: false, roughness: 0.24, metalness: 0.08,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.72
    });

    mountSurfaceDecal('kiosk_keypad_screen', kHead, matKioskScreen, [0.148, 0.195], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.020,
      surfaceOffset: 0.004,
      parent: animGroup
    });

    const kLedGeo = makeRoundedBox(0.12, 0.018, 0.016, 0.004, 1, L.sm);
    const kLed = makeMesh('kiosk_status_led', kLedGeo, matGlow, false);
    kLed.position.set(L.kioskX, kTopY + 0.056, L.kioskZ + 0.155);
    kLed.rotation.x = -0.22;
    animGroup.add(kLed);
    kLedGeo.dispose();
  }

  // 8. Modular Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [L.cabX, L.cabTopY + hoodH, L.cabZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(curbMesh, { name: 'col_barrier_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(cabBody, { name: 'col_barrier_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(boomBar, { name: 'col_barrier_boom', type: 'box', parentNode: boomOff, layer: 'mechanism' });
  addAutoCollider(catchPost, { name: 'col_catch_post', type: 'box', parentNode: animGroup, layer: 'prop' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}