// Asset: gate_arm_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Motorized security & parking boom barrier with articulated hinged arm, RFID kiosk, warning beacon, and optional folding skirt + catch post.
// Rig: hinge_mechanism (lever_pivot +Z lift 0..85 deg) | Align: bottom-only | Zero-floating & full-arc sweep clearance.

export const meta = {
  id: 'gate_arm_barrier',
  name: 'Gate Arm Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_barrier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['barrier', 'gate', 'security', 'parking', 'toll', 'traffic', 'checkpoint', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the motorized cabinet housing beside the warning beacon for status signifiers or cameras',
    slot_1: 'Mid-span top mount on the articulated boom arm for hanging STOP placards or status markers',
    slot_2: 'Front face of the side RFID access reader for keycard interaction or scanner VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'civic_red', 'security_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 1.80,
      max: 3.60,
      step: 0.20
    },
    hasSafetySkirt: {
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
      label: 'Hazard Yellow Boom Gate',
      values: { colorway: 'hazard_yellow', accentColor: '', armLength: 2.60, hasSafetySkirt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Barrier',
      values: { colorway: 'civic_red', accentColor: '', armLength: 1.80, hasSafetySkirt: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Checkpoint Gate',
      values: { colorway: 'security_navy', accentColor: '', armLength: 3.60, hasSafetySkirt: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Security Active',
      values: { colorway: 'security_navy', accentColor: '#00E5FF', armLength: 2.80, hasSafetySkirt: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Express Toll Arm',
      values: { colorway: 'civic_red', accentColor: '#FF9E2C', armLength: 2.40, hasSafetySkirt: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_guard_booth',
    'parking_ticket_kiosk',
    'retractable_steel_bollard',
    'traffic_warning_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'civic_red', 'security_navy'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.80, 3.60, 2.60);
  const hasSafetySkirt = options.hasSafetySkirt !== undefined ? Boolean(options.hasSafetySkirt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasSafetySkirt, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { paint: '#E8A825', stripe: '#D93829', armBase: '#F2F5F8', iron: '#343B44', steel: '#B8C4D0', concrete: '#7D848E', beacon: '#FF9E2C', glass: '#FFBA5A' },
    civic_red:     { paint: '#C93B4B', stripe: '#D93829', armBase: '#F6F8FA', iron: '#383E46', steel: '#C2CCD6', concrete: '#858B94', beacon: '#FF5733', glass: '#FF8A65' },
    security_navy: { paint: '#2B4C7E', stripe: '#F0A824', armBase: '#EBF0F5', iron: '#2A3038', steel: '#B0BDC9', concrete: '#727984', beacon: '#00E5FF', glass: '#7CE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const armSpan = armLength * S;
  const plinthW = 0.54 * S;
  const plinthH = 0.10 * S;
  const plinthD = 0.50 * S;
  const flangeH = 0.026 * S;
  const cabW = 0.40 * S;
  const cabH = 0.96 * S;
  const cabD = 0.36 * S;
  const hoodH = 0.075 * S;
  const cabX = -armSpan * 0.36;
  const cabBaseY = plinthH + flangeH;
  const cabTopY = cabBaseY + cabH;
  const hoodTopY = cabTopY + hoodH;
  const armPivotY = cabBaseY + cabH * 0.78;
  const armPlaneZ = cabD * 0.5 + 0.095 * S;
  const armH = 0.095 * S;
  const armD = 0.056 * S;
  const tailLen = 0.24 * S;
  const skirtDrop = 0.44 * S;
  const catchPostX = cabX + armSpan - 0.14 * S;
  const readerY = cabBaseY + cabH * 0.58;
  const beaconTopY = hoodTopY + 0.19 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, armSpan, plinthW, plinthH, plinthD, flangeH, cabW, cabH, cabD, hoodH,
    cabX, cabBaseY, cabTopY, hoodTopY, armPivotY, armPlaneZ, armH, armD,
    tailLen, skirtDrop, catchPostX, readerY, beaconTopY, smooth
  });

  const matPaint = makeMat('mat_barrier_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matArmBase = makeMat('mat_barrier_arm_base', 'secondary_trim', {
    color: pal.armBase, roughness: 0.38, metalness: 0.16
  });
  const matStripe = makeMat('mat_barrier_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.30, metalness: 0.10
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: '#282C32', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matBeaconGlass = makeMat('mat_barrier_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matReaderGlass = makeMat('mat_barrier_reader_glass', 'glass_clear', {
    color: '#9BE2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_barrier_emissive', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#1E242B';
    for (let x = -34; x < w + 34; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 4, 34);
      ctx2d.lineTo(x - 14, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 44, w - 20, h - 54);
    ctx2d.fillStyle = '#D93829';
    ctx2d.fillRect(28, 60, w - 56, 54);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, 88, w - 76);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AUTHORIZED', w * 0.5, 148, w - 48);
    ctx2d.fillText('ACCESS ONLY', w * 0.5, 178, w - 48);
    ctx2d.fillStyle = '#9AA5B1';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('GATE-01 // AUTO', w * 0.5, 218, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  const matScreenDecal = makeCanvasDecal('mat_barrier_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 5;
    for (const rArc of [18, 32, 46]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, rArc, -Math.PI * 0.32, Math.PI * 0.32);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.22, h * 0.28, w * 0.24, h * 0.28);
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(w * 0.25, h * 0.34, w * 0.18, h * 0.06);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_paint) matByName.mat_barrier_paint.color.set(p.paint);
    if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_arm_base) matByName.mat_barrier_arm_base.color.set(p.armBase);
    if (matByName.mat_barrier_stripe) matByName.mat_barrier_stripe.color.set(p.stripe);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_beacon_glass) matByName.mat_barrier_beacon_glass.color.set(p.glass);
    if (matByName.mat_barrier_emissive) {
      matByName.mat_barrier_emissive.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_emissive, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_emissive, bHex, 1.55);
    }
    if (matByName.mat_barrier_screen_decal) {
      setDayEmissive(matByName.mat_barrier_screen_decal, '#00B8D4', 0.28);
      setNightEmissive(matByName.mat_barrier_screen_decal, '#00E5FF', 1.15);
    }
  });

  const cabinetGroup = makeGroup('barrier_cabinet_assembly');
  animGroup.add(cabinetGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('barrier_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.cabX, L.plinthH * 0.5, 0);
  cabinetGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.075 * S, L.flangeH, L.cabD + 0.075 * S, 0.008 * S, 1, 2.6));
  const flangeMesh = markNamedPart(makeMesh('barrier_flange', flangeGeo, matIron));
  flangeMesh.position.set(L.cabX, L.plinthH + L.flangeH * 0.5, 0);
  cabinetGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = L.cabX + sx * (L.cabW * 0.5 + 0.016 * S);
      const bz = sz * (L.cabD * 0.5 + 0.016 * S);
      const washer = makeMesh(`anchor_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matSteel);
      washer.position.set(bx, L.plinthH + L.flangeH + 0.004 * S, bz);
      cabinetGroup.add(washer);
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(bx, L.plinthH + L.flangeH + 0.016 * S, bz);
      cabinetGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, 2, L.smooth, 0.96));
  const cabMesh = markNamedPart(makeMesh('barrier_cabinet', cabGeo, matPaint));
  cabMesh.position.set(L.cabX, L.cabBaseY + L.cabH * 0.5, 0);
  cabinetGroup.add(cabMesh);
  cabGeo.dispose();

  const doorPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.52, 0.024 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const doorPanel = markNamedPart(makeMesh('cabinet_service_door', doorPanelGeo, matIron));
  doorPanel.position.set(L.cabX, L.cabBaseY + L.cabH * 0.34, L.cabD * 0.5 + 0.008 * S);
  cabinetGroup.add(doorPanel);
  doorPanelGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const latchMesh = makeMesh('cabinet_door_latch', latchGeo, matSteel);
  latchMesh.position.set(L.cabX + L.cabW * 0.25, L.cabBaseY + L.cabH * 0.34, L.cabD * 0.5 + 0.022 * S);
  cabinetGroup.add(latchMesh);
  latchGeo.dispose();

  mountSurfaceDecal('cabinet_front_sign', doorPanel, matSignDecal, [L.cabW * 0.54, L.cabW * 0.54], {
    face: '+z',
    offsetUV: [-0.018 * S, 0],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.012 * S,
    parent: cabinetGroup
  });

  const rearVentGeo = makeRecessedPanel(L.cabW * 0.66, L.cabH * 0.34, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('cabinet_rear_vent', rearVentGeo, matIron));
  rearVent.position.set(L.cabX, L.cabBaseY + L.cabH * 0.62, -L.cabD * 0.5 - 0.006 * S);
  cabinetGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(L.cabX, L.cabBaseY + L.cabH * 0.50 + i * 0.064 * S, -L.cabD * 0.5 - 0.009 * S);
    slat.rotation.x = 0.38;
    cabinetGroup.add(slat);
  }
  louverGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.06 * S, 0.010 * S, 1, 2.5));
  const junctionBox = markNamedPart(makeMesh('cabinet_junction_box', junctionGeo, matIron));
  junctionBox.position.set(L.cabX, L.cabBaseY + 0.19 * S, -L.cabD * 0.5 - 0.022 * S);
  cabinetGroup.add(junctionBox);
  junctionGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.cabX, L.cabBaseY + 0.14 * S, -L.cabD * 0.5 - 0.025 * S],
    [L.cabX, L.cabBaseY + 0.05 * S, -L.cabD * 0.5 - 0.065 * S],
    [L.cabX, L.plinthH * 0.55, -L.cabD * 0.5 - 0.050 * S]
  ], 0.018 * S, 10, 8, { profile: 'round' });
  const conduitMesh = makeMesh('cabinet_power_conduit', conduitGeo, matRubber);
  cabinetGroup.add(conduitMesh);
  conduitGeo.dispose();

  const crankCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.026 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const crankCap = makeMesh('cabinet_manual_release', crankCapGeo, matSteel);
  crankCap.rotation.z = -Math.PI * 0.5;
  crankCap.position.set(L.cabX + L.cabW * 0.5 - 0.008 * S, L.armPivotY - 0.18 * S, 0);
  cabinetGroup.add(crankCap);
  crankCapGeo.dispose();

  const readerArm = makeStrutBetween(
    'rfid_mount_arm',
    [L.cabX - L.cabW * 0.5 + 0.02 * S, L.readerY - 0.06 * S, L.cabD * 0.16],
    [L.cabX - L.cabW * 0.5 - 0.12 * S, L.readerY - 0.02 * S, L.cabD * 0.18],
    0.022 * S,
    matIron,
    { radialSeg: 8, parent: cabinetGroup }
  );
  markNamedPart(readerArm);

  const readerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.15 * S, 0.016 * S, 2, L.smooth));
  const readerBody = markNamedPart(makeMesh('rfid_reader_pod', readerBodyGeo, matIron));
  readerBody.position.set(L.cabX - L.cabW * 0.5 - 0.135 * S, L.readerY, L.cabD * 0.18);
  cabinetGroup.add(readerBody);
  readerBodyGeo.dispose();

  const readerScreenBezelGeo = makeRecessedPanel(0.095 * S, 0.145 * S, 0.020 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const readerScreenBezel = makeMesh('rfid_screen_bezel', readerScreenBezelGeo, matSteel);
  readerScreenBezel.position.set(L.cabX - L.cabW * 0.5 - 0.135 * S, L.readerY + 0.015 * S, L.cabD * 0.18 + 0.072 * S);
  cabinetGroup.add(readerScreenBezel);
  readerScreenBezelGeo.dispose();

  mountSurfaceDecal('rfid_screen_ui', readerScreenBezel, matScreenDecal, [0.072 * S, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    insideRecess: true,
    recessDepth: 0.009 * S,
    parent: cabinetGroup
  });

  const readerGlassGeo = makeRoundedBox(0.076 * S, 0.122 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const readerGlass = makeMesh('rfid_screen_glass', readerGlassGeo, matReaderGlass, false);
  readerGlass.position.set(L.cabX - L.cabW * 0.5 - 0.135 * S, L.readerY + 0.015 * S, L.cabD * 0.18 + 0.083 * S);
  cabinetGroup.add(readerGlass);
  readerGlassGeo.dispose();

  const readerLedGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const readerLed = makeMesh('rfid_status_led', readerLedGeo, matEmissive, false);
  readerLed.position.set(L.cabX - L.cabW * 0.5 - 0.135 * S, L.readerY - 0.078 * S, L.cabD * 0.18 + 0.074 * S);
  cabinetGroup.add(readerLed);
  readerLedGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.055 * S, L.hoodH, L.cabD + 0.055 * S, 0.020 * S, 2, L.smooth, 0.90));
  const hoodMesh = markNamedPart(makeMesh('cabinet_top_hood', hoodGeo, matIron));
  hoodMesh.position.set(L.cabX, L.cabTopY + L.hoodH * 0.5 - 0.006 * S, 0);
  cabinetGroup.add(hoodMesh);
  hoodGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.056 * S, 0.036 * S], [0.052 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('beacon_collar', beaconBaseGeo, matIron));
  beaconBase.position.set(L.cabX, L.hoodTopY - 0.010 * S, -0.02 * S);
  cabinetGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.065 * S], [0.020 * S, 0.095 * S], [0, 0.102 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('beacon_led_core', beaconCoreGeo, matEmissive, false));
  beaconCore.position.set(L.cabX, L.hoodTopY + 0.032 * S, -0.02 * S);
  cabinetGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.049 * S, 0], [0.050 * S, 0.078 * S], [0.042 * S, 0.118 * S], [0.024 * S, 0.136 * S], [0, 0.142 * S]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('beacon_dome_glass', beaconDomeGeo, matBeaconGlass, false));
  beaconDome.position.set(L.cabX, L.hoodTopY + 0.032 * S, -0.02 * S);
  cabinetGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const guardPtsA = [
    [L.cabX - 0.058 * S, L.hoodTopY + 0.028 * S, -0.02 * S],
    [L.cabX - 0.056 * S, L.hoodTopY + 0.148 * S, -0.02 * S],
    [L.cabX, L.hoodTopY + 0.188 * S, -0.02 * S],
    [L.cabX + 0.056 * S, L.hoodTopY + 0.148 * S, -0.02 * S],
    [L.cabX + 0.058 * S, L.hoodTopY + 0.028 * S, -0.02 * S]
  ];
  const guardPtsB = [
    [L.cabX, L.hoodTopY + 0.028 * S, -0.02 * S - 0.058 * S],
    [L.cabX, L.hoodTopY + 0.148 * S, -0.02 * S - 0.056 * S],
    [L.cabX, L.hoodTopY + 0.188 * S, -0.02 * S],
    [L.cabX, L.hoodTopY + 0.148 * S, -0.02 * S + 0.056 * S],
    [L.cabX, L.hoodTopY + 0.028 * S, -0.02 * S + 0.058 * S]
  ];
  const guardGeoA = makeTaperedTube(guardPtsA, 0.006 * S, 12, 6, { profile: 'round' });
  const guardGeoB = makeTaperedTube(guardPtsB, 0.006 * S, 12, 6, { profile: 'round' });
  cabinetGroup.add(makeMesh('beacon_guard_x', guardGeoA, matSteel));
  cabinetGroup.add(makeMesh('beacon_guard_z', guardGeoB, matSteel));
  guardGeoA.dispose();
  guardGeoB.dispose();

  makeStrutBetween(
    'barrier_drive_shaft',
    [L.cabX, L.armPivotY, L.cabD * 0.5 - 0.03 * S],
    [L.cabX, L.armPivotY, L.armPlaneZ + 0.01 * S],
    0.044 * S,
    matSteel,
    { radialSeg: 14, parent: cabinetGroup }
  );

  const hubCollarGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.024 * S], [0.072 * S, 0.040 * S], [0, 0.040 * S]
  ], 16);
  const hubCollar = markNamedPart(makeMesh('cabinet_hub_collar', hubCollarGeo, matIron));
  hubCollar.rotation.x = Math.PI * 0.5;
  hubCollar.position.set(L.cabX, L.armPivotY, L.cabD * 0.5 - 0.008 * S);
  cabinetGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cabX, L.armPivotY, L.armPlaneZ], {
    role: 'boom_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 85] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, openAmount * (85 * Math.PI / 180)] });

  const hubDrumGeo = makeLatheProfile([
    [0, -0.038 * S], [0.078 * S, -0.038 * S], [0.084 * S, -0.024 * S],
    [0.084 * S, 0.026 * S], [0.072 * S, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const hubDrum = markNamedPart(makeMesh('arm_hub_boss', hubDrumGeo, matIron));
  hubDrum.rotation.x = Math.PI * 0.5;
  leverOffset.add(hubDrum);
  hubDrumGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.14 * S, -0.068 * S], [0.22 * S, -0.068 * S], [0.26 * S, -0.048 * S],
    [0.26 * S, 0.048 * S], [0.22 * S, 0.068 * S], [-0.14 * S, 0.068 * S]
  ], L.armD + 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const clampMesh = markNamedPart(makeMesh('arm_clamp_cradle', clampGeo, matIron));
  leverOffset.add(clampMesh);
  clampGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.armD + 0.042 * S, 6);
  for (const [bIdx, bx, by] of [[1, 0.14, 0.044], [2, 0.14, -0.044], [3, -0.09, 0.044], [4, -0.09, -0.044]]) {
    const cb = makeMesh(`arm_clamp_bolt_${bIdx}`, clampBoltGeo, matSteel);
    cb.rotation.x = Math.PI * 0.5;
    cb.position.set(bx * S, by * S, 0);
    leverOffset.add(cb);
  }
  clampBoltGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.155 * S, 0.095 * S, 0.016 * S, 2, L.smooth));
  const counterMesh = markNamedPart(makeMesh('arm_counterweight', counterGeo, matIron));
  counterMesh.position.set(-L.tailLen, 0, 0);
  leverOffset.add(counterMesh);
  counterGeo.dispose();

  const totalBeamLen = L.armSpan + L.tailLen * 0.72;
  const beamCenterX = (L.armSpan - L.tailLen * 0.72) * 0.5;
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(totalBeamLen, L.armH, L.armD, 0.014 * S, 2, L.smooth));
  const beamMesh = markNamedPart(makeMesh('arm_boom_beam', beamGeo, matArmBase));
  beamMesh.position.set(beamCenterX, 0, 0);
  leverOffset.add(beamMesh);
  beamGeo.dispose();

  const stripeStart = 0.30 * S;
  const stripeSpan = Math.max(0.4 * S, L.armSpan - stripeStart - 0.12 * S);
  const stripeCount = Math.max(3, Math.floor(stripeSpan / (0.42 * S)));
  const stripeW = 0.17 * S;
  const stripeStep = stripeSpan / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW, L.armH + 0.008 * S, L.armD + 0.008 * S, 0.008 * S, 1, 2.4);
  for (let i = 0; i < stripeCount; i++) {
    const sx = stripeStart + (i + 0.5) * stripeStep;
    const band = makeMesh(`arm_stripe_${i + 1}`, stripeGeo, matStripe);
    band.position.set(sx, 0, 0);
    leverOffset.add(band);
  }
  stripeGeo.dispose();

  const bumperLen = Math.max(0.5 * S, L.armSpan - 0.30 * S);
  const bumperGeo = makeRoundedBox(bumperLen, 0.022 * S, L.armD * 0.76, 0.007 * S, 1, 2.4);
  const bumperMesh = markNamedPart(makeMesh('arm_rubber_bumper', bumperGeo, matRubber));
  bumperMesh.position.set(0.28 * S + bumperLen * 0.5, -L.armH * 0.5 - 0.007 * S, 0);
  leverOffset.add(bumperMesh);
  bumperGeo.dispose();

  const ledLen = Math.max(0.5 * S, L.armSpan - 0.36 * S);
  const ledStripGeo = makeRoundedBox(ledLen, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('arm_led_strip', ledStripGeo, matEmissive, false));
  ledStrip.position.set(0.30 * S + ledLen * 0.5, L.armH * 0.5 + 0.005 * S, 0);
  leverOffset.add(ledStrip);
  ledStripGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.armH + 0.010 * S, L.armD + 0.010 * S, 0.014 * S, 2, L.smooth));
  const endCap = markNamedPart(makeMesh('arm_end_cap', endCapGeo, matRubber));
  endCap.position.set(L.armSpan + 0.015 * S, 0, 0);
  leverOffset.add(endCap);
  endCapGeo.dispose();

  if (hasSafetySkirt) {
    const skirtStartX = 0.42 * S;
    const skirtEndX = L.armSpan - 0.34 * S;
    const skirtLen = Math.max(0.6 * S, skirtEndX - skirtStartX);
    const skirtMidX = (skirtStartX + skirtEndX) * 0.5;
    const railY = -L.armH * 0.5 - L.skirtDrop;

    const lowerRailGeo = makeRoundedBox(skirtLen + 0.04 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    const lowerRail = markNamedPart(makeMesh('arm_skirt_bottom_rail', lowerRailGeo, matSteel));
    lowerRail.position.set(skirtMidX, railY, 0);
    leverOffset.add(lowerRail);
    lowerRailGeo.dispose();

    const picketCount = Math.max(4, Math.min(9, Math.round(skirtLen / (0.28 * S)) + 1));
    const picketH = L.skirtDrop + 0.024 * S;
    const picketGeo = makeRoundedBox(0.022 * S, picketH, 0.012 * S, 0.003 * S, 1, 2.4);
    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.028 * S, 8);
    for (let i = 0; i < picketCount; i++) {
      const u = picketCount > 1 ? i / (picketCount - 1) : 0.5;
      const px = skirtStartX + u * skirtLen;
      const picket = makeMesh(`arm_skirt_picket_${i + 1}`, picketGeo, matArmBase);
      picket.position.set(px, -L.armH * 0.5 - L.skirtDrop * 0.5, 0);
      leverOffset.add(picket);

      const topPin = makeMesh(`arm_skirt_pin_${i + 1}`, pinGeo, matIron);
      topPin.rotation.x = Math.PI * 0.5;
      topPin.position.set(px, -L.armH * 0.5 - 0.012 * S, 0);
      leverOffset.add(topPin);
    }
    picketGeo.dispose();
    pinGeo.dispose();

    const catchGroup = makeGroup('barrier_catch_post_assembly');
    animGroup.add(catchGroup);

    const catchPlateH = 0.026 * S;
    const catchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, catchPlateH, 0.20 * S, 0.008 * S, 1, 2.6));
    const catchPlate = markNamedPart(makeMesh('catch_post_base', catchPlateGeo, matIron));
    catchPlate.position.set(L.catchPostX, catchPlateH * 0.5, L.armPlaneZ);
    catchGroup.add(catchPlate);
    catchPlateGeo.dispose();

    const forkBaseY = L.armPivotY - L.armH * 0.5 - 0.044 * S;
    const postH = Math.max(0.35 * S, forkBaseY - catchPlateH + 0.02 * S);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, postH, 0.068 * S, 0.012 * S, 2, L.smooth));
    const postMesh = markNamedPart(makeMesh('catch_post_column', postGeo, matPaint));
    postMesh.position.set(L.catchPostX, catchPlateH + postH * 0.5 - 0.008 * S, L.armPlaneZ);
    catchGroup.add(postMesh);
    postGeo.dispose();

    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, 0], [0.048 * S, 0], [0.062 * S, 0.095 * S], [0.036 * S, 0.095 * S],
      [0.028 * S, 0.028 * S], [-0.028 * S, 0.028 * S], [-0.036 * S, 0.095 * S], [-0.062 * S, 0.095 * S]
    ], 0.068 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const forkMesh = markNamedPart(makeMesh('catch_post_fork', forkGeo, matRubber));
    forkMesh.position.set(L.catchPostX, forkBaseY - 0.004 * S, L.armPlaneZ);
    catchGroup.add(forkMesh);
    forkGeo.dispose();

    addAutoCollider(catchGroup, {
      name: 'col_catch_post',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [L.cabX, L.beaconTopY, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [L.armSpan * 0.5, L.armH * 0.5 + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.cabX - L.cabW * 0.5 - 0.135 * S, L.readerY + 0.015 * S, L.cabD * 0.18 + 0.090 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(cabinetGroup, {
    name: 'col_barrier_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_barrier_arm',
    type: 'box',
    parentNode: leverOffset,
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