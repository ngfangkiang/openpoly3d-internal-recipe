// Asset: paddle_fare_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Twin-cabinet automatic transit paddle fare gate with recessed pockets, contactless NFC deck, and articulated swing paddles.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Align: bottom-only | 1:1 metric scale.

export const meta = {
  id: 'paddle_fare_gate',
  name: 'Paddle Fare Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_barrier', 'kinetic_trigger', 'customizable_colorway'],
  sceneTags: ['transit', 'metro', 'subway', 'fare_gate', 'turnstile', 'paddle', 'access_control', 'modern', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the walkway lane between twin cabinets for pedestrian pass-through or status VFX',
    top_stack: 'Right cabinet contactless reader deck for transit card, smartphone, or small prop',
    slot_1: 'Left cabinet top deck for secondary signage or pass validator prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'tokyo_teal', 'midnight_onyx']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.90,
      step: 0.04
    },
    hasOverheadScanner: {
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
      label: 'Standard Metro Lane',
      values: { colorway: 'metro_steel', accentColor: '', laneWidth: 0.62, hasOverheadScanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Gate',
      values: { colorway: 'tokyo_teal', accentColor: '', laneWidth: 0.52, hasOverheadScanner: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Accessible Gate',
      values: { colorway: 'metro_steel', accentColor: '', laneWidth: 0.90, hasOverheadScanner: true, openAmount: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Transit Active',
      values: { colorway: 'midnight_onyx', accentColor: '#00E5FF', laneWidth: 0.66, hasOverheadScanner: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Low-Profile Gate',
      values: { colorway: 'tokyo_teal', accentColor: '#3FB950', laneWidth: 0.74, hasOverheadScanner: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'metro_ticket_kiosk',
    'station_wayfinding_totem',
    'transit_smart_card',
    'platform_safety_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'tokyo_teal', 'midnight_onyx'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.52, 0.90, 0.62);
  const hasOverheadScanner = options.hasOverheadScanner !== undefined ? Boolean(options.hasOverheadScanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasOverheadScanner, openAmount, nightMode, scale: scaleVal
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
    metro_steel:   { body: '#C4CDD8', slate: '#3B424D', metal: '#586270', rubber: '#2B3038', glass: '#7FD8F5', accent: '#2EE59D', stripe: '#F2B83B' },
    tokyo_teal:    { body: '#DCE5EA', slate: '#2B4C59', metal: '#4D6470', rubber: '#263138', glass: '#6FE3C8', accent: '#00D4A8', stripe: '#3FB950' },
    midnight_onyx: { body: '#464F5C', slate: '#262B33', metal: '#6E798A', rubber: '#1F2329', glass: '#68C4FF', accent: '#00E5FF', stripe: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const accentHex = resolveHex(accentColor, pal.accent);
  const stopHex = '#FF3B5C';

  const S = scaleVal;
  const laneW = laneWidth * S;
  const cabW = 0.24 * S;
  const cabD = 1.24 * S;
  const basePlateH = 0.026 * S;
  const plinthH = 0.068 * S;
  const cabBodyH = 0.84 * S;
  const topDeckH = 0.044 * S;
  const totalCabH = basePlateH + plinthH + cabBodyH + topDeckH;
  const totalW = laneW + cabW * 2;
  const cabCenterX = laneW * 0.5 + cabW * 0.5;
  const innerFaceX = laneW * 0.5;
  const outerFaceX = laneW * 0.5 + cabW;
  const paddleZ = -0.04 * S;
  const paddleH = 0.56 * S;
  const paddleCenterY = basePlateH + plinthH + 0.16 * S + paddleH * 0.5;
  const paddleHingeInset = 0.028 * S;
  const paddleSpan = laneW * 0.5 + paddleHingeInset - 0.012 * S;
  const paddleThick = 0.016 * S;
  const rSpindle = 0.019 * S;
  const rBolt = 0.0085 * S;
  const rSensor = 0.015 * S;
  const rBeacon = 0.028 * S;
  const openAng = openAmount * (Math.PI * 0.47);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const L = strictLayout({
    S, laneW, cabW, cabD, basePlateH, plinthH, cabBodyH, topDeckH, totalCabH,
    totalW, cabCenterX, innerFaceX, outerFaceX,
    paddleZ, paddleH, paddleCenterY, paddleHingeInset, paddleSpan, paddleThick,
    rSpindle, rBolt, rSensor, rBeacon, openAng, smooth
  });

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSlate = makeMat('mat_gate_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_gate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStripe = makeMat('mat_gate_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matAccent = makeMat('mat_gate_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStop = makeMat('mat_gate_stop', 'emissive_core', {
    color: stopHex, roughness: 0.16, metalness: 0.10,
    emissive: stopHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: stopHex, dayEmissiveIntensity: 0.30,
    nightEmissive: stopHex, nightEmissiveIntensity: 1.25
  });

  const matEntryDecal = makeCanvasDecal('mat_gate_entry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.22, h * 0.46);
    ctx2d.lineTo(w * 0.37, h * 0.46);
    ctx2d.lineTo(w * 0.37, h * 0.20);
    ctx2d.lineTo(w * 0.63, h * 0.20);
    ctx2d.lineTo(w * 0.63, h * 0.46);
    ctx2d.lineTo(w * 0.78, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matExitDecal = makeCanvasDecal('mat_gate_exit_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#17151A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = stopHex;
    ctx2d.lineWidth = 28;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.26, h * 0.26);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.moveTo(w * 0.74, h * 0.26);
    ctx2d.lineTo(w * 0.26, h * 0.74);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: stopHex, dayEmissiveIntensity: 0.28,
    nightEmissive: stopHex, nightEmissiveIntensity: 1.05
  });

  const matNfcDecal = makeCanvasDecal('mat_gate_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 8;
    for (const rFrac of [0.10, 0.17, 0.24]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.44, h * 0.44, w * rFrac, -Math.PI * 0.34, Math.PI * 0.34);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.88, w * 0.82);
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_gate_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#26445C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(openAmount > 0.2 ? 'PROCEED' : 'TAP PASS', w * 0.5, h * 0.48, w * 0.84);
    ctx2d.fillStyle = '#CFE6F5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('FARE $2.50', w * 0.5, h * 0.78, w * 0.84);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.06, transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.88,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_slate) matByName.mat_gate_slate.color.set(p.slate);
    if (matByName.mat_gate_metal) matByName.mat_gate_metal.color.set(p.metal);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.rubber);
    if (matByName.mat_gate_stripe) matByName.mat_gate_stripe.color.set(p.stripe);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_accent) {
      matByName.mat_gate_accent.color.set(aHex);
      setDayEmissive(matByName.mat_gate_accent, aHex, 0.35);
      setNightEmissive(matByName.mat_gate_accent, aHex, 1.45);
    }
    if (matByName.mat_gate_stop) {
      setDayEmissive(matByName.mat_gate_stop, stopHex, 0.30);
      setNightEmissive(matByName.mat_gate_stop, stopHex, 1.25);
    }
    if (matByName.mat_gate_entry_decal) {
      setDayEmissive(matByName.mat_gate_entry_decal, aHex, 0.32);
      setNightEmissive(matByName.mat_gate_entry_decal, aHex, 1.15);
    }
    if (matByName.mat_gate_exit_decal) {
      setDayEmissive(matByName.mat_gate_exit_decal, stopHex, 0.28);
      setNightEmissive(matByName.mat_gate_exit_decal, stopHex, 1.05);
    }
    if (matByName.mat_gate_nfc_decal) {
      setDayEmissive(matByName.mat_gate_nfc_decal, aHex, 0.24);
      setNightEmissive(matByName.mat_gate_nfc_decal, aHex, 0.95);
    }
    if (matByName.mat_gate_lcd_decal) {
      setDayEmissive(matByName.mat_gate_lcd_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_gate_lcd_decal, aHex, 0.88);
    }
  });

  // ---- Floor Conduit Threshold Base (Bridges Twin Cabinets) ----
  const thresholdGroup = makeGroup('gate_threshold_group');
  animGroup.add(thresholdGroup);

  const floorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.04 * S, L.basePlateH, L.cabD + 0.06 * S, 0.008 * S, 2, 2.6));
  const floorPlate = markNamedPart(makeMesh('gate_floor_threshold', floorPlateGeo, matRubber));
  floorPlate.position.set(0, L.basePlateH * 0.5, 0);
  thresholdGroup.add(floorPlate);
  floorPlateGeo.dispose();

  const laneMatGeo = makeRoundedBox(L.laneW - 0.03 * S, 0.008 * S, L.cabD - 0.04 * S, 0.003 * S, 1, 2.5);
  const laneMat = makeMesh('gate_lane_tread', laneMatGeo, matSlate);
  laneMat.position.set(0, L.basePlateH + 0.002 * S, 0);
  thresholdGroup.add(laneMat);
  laneMatGeo.dispose();

  const floorStripeGeo = makeRoundedBox(L.laneW - 0.08 * S, 0.006 * S, 0.042 * S, 0.002 * S, 1, 2.6);
  for (const [sIdx, sz] of [[-1, -L.cabD * 0.42], [1, L.cabD * 0.42]]) {
    const stripe = makeMesh(`gate_floor_stripe_${sIdx > 0 ? 'f' : 'b'}`, floorStripeGeo, matStripe);
    stripe.position.set(0, L.basePlateH + 0.006 * S, sz);
    thresholdGroup.add(stripe);
  }
  floorStripeGeo.dispose();

  // ---- Shared Cabinet & Hardware Geometries ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.016 * S, L.plinthH + 0.008 * S, L.cabD - 0.02 * S, 0.014 * S, 2, 2.6));
  const cabBodyGeo = makeRoundedBox(L.cabW, L.cabBodyH + 0.012 * S, L.cabD, 0.028 * S, 2, L.smooth, 0.97);
  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.topDeckH, L.cabD + 0.016 * S, 0.014 * S, 2, 2.45));
  const topTrimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, 0.012 * S, L.cabD - 0.08 * S, 0.004 * S, 1, 2.5));
  const ledRailGeo = makeRoundedBox(0.012 * S, 0.014 * S, L.cabD * 0.72, 0.004 * S, 1, 2.4);
  const endBezelFGeo = makeRecessedPanel(L.cabW * 0.72, 0.19 * S, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const endBezelBGeo = makeRecessedPanel(L.cabW * 0.72, 0.19 * S, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const endGlassGeo = makeRoundedBox(L.cabW * 0.56, 0.145 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const ticketSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const sensorBarGeo = makeRoundedBox(0.014 * S, 0.056 * S, L.cabD * 0.74, 0.005 * S, 1, 2.6);
  const sensorEyeGeo = new THREE.CylinderGeometry(L.rSensor, L.rSensor, 0.012 * S, 10);
  sensorEyeGeo.rotateZ(Math.PI * 0.5);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.165 * S, 0.010 * S, 2, 2.4));
  const nfcRingGeo = new THREE.TorusGeometry(0.052 * S, 0.0065 * S, 8, 20);
  nfcRingGeo.rotateX(Math.PI * 0.5);
  const lcdBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const louverGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.24 * S, 0.003 * S, 1, 2.6);

  // Scanner hood & rear beacon geometries (conditional structure)
  const scannerPillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.145 * S, 0.076 * S, 0.010 * S, 2, 2.5));
  const scannerHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.042 * S, 0.165 * S, 0.012 * S, 2, 2.4));
  const scannerWindowGeo = makeRoundedBox(0.11 * S, 0.010 * S, 0.105 * S, 0.003 * S, 1, 2.4);
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.018 * S], [0.030 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.048 * S], [L.rBeacon * 0.72, 0.072 * S], [0, 0.080 * S]
  ], 14);
  const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.55, L.rBeacon * 0.55, 0.052 * S, 10);
  const deckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.014 * S, 0.135 * S, 0.006 * S, 1, 2.6));

  // ---- Paddle Geometry (Sculpted Aerodynamic Acrylic Wing + Spindle + Clamps) ----
  const spindleGeo = makeLatheProfile([
    [0, -L.paddleH * 0.54],
    [L.rSpindle * 1.18, -L.paddleH * 0.54],
    [L.rSpindle * 1.18, -L.paddleH * 0.44],
    [L.rSpindle, -L.paddleH * 0.42],
    [L.rSpindle, L.paddleH * 0.42],
    [L.rSpindle * 1.18, L.paddleH * 0.44],
    [L.rSpindle * 1.18, L.paddleH * 0.54],
    [0, L.paddleH * 0.54]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const bumperStripGeo = makeRoundedBox(0.018 * S, L.paddleH * 0.74, L.paddleThick + 0.008 * S, 0.006 * S, 1, 2.4);
  const paddleEdgeLedGeo = makeRoundedBox(0.010 * S, L.paddleH * 0.62, L.paddleThick + 0.011 * S, 0.003 * S, 1, 2.4);

  const cabinetGroups = [];

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const cabGroup = makeGroup(`gate_cabinet_${side}_group`);
    animGroup.add(cabGroup);
    cabinetGroups.push(cabGroup);

    const cx = sgn * L.cabCenterX;
    const bodyCenterY = L.basePlateH + L.plinthH + L.cabBodyH * 0.5;
    const deckCenterY = L.basePlateH + L.plinthH + L.cabBodyH + L.topDeckH * 0.5;

    // 1. Plinth & Anchor Bolts
    const plinth = makeMesh(`gate_plinth_${side}`, plinthGeo, matSlate);
    plinth.position.set(cx, L.basePlateH + L.plinthH * 0.5 - 0.002 * S, 0);
    cabGroup.add(plinth);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`gate_anchor_bolt_${side}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(cx + sgn * (L.cabW * 0.48), L.basePlateH + 0.006 * S, sz * (L.cabD * 0.44));
      cabGroup.add(bolt);
    }

    // 2. Main Stainless Cabinet Body
    const cabBody = markNamedPart(makeMesh(`gate_cabinet_${side}`, cabBodyGeo, matBody));
    cabBody.position.set(cx, bodyCenterY, 0);
    cabGroup.add(cabBody);

    // 3. Smoked Slate Top Deck + Metallic Trim Rail + Emissive Accent Strip
    const topDeck = markNamedPart(makeMesh(`gate_top_deck_${side}`, topDeckGeo, matSlate));
    topDeck.position.set(cx, deckCenterY, 0);
    cabGroup.add(topDeck);

    const trimRail = makeMesh(`gate_top_trim_${side}`, topTrimRailGeo, matBody);
    trimRail.position.set(cx, deckCenterY + L.topDeckH * 0.5 + 0.003 * S, 0);
    cabGroup.add(trimRail);

    const ledRail = makeMesh(`gate_led_rail_${side}`, ledRailGeo, matAccent, false);
    ledRail.position.set(cx - sgn * (L.cabW * 0.5 + 0.004 * S), deckCenterY - 0.004 * S, 0);
    cabGroup.add(ledRail);

    // 4. Inner Walkway Recessed Paddle Pocket (True Hollow Cavity)
    const pocketUp = side === 'l' ? '-x' : '+x';
    const pocketGeo = makeRecessedPanel(0.064 * S, L.paddleH + 0.075 * S, 0.145 * S, 0.018 * S, 0.052 * S, 0.006 * S, { upAxis: pocketUp });
    const pocketMesh = makeMesh(`gate_paddle_pocket_${side}`, pocketGeo, matSlate);
    pocketMesh.position.set(cx - sgn * (L.cabW * 0.5 - 0.022 * S), L.paddleCenterY, L.paddleZ);
    cabGroup.add(pocketMesh);
    pocketGeo.dispose();

    // 5. Inner Walkway Optical Safety Sensor Strip & 3 IR Eyes
    const sensorBar = makeMesh(`gate_sensor_bar_${side}`, sensorBarGeo, matRubber);
    sensorBar.position.set(cx - sgn * (L.cabW * 0.5 + 0.002 * S), L.basePlateH + L.plinthH + 0.14 * S, 0);
    cabGroup.add(sensorBar);

    for (const [eIdx, ez] of [[1, -0.36 * S], [2, 0.0], [3, 0.36 * S]]) {
      const eye = makeMesh(`gate_ir_sensor_${side}_${eIdx}`, sensorEyeGeo, matGlass, false);
      eye.position.set(cx - sgn * (L.cabW * 0.5 + 0.008 * S), L.basePlateH + L.plinthH + 0.14 * S, ez);
      cabGroup.add(eye);
    }

    // 6. Outer Side Maintenance Access Panel + Louvers (Side & Back-3/4 Polish)
    const hatchUp = side === 'l' ? '+x' : '-x';
    const hatchGeo = makeRecessedPanel(0.026 * S, 0.44 * S, 0.56 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: hatchUp });
    const hatchMesh = makeMesh(`gate_service_hatch_${side}`, hatchGeo, matMetal);
    hatchMesh.position.set(cx + sgn * (L.cabW * 0.5 - 0.004 * S), bodyCenterY - 0.04 * S, -0.06 * S);
    cabGroup.add(hatchMesh);
    hatchGeo.dispose();

    for (const [lIdx, ly] of [[1, -0.10 * S], [2, -0.14 * S], [3, -0.18 * S]]) {
      const louver = makeMesh(`gate_louver_${side}_${lIdx}`, louverGeo, matSlate);
      louver.position.set(cx + sgn * (L.cabW * 0.5 + 0.008 * S), bodyCenterY + ly, -0.06 * S);
      cabGroup.add(louver);
    }

    // 7. Front (+Z) Directional Entry Display + Ticket Slot
    const frontBezel = makeMesh(`gate_front_bezel_${side}`, endBezelFGeo, matSlate);
    frontBezel.position.set(cx, bodyCenterY + 0.22 * S, L.cabD * 0.5 - 0.002 * S);
    cabGroup.add(frontBezel);

    mountSurfaceDecal(`gate_entry_sign_${side}`, frontBezel, matEntryDecal, [L.cabW * 0.54, 0.142 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.003 * S,
      parent: cabGroup
    });

    const frontGlass = makeMesh(`gate_front_glass_${side}`, endGlassGeo, matGlass, false);
    frontGlass.position.set(cx, bodyCenterY + 0.22 * S, L.cabD * 0.5 + 0.012 * S);
    cabGroup.add(frontGlass);

    const ticketSlot = makeMesh(`gate_ticket_slot_${side}`, ticketSlotGeo, matMetal);
    ticketSlot.position.set(cx, bodyCenterY + 0.04 * S, L.cabD * 0.5 + 0.004 * S);
    cabGroup.add(ticketSlot);

    // 8. Rear (-Z) Directional Exit/Stop Display (Back-3/4 Polish)
    const rearBezel = makeMesh(`gate_rear_bezel_${side}`, endBezelBGeo, matSlate);
    rearBezel.position.set(cx, bodyCenterY + 0.22 * S, -L.cabD * 0.5 + 0.002 * S);
    cabGroup.add(rearBezel);

    mountSurfaceDecal(`gate_exit_sign_${side}`, rearBezel, matExitDecal, [L.cabW * 0.54, 0.142 * S], {
      face: '-z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.003 * S,
      parent: cabGroup
    });

    const rearGlass = makeMesh(`gate_rear_glass_${side}`, endGlassGeo, matGlass, false);
    rearGlass.position.set(cx, bodyCenterY + 0.22 * S, -L.cabD * 0.5 - 0.012 * S);
    cabGroup.add(rearGlass);

    // 9. Top Deck Contactless NFC Card Reader & Angled Fare LCD
    const nfcPad = markNamedPart(makeMesh(`gate_nfc_pad_${side}`, nfcPadGeo, matSlate));
    nfcPad.position.set(cx, L.totalCabH + 0.008 * S, L.cabD * 0.30);
    nfcPad.rotation.x = 0.14;
    cabGroup.add(nfcPad);

    mountSurfaceDecal(`gate_nfc_icon_${side}`, nfcPad, matNfcDecal, [0.118 * S, 0.132 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: nfcPad
    });

    const nfcRing = makeMesh(`gate_nfc_ring_${side}`, nfcRingGeo, matAccent, false);
    nfcRing.position.set(0, 0.013 * S, -0.008 * S);
    nfcPad.add(nfcRing);

    const lcdConsole = makeMesh(`gate_lcd_console_${side}`, lcdBezelGeo, matMetal);
    lcdConsole.position.set(cx, L.totalCabH + 0.026 * S, L.cabD * 0.13);
    lcdConsole.rotation.x = -0.52;
    cabGroup.add(lcdConsole);

    mountSurfaceDecal(`gate_lcd_screen_${side}`, lcdConsole, matLcdDecal, [0.132 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: lcdConsole
    });

    // 10. Conditional Structure: Overhead QR Scanner Hood + Rear Status Beacon
    if (hasOverheadScanner) {
      const scanPillar = makeMesh(`gate_scanner_pillar_${side}`, scannerPillarGeo, matBody);
      scanPillar.position.set(cx, L.totalCabH + 0.068 * S, -L.cabD * 0.02);
      cabGroup.add(scanPillar);

      const scanHood = markNamedPart(makeMesh(`gate_scanner_hood_${side}`, scannerHoodGeo, matSlate));
      scanHood.position.set(cx, L.totalCabH + 0.142 * S, L.cabD * 0.04);
      scanHood.rotation.x = 0.16;
      cabGroup.add(scanHood);

      const scanWindow = makeMesh(`gate_scanner_window_${side}`, scannerWindowGeo, matAccent, false);
      scanWindow.position.set(0, -0.020 * S, 0.014 * S);
      scanHood.add(scanWindow);

      const beaconBase = makeMesh(`gate_beacon_base_${side}`, beaconBaseGeo, matMetal);
      beaconBase.position.set(cx, L.totalCabH - 0.002 * S, -L.cabD * 0.34);
      cabGroup.add(beaconBase);

      const beaconCore = makeMesh(`gate_beacon_core_${side}`, beaconCoreGeo, matAccent, false);
      beaconCore.position.set(cx, L.totalCabH + 0.046 * S, -L.cabD * 0.34);
      cabGroup.add(beaconCore);

      const beaconDome = makeMesh(`gate_beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
      beaconDome.position.set(cx, L.totalCabH + 0.022 * S, -L.cabD * 0.34);
      cabGroup.add(beaconDome);
    } else {
      const flushCap = makeMesh(`gate_deck_cap_${side}`, deckCapGeo, matMetal);
      flushCap.position.set(cx, L.totalCabH + 0.005 * S, -L.cabD * 0.28);
      cabGroup.add(flushCap);
    }

    // 11. Articulated Hinged Paddle (Zeroed Rest Pose on door_l_pivot / door_r_pivot)
    const pivotX = sgn * (L.innerFaceX + L.paddleHingeInset);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, cabGroup, [pivotX, L.paddleCenterY, L.paddleZ], {
      role: 'paddle_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-88, 88] },
      defaultOpenRatio: openAmount
    }));

    const previewYaw = side === 'l' ? -L.openAng : L.openAng;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, previewYaw, 0] });

    const spindle = makeMesh(`gate_spindle_${side}`, spindleGeo, matMetal);
    doorOffset.add(spindle);

    const inwardDir = -sgn;
    const wingPts = [
      [0, -L.paddleH * 0.44],
      [inwardDir * (L.paddleSpan * 0.86), -L.paddleH * 0.44],
      [inwardDir * L.paddleSpan, -L.paddleH * 0.30],
      [inwardDir * L.paddleSpan, L.paddleH * 0.34],
      [inwardDir * (L.paddleSpan * 0.82), L.paddleH * 0.48],
      [0, L.paddleH * 0.48]
    ];
    if (inwardDir < 0) wingPts.reverse();

    const paddleWingGeo = makeBeveledExtrude(wingPts, L.paddleThick, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    });
    const paddleWing = markNamedPart(makeMesh(`gate_paddle_wing_${side}`, paddleWingGeo, matGlass, false));
    doorOffset.add(paddleWing);
    paddleWingGeo.dispose();

    const bumperStrip = makeMesh(`gate_paddle_bumper_${side}`, bumperStripGeo, matRubber);
    bumperStrip.position.set(inwardDir * (L.paddleSpan - 0.004 * S), 0.02 * S, 0);
    doorOffset.add(bumperStrip);

    const paddleLed = makeMesh(`gate_paddle_led_${side}`, paddleEdgeLedGeo, matAccent, false);
    paddleLed.position.set(inwardDir * (L.paddleSpan - 0.024 * S), 0.02 * S, 0);
    doorOffset.add(paddleLed);

    for (const [cIdx, cy] of [[1, -L.paddleH * 0.26], [2, L.paddleH * 0.26]]) {
      const clampMesh = makeMesh(`gate_paddle_clamp_${side}_${cIdx}`, clampGeo, matMetal);
      clampMesh.position.set(inwardDir * (0.036 * S), cy, 0);
      doorOffset.add(clampMesh);
    }
  }

  plinthGeo.dispose();
  cabBodyGeo.dispose();
  topDeckGeo.dispose();
  topTrimRailGeo.dispose();
  ledRailGeo.dispose();
  endBezelFGeo.dispose();
  endBezelBGeo.dispose();
  endGlassGeo.dispose();
  ticketSlotGeo.dispose();
  sensorBarGeo.dispose();
  sensorEyeGeo.dispose();
  boltGeo.dispose();
  nfcPadGeo.dispose();
  nfcRingGeo.dispose();
  lcdBezelGeo.dispose();
  louverGeo.dispose();
  scannerPillarGeo.dispose();
  scannerHoodGeo.dispose();
  scannerWindowGeo.dispose();
  beaconBaseGeo.dispose();
  beaconDomeGeo.dispose();
  beaconCoreGeo.dispose();
  deckCapGeo.dispose();
  spindleGeo.dispose();
  clampGeo.dispose();
  bumperStripGeo.dispose();
  paddleEdgeLedGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.basePlateH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.cabCenterX, L.totalCabH + 0.026 * S, L.cabD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabCenterX, L.totalCabH + 0.026 * S, L.cabD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(cabinetGroups[0], {
    name: 'col_cabinet_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cabinetGroups[1], {
    name: 'col_cabinet_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(thresholdGroup, {
    name: 'col_floor_threshold',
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