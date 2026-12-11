// Asset: airport_security_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Automated airport security boom barrier with motorized cabinet, RFID terminal, hinged LED arm, and optional folding skirt + rest post.

export const meta = {
  id: 'airport_security_barrier',
  name: 'Airport Security Boom Barrier',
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
  affordances: ['placeable_floor', 'kinetic_barrier', 'access_checkpoint', 'customizable_colorway'],
  sceneTags: ['airport', 'barrier', 'boom_gate', 'security', 'checkpoint', 'aviation', 'traffic', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top crown of the motorized cabinet for security cameras, antennas, or auxiliary beacons',
    interior_socket: 'Front RFID badge scanner bay for access cards or status VFX',
    slot_1: 'Mid-span boom arm mount for hanging stop signs or warning placards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_amber',
      options: ['aviation_amber', 'tarmac_navy', 'customs_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aviation Amber Gate',
      values: { colorway: 'aviation_amber', accentColor: '', armLength: 2.6, hasSafetySkirt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Lane',
      values: { colorway: 'tarmac_navy', accentColor: '', armLength: 1.8, hasSafetySkirt: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Customs Checkpoint',
      values: { colorway: 'customs_crimson', accentColor: '', armLength: 3.4, hasSafetySkirt: true, openAmount: 0.4, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Tarmac Raised',
      values: { colorway: 'tarmac_navy', accentColor: '#00E5FF', armLength: 2.8, hasSafetySkirt: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Clearance Arm',
      values: { colorway: 'aviation_amber', accentColor: '#3FB950', armLength: 2.2, hasSafetySkirt: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_security_booth',
    'retractable_belt_stanchion',
    'tarmac_warning_bollard',
    'runway_signal_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_amber', 'tarmac_navy', 'customs_crimson'], 'aviation_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.8, 3.4, 2.6);
  const hasSafetySkirt = options.hasSafetySkirt !== undefined ? Boolean(options.hasSafetySkirt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasSafetySkirt, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aviation_amber:  { cabinet: '#E8A317', trim: '#323842', stripe: '#D9383A', beacon: '#FF9E2C', steel: '#C2CCD6' },
    tarmac_navy:     { cabinet: '#2B4C7E', trim: '#2A303A', stripe: '#E85D2A', beacon: '#00E5FF', steel: '#C8D2DC' },
    customs_crimson: { cabinet: '#B8323A', trim: '#2E333C', stripe: '#F2B83B', beacon: '#FF3B6B', steel: '#BAC5D0' }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const signalHex = openAmount >= 0.45 ? '#3FB950' : '#FF3B4E';

  const armLen = armLength * S;
  const plinthH = 0.085 * S;
  const cabW = 0.44 * S;
  const cabH = 1.06 * S;
  const cabD = 0.42 * S;
  const cabX = -armLen * 0.44;
  const cabBotY = plinthH;
  const cabTopY = cabBotY + cabH;
  const hoodH = 0.075 * S;
  const hubX = cabX + 0.02 * S;
  const hubY = cabBotY + cabH * 0.78;
  const hubZ = cabD * 0.5 + 0.068 * S;
  const boomH = 0.095 * S;
  const boomD = 0.056 * S;
  const bumperH = 0.024 * S;
  const skirtH = 0.46 * S;
  const restX = hubX + armLen - 0.14 * S;
  const readerX = cabX - cabW * 0.5 - 0.065 * S;
  const readerY = cabBotY + cabH * 0.62;
  const readerZ = cabD * 0.12;
  const openRad = openAmount * (82 * Math.PI / 180);
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, armLen, plinthH, cabW, cabH, cabD, cabX, cabBotY, cabTopY, hoodH,
    hubX, hubY, hubZ, boomH, boomD, bumperH, skirtH, restX,
    readerX, readerY, readerZ, openRad, smoothVal
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: '#464C56', roughness: 0.90, metalness: 0.02
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matCabinet = makeMat('mat_barrier_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_barrier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBoomWhite = makeMat('mat_barrier_boom_white', 'primary_surface', {
    color: '#F2F5F8', roughness: 0.32, metalness: 0.22
  });
  const matStripe = makeMat('mat_barrier_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.26, metalness: 0.16
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#B4E2FC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matSignal = makeMat('mat_barrier_signal', 'emissive_core', {
    color: signalHex, roughness: 0.14, metalness: 0.08,
    emissive: signalHex, emissiveIntensity: nightMode ? 1.40 : 0.42,
    dayEmissive: signalHex, dayEmissiveIntensity: 0.42,
    nightEmissive: signalHex, nightEmissiveIntensity: 1.40
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = Number(applied.openAmount) >= 0.45 ? '#3FB950' : '#FF3B4E';
    if (matByName.mat_barrier_cabinet) matByName.mat_barrier_cabinet.color.set(p.cabinet);
    if (matByName.mat_barrier_trim) matByName.mat_barrier_trim.color.set(p.trim);
    if (matByName.mat_barrier_stripe) matByName.mat_barrier_stripe.color.set(p.stripe);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_beacon) {
      matByName.mat_barrier_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.50);
    }
    if (matByName.mat_barrier_signal) {
      matByName.mat_barrier_signal.color.set(sHex);
      setDayEmissive(matByName.mat_barrier_signal, sHex, 0.42);
      setNightEmissive(matByName.mat_barrier_signal, sHex, 1.40);
    }
  });

  const cabinetGroup = makeGroup('barrier_cabinet_assembly');
  animGroup.add(cabinetGroup);

  const plinthGeo = makeRoundedBox(L.cabW + 0.18 * S, L.plinthH, L.cabD + 0.18 * S, 0.022 * S, 2, 2.5);
  const plinthMesh = markNamedPart(makeMesh('barrier_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.cabX, L.plinthH * 0.5, 0);
  cabinetGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.032 * S, L.cabD + 0.06 * S, 0.010 * S, 1, 2.6));
  const flangeMesh = makeMesh('barrier_base_flange', flangeGeo, matTrim);
  flangeMesh.position.set(L.cabX, L.cabBotY + 0.012 * S, 0);
  cabinetGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`barrier_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(L.cabX + sx * (L.cabW * 0.5 + 0.012 * S), L.cabBotY + 0.020 * S, sz * (L.cabD * 0.5 + 0.012 * S));
      cabinetGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.034 * S, 2, L.smoothVal, 0.95));
  const cabMesh = markNamedPart(makeMesh('barrier_motor_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(L.cabX, L.cabBotY + L.cabH * 0.5, 0);
  cabinetGroup.add(cabMesh);
  cabGeo.dispose();

  const frontDoorGeo = makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.54, 0.032 * S, 0.026 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const frontDoor = markNamedPart(makeMesh('barrier_front_service_door', frontDoorGeo, matTrim));
  frontDoor.position.set(L.cabX, L.cabBotY + L.cabH * 0.36, L.cabD * 0.5 + 0.004 * S);
  cabinetGroup.add(frontDoor);
  frontDoorGeo.dispose();

  const lockGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 10);
  lockGeo.rotateX(Math.PI * 0.5);
  const doorLock = makeMesh('barrier_door_lock', lockGeo, matSteel);
  doorLock.position.set(L.cabX + L.cabW * 0.24, L.cabBotY + L.cabH * 0.36, L.cabD * 0.5 + 0.016 * S);
  cabinetGroup.add(doorLock);
  lockGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.70, L.cabH * 0.58, 0.032 * S, 0.026 * S, 0.014 * S, 0.008 * S, { upAxis: '-z' });
  const rearPanel = makeMesh('barrier_rear_service_panel', rearPanelGeo, matTrim);
  rearPanel.position.set(L.cabX, L.cabBotY + L.cabH * 0.44, -L.cabD * 0.5 - 0.004 * S);
  cabinetGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.50, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`barrier_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.rotation.x = 0.28;
    louver.position.set(L.cabX, L.cabBotY + L.cabH * (0.24 + i * 0.075), -L.cabD * 0.5 - 0.012 * S);
    cabinetGroup.add(louver);
  }
  louverGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.045 * S, L.hoodH, L.cabD + 0.045 * S, 0.022 * S, 2, 2.4, 0.90));
  const hoodMesh = markNamedPart(makeMesh('barrier_top_hood', hoodGeo, matTrim));
  hoodMesh.position.set(L.cabX, L.cabTopY + L.hoodH * 0.42, 0);
  cabinetGroup.add(hoodMesh);
  hoodGeo.dispose();

  const guardRailGeo = makeTaperedTube([
    [0, 0, -L.cabD * 0.44],
    [0, 0.26 * S, -L.cabD * 0.44],
    [0, 0.30 * S, -L.cabD * 0.36],
    [0, 0.30 * S, L.cabD * 0.36],
    [0, 0.26 * S, L.cabD * 0.44],
    [0, 0, L.cabD * 0.44]
  ], 0.018 * S, 16, 8);
  const guardRailL = makeMesh('barrier_bumper_guard_l', guardRailGeo, matSteel);
  guardRailL.position.set(L.cabX - L.cabW * 0.5 - 0.055 * S, L.plinthH - 0.01 * S, 0);
  cabinetGroup.add(guardRailL);
  guardRailGeo.dispose();

  const matFrontBadge = makeCanvasDecal('mat_barrier_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A317';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x + 2, 20); ctx2d.lineTo(x - 12, 20);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 20); ctx2d.lineTo(x + 14, h - 20); ctx2d.lineTo(x + 2, h); ctx2d.lineTo(x - 12, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 26, w - 20, h - 52);
    ctx2d.fillStyle = '#FF3B4E';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STOP', w * 0.5, h * 0.47, w - 40);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('AIRPORT SECURITY', w * 0.5, h * 0.67, w - 36);
    ctx2d.fillStyle = '#A8B8C8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('GATE CHECKPOINT A-04', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.14 });
  mountSurfaceDecal('barrier_front_signage', frontDoor, matFrontBadge, [L.cabW * 0.52, L.cabH * 0.38], {
    face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: cabinetGroup
  });

  const matRearPlate = makeCanvasDecal('mat_barrier_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A317';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT A-04 · 240V', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#D0D8E0';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('AUTHORIZED SERVICE ONLY', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('barrier_rear_nameplate', rearPanel, matRearPlate, [L.cabW * 0.50, L.cabH * 0.16], {
    face: '-z', offsetUV: [0, 0.15 * S], surfaceOffset: 0.005 * S, parent: cabinetGroup
  });

  const beaconCollarGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.056 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const beaconCollar = makeMesh('barrier_beacon_base', beaconCollarGeo, matTrim);
  beaconCollar.position.set(L.cabX - 0.08 * S, L.cabTopY + L.hoodH * 0.80, -0.02 * S);
  cabinetGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const rBeaconCore = 0.038 * S;
  const beaconCore = markNamedPart(makeMesh('barrier_strobe_core', new THREE.CylinderGeometry(rBeaconCore * 0.78, rBeaconCore, 0.085 * S, 12), matBeacon, false));
  beaconCore.position.set(L.cabX - 0.08 * S, L.cabTopY + L.hoodH * 0.80 + 0.075 * S, -0.02 * S);
  cabinetGroup.add(beaconCore);

  const domeGeo = makeLatheProfile([
    [0.054 * S, 0], [0.054 * S, 0.072 * S], [0.048 * S, 0.105 * S], [0.028 * S, 0.125 * S], [0, 0.132 * S]
  ], 14);
  const beaconDome = makeMesh('barrier_strobe_dome', domeGeo, matGlass, false);
  beaconDome.position.set(L.cabX - 0.08 * S, L.cabTopY + L.hoodH * 0.80 + 0.036 * S, -0.02 * S);
  cabinetGroup.add(beaconDome);
  domeGeo.dispose();

  const signalHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.12 * S, 0.018 * S, 1, 2.6));
  const signalHousing = markNamedPart(makeMesh('barrier_signal_housing', signalHousingGeo, matTrim));
  signalHousing.position.set(L.cabX + 0.10 * S, L.cabTopY + L.hoodH * 0.80 + 0.062 * S, 0.04 * S);
  cabinetGroup.add(signalHousing);
  signalHousingGeo.dispose();

  const signalLens = makeMesh('barrier_signal_lens', new THREE.SphereGeometry(0.036 * S, 12, 8), matSignal, false);
  signalLens.scale.set(1, 1, 0.45);
  signalLens.position.set(L.cabX + 0.10 * S, L.cabTopY + L.hoodH * 0.80 + 0.062 * S, 0.102 * S);
  cabinetGroup.add(signalLens);

  const visorGeo = makeRoundedBox(0.10 * S, 0.016 * S, 0.065 * S, 0.004 * S, 1, 2.5);
  const signalVisor = makeMesh('barrier_signal_visor', visorGeo, matRubber);
  signalVisor.position.set(L.cabX + 0.10 * S, L.cabTopY + L.hoodH * 0.80 + 0.112 * S, 0.118 * S);
  cabinetGroup.add(signalVisor);
  visorGeo.dispose();

  const readerArmGeo = makeRoundedBox(0.10 * S, 0.06 * S, 0.08 * S, 0.010 * S, 1, 2.5);
  const readerArm = makeMesh('barrier_reader_bracket', readerArmGeo, matTrim);
  readerArm.position.set(L.cabX - L.cabW * 0.5 - 0.025 * S, L.readerY, L.readerZ);
  cabinetGroup.add(readerArm);
  readerArmGeo.dispose();

  const readerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.28 * S, 0.16 * S, 0.018 * S, 2, 2.45));
  const readerBox = markNamedPart(makeMesh('barrier_rfid_terminal', readerBoxGeo, matTrim));
  readerBox.position.set(L.readerX, L.readerY, L.readerZ);
  cabinetGroup.add(readerBox);
  readerBoxGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_barrier_rfid_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SCAN ID', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('RFID READY', w * 0.5, h * 0.62, w - 32);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.fillRect(w * 0.22, h * 0.74, w * 0.56, 12);
  }, {
    width: 192, height: 192, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('barrier_rfid_screen', readerBox, matScreenDecal, [0.088 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, 0.045 * S], surfaceOffset: 0.0045 * S, parent: cabinetGroup
  });

  const hubCollarGeo = makeLatheProfile([
    [0, -0.055 * S], [0.095 * S, -0.055 * S], [0.095 * S, 0.015 * S],
    [0.072 * S, 0.028 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  hubCollarGeo.rotateX(Math.PI * 0.5);
  const hubCollar = markNamedPart(makeMesh('barrier_axle_housing', hubCollarGeo, matSteel));
  hubCollar.position.set(L.hubX, L.hubY, L.hubZ - 0.032 * S);
  cabinetGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hubX, L.hubY, L.hubZ], {
    role: 'boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const boomOffset = makeOffsetGroup(leverPivot, 'boom_open_offset', { rot: [0, 0, L.openRad] });

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.boomH + 0.052 * S, L.boomD + 0.042 * S, 0.016 * S, 2, 2.5));
  const clampPlate = markNamedPart(makeMesh('barrier_boom_clamp', clampGeo, matTrim));
  clampPlate.position.set(0.06 * S, 0, 0);
  boomOffset.add(clampPlate);
  clampGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.boomD + 0.056 * S, 6);
  clampBoltGeo.rotateX(Math.PI * 0.5);
  for (const bx of [-0.04 * S, 0.14 * S]) {
    for (const by of [-0.045 * S, 0.045 * S]) {
      const cb = makeMesh(`barrier_clamp_bolt_${bx > 0 ? 'r' : 'l'}_${by > 0 ? 't' : 'b'}`, clampBoltGeo, matSteel);
      cb.position.set(bx, by, 0);
      boomOffset.add(cb);
    }
  }
  clampBoltGeo.dispose();

  const tailWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.boomH + 0.024 * S, L.boomD + 0.018 * S, 0.014 * S, 1, 2.5));
  const tailWeight = makeMesh('barrier_counterweight_cap', tailWeightGeo, matSteel);
  tailWeight.position.set(-0.15 * S, 0, 0);
  boomOffset.add(tailWeight);
  tailWeightGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, L.boomH, L.boomD, 0.016 * S, 2, 2.4));
  const beamMesh = markNamedPart(makeMesh('barrier_boom_arm', beamGeo, matBoomWhite));
  beamMesh.position.set(L.armLen * 0.5, 0, 0);
  boomOffset.add(beamMesh);
  beamGeo.dispose();

  const stripeCount = Math.max(4, Math.round(armLength * 2.1));
  const stripeW = (L.armLen - 0.30 * S) / (stripeCount * 2.0);
  const stripeGeo = makeRoundedBox(stripeW, L.boomH + 0.010 * S, L.boomD + 0.010 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < stripeCount; i++) {
    const sx = 0.26 * S + (i * 2 + 0.5) * stripeW;
    if (sx + stripeW * 0.5 < L.armLen - 0.05 * S) {
      const stripe = makeMesh(`barrier_boom_stripe_${i + 1}`, stripeGeo, matStripe);
      stripe.position.set(sx, 0, 0);
      boomOffset.add(stripe);
    }
  }
  stripeGeo.dispose();

  const bumperGeo = makeRoundedBox(L.armLen - 0.20 * S, L.bumperH, L.boomD * 0.72, 0.008 * S, 1, 2.4);
  const bumperMesh = makeMesh('barrier_boom_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(L.armLen * 0.5 + 0.08 * S, -L.boomH * 0.5 - L.bumperH * 0.36, 0);
  boomOffset.add(bumperMesh);
  bumperGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.armLen - 0.34 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('barrier_boom_led_strip', ledStripGeo, matBeacon, false));
  ledStrip.position.set(L.armLen * 0.5 + 0.10 * S, -L.boomH * 0.28, L.boomD * 0.5 + 0.005 * S);
  boomOffset.add(ledStrip);
  ledStripGeo.dispose();

  const endCapGeo = makeRoundedBox(0.045 * S, L.boomH + 0.008 * S, L.boomD + 0.008 * S, 0.010 * S, 1, 2.5);
  const endCap = makeMesh('barrier_boom_tip_cap', endCapGeo, matRubber);
  endCap.position.set(L.armLen + 0.012 * S, 0, 0);
  boomOffset.add(endCap);
  endCapGeo.dispose();

  let restPostGroup = null;
  if (hasSafetySkirt) {
    const foldRatio = 1.0 - openAmount * 0.72;
    const effSkirtH = L.skirtH * foldRatio;
    const slatCount = Math.max(4, Math.min(8, Math.round(armLength * 2.2)));
    const skirtStartX = 0.38 * S;
    const skirtEndX = L.armLen - 0.34 * S;
    const slatSpan = skirtEndX - skirtStartX;
    const slatGeo = makeRoundedBox(0.022 * S, effSkirtH, 0.016 * S, 0.005 * S, 1, 2.6);
    const pinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.boomD + 0.024 * S, 6);
    pinGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < slatCount; i++) {
      const frac = slatCount > 1 ? i / (slatCount - 1) : 0.5;
      const px = skirtStartX + frac * slatSpan;
      const pin = makeMesh(`barrier_skirt_pin_${i + 1}`, pinGeo, matTrim);
      pin.position.set(px, -L.boomH * 0.5 - L.bumperH * 0.55, 0);
      boomOffset.add(pin);

      const slat = makeMesh(`barrier_skirt_slat_${i + 1}`, slatGeo, matSteel);
      slat.rotation.z = -L.openRad;
      const dx = Math.sin(L.openRad) * (effSkirtH * 0.5);
      const dy = -Math.cos(L.openRad) * (effSkirtH * 0.5);
      slat.position.set(px + dx, -L.boomH * 0.5 - L.bumperH * 0.55 + dy, 0);
      boomOffset.add(slat);
    }
    slatGeo.dispose();
    pinGeo.dispose();

    const tieBarGeo = makeRoundedBox(slatSpan + 0.05 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const tieBar = markNamedPart(makeMesh('barrier_skirt_tie_bar', tieBarGeo, matStripe));
    const tieDx = Math.sin(L.openRad) * (effSkirtH - 0.02 * S);
    const tieDy = -Math.cos(L.openRad) * (effSkirtH - 0.02 * S);
    tieBar.position.set((skirtStartX + skirtEndX) * 0.5 + tieDx, -L.boomH * 0.5 - L.bumperH * 0.55 + tieDy, 0);
    boomOffset.add(tieBar);
    tieBarGeo.dispose();

    restPostGroup = makeGroup('barrier_rest_post_assembly');
    animGroup.add(restPostGroup);

    const restPadGeo = makeRoundedBox(0.28 * S, L.plinthH * 0.72, 0.28 * S, 0.018 * S, 1, 2.5);
    const restPad = makeMesh('barrier_rest_pad', restPadGeo, matConcrete);
    restPad.position.set(L.restX, L.plinthH * 0.36, L.hubZ);
    restPostGroup.add(restPad);
    restPadGeo.dispose();

    const cradleSeatY = L.hubY - L.boomH * 0.5 - L.bumperH * 0.88;
    const postH = cradleSeatY - L.plinthH * 0.65;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, postH, 0.088 * S, 0.014 * S, 1, 2.5));
    const restStanchion = markNamedPart(makeMesh('barrier_rest_post', postGeo, matCabinet));
    restStanchion.position.set(L.restX, L.plinthH * 0.65 + postH * 0.5, L.hubZ);
    restPostGroup.add(restStanchion);
    postGeo.dispose();

    const forkPts = [
      [-0.048 * S, 0],
      [0.048 * S, 0],
      [0.086 * S, 0.115 * S],
      [0.060 * S, 0.125 * S],
      [0.036 * S, 0.022 * S],
      [-0.036 * S, 0.022 * S],
      [-0.060 * S, 0.125 * S],
      [-0.086 * S, 0.115 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.082 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const restFork = markNamedPart(makeMesh('barrier_rest_fork', forkGeo, matRubber));
    restFork.position.set(L.restX, cradleSeatY - 0.022 * S, L.hubZ);
    restPostGroup.add(restFork);
    forkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.cabX, L.cabTopY + L.hoodH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.readerX, L.readerY, L.readerZ + 0.09 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', boomOffset, [L.armLen * 0.52, L.boomH * 0.5 + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cabinetGroup, {
    name: 'col_barrier_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boomOffset, {
    name: 'col_barrier_boom',
    type: 'box',
    parentNode: boomOffset,
    layer: 'mechanism'
  });
  if (restPostGroup) {
    addAutoCollider(restPostGroup, {
      name: 'col_barrier_rest_post',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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