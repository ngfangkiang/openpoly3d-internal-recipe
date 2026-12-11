// Asset: airport_security_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Walk-through airport metal detector arch with bi-parting acrylic e-gate paddles, LED zone indicators & biometric scanner console
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Sockets: interior_socket, slot_1, top_stack

export const meta = {
  id: 'airport_security_gate',
  name: 'Airport Security Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'security_checkpoint', 'articulated_barrier', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['airport', 'security', 'gate', 'scanner', 'checkpoint', 'trigger', 'terminal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center walk-through lane floor anchor for scanner VFX or trigger volume',
    slot_1: 'Side console tray shelf or pillar ledge for security bins, badges, or handheld wands',
    top_stack: 'Overhead arch crown center for auxiliary beacons or surveillance domes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terminal_silver',
      options: ['terminal_silver', 'aviation_navy', 'tactical_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.76,
      max: 1.14,
      step: 0.06
    },
    hasScannerConsole: {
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
      label: 'Terminal Silver Checkpoint',
      values: { colorway: 'terminal_silver', accentColor: '', laneWidth: 0.90, hasScannerConsole: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Arch',
      values: { colorway: 'tactical_charcoal', accentColor: '', laneWidth: 0.76, hasScannerConsole: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide VIP E-Gate Open',
      values: { colorway: 'aviation_navy', accentColor: '', laneWidth: 1.14, hasScannerConsole: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Terminal Gate',
      values: { colorway: 'aviation_navy', accentColor: '#00E5FF', laneWidth: 0.96, hasScannerConsole: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Wide Archway',
      values: { colorway: 'tactical_charcoal', accentColor: '#FF9E2C', laneWidth: 1.02, hasScannerConsole: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'airport_baggage_xray_scanner',
    'airport_stanchion_belt_barrier',
    'security_handheld_metal_wand',
    'flight_departure_status_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terminal_silver', 'aviation_navy', 'tactical_charcoal'], 'terminal_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.76, 1.14, 0.90);
  const hasScannerConsole = options.hasScannerConsole !== undefined ? Boolean(options.hasScannerConsole) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasScannerConsole, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    terminal_silver:   { body: '#D4DCE5', trim: '#2E343D', steel: '#B8C4D0', stripe: '#E8A838', glass: '#9CE0FF', led: '#2ECC71' },
    aviation_navy:     { body: '#2C4A72', trim: '#222831', steel: '#C2CDD9', stripe: '#F0B429', glass: '#8FD3F4', led: '#00E5FF' },
    tactical_charcoal: { body: '#424954', trim: '#1F2329', steel: '#9CA7B5', stripe: '#F2994A', glass: '#A8D8EA', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.terminal_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const laneW = laneWidth * S;
  const pillarW = 0.22 * S;
  const pillarH = 2.04 * S;
  const pillarD = 0.62 * S;
  const floorMatH = 0.026 * S;
  const headerH = 0.28 * S;
  const headerD = pillarD + 0.06 * S;
  const pillarX = laneW * 0.5 + pillarW * 0.5;
  const totalW = laneW + pillarW * 2;
  const headerY = floorMatH + pillarH + headerH * 0.5 - 0.014 * S;
  const headerTopY = headerY + headerH * 0.5;
  const barrierY = floorMatH + 0.86 * S;
  const barrierZ = 0.14 * S;
  const paddleW = laneW * 0.5 - 0.042 * S;
  const paddleH = 0.66 * S;
  const consoleX = -(pillarX + pillarW * 0.5 + 0.23 * S);
  const consoleW = 0.30 * S;
  const consoleH = 1.02 * S;
  const consoleD = 0.44 * S;

  const L = strictLayout({
    S, laneW, pillarW, pillarH, pillarD, floorMatH,
    headerH, headerD, pillarX, totalW, headerY, headerTopY,
    barrierY, barrierZ, paddleW, paddleH,
    consoleX, consoleW, consoleH, consoleD,
    smooth: Math.min(2.55, Math.max(2.30, roleProfile.smoothness || 2.45))
  });

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.46, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_gate_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_gate_acrylic', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.34,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.34,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terminal_silver;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_steel) matByName.mat_gate_steel.color.set(p.steel);
    if (matByName.mat_gate_stripe) matByName.mat_gate_stripe.color.set(p.stripe);
    if (matByName.mat_gate_acrylic) matByName.mat_gate_acrylic.color.set(p.glass);
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(gHex);
      setDayEmissive(matByName.mat_gate_led, gHex, 0.34);
      setNightEmissive(matByName.mat_gate_led, gHex, 1.45);
    }
  });

  const floorMatGeo = makeRoundedBox(L.totalW + 0.12 * S, L.floorMatH, L.pillarD + 0.18 * S, 0.010 * S, 2, L.smooth);
  const floorMat = markNamedPart(makeMesh('gate_floor_threshold', floorMatGeo, matTrim));
  floorMat.position.set(0, L.floorMatH * 0.5, 0);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const floorGuideGeo = makeRoundedBox(L.laneW - 0.12 * S, 0.008 * S, 0.042 * S, 0.003 * S, 1, 2.5);
  for (const [idx, sz] of [[1, -1], [2, 1]]) {
    const guide = makeMesh(`gate_floor_guide_${idx}`, floorGuideGeo, matStripe);
    guide.position.set(0, L.floorMatH + 0.002 * S, sz * (L.pillarD * 0.5 + 0.018 * S));
    animGroup.add(guide);
  }
  floorGuideGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.024 * S, 2, L.smooth, 0.96));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.044 * S, 0.072 * S, L.pillarD + 0.044 * S, 0.012 * S, 1, 2.6));
  const ledStripGeo = makeRoundedBox(0.028 * S, L.pillarH * 0.84, 0.018 * S, 0.006 * S, 1, 2.5);
  const zoneBarGeo = makeRoundedBox(0.014 * S, 0.24 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  const sensorEyeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const boltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.012 * S], [0, 0.014 * S]], 8);
  const hatchGeo = makeRecessedPanel(L.pillarW * 0.72, 0.42 * S, 0.036 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });

  const pillarNodes = { l: [], r: [] };

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarX;

    const pillar = markNamedPart(makeMesh(`gate_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, L.floorMatH + L.pillarH * 0.5 - 0.008 * S, 0);
    animGroup.add(pillar);
    pillarNodes[tag].push(pillar);

    const baseCollar = makeMesh(`gate_pillar_collar_bot_${tag}`, collarGeo, matSteel);
    baseCollar.position.set(px, L.floorMatH + 0.032 * S, 0);
    animGroup.add(baseCollar);
    pillarNodes[tag].push(baseCollar);

    const topCollar = makeMesh(`gate_pillar_collar_top_${tag}`, collarGeo, matSteel);
    topCollar.position.set(px, L.floorMatH + L.pillarH - 0.038 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const ledStrip = makeMesh(`gate_pillar_led_${tag}_${sz > 0 ? 'f' : 'b'}`, ledStripGeo, matLed, false);
      ledStrip.position.set(px - sgn * (L.pillarW * 0.24), L.floorMatH + L.pillarH * 0.50, sz * (L.pillarD * 0.5 + 0.005 * S));
      animGroup.add(ledStrip);

      const bolt = makeMesh(`gate_base_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(px + sgn * (L.pillarW * 0.38), L.floorMatH + 0.066 * S, sz * (L.pillarD * 0.42));
      animGroup.add(bolt);
    }

    const innerFace = sgn > 0 ? '-x' : '+x';
    const sensorBayGeo = makeRecessedPanel(0.032 * S, L.pillarH * 0.78, L.pillarD * 0.62, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: innerFace });
    const sensorBay = makeMesh(`gate_sensor_bay_${tag}`, sensorBayGeo, matTrim);
    sensorBay.position.set(px - sgn * (L.pillarW * 0.5 - 0.004 * S), L.floorMatH + L.pillarH * 0.50, 0);
    animGroup.add(sensorBay);
    sensorBayGeo.dispose();

    for (let zIdx = 0; zIdx < 4; zIdx++) {
      const zy = L.floorMatH + 0.36 * S + zIdx * 0.42 * S;
      const zBar = makeMesh(`gate_zone_bar_${tag}_${zIdx + 1}`, zoneBarGeo, matLed, false);
      zBar.position.set(px - sgn * (L.pillarW * 0.5 + 0.004 * S), zy, -0.06 * S);
      animGroup.add(zBar);
    }

    for (const [eIdx, ey] of [[1, L.floorMatH + 0.28 * S], [2, L.floorMatH + 1.06 * S]]) {
      const eye = makeMesh(`gate_ir_eye_${tag}_${eIdx}`, sensorEyeGeo, matSteel);
      eye.rotation.z = sgn * Math.PI * 0.5;
      eye.position.set(px - sgn * (L.pillarW * 0.5 - 0.006 * S), ey, 0.16 * S);
      animGroup.add(eye);
    }

    const hatch = makeMesh(`gate_rear_hatch_${tag}`, hatchGeo, matTrim);
    hatch.position.set(px + sgn * 0.015 * S, L.floorMatH + 0.44 * S, -(L.pillarD * 0.5 + 0.004 * S));
    animGroup.add(hatch);
  }
  pillarGeo.dispose(); collarGeo.dispose(); ledStripGeo.dispose(); zoneBarGeo.dispose();
  sensorEyeGeo.dispose(); boltGeo.dispose(); hatchGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.06 * S, L.headerH, L.headerD, 0.026 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('gate_header_bridge', headerGeo, matBody));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.04 * S, 0.044 * S, L.headerD - 0.08 * S, 0.010 * S, 1, 2.5));
  const crownMesh = makeMesh('gate_header_crown', crownGeo, matSteel);
  crownMesh.position.set(0, L.headerTopY + 0.012 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const bezelFrontGeo = makeRecessedPanel(L.laneW + 0.06 * S, L.headerH * 0.66, 0.042 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const bezelFront = markNamedPart(makeMesh('gate_header_sign_bezel_f', bezelFrontGeo, matTrim));
  bezelFront.position.set(0, L.headerY, L.headerD * 0.5 + 0.004 * S);
  animGroup.add(bezelFront);
  bezelFrontGeo.dispose();

  const bezelBackGeo = makeRecessedPanel(L.laneW + 0.06 * S, L.headerH * 0.66, 0.042 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const bezelBack = makeMesh('gate_header_sign_bezel_b', bezelBackGeo, matTrim);
  bezelBack.position.set(0, L.headerY, -(L.headerD * 0.5 + 0.004 * S));
  animGroup.add(bezelBack);
  bezelBackGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_gate_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.moveTo(42, h * 0.5);
    ctx2d.lineTo(74, h * 0.24);
    ctx2d.lineTo(74, h * 0.40);
    ctx2d.lineTo(106, h * 0.40);
    ctx2d.lineTo(106, h * 0.60);
    ctx2d.lineTo(74, h * 0.60);
    ctx2d.lineTo(74, h * 0.76);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LANE 04  •  PROCEED', 124, h * 0.52, w - 148);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  mountSurfaceDecal('gate_header_display_f', bezelFront, matSignDecal, [(L.laneW + 0.06 * S) * 0.88, L.headerH * 0.46], {
    face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('gate_header_display_b', bezelBack, matSignDecal, [(L.laneW + 0.06 * S) * 0.88, L.headerH * 0.46], {
    face: '-z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const podBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.060 * S, 0.036 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const podLensGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pod = makeMesh(`gate_top_sensor_pod_${tag}`, podBaseGeo, matTrim);
    pod.position.set(sgn * (L.laneW * 0.34), L.headerTopY + 0.026 * S, 0.08 * S);
    const lens = makeMesh(`gate_top_sensor_lens_${tag}`, podLensGeo, matGlass, false);
    lens.position.set(sgn * (L.laneW * 0.34), L.headerTopY + 0.072 * S, 0.08 * S);
    animGroup.add(pod, lens);
  }
  const beaconBase = makeMesh('gate_top_beacon_base', podBaseGeo, matSteel);
  beaconBase.position.set(0, L.headerTopY + 0.026 * S, -0.04 * S);
  const beaconDome = markNamedPart(makeMesh('gate_top_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 8), matLed, false));
  beaconDome.position.set(0, L.headerTopY + 0.082 * S, -0.04 * S);
  animGroup.add(beaconBase, beaconDome);
  podBaseGeo.dispose(); podLensGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.paddleH * 0.48], [0.028 * S, -L.paddleH * 0.48],
    [0.034 * S, -L.paddleH * 0.42], [0.026 * S, -L.paddleH * 0.36],
    [0.026 * S, L.paddleH * 0.36], [0.034 * S, L.paddleH * 0.42],
    [0.028 * S, L.paddleH * 0.48], [0, L.paddleH * 0.48]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const edgeLedGeo = makeRoundedBox(0.016 * S, L.paddleH * 0.72, 0.024 * S, 0.005 * S, 1, 2.4);

  const matChevronDecal = makeCanvasDecal('mat_gate_paddle_chevron', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const cx of [w * 0.35, w * 0.62]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 24, h * 0.25);
      ctx2d.lineTo(cx + 18, h * 0.50);
      ctx2d.lineTo(cx - 24, h * 0.75);
      ctx2d.stroke();
    }
  }, { width: 256, height: 256, roughness: 0.25, metalness: 0.05 });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const hingeX = sgn * (L.laneW * 0.5 - 0.006 * S);
    const openSign = sgn > 0 ? 1 : -1;
    const limitsY = sgn > 0 ? [0, 88] : [-88, 0];

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.barrierY, L.barrierZ], {
      role: 'barrier_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openSign * openAmount * 1.48, 0] });

    const barrel = makeMesh(`gate_hinge_barrel_${tag}`, hingeBarrelGeo, matSteel);
    doorOffset.add(barrel);

    const dirX = -sgn;
    for (const [cIdx, cy] of [[1, L.paddleH * 0.32], [2, -L.paddleH * 0.32]]) {
      const clampBracket = makeMesh(`gate_paddle_clamp_${tag}_${cIdx}`, clampGeo, matSteel);
      clampBracket.position.set(dirX * 0.044 * S, cy, 0);
      doorOffset.add(clampBracket);
    }

    const wingPts = [
      [dirX * 0.018 * S, -L.paddleH * 0.44],
      [dirX * (L.paddleW - 0.018 * S), -L.paddleH * 0.34],
      [dirX * L.paddleW, L.paddleH * 0.38],
      [dirX * 0.018 * S, L.paddleH * 0.44]
    ];
    if (dirX < 0) wingPts.reverse();
    const wingGeo = makeBeveledExtrude(wingPts, 0.018 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 1
    });
    const wingMesh = markNamedPart(makeMesh(`gate_barrier_paddle_${tag}`, wingGeo, matGlass, false));
    doorOffset.add(wingMesh);
    wingGeo.dispose();

    const tipLed = makeMesh(`gate_paddle_led_${tag}`, edgeLedGeo, matLed, false);
    tipLed.position.set(dirX * (L.paddleW - 0.004 * S), 0.02 * S, 0);
    doorOffset.add(tipLed);

    mountSurfaceDecal(`gate_paddle_icon_${tag}`, wingMesh, matChevronDecal, [L.paddleW * 0.46, L.paddleW * 0.46], {
      face: '+z', surfaceOffset: 0.0035 * S, parent: doorOffset
    });
  }
  hingeBarrelGeo.dispose(); clampGeo.dispose(); edgeLedGeo.dispose();

  let slot1Pos = [L.pillarX + L.pillarW * 0.5 + 0.06 * S, L.floorMatH + 1.02 * S, 0];

  if (hasScannerConsole) {
    const consoleBaseGeo = makeRoundedBox(L.consoleW + 0.05 * S, 0.044 * S, L.consoleD + 0.05 * S, 0.010 * S, 1, 2.5);
    const consoleBase = makeMesh('gate_console_base', consoleBaseGeo, matSteel);
    consoleBase.position.set(L.consoleX, 0.022 * S, 0.04 * S);
    animGroup.add(consoleBase);
    pillarNodes.r.push(consoleBase);
    consoleBaseGeo.dispose();

    const consoleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, L.smooth, 0.94));
    const consoleBody = markNamedPart(makeMesh('gate_scanner_console', consoleBodyGeo, matBody));
    consoleBody.position.set(L.consoleX, 0.036 * S + L.consoleH * 0.5, 0.04 * S);
    animGroup.add(consoleBody);
    pillarNodes.r.push(consoleBody);
    consoleBodyGeo.dispose();

    for (const [sIdx, sy] of [[1, 0.34 * S], [2, 0.78 * S]]) {
      makeStrutBetween(
        `gate_console_bridge_${sIdx}`,
        [L.consoleX + L.consoleW * 0.44, sy, 0.04 * S],
        [-L.pillarX - L.pillarW * 0.44, sy, 0.04 * S],
        0.022 * S, matSteel, { embed: 0.022 * S, parent: animGroup }
      );
    }

    const scanWellGeo = makeRecessedPanel(L.consoleW * 0.76, 0.042 * S, L.consoleD * 0.48, 0.024 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' });
    const scanWell = markNamedPart(makeMesh('gate_boarding_scanner_well', scanWellGeo, matTrim));
    scanWell.position.set(L.consoleX, 0.036 * S + L.consoleH + 0.014 * S, 0.10 * S);
    animGroup.add(scanWell);
    scanWellGeo.dispose();

    const scanGlass = makeMesh('gate_scanner_glass', makeRoundedBox(L.consoleW * 0.56, 0.008 * S, L.consoleD * 0.30, 0.003 * S, 1, 2.4), matGlass, false);
    scanGlass.position.set(L.consoleX, 0.036 * S + L.consoleH + 0.022 * S, 0.10 * S);
    const scanLine = makeMesh('gate_scanner_beam', makeRoundedBox(L.consoleW * 0.48, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.4), matLed, false);
    scanLine.position.set(L.consoleX, 0.036 * S + L.consoleH + 0.016 * S, 0.10 * S);
    animGroup.add(scanGlass, scanLine);

    const screenBezelGeo = makeRecessedPanel(L.consoleW * 0.78, 0.19 * S, 0.034 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const screenBezel = makeMesh('gate_console_screen_bezel', screenBezelGeo, matTrim);
    screenBezel.position.set(L.consoleX, 0.036 * S + L.consoleH + 0.088 * S, -0.09 * S);
    screenBezel.rotation.x = -0.32;
    animGroup.add(screenBezel);
    screenBezelGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_gate_console_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#111824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(0, 0, w, 40);
      ctx2d.fillStyle = '#0D131D';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SCAN BOARDING PASS', w * 0.5, 21, w - 24);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(48, 66, w - 96, 118);
      ctx2d.fillStyle = '#DCE4EC';
      for (let b = 0; b < 9; b++) {
        ctx2d.fillRect(66 + b * 14, 84, (b % 2 === 0 ? 8 : 4), 82);
      }
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('READY', w * 0.5, 222, w - 32);
    }, {
      width: 256, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('gate_console_screen_ui', screenBezel, matScreenDecal, [L.consoleW * 0.64, 0.145 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.0035 * S, parent: screenBezel
    });

    const trayShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.34 * S, 0.007 * S, 1, 2.5));
    const trayShelf = markNamedPart(makeMesh('gate_console_tray_shelf', trayShelfGeo, matSteel));
    trayShelf.position.set(L.consoleX - L.consoleW * 0.5 - 0.11 * S, 0.78 * S, 0.04 * S);
    animGroup.add(trayShelf);
    pillarNodes.r.push(trayShelf);
    trayShelfGeo.dispose();

    makeStrutBetween(
      'gate_tray_shelf_brace',
      [L.consoleX - L.consoleW * 0.45, 0.64 * S, 0.04 * S],
      [L.consoleX - L.consoleW * 0.5 - 0.16 * S, 0.77 * S, 0.04 * S],
      0.014 * S, matSteel, { embed: 0.016 * S, parent: animGroup }
    );

    slot1Pos = [L.consoleX - L.consoleW * 0.5 - 0.11 * S, 0.794 * S, 0.04 * S];
  }

  addSocket('interior_socket', animGroup, [0, L.floorMatH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pillarNodes.l, { name: 'col_gate_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pillarNodes.r, { name: 'col_gate_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_gate_header', type: 'box', parentNode: animGroup, layer: 'prop' });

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