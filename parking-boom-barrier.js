// Asset: parking_boom_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Motorized parking lot boom barrier with hinged striped arm, beacon, RFID kiosk & optional rest fork.

export const meta = {
  id: 'parking_boom_barrier',
  name: 'Parking Boom Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_barrier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['parking', 'barrier', 'gate', 'traffic', 'city', 'street', 'trigger', 'access'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of cabinet roof beacon cap for status VFX or camera accessories',
    slot_1: 'Mid-span underside of boom arm for hanging STOP sign or warning plaque',
    slot_2: 'Front RFID scanner face for card tap VFX or interactive prompt'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_orange',
      options: ['civic_orange', 'safety_yellow', 'smart_slate']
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
      max: 3.40,
      step: 0.20
    },
    hasRestPost: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Civic Parking Gate',
      values: { colorway: 'civic_orange', accentColor: '', armLength: 2.60, hasRestPost: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lane Arm',
      values: { colorway: 'smart_slate', accentColor: '', armLength: 1.80, hasRestPost: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Industrial Gate',
      values: { colorway: 'safety_yellow', accentColor: '', armLength: 3.40, hasRestPost: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Smart Toll',
      values: { colorway: 'smart_slate', accentColor: '#00E5FF', armLength: 2.80, hasRestPost: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Express Barrier',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', armLength: 2.20, hasRestPost: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'parking_ticket_kiosk',
    'traffic_cone_set',
    'road_speed_bump',
    'security_guard_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_orange', 'safety_yellow', 'smart_slate'], 'civic_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 1.80, 3.40, 2.60);
  const hasRestPost = options.hasRestPost !== undefined ? Boolean(options.hasRestPost) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasRestPost, openAmount, nightMode, scale: scaleVal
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
    civic_orange:  { body: '#E06726', dark: '#353C46', steel: '#BCC7D4', stripe: '#D6383E', beacon: '#FF9E2C', glass: '#FFD28A' },
    safety_yellow: { body: '#E5AE1D', dark: '#2E343D', steel: '#B4C0CC', stripe: '#2B3038', beacon: '#FF8C1A', glass: '#FFE08A' },
    smart_slate:   { body: '#49586B', dark: '#282F38', steel: '#C4D0DC', stripe: '#D93B48', beacon: '#00E5FF', glass: '#9CEBFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const statusHex = resolveHex(accentColor, openAmount >= 0.5 ? '#2EE66B' : '#FF3B4E');

  const S = scaleVal;
  const padH = 0.065 * S;
  const plinthH = 0.055 * S;
  const cabW = 0.42 * S;
  const cabH = 0.96 * S;
  const cabD = 0.36 * S;
  const roofH = 0.068 * S;
  const cabBotY = padH + plinthH;
  const cabTopY = cabBotY + cabH;
  const roofTopY = cabTopY + roofH;
  const pivotY = cabBotY + cabH * 0.76;
  const hubDepth = 0.095 * S;
  const pivotZ = cabD * 0.5 + hubDepth + 0.022 * S;
  const armLen = armLength * S;
  const armH = 0.095 * S;
  const armD = 0.044 * S;
  const bumperDrop = hasRestPost ? 0.020 * S : 0.0;
  const restPostX = armLen - 0.24 * S;
  const rBeacon = 0.058 * S;
  const beaconBaseY = roofTopY;
  const beaconTopY = roofTopY + 0.145 * S;
  const smooth = clamp(roleProfile.smoothness || 2.4, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, padH, plinthH, cabW, cabH, cabD, roofH,
    cabBotY, cabTopY, roofTopY, pivotY, hubDepth, pivotZ,
    armLen, armH, armD, bumperDrop, restPostX,
    rBeacon, beaconBaseY, beaconTopY, smooth
  });

  const matBody = makeMat('mat_barrier_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_barrier_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: '#252A32', roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matArmWhite = makeMat('mat_boom_white', 'primary_surface', {
    color: '#F2F5F9', roughness: 0.38, metalness: 0.16, hdrMetalness: 0.30
  });
  const matArmStripe = makeMat('mat_boom_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.36, metalness: 0.08
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.26,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.35,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    const isOpen = Number(applied.openAmount || 0) >= 0.5;
    const sHex = rHex(applied.accentColor, isOpen ? '#2EE66B' : '#FF3B4E');
    if (matByName.mat_barrier_body) matByName.mat_barrier_body.color.set(p.body);
    if (matByName.mat_barrier_dark) matByName.mat_barrier_dark.color.set(p.dark);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_boom_stripe) matByName.mat_boom_stripe.color.set(p.stripe);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.26);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.35);
      setNightEmissive(matByName.mat_status_led, sHex, 1.45);
    }
  });

  // 1. Concrete Pad & Cast-Iron Plinth with 4 Anchor Bolts
  const padGeo = makeRoundedBox(L.cabW + 0.16 * S, L.padH, L.cabD + 0.16 * S, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.95
  });
  const padMesh = markNamedPart(makeMesh('barrier_concrete_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, L.plinthH + 0.012 * S, L.cabD + 0.06 * S, 0.012 * S, {
    segments: 2, smoothness: L.smooth
  }));
  const plinthMesh = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rAnchorBolt = 0.015 * S;
  const boltGeo = new THREE.CylinderGeometry(rAnchorBolt, rAnchorBolt, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.008 * S), L.padH + L.plinthH + 0.006 * S, sz * (L.cabD * 0.5 + 0.008 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Pedestal Cabinet, Roof Cap & Rear Service Panel
  const cabGeo = makeRoundedBox(L.cabW, L.cabH + 0.014 * S, L.cabD, 0.032 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.95
  });
  const cabMesh = markNamedPart(makeMesh('barrier_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5 - 0.006 * S, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const collarGeo = makeRoundedBox(L.cabW - 0.022 * S, 0.026 * S, L.cabD - 0.022 * S, 0.008 * S, {
    segments: 1, smoothness: L.smooth
  });
  const collarMesh = makeMesh('barrier_roof_collar', collarGeo, matDark);
  collarMesh.position.set(0, L.cabTopY + 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.roofH, L.cabD + 0.056 * S, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92
  }));
  const roofMesh = markNamedPart(makeMesh('barrier_roof_cap', roofGeo, matDark));
  roofMesh.position.set(0, L.cabTopY + L.roofH * 0.5 + 0.008 * S, 0.008 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Front Status Light Bar & Visor Brow (+Z upper face)
  const statusHousingGeo = makeRecessedPanel(L.cabW * 0.62, 0.072 * S, 0.036 * S, 0.014 * S, 0.018 * S, 0.006 * S, { face: '+z' });
  const statusHousing = markNamedPart(makeMesh('barrier_status_bar', statusHousingGeo, matDark));
  statusHousing.position.set(0, L.cabTopY - 0.068 * S, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(statusHousing);
  statusHousingGeo.dispose();

  const statusLensGeo = makeRoundedBox(L.cabW * 0.48, 0.032 * S, 0.016 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
  const statusLens = makeMesh('barrier_status_lens', statusLensGeo, matStatusLed, false);
  statusLens.position.set(0, L.cabTopY - 0.068 * S, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(statusLens);
  statusLensGeo.dispose();

  // Front Hazard Chevron Decal (+Z lower face)
  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B830';
    for (let i = -2; i < 8; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, h);
      ctx2d.lineTo(i * 44 + 22, h);
      ctx2d.lineTo(i * 44 + 52, 0);
      ctx2d.lineTo(i * 44 + 30, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(14, h * 0.56, w - 28, h * 0.34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTO GATE', w * 0.5, h * 0.73, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });
  mountSurfaceDecal('barrier_front_chevron', cabMesh, matChevronDecal, [L.cabW * 0.72, 0.18 * S], {
    face: '+z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Recessed Rear Maintenance Door + Hinges + Latch + Cooling Louvers (-Z face)
  const rearDoorGeo = makeRecessedPanel(L.cabW * 0.76, L.cabH * 0.68, 0.028 * S, 0.026 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearDoor = markNamedPart(makeMesh('barrier_rear_service_door', rearDoorGeo, matDark));
  rearDoor.position.set(0, L.cabBotY + L.cabH * 0.48, -L.cabD * 0.5 - 0.002 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.52, 0.018 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.3 });
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.cabBotY + L.cabH * 0.24 + li * 0.044 * S, -L.cabD * 0.5 - 0.006 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.056 * S, 8);
  for (const [hi, hy] of [[1, 0.34], [2, 0.62]]) {
    const hk = makeMesh(`rear_hinge_${hi}`, hingeKnuckleGeo, matSteel);
    hk.position.set(-L.cabW * 0.37, L.cabBotY + L.cabH * hy, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.072 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));
  const latch = makeMesh('rear_service_latch', latchGeo, matSteel);
  latch.position.set(L.cabW * 0.28, L.cabBotY + L.cabH * 0.52, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(latch);
  latchGeo.dispose();

  // 3. Top-Down Polish: Flashing Warning Beacon Dome + Core + Protective Steel Ring
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.028 * S],
    [L.rBeacon * 0.96, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const beaconBase = markNamedPart(makeMesh('barrier_beacon_base', beaconBaseGeo, matDark));
  beaconBase.position.set(0, L.beaconBaseY + 0.002 * S, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.54, 1)));
  const beaconCore = markNamedPart(makeMesh('barrier_beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(0, L.beaconBaseY + 0.074 * S, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.90, 0.052 * S],
    [L.rBeacon * 0.72, 0.088 * S], [L.rBeacon * 0.36, 0.106 * S], [0, 0.112 * S]
  ], 18);
  const beaconDome = markNamedPart(makeMesh('barrier_beacon_dome', beaconDomeGeo, matBeaconGlass, false));
  beaconDome.position.set(0, L.beaconBaseY + 0.032 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const beaconRing = makeMesh('barrier_beacon_guard_ring', new THREE.TorusGeometry(L.rBeacon * 1.06, 0.007 * S, 8, 18), matSteel);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, L.beaconBaseY + 0.056 * S, 0);
  animGroup.add(beaconRing);

  // 4. Asymmetric Side RFID / Ticket Reader Module (-X side, opposite +X boom arm)
  const kioskX = -L.cabW * 0.5 - 0.062 * S;
  const kioskY = L.cabBotY + L.cabH * 0.62;
  const kioskMountGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.14 * S, 0.012 * S, { segments: 1, smoothness: L.smooth });
  const kioskMount = makeMesh('rfid_mount_neck', kioskMountGeo, matDark);
  kioskMount.position.set(-L.cabW * 0.5 - 0.014 * S, kioskY, 0.02 * S);
  animGroup.add(kioskMount);
  kioskMountGeo.dispose();

  const kioskBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.24 * S, 0.18 * S, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94
  }));
  const kioskBody = markNamedPart(makeMesh('rfid_reader_housing', kioskBodyGeo, matDark));
  kioskBody.position.set(kioskX, kioskY, 0.028 * S);
  animGroup.add(kioskBody);
  kioskBodyGeo.dispose();

  const kioskHoodGeo = makeBeveledExtrude(
    [[-0.072 * S, 0.01 * S], [0.072 * S, 0.01 * S], [0.068 * S, -0.042 * S], [-0.068 * S, -0.018 * S]],
    0.16 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const kioskHood = makeMesh('rfid_weather_hood', kioskHoodGeo, matBody);
  kioskHood.position.set(kioskX, kioskY + 0.125 * S, 0.048 * S);
  animGroup.add(kioskHood);
  kioskHoodGeo.dispose();

  const matRfidScreen = makeCanvasDecal('mat_rfid_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    for (let r = 24; r <= 56; r += 16) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, r, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.06, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('rfid_screen_decal', kioskBody, matRfidScreen, [0.105 * S, 0.155 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Rotary Motor Hub & Articulated Hinged Boom Arm (lever_pivot -> lever_open_offset)
  const rHub = 0.088 * S;
  const hubGeo = makeLatheProfile([
    [0, 0], [rHub * 1.15, 0], [rHub * 1.12, 0.028 * S],
    [rHub * 0.86, 0.036 * S], [rHub * 0.82, L.hubDepth], [0, L.hubDepth]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('barrier_rotary_hub', hubGeo, matDark));
  hubMesh.rotation.x = Math.PI * 0.5;
  hubMesh.position.set(0, L.pivotY, L.cabD * 0.5 - 0.012 * S);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 88] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, 0, openAmount * 1.4835]
  });

  // Heavy Cast-Iron Clamp Plate + Counterweight Tail + 2 Chunky Bolts
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.armH + 0.048 * S, L.armD + 0.032 * S, 0.014 * S, {
    segments: 2, smoothness: L.smooth
  }));
  const clampMesh = markNamedPart(makeMesh('boom_clamp_bracket', clampGeo, matDark));
  clampMesh.position.set(0.02 * S, 0, 0);
  leverOffset.add(clampMesh);
  clampGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.armH + 0.068 * S, L.armD + 0.044 * S, 0.018 * S, {
    segments: 2, smoothness: L.smooth
  }));
  const counterMesh = markNamedPart(makeMesh('boom_counterweight', counterGeo, matSteel));
  counterMesh.position.set(-0.16 * S, 0, 0);
  leverOffset.add(counterMesh);
  counterGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.armD + 0.046 * S, 6);
  for (const [bi, bx] of [[1, -0.05], [2, 0.09]]) {
    const cb = makeMesh(`boom_clamp_bolt_${bi}`, clampBoltGeo, matSteel);
    cb.rotation.x = Math.PI * 0.5;
    cb.position.set(bx * S, 0, 0);
    leverOffset.add(cb);
  }
  clampBoltGeo.dispose();

  // Main Aluminum Boom Pole
  const armGeo = makeRoundedBox(L.armLen, L.armH, L.armD, 0.014 * S, {
    segments: 2, smoothness: L.smooth
  });
  const armMesh = markNamedPart(makeMesh('boom_arm_main', armGeo, matArmWhite));
  armMesh.position.set(L.armLen * 0.5 - 0.04 * S, 0, 0);
  leverOffset.add(armMesh);
  armGeo.dispose();

  // Alternating Reflective Hazard Stripe Sleeves (stepped +0.008*S proud for zero Z-fighting)
  const stripeSpanStart = 0.24 * S;
  const stripeSpanEnd = L.armLen - 0.16 * S;
  const stripeW = 0.16 * S;
  const stripeStep = 0.36 * S;
  const stripeCount = Math.max(3, Math.floor((stripeSpanEnd - stripeSpanStart) / stripeStep) + 1);
  const stripeGeo = makeRoundedBox(stripeW, L.armH + 0.009 * S, L.armD + 0.009 * S, 0.008 * S, {
    segments: 1, smoothness: L.smooth
  });
  for (let si = 0; si < stripeCount; si++) {
    const sx = stripeSpanStart + si * stripeStep;
    if (sx + stripeW * 0.5 > stripeSpanEnd) break;
    const stripe = makeMesh(`boom_stripe_${si + 1}`, stripeGeo, matArmStripe);
    stripe.position.set(sx, 0, 0);
    leverOffset.add(stripe);
  }
  stripeGeo.dispose();

  // Localized Underside Boom LED Edge Strip
  const ledStripLen = Math.max(0.8 * S, L.armLen - 0.42 * S);
  const ledStripGeo = makeRoundedBox(ledStripLen, 0.012 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.3 });
  const ledStrip = makeMesh('boom_led_strip', ledStripGeo, matBeaconCore, false);
  ledStrip.position.set(0.20 * S + ledStripLen * 0.5, -L.armH * 0.5 + 0.008 * S, L.armD * 0.5 + 0.005 * S);
  leverOffset.add(ledStrip);
  ledStripGeo.dispose();

  // Protective Rubber Tip Cap
  const tipCapGeo = makeRoundedBox(0.068 * S, L.armH + 0.012 * S, L.armD + 0.012 * S, 0.016 * S, {
    segments: 2, smoothness: L.smooth
  });
  const tipCap = markNamedPart(makeMesh('boom_end_cap', tipCapGeo, matRubber));
  tipCap.position.set(L.armLen - 0.04 * S, 0, 0);
  leverOffset.add(tipCap);
  tipCapGeo.dispose();

  // 6. Structure Variant: Optional Far-End U-Fork Rest Support Post + Rubber Boom Bumper
  let restPostGroup = null;
  if (hasRestPost) {
    const bumperGeo = makeRoundedBox(L.armLen - 0.34 * S, L.bumperDrop, L.armD * 0.68, 0.006 * S, {
      segments: 1, smoothness: 2.3
    });
    const bumperMesh = makeMesh('boom_rubber_bumper', bumperGeo, matRubber);
    bumperMesh.position.set(0.24 * S + (L.armLen - 0.34 * S) * 0.5, -L.armH * 0.5 - L.bumperDrop * 0.5 + 0.004 * S, 0);
    leverOffset.add(bumperMesh);
    bumperGeo.dispose();

    restPostGroup = makeGroup('rest_post_assembly');
    animGroup.add(restPostGroup);

    const cradleBottomY = L.pivotY - L.armH * 0.5 - L.bumperDrop - 0.014 * S;
    const postBaseH = 0.048 * S;
    const rPost = 0.036 * S;

    const rBaseGeo = makeRoundedBox(0.22 * S, postBaseH, 0.22 * S, 0.014 * S, {
      segments: 2, smoothness: L.smooth, taper: 0.94
    });
    const rBase = markNamedPart(makeMesh('rest_post_base', rBaseGeo, matConcrete));
    rBase.position.set(L.restPostX, postBaseH * 0.5, L.pivotZ);
    restPostGroup.add(rBase);
    rBaseGeo.dispose();

    const postColH = Math.max(0.25 * S, cradleBottomY - postBaseH + 0.012 * S);
    const postColGeo = makeLatheProfile([
      [0, 0], [rPost * 1.75, 0], [rPost * 1.65, 0.026 * S],
      [rPost * 1.05, 0.034 * S], [rPost, postColH], [0, postColH]
    ], 14);
    const postCol = markNamedPart(makeMesh('rest_post_column', postColGeo, matDark));
    postCol.position.set(L.restPostX, postBaseH - 0.006 * S, L.pivotZ);
    restPostGroup.add(postCol);
    postColGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0], [rPost + 0.008 * S, 0], [rPost + 0.008 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const bandMesh = makeMesh('rest_post_reflector', bandGeo, matArmStripe);
    bandMesh.position.set(L.restPostX, postBaseH + postColH * 0.52, L.pivotZ);
    restPostGroup.add(bandMesh);
    bandGeo.dispose();

    const forkBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, L.armD + 0.068 * S, 0.008 * S, {
      segments: 1, smoothness: L.smooth
    }));
    const forkBase = markNamedPart(makeMesh('rest_post_fork_cradle', forkBaseGeo, matSteel));
    forkBase.position.set(L.restPostX, cradleBottomY, L.pivotZ);
    restPostGroup.add(forkBase);
    forkBaseGeo.dispose();

    const prongGeo = makeRoundedBox(0.066 * S, 0.095 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
    for (const sz of [-1, 1]) {
      const prong = makeMesh(`rest_post_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matRubber);
      prong.position.set(L.restPostX, cradleBottomY + 0.044 * S, L.pivotZ + sz * (L.armD * 0.5 + 0.024 * S));
      prong.rotation.x = sz * 0.14;
      restPostGroup.add(prong);
    }
    prongGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beaconTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', leverOffset, [L.armLen * 0.52, -L.armH * 0.5 - L.bumperDrop, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [kioskX, kioskY, 0.125 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([padMesh, cabMesh, roofMesh, kioskBody], {
    name: 'col_barrier_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverOffset, {
    name: 'col_boom_arm',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  if (restPostGroup) {
    addAutoCollider(restPostGroup, {
      name: 'col_rest_post',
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