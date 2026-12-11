// Asset: airport_barrier_gate | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (beacon rotor + hinged boom arm)
// Features: Airport airside checkpoint barrier, rotating beacon, LED boom, optional RFID kiosk & receiver post

export const meta = {
  id: 'airport_barrier_gate',
  name: 'Airport Security Barrier Gate',
  pack: 'airport_port',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_machinery', 'access_barrier', 'customizable_colorway'],
  sceneTags: ['airport', 'barrier', 'gate', 'checkpoint', 'security', 'machinery', 'aviation', 'traffic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    port_a: 'Primary power and data conduit flange on outer left cabinet wall',
    port_b: 'Auxiliary interlock conduit flange on rear-right cabinet wall',
    top_stack: 'Top hood mounting pad for LPR camera or radar sensor',
    boom_tip: 'Tip of the articulated barrier boom arm for warning flags or LED markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_amber',
      options: ['aviation_amber', 'customs_cobalt', 'airside_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.70,
      max: 2.90,
      step: 0.15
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Airside Amber Checkpoint',
      values: { colorway: 'aviation_amber', accentColor: '', boomLength: 2.30, hasAccessKiosk: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Terminal Gate',
      values: { colorway: 'customs_cobalt', accentColor: '', boomLength: 1.70, hasAccessKiosk: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Cargo Apron Gate',
      values: { colorway: 'airside_red', accentColor: '', boomLength: 2.90, hasAccessKiosk: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Open Gate',
      values: { colorway: 'aviation_amber', accentColor: '#00E5FF', boomLength: 2.45, hasAccessKiosk: true, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cantilevered Customs Arm',
      values: { colorway: 'customs_cobalt', accentColor: '#FF9E2C', boomLength: 2.60, hasAccessKiosk: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_security_booth',
    'airport_baggage_tug',
    'runway_warning_bollard',
    'airside_radar_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_amber', 'customs_cobalt', 'airside_red'], 'aviation_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boomLength = clamp(options.boomLength, 1.70, 2.90, 2.30);
  const hasAccessKiosk = options.hasAccessKiosk !== undefined ? Boolean(options.hasAccessKiosk) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, boomLength, hasAccessKiosk, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    aviation_amber: { cabinet: '#E8A825', stripe: '#D63838', trim: '#2E343E', bollard: '#F2B824', beacon: '#FF9E2C', ledClosed: '#FF3B30', ledOpen: '#2EE578' },
    customs_cobalt: { cabinet: '#2F6FD6', stripe: '#E85D2A', trim: '#2A313D', bollard: '#E8A825', beacon: '#00E5FF', ledClosed: '#FF3B6B', ledOpen: '#00E5FF' },
    airside_red:    { cabinet: '#C93B4B', stripe: '#D63838', trim: '#323842', bollard: '#F2B824', beacon: '#FF9E2C', ledClosed: '#FF3B30', ledOpen: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const statusHex = openAmount >= 0.45 ? pal.ledOpen : pal.ledClosed;

  const S = scaleVal;
  const boomLen = boomLength * S;
  const plinthW = 0.68 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.64 * S;
  const cabW = 0.48 * S;
  const cabH = 1.06 * S;
  const cabD = 0.44 * S;
  const hoodH = 0.10 * S;
  const cabX = -boomLen * 0.36;
  const cabCenterY = plinthH + cabH * 0.5;
  const hoodTopY = plinthH + cabH + hoodH;
  const boomPivotX = cabX;
  const boomPivotY = plinthH + cabH * 0.74;
  const boomPivotZ = cabD * 0.5 + 0.088 * S;
  const boomH = 0.092 * S;
  const boomThick = 0.056 * S;
  const rShaftBoss = 0.094 * S;
  const rCounterweight = 0.066 * S;
  const rBeacon = 0.078 * S;
  const rBollard = 0.058 * S;
  const kioskX = cabX - 0.68 * S;
  const kioskZ = 0.26 * S;
  const recX = cabX + boomLen - 0.16 * S;
  const recZ = boomPivotZ;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boomLen, plinthW, plinthH, plinthD, cabW, cabH, cabD, hoodH,
    cabX, cabCenterY, hoodTopY, boomPivotX, boomPivotY, boomPivotZ,
    boomH, boomThick, rShaftBoss, rCounterweight, rBeacon, rBollard,
    kioskX, kioskZ, recX, recZ, smooth
  });

  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.03
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matCabinet = makeMat('mat_gate_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_gate_beacon_rotor', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matBoomWhite = makeMat('mat_gate_boom_white', 'primary_surface', {
    color: '#EEF3F8', roughness: 0.30, metalness: 0.16, hdrMetalness: 0.35
  });
  const matBoomStripe = makeMat('mat_gate_boom_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.28, metalness: 0.12
  });
  const matBollard = makeMat('mat_gate_bollard', 'primary_surface', {
    color: pal.bollard, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.46
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#BCE6FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matBeaconGlow = makeMat('mat_gate_beacon_glow', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_gate_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.12, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.32,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = Number(applied.openAmount || 0) >= 0.45 ? p.ledOpen : p.ledClosed;
    if (matByName.mat_gate_cabinet) matByName.mat_gate_cabinet.color.set(p.cabinet);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_boom_stripe) matByName.mat_gate_boom_stripe.color.set(p.stripe);
    if (matByName.mat_gate_bollard) matByName.mat_gate_bollard.color.set(p.bollard);
    if (matByName.mat_gate_beacon_glow) {
      matByName.mat_gate_beacon_glow.color.set(bHex);
      setDayEmissive(matByName.mat_gate_beacon_glow, bHex, 0.35);
      setNightEmissive(matByName.mat_gate_beacon_glow, bHex, 1.65);
    }
    if (matByName.mat_gate_status_led) {
      matByName.mat_gate_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_gate_status_led, sHex, 0.32);
      setNightEmissive(matByName.mat_gate_status_led, sHex, 1.50);
    }
  });

  // 1. Concrete Island Plinth & Anchor Baseplate
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('gate_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(L.cabX, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.026 * S, L.cabD + 0.08 * S, 0.008 * S, 1, 2.8));
  const basePlate = makeMesh('gate_anchor_baseplate', basePlateGeo, matTrim);
  basePlate.position.set(L.cabX, L.plinthH + 0.010 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const anchorBoltGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gate_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      bolt.position.set(L.cabX + sx * (L.cabW * 0.5 + 0.015 * S), L.plinthH + 0.024 * S, sz * (L.cabD * 0.5 + 0.015 * S));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const matHazardStripe = makeCanvasDecal('mat_gate_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2128';
    const step = 36;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + step, h);
      ctx2d.lineTo(x + step + h * 0.85, 0);
      ctx2d.lineTo(x + h * 0.85, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('gate_plinth_hazard_front', plinthMesh, matHazardStripe, [L.plinthW * 0.86, L.plinthH * 0.56], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('gate_plinth_hazard_back', plinthMesh, matHazardStripe, [L.plinthW * 0.86, L.plinthH * 0.56], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Main Barrier Cabinet, Hood, Front Access Bay & Rear Maintenance Hatch
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, L.smooth, 0.94));
  const cabMesh = markNamedPart(makeMesh('gate_main_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(L.cabX, L.cabCenterY + 0.014 * S, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.hoodH, L.cabD + 0.036 * S, 0.026 * S, 2, 2.45, 0.90));
  const hoodMesh = markNamedPart(makeMesh('gate_cabinet_hood', hoodGeo, matTrim));
  hoodMesh.position.set(L.cabX, L.plinthH + L.cabH + L.hoodH * 0.42, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const frontDoorGeo = makeRecessedPanel(0.34 * S, 0.46 * S, 0.042 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const frontDoor = markNamedPart(makeMesh('gate_front_service_panel', frontDoorGeo, matTrim));
  frontDoor.position.set(L.cabX, L.plinthH + 0.34 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(frontDoor);
  frontDoorGeo.dispose();

  const matPlacardDecal = makeCanvasDecal('mat_gate_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(22, 22, w - 44, 58);
    ctx2d.fillStyle = '#151B24';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIRSIDE GATE A-04', w * 0.5, 52, w - 64);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('AUTHORIZED VEHICLES', w * 0.5, 130, w - 56);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CHECKPOINT CLEARANCE', w * 0.5, 178, w - 56);
    ctx2d.fillStyle = '#D63838';
    ctx2d.fillRect(w * 0.20, 210, w * 0.60, 14);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.14 });

  mountSurfaceDecal('gate_front_placard', frontDoor, matPlacardDecal, [0.27 * S, 0.145 * S], {
    face: '+z', offsetUV: [0, 0.04 * S], insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  const rearHatchGeo = makeRecessedPanel(0.34 * S, 0.56 * S, 0.042 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('gate_rear_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(L.cabX, L.cabCenterY - 0.02 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`gate_rear_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(L.cabX, L.plinthH + 0.24 * S + i * 0.048 * S, -L.cabD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearHandleGeo = makeRoundedBox(0.082 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  const rearHandle = makeMesh('gate_rear_handle', rearHandleGeo, matSteel);
  rearHandle.position.set(L.cabX + 0.095 * S, L.cabCenterY + 0.10 * S, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const matRearSpecDecal = makeCanvasDecal('mat_gate_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#181C24';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#181C24';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V SERVO DRIVE', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SERVICE ACCESS ONLY', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('gate_rear_warning_decal', rearHatch, matRearSpecDecal, [0.22 * S, 0.11 * S], {
    face: '-z', offsetUV: [0, 0.14 * S], insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Side Conduit Flanges (port_a & port_b) + Manual Crank Boss
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S], [0.044 * S, 0.022 * S],
    [0.044 * S, 0.075 * S], [0.032 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const portA = makeMesh('gate_conduit_port_a', flangeGeo, matSteel);
  portA.rotation.z = Math.PI * 0.5;
  portA.position.set(L.cabX - L.cabW * 0.49, L.plinthH + 0.24 * S, -0.06 * S);
  animGroup.add(portA);

  const portB = makeMesh('gate_conduit_port_b', flangeGeo, matSteel);
  portB.rotation.z = -Math.PI * 0.5;
  portB.position.set(L.cabX + L.cabW * 0.49, L.plinthH + 0.24 * S, -0.06 * S);
  animGroup.add(portB);
  flangeGeo.dispose();

  // Status Signal Light Housing on Upper-Left Corner of Cabinet Front
  const sigBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.08 * S, 0.014 * S, 1, 2.6));
  const sigBox = makeMesh('gate_signal_housing', sigBoxGeo, matTrim);
  sigBox.position.set(L.cabX - 0.14 * S, L.plinthH + L.cabH - 0.085 * S, L.cabD * 0.5 + 0.02 * S);
  animGroup.add(sigBox);
  sigBoxGeo.dispose();

  const sigLensGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.022 * S, 12);
  sigLensGeo.rotateX(Math.PI * 0.5);
  const sigLens = markNamedPart(makeMesh('gate_signal_led', sigLensGeo, matStatusLed, false));
  sigLens.position.set(L.cabX - 0.14 * S, L.plinthH + L.cabH - 0.085 * S, L.cabD * 0.5 + 0.056 * S);
  animGroup.add(sigLens);
  sigLensGeo.dispose();

  // 3. Top Rotating Warning Beacon (rotor_pivot)
  const beaconBaseY = L.hoodTopY - 0.01 * S;
  const beaconPedGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.032 * S],
    [L.rBeacon * 0.96, 0.048 * S], [L.rBeacon * 0.96, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const beaconPed = makeMesh('gate_beacon_pedestal', beaconPedGeo, matTrim);
  beaconPed.position.set(L.cabX + 0.09 * S, beaconBaseY, 0);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.cabX + 0.09 * S, beaconBaseY + 0.072 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorDiskGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.64, 0], [L.rBeacon * 0.64, 0.018 * S],
    [L.rBeacon * 0.42, 0.026 * S], [0, 0.026 * S]
  ], 12);
  rotorPivot.add(makeMesh('gate_beacon_rotor_plate', rotorDiskGeo, matRotor));
  rotorDiskGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0], [0.034 * S, 0], [0.044 * S, 0.072 * S], [-0.044 * S, 0.072 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const reflectorMesh = makeMesh('gate_beacon_reflector', reflectorGeo, matRotor);
  reflectorMesh.position.set(0, 0.022 * S, -0.022 * S);
  rotorPivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const emitterGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.068 * S, 10);
  const emitterMesh = markNamedPart(makeMesh('gate_beacon_emitter', emitterGeo, matBeaconGlow, false));
  emitterMesh.position.set(0, 0.056 * S, 0.014 * S);
  rotorPivot.add(emitterMesh);
  emitterGeo.dispose();

  const domeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.88, 0.088 * S],
    [L.rBeacon * 0.72, 0.128 * S], [L.rBeacon * 0.36, 0.148 * S], [0, 0.152 * S]
  ], 16);
  const domeMesh = markNamedPart(makeMesh('gate_beacon_dome', domeGeo, matGlass, false));
  domeMesh.position.set(L.cabX + 0.09 * S, beaconBaseY + 0.066 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.02, 0.007 * S, 6, 16);
  cageRingGeo.rotateX(Math.PI * 0.5);
  const cageRing = makeMesh('gate_beacon_guard_ring', cageRingGeo, matSteel);
  cageRing.position.set(L.cabX + 0.09 * S, beaconBaseY + 0.156 * S, 0);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  // Top Sensor Mount Pad (socket_top_stack)
  const sensorPadGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.6);
  const sensorPad = makeMesh('gate_top_sensor_pad', sensorPadGeo, matSteel);
  sensorPad.position.set(L.cabX - 0.11 * S, beaconBaseY + 0.014 * S, 0);
  animGroup.add(sensorPad);
  sensorPadGeo.dispose();

  // 4. Drive Shaft Hub & Articulated Boom Arm (boom_pivot -> boom_open_offset)
  const shaftBossGeo = makeLatheProfile([
    [0, 0], [L.rShaftBoss, 0], [L.rShaftBoss, 0.036 * S],
    [L.rShaftBoss * 0.72, 0.044 * S], [L.rShaftBoss * 0.72, 0.095 * S], [0, 0.095 * S]
  ], 14);
  shaftBossGeo.rotateX(Math.PI * 0.5);
  const shaftBoss = markNamedPart(makeMesh('gate_drive_shaft_boss', shaftBossGeo, matSteel));
  shaftBoss.position.set(L.boomPivotX, L.boomPivotY, L.cabD * 0.5 - 0.012 * S);
  animGroup.add(shaftBoss);
  shaftBossGeo.dispose();

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [L.boomPivotX, L.boomPivotY, L.boomPivotZ], {
    role: 'barrier_boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 85] },
    defaultOpenRatio: openAmount
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_open_offset', { rot: [0, 0, openAmount * 1.466] });

  const clampYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.155 * S, 0.086 * S, 0.016 * S, 1, 2.6));
  const clampYoke = markNamedPart(makeMesh('gate_boom_hub_clamp', clampYokeGeo, matTrim));
  clampYoke.position.set(0.03 * S, 0, 0);
  boomOffset.add(clampYoke);
  clampYokeGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.054 * S, 0.022 * S], [0.040 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  hubCapGeo.rotateX(Math.PI * 0.5);
  const hubCap = makeMesh('gate_boom_hub_cap', hubCapGeo, matSteel);
  hubCap.position.set(0, 0, 0.036 * S);
  boomOffset.add(hubCap);
  hubCapGeo.dispose();

  // Rear Counterweight Arm & Drum
  const cwBarGeo = makeRoundedBox(0.32 * S, 0.068 * S, 0.044 * S, 0.010 * S, 1, 2.6);
  const cwBar = makeMesh('gate_counterweight_arm', cwBarGeo, matTrim);
  cwBar.position.set(-0.18 * S, 0, 0);
  boomOffset.add(cwBar);
  cwBarGeo.dispose();

  const cwDrumGeo = makeLatheProfile([
    [0, -0.058 * S], [L.rCounterweight, -0.058 * S], [L.rCounterweight, 0.058 * S], [0, 0.058 * S]
  ], 14);
  cwDrumGeo.rotateX(Math.PI * 0.5);
  const cwDrum = markNamedPart(makeMesh('gate_counterweight_drum', cwDrumGeo, matSteel));
  cwDrum.position.set(-0.32 * S, 0, 0);
  boomOffset.add(cwDrum);
  cwDrumGeo.dispose();

  // Segmented High-Visibility Boom Arm + Rubber Impact Skirt + LED Strip
  const segStart = 0.14 * S;
  const segSpan = L.boomLen - segStart - 0.04 * S;
  const segCount = 8;
  const segLen = segSpan / segCount;
  const segGeo = bakeConvexEdgeHighlight(makeRoundedBox(segLen + 0.004 * S, L.boomH, L.boomThick, 0.012 * S, 1, 2.4));
  for (let i = 0; i < segCount; i++) {
    const isStripe = i % 2 === 1;
    const seg = makeMesh(`gate_boom_seg_${i + 1}`, segGeo, isStripe ? matBoomStripe : matBoomWhite);
    seg.position.set(segStart + (i + 0.5) * segLen, 0, 0);
    boomOffset.add(seg);
  }
  segGeo.dispose();

  const bumperGeo = makeRoundedBox(segSpan, 0.022 * S, L.boomThick * 0.84, 0.006 * S, 1, 2.6);
  const bumper = markNamedPart(makeMesh('gate_boom_rubber_skirt', bumperGeo, matRubber));
  bumper.position.set(segStart + segSpan * 0.5, -L.boomH * 0.5 - 0.005 * S, 0);
  boomOffset.add(bumper);
  bumperGeo.dispose();

  const ledStripGeo = makeRoundedBox(segSpan * 0.88, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('gate_boom_led_strip', ledStripGeo, matStatusLed, false);
  ledStrip.position.set(segStart + segSpan * 0.5, -0.014 * S, L.boomThick * 0.5 + 0.003 * S);
  boomOffset.add(ledStrip);
  ledStripGeo.dispose();

  const endCapGeo = makeRoundedBox(0.056 * S, L.boomH * 1.04, L.boomThick * 1.04, 0.016 * S, 1, 2.2);
  const endCap = makeMesh('gate_boom_tip_cap', endCapGeo, matRubber);
  endCap.position.set(L.boomLen - 0.022 * S, 0, 0);
  boomOffset.add(endCap);
  endCapGeo.dispose();

  // Mid-Boom Hanging Octagonal STOP Sign Plate
  const octPts = [];
  const rSign = 0.145 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI * 2 / 8);
    octPts.push([Math.cos(a) * rSign, Math.sin(a) * rSign]);
  }
  const signX = L.boomLen * 0.52;
  const signY = -L.boomH * 0.5 - rSign - 0.042 * S;
  const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const signMesh = markNamedPart(makeMesh('gate_boom_stop_sign', signGeo, matBoomStripe));
  signMesh.position.set(signX, signY, 0);
  boomOffset.add(signMesh);
  signGeo.dispose();

  for (const sx of [-0.048 * S, 0.048 * S]) {
    makeStrutBetween(
      `gate_sign_hanger_${sx > 0 ? 'r' : 'l'}`,
      [signX + sx, -L.boomH * 0.35, 0],
      [signX + sx, signY + rSign * 0.88, 0],
      0.009 * S, matSteel, { embed: 0.012 * S, parent: boomOffset }
    );
  }

  const matStopDecal = makeCanvasDecal('mat_gate_stop_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C92A2A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, h * 0.52, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });

  mountSurfaceDecal('gate_stop_sign_front', signMesh, matStopDecal, [rSign * 1.72, rSign * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: boomOffset
  });
  mountSurfaceDecal('gate_stop_sign_back', signMesh, matStopDecal, [rSign * 1.72, rSign * 1.72], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: boomOffset
  });

  // 5. Optional Airside RFID Access Kiosk, Protective Crash Bollard & Far-End Receiver Rest Post
  if (hasAccessKiosk) {
    const kioskPadGeo = makeRoundedBox(0.38 * S, 0.10 * S, 0.38 * S, 0.018 * S, 1, L.smooth);
    const kioskPad = makeMesh('gate_kiosk_pad', kioskPadGeo, matConcrete);
    kioskPad.position.set(L.kioskX, 0.05 * S, L.kioskZ);
    animGroup.add(kioskPad);
    kioskPadGeo.dispose();

    const goosePts = [
      [L.kioskX, 0.09 * S, L.kioskZ],
      [L.kioskX, 0.68 * S, L.kioskZ],
      [L.kioskX, 0.96 * S, L.kioskZ + 0.05 * S],
      [L.kioskX, 1.06 * S, L.kioskZ + 0.14 * S]
    ];
    const gooseGeo = makeTaperedTube(goosePts, [0.040 * S, 0.036 * S, 0.034 * S, 0.032 * S], 14, 10, { profile: 'round' });
    const goosePost = markNamedPart(makeMesh('gate_kiosk_post', gooseGeo, matTrim));
    animGroup.add(goosePost);
    gooseGeo.dispose();

    const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.14 * S, 0.024 * S, 2, 2.4));
    const readerHead = markNamedPart(makeMesh('gate_rfid_kiosk_head', readerGeo, matTrim));
    readerHead.position.set(L.kioskX, 1.08 * S, L.kioskZ + 0.18 * S);
    readerHead.rotation.x = -0.18;
    animGroup.add(readerHead);
    readerGeo.dispose();

    const matKioskScreen = makeCanvasDecal('mat_gate_kiosk_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E1A26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SCAN CREW ID', w * 0.5, h * 0.32, w - 36);
      ctx2d.fillStyle = '#2EE578';
      ctx2d.fillRect(w * 0.24, h * 0.56, w * 0.52, 28);
      ctx2d.fillStyle = '#0B141E';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('RFID READY', w * 0.5, h * 0.56 + 15, w * 0.48);
    }, {
      width: 256, height: 256, roughness: 0.20, metalness: 0.10, transparent: false,
      dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
      nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.20
    });

    mountSurfaceDecal('gate_kiosk_rfid_screen', readerHead, matKioskScreen, [0.18 * S, 0.18 * S], {
      face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Protective Yellow Steel Crash Bollard
    const bolGeo = makeLatheProfile([
      [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.025 * S],
      [L.rBollard, 0.032 * S], [L.rBollard, 0.72 * S],
      [L.rBollard * 0.82, 0.76 * S], [0, 0.78 * S]
    ], 14);
    const bollard = markNamedPart(makeMesh('gate_crash_bollard', bolGeo, matBollard));
    bollard.position.set(L.cabX - 0.54 * S, 0, -0.32 * S);
    animGroup.add(bollard);
    bolGeo.dispose();

    const bolBandGeo = new THREE.CylinderGeometry(L.rBollard * 1.03, L.rBollard * 1.03, 0.065 * S, 14);
    const bolBand = makeMesh('gate_bollard_band', bolBandGeo, matRubber);
    bolBand.position.set(L.cabX - 0.54 * S, 0.56 * S, -0.32 * S);
    animGroup.add(bolBand);
    bolBandGeo.dispose();

    // Far-End Boom Receiver Rest Post & U-Cradle
    const recPadGeo = makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.018 * S, 1, L.smooth);
    const recPad = makeMesh('gate_receiver_pad', recPadGeo, matConcrete);
    recPad.position.set(L.recX, 0.05 * S, L.recZ);
    animGroup.add(recPad);
    recPadGeo.dispose();

    const recPostH = L.boomPivotY - 0.072 * S - 0.09 * S;
    const recPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, recPostH, 0.088 * S, 0.014 * S, 1, 2.5));
    const recPost = markNamedPart(makeMesh('gate_receiver_post', recPostGeo, matCabinet));
    recPost.position.set(L.recX, 0.09 * S + recPostH * 0.5, L.recZ);
    animGroup.add(recPost);
    recPostGeo.dispose();

    const cradleFloorY = L.boomPivotY - L.boomH * 0.5 - 0.022 * S;
    const cradleBaseGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.115 * S, 0.006 * S, 1, 2.6);
    const cradleBase = makeMesh('gate_receiver_cradle_base', cradleBaseGeo, matRubber);
    cradleBase.position.set(L.recX, cradleFloorY, L.recZ);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const cheekGeo = makeRoundedBox(0.105 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const cheek = makeMesh(`gate_receiver_cradle_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matRubber);
      cheek.position.set(L.recX, cradleFloorY + 0.044 * S, L.recZ + sz * 0.048 * S);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [L.cabX - L.cabW * 0.5 - 0.075 * S, L.plinthH + 0.24 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.cabX + L.cabW * 0.5 + 0.075 * S, L.plinthH + 0.24 * S, -0.06 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [L.cabX - 0.11 * S, beaconBaseY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('boom_tip', boomOffset, [L.boomLen, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, hoodMesh], {
    name: 'col_gate_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(boomOffset, {
    name: 'col_gate_boom',
    type: 'box',
    parentNode: boomOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}