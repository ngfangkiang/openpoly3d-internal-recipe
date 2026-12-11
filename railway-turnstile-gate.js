// Asset: railway_turnstile_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Modern automatic railway/metro faregate with bi-parting acrylic flaps, RFID tap deck & optional overhead gantry.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Align: bottom-only | Pivot: bottom-center

export const meta = {
  id: 'railway_turnstile_gate',
  name: 'Railway Turnstile Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_barrier', 'transit_checkpoint', 'customizable_colorway'],
  sceneTags: ['railway', 'metro', 'station', 'turnstile', 'faregate', 'transit', 'barrier', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of passenger walkway for checkpoint trigger VFX or transit pickups',
    slot_1: 'Contactless RFID card reader pad on the right-hand entry top deck',
    top_stack: 'Flat rear deck of the left cabinet for mounting compact station signage or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'shinkansen_blue', 'heritage_brass']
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
      min: 0.54,
      max: 0.90,
      step: 0.04
    },
    hasOverheadArch: {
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
      label: 'Standard Metro Faregate',
      values: { colorway: 'metro_steel', accentColor: '', laneWidth: 0.62, hasOverheadArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Profile Gate',
      values: { colorway: 'metro_steel', accentColor: '', laneWidth: 0.54, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Accessible Express Wide Gate',
      values: { colorway: 'shinkansen_blue', accentColor: '#00E5FF', laneWidth: 0.90, hasOverheadArch: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Station Active Gate',
      values: { colorway: 'shinkansen_blue', accentColor: '#00E5FF', laneWidth: 0.66, hasOverheadArch: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Open-Top Gate',
      values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', laneWidth: 0.82, hasOverheadArch: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'station_ticket_kiosk',
    'platform_departure_board',
    'metro_tactile_bollard',
    'railway_platform_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'shinkansen_blue', 'heritage_brass'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.54, 0.90, 0.62);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasOverheadArch, openAmount, nightMode, scale: scaleVal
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
    metro_steel:     { body: '#B8C4D0', base: '#363D47', trim: '#D8E1EA', rubber: '#2B3038', caution: '#E8B838', glass: '#7FD4F2', led: '#00E5A0', exitLed: '#FF4B5C' },
    shinkansen_blue: { body: '#DCE4EC', base: '#243B5A', trim: '#2F6FD6', rubber: '#262C36', caution: '#F2C138', glass: '#68C8FA', led: '#00E5FF', exitLed: '#FF5268' },
    heritage_brass:  { body: '#465852', base: '#2C3236', trim: '#D4A24C', rubber: '#2A2826', caution: '#E09F3E', glass: '#8FD3C8', led: '#FF9E2C', exitLed: '#E84A5F' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const laneW = laneWidth * S;
  const cabW = 0.24 * S;
  const cabH = 0.92 * S;
  const cabD = 1.28 * S;
  const plateH = 0.024 * S;
  const kickH = 0.075 * S;
  const topCapH = 0.048 * S;
  const totalW = laneW + cabW * 2;
  const cabCenterX = laneW * 0.5 + cabW * 0.5;
  const cabBodyH = cabH - kickH - topCapH;
  const cabBodyCenterY = plateH + kickH + cabBodyH * 0.5;
  const topDeckY = plateH + cabH;
  const hingeX = laneW * 0.5 - 0.008 * S;
  const hingeY = plateH + kickH + cabBodyH * 0.52;
  const hingeZ = 0.08 * S;
  const flapW = laneW * 0.455;
  const flapH = 0.64 * S;
  const flapThick = 0.022 * S;
  const archTopY = topDeckY + 1.18 * S;
  const rBolt = 0.011 * S;
  const rSpindle = 0.019 * S;
  const rPipe = 0.022 * S;
  const rSensor = 0.015 * S;

  const L = strictLayout({
    S, laneW, cabW, cabH, cabD, plateH, kickH, topCapH, totalW,
    cabCenterX, cabBodyH, cabBodyCenterY, topDeckY,
    hingeX, hingeY, hingeZ, flapW, flapH, flapThick, archTopY,
    rBolt, rSpindle, rPipe, rSensor
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
  });
  const matBase = makeMat('mat_gate_base', 'secondary_trim', {
    color: pal.base, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_gate_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCaution = makeMat('mat_gate_caution', 'cloth_accent', {
    color: pal.caution, roughness: 0.64, metalness: 0.04
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
  });
  const matSensor = makeMat('mat_gate_sensor', 'metal_hardware', {
    color: '#1C222B', roughness: 0.12, metalness: 0.22
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: ledHex, roughness: 0.18, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matExitLed = makeMat('mat_gate_exit_led', 'emissive_core', {
    color: pal.exitLed, roughness: 0.18, metalness: 0.10,
    emissive: pal.exitLed, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: pal.exitLed, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.exitLed, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const activeLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_base) matByName.mat_gate_base.color.set(p.base);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_rubber) matByName.mat_gate_rubber.color.set(p.rubber);
    if (matByName.mat_gate_caution) matByName.mat_gate_caution.color.set(p.caution);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(activeLed);
      setDayEmissive(matByName.mat_gate_led, activeLed, 0.24);
      setNightEmissive(matByName.mat_gate_led, activeLed, 1.35);
    }
    if (matByName.mat_gate_exit_led) {
      matByName.mat_gate_exit_led.color.set(p.exitLed);
      setDayEmissive(matByName.mat_gate_exit_led, p.exitLed, 0.20);
      setNightEmissive(matByName.mat_gate_exit_led, p.exitLed, 1.15);
    }
  });

  // Floor threshold plinth + anti-slip walkway + tactile warning strips
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.08 * S, L.plateH, L.cabD + 0.14 * S, 0.008 * S, 2, smoothVal));
  const plateMesh = markNamedPart(makeMesh('gate_threshold_plate', plateGeo, matBase));
  plateMesh.position.set(0, L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const runnerGeo = makeRoundedBox(L.laneW - 0.04 * S, 0.008 * S, L.cabD - 0.04 * S, 0.003 * S, 1, 2.4);
  const runnerMesh = markNamedPart(makeMesh('gate_walkway_runner', runnerGeo, matRubber));
  runnerMesh.position.set(0, L.plateH + 0.003 * S, 0);
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const cautionGeo = makeRoundedBox(L.laneW - 0.08 * S, 0.009 * S, 0.055 * S, 0.003 * S, 1, 2.5);
  for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
    const strip = makeMesh(`gate_tactile_strip_${zTag}`, cautionGeo, matCaution);
    strip.position.set(0, L.plateH + 0.004 * S, sz * (L.cabD * 0.5 + 0.015 * S));
    animGroup.add(strip);
  }
  cautionGeo.dispose();

  // Procedural crisp decals (entry arrow, exit stop, RFID reader pad, overhead lane sign)
  const matEntryDecal = makeCanvasDecal('mat_entry_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = ledHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.78, h * 0.52);
    ctx2d.lineTo(w * 0.62, h * 0.52);
    ctx2d.lineTo(w * 0.62, h * 0.78);
    ctx2d.lineTo(w * 0.38, h * 0.78);
    ctx2d.lineTo(w * 0.38, h * 0.52);
    ctx2d.lineTo(w * 0.22, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ENTER', w * 0.5, h * 0.91, w - 40);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matExitDecal = makeCanvasDecal('mat_exit_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.exitLed;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.exitLed;
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.45, w * 0.25, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.exitLed;
    ctx2d.fillRect(w * 0.32, h * 0.40, w * 0.36, h * 0.10);
    ctx2d.fillStyle = '#FFE4E8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO ENTRY', w * 0.5, h * 0.89, w - 40);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: pal.exitLed, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.exitLed, nightEmissiveIntensity: 1.05
  });

  const matRfidDecal = makeCanvasDecal('mat_rfid_tap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121B28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#68C8FA';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 9;
    for (const rArc of [30, 52, 74]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.44, rArc, -0.65, 0.65);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.fillRect(w * 0.22, h * 0.34, w * 0.18, h * 0.20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.85, w - 44);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
  });

  // Reusable cabinet sub-geometries
  const kickGeo = makeRoundedBox(L.cabW - 0.024 * S, L.kickH + 0.012 * S, L.cabD - 0.04 * S, 0.010 * S, 1, 2.4);
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabBodyH, L.cabD, 0.026 * S, 2, smoothVal));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.014 * S, L.topCapH, L.cabD + 0.016 * S, 0.016 * S, 2, smoothVal));
  const endBezelGeo = makeRecessedPanel(L.cabW * 0.78, 0.22 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S, { face: '+z' });
  const endBezelRearGeo = makeRecessedPanel(L.cabW * 0.78, 0.22 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S, { face: '-z' });
  const ledStripGeo = makeRoundedBox(0.016 * S, 0.014 * S, L.cabD * 0.72, 0.004 * S, 1, 2.2);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.014 * S, 6);
  const sensorGeo = new THREE.CylinderGeometry(L.rSensor, L.rSensor, 0.018 * S, 10);
  const camLockGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8);

  const cabMeshes = {};
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cx = sx * L.cabCenterX;
    const cabGroup = markNamedPart(mountPivotAtLocal(`cabinet_${sideTag}_group`, animGroup, [cx, 0, 0]));

    const kick = makeMesh(`cabinet_kick_${sideTag}`, kickGeo, matBase);
    kick.position.set(0, L.plateH + L.kickH * 0.5, 0);
    cabGroup.add(kick);

    const body = markNamedPart(makeMesh(`cabinet_body_${sideTag}`, bodyGeo, matBody));
    body.position.set(0, L.cabBodyCenterY, 0);
    cabGroup.add(body);
    cabMeshes[sideTag] = body;

    const topCap = markNamedPart(makeMesh(`cabinet_top_cap_${sideTag}`, topCapGeo, matTrim));
    topCap.position.set(0, L.topDeckY - L.topCapH * 0.5, 0);
    cabGroup.add(topCap);

    // Front (+Z) & Rear (-Z) recessed status display housings
    const frontBezel = makeMesh(`cabinet_front_bezel_${sideTag}`, endBezelGeo, matBase);
    frontBezel.position.set(0, L.cabBodyCenterY + L.cabBodyH * 0.20, L.cabD * 0.5 + 0.008 * S);
    cabGroup.add(frontBezel);
    mountSurfaceDecal(`entry_display_${sideTag}`, frontBezel, matEntryDecal, [L.cabW * 0.56, 0.16 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.003 * S, parent: cabGroup
    });

    const rearBezel = makeMesh(`cabinet_rear_bezel_${sideTag}`, endBezelRearGeo, matBase);
    rearBezel.position.set(0, L.cabBodyCenterY + L.cabBodyH * 0.20, -L.cabD * 0.5 - 0.008 * S);
    cabGroup.add(rearBezel);
    mountSurfaceDecal(`exit_display_${sideTag}`, rearBezel, matExitDecal, [L.cabW * 0.56, 0.16 * S], {
      face: '-z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.003 * S, parent: cabGroup
    });

    // Outer side maintenance service hatch (uses native upAxis '+x'/'-x' with zero rotation)
    const sideHatchGeo = makeRecessedPanel(0.026 * S, L.cabBodyH * 0.62, L.cabD * 0.52, 0.020 * S, 0.012 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideHatch = makeMesh(`cabinet_service_hatch_${sideTag}`, sideHatchGeo, matBase);
    sideHatch.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.cabBodyCenterY - 0.02 * S, -0.04 * S);
    cabGroup.add(sideHatch);
    sideHatchGeo.dispose();

    const camLock = makeMesh(`cabinet_cam_lock_${sideTag}`, camLockGeo, matTrim);
    camLock.rotation.z = Math.PI * 0.5;
    camLock.position.set(sx * (L.cabW * 0.5 + 0.018 * S), L.cabBodyCenterY + L.cabBodyH * 0.22, -0.04 * S);
    cabGroup.add(camLock);

    // Top deck edge LED strip (localized <= 10% emissive accent)
    const ledStrip = makeMesh(`cabinet_led_strip_${sideTag}`, ledStripGeo, matLed, false);
    ledStrip.position.set(-sx * (L.cabW * 0.36), L.topDeckY + 0.005 * S, 0);
    cabGroup.add(ledStrip);

    // Inner walkway infrared tailgating sensors (3 along Z)
    for (const [si, sz] of [[1, 0.42], [2, -0.08], [3, -0.44]]) {
      const sensor = makeMesh(`cabinet_ir_sensor_${sideTag}_${si}`, sensorGeo, matSensor);
      sensor.rotation.z = Math.PI * 0.5;
      sensor.position.set(-sx * (L.cabW * 0.5 + 0.002 * S), L.cabBodyCenterY - 0.06 * S, sz * S);
      cabGroup.add(sensor);
    }

    // Floor flange anchor bolts
    for (const [bi, bx, bz] of [[1, 0.09, 0.56], [2, -0.09, 0.56], [3, 0.09, -0.56], [4, -0.09, -0.56]]) {
      const bolt = makeMesh(`cabinet_anchor_bolt_${sideTag}_${bi}`, boltGeo, matTrim);
      bolt.position.set(bx * S, L.plateH + 0.006 * S, bz * S);
      cabGroup.add(bolt);
    }
  }
  kickGeo.dispose(); bodyGeo.dispose(); topCapGeo.dispose();
  endBezelGeo.dispose(); endBezelRearGeo.dispose(); ledStripGeo.dispose();
  boltGeo.dispose(); sensorGeo.dispose(); camLockGeo.dispose();

  // Right-cabinet (-X) ergonomic RFID Tap Reader deck + magnetic ticket slot hood (Hero Asymmetry)
  const rfidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.80, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.4));
  const rfidPad = markNamedPart(makeMesh('rfid_reader_pad', rfidPadGeo, matBase));
  rfidPad.position.set(-L.cabCenterX, L.topDeckY + 0.012 * S, L.cabD * 0.30);
  rfidPad.rotation.x = 0.14;
  animGroup.add(rfidPad);
  rfidPadGeo.dispose();

  mountSurfaceDecal('rfid_tap_decal', rfidPad, matRfidDecal, [L.cabW * 0.66, 0.19 * S], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ticketHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.11 * S, 0.068 * S, 0.044 * S, 0.014 * S, 0.022 * S, 0.005 * S, { face: '+z' }));
  const ticketHood = markNamedPart(makeMesh('ticket_slot_hood', ticketHoodGeo, matTrim));
  ticketHood.position.set(-L.cabCenterX, L.cabBodyCenterY - 0.10 * S, L.cabD * 0.5 + 0.016 * S);
  animGroup.add(ticketHood);
  ticketHoodGeo.dispose();

  // Bi-Parting Hinged Acrylic Barrier Flaps (door_l_pivot & door_r_pivot)
  const openRad = openAmount * (82 * Math.PI / 180);
  const spindleGeo = new THREE.CylinderGeometry(L.rSpindle, L.rSpindle, L.flapH + 0.06 * S, 12);
  const collarGeo = new THREE.CylinderGeometry(L.rSpindle * 1.65, L.rSpindle * 1.65, 0.032 * S, 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.flapH * 0.52, L.flapThick + 0.018 * S, 0.006 * S, 1, 2.4));

  const doorOffsets = {};
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const dirInward = -sx;
    const pivotName = `door_${sideTag}_pivot`;
    const limitsY = sideTag === 'l' ? [-85, 0] : [0, 85];
    const previewRotY = sideTag === 'l' ? -openRad : openRad;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hingeX, L.hingeY, L.hingeZ], {
      role: 'barrier_flap',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${sideTag}_open_offset`, { rot: [0, previewRotY, 0] });
    doorOffsets[sideTag] = doorOffset;

    // Spindle + top/bottom mounting bridges embedded into cabinet inner wall
    const spindle = makeMesh(`flap_spindle_${sideTag}`, spindleGeo, matTrim);
    doorOffset.add(spindle);

    for (const [cTag, cy] of [['top', L.flapH * 0.42], ['bot', -L.flapH * 0.42]]) {
      const collar = makeMesh(`flap_collar_${sideTag}_${cTag}`, collarGeo, matBase);
      collar.position.set(0, cy, 0);
      doorOffset.add(collar);

      makeStrutBetween(
        `flap_hinge_bridge_${sideTag}_${cTag}`,
        [sx * L.hingeX, L.hingeY + cy, L.hingeZ],
        [sx * (L.cabCenterX - L.cabW * 0.28), L.hingeY + cy, L.hingeZ],
        [0.014 * S, 0.014 * S],
        matBase,
        { embed: 0.016 * S, parent: animGroup }
      );
    }

    const clampMesh = makeMesh(`flap_clamp_${sideTag}`, clampGeo, matTrim);
    clampMesh.position.set(dirInward * 0.024 * S, 0, 0);
    doorOffset.add(clampMesh);

    // Sculpted trapezoidal acrylic wing
    const w0 = 0.018 * S;
    const w1 = L.flapW;
    const hHalf = L.flapH * 0.5;
    const wingPts = dirInward < 0
      ? [[-w0, hHalf], [-w1, hHalf * 0.78], [-w1, -hHalf * 0.86], [-w0, -hHalf]]
      : [[w0, hHalf], [w1, hHalf * 0.78], [w1, -hHalf * 0.86], [w0, -hHalf]];
    const wingGeo = makeBeveledExtrude(wingPts, L.flapThick, 0.005 * S, {
      axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    });
    const wingMesh = markNamedPart(makeMesh(`barrier_flap_glass_${sideTag}`, wingGeo, matGlass, false));
    doorOffset.add(wingMesh);
    wingGeo.dispose();

    // High-contrast vertical bumper trim along the leading edge of each flap
    const edgeTrimGeo = makeRoundedBox(0.014 * S, L.flapH * 0.74, L.flapThick + 0.008 * S, 0.004 * S, 1, 2.2);
    const edgeTrim = makeMesh(`flap_leading_trim_${sideTag}`, edgeTrimGeo, matLed, false);
    edgeTrim.position.set(dirInward * (L.flapW - 0.006 * S), -0.012 * S, 0);
    doorOffset.add(edgeTrim);
    edgeTrimGeo.dispose();
  }
  spindleGeo.dispose(); collarGeo.dispose(); clampGeo.dispose();

  // Structure Toggle: Overhead Transit Gantry Arch + Illuminated Lane Sign OR Compact Beacon Mast
  let archSignBox = null;
  if (hasOverheadArch) {
    const archZ = -0.24 * S;
    const archPts = [
      [-L.cabCenterX, L.topDeckY - 0.02 * S, archZ],
      [-L.cabCenterX, L.archTopY - 0.14 * S, archZ],
      [-L.cabCenterX * 0.84, L.archTopY, archZ],
      [0, L.archTopY + 0.02 * S, archZ],
      [L.cabCenterX * 0.84, L.archTopY, archZ],
      [L.cabCenterX, L.archTopY - 0.14 * S, archZ],
      [L.cabCenterX, L.topDeckY - 0.02 * S, archZ]
    ];
    const archGeo = makeTaperedTube(archPts, L.rPipe, 24, 10, { profile: 'round' });
    const archMesh = markNamedPart(makeMesh('overhead_gantry_arch', archGeo, matTrim));
    animGroup.add(archMesh);
    archGeo.dispose();

    const flangeGeo = new THREE.CylinderGeometry(L.rPipe * 1.9, L.rPipe * 2.1, 0.032 * S, 10);
    for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
      const flange = makeMesh(`arch_base_flange_${fTag}`, flangeGeo, matBase);
      flange.position.set(sx * L.cabCenterX, L.topDeckY + 0.012 * S, archZ);
      animGroup.add(flange);
    }
    flangeGeo.dispose();

    const signW = Math.min(L.laneW + 0.14 * S, 0.86 * S);
    const signH = 0.22 * S;
    const signD = 0.072 * S;
    const signY = L.archTopY - 0.15 * S;
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.014 * S, 2, smoothVal));
    archSignBox = markNamedPart(makeMesh('overhead_lane_sign_box', signBoxGeo, matBase));
    archSignBox.position.set(0, signY, archZ);
    animGroup.add(archSignBox);
    signBoxGeo.dispose();

    for (const [hTag, hx] of [['l', signW * 0.34], ['r', -signW * 0.34]]) {
      makeStrutBetween(
        `sign_hanger_${hTag}`,
        [hx, L.archTopY + 0.01 * S, archZ],
        [hx, signY + signH * 0.44, archZ],
        [0.010 * S, 0.010 * S],
        matTrim,
        { embed: 0.014 * S, parent: animGroup }
      );
    }

    const matLaneSignDecal = makeCanvasDecal('mat_lane_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0E1722';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = ledHex;
      ctx2d.fillRect(0, 0, w, 18);
      ctx2d.fillRect(0, h - 18, w, 18);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('LANE 01', w * 0.5, h * 0.54, w - 48);
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('EXPRESS TRANSIT', w * 0.5, h * 0.80, w - 48);
    }, {
      width: 512, height: 160, transparent: false, roughness: 0.18, metalness: 0.08,
      dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
      nightEmissive: ledHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    mountSurfaceDecal('lane_sign_front_decal', archSignBox, matLaneSignDecal, [signW * 0.88, signH * 0.78], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('lane_sign_rear_decal', archSignBox, matLaneSignDecal, [signW * 0.88, signH * 0.78], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  } else {
    // Low-profile asymmetric station status beacon post on the left cabinet
    const beaconZ = -0.36 * S;
    const postGeo = new THREE.CylinderGeometry(0.018 * S, 0.024 * S, 0.34 * S, 10);
    const postMesh = markNamedPart(makeMesh('status_beacon_post', postGeo, matTrim));
    postMesh.position.set(L.cabCenterX, L.topDeckY + 0.16 * S, beaconZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    const domeGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.075 * S, 12);
    const domeMesh = markNamedPart(makeMesh('status_beacon_lamp', domeGeo, matLed, false));
    domeMesh.position.set(L.cabCenterX, L.topDeckY + 0.35 * S, beaconZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capGeo = new THREE.CylinderGeometry(0.035 * S, 0.035 * S, 0.016 * S, 12);
    const capMesh = makeMesh('status_beacon_cap', capGeo, matBase);
    capMesh.position.set(L.cabCenterX, L.topDeckY + 0.394 * S, beaconZ);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // Standard sockets
  addSocket('interior_socket', animGroup, [0, L.plateH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.cabCenterX, L.topDeckY + 0.035 * S, L.cabD * 0.30], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.cabCenterX, L.topDeckY, 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical physics colliders (separate left/right cabinets + dynamic flaps + optional arch)
  addAutoCollider(cabMeshes.l, { name: 'col_cabinet_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(cabMeshes.r, { name: 'col_cabinet_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(doorOffsets.l, { name: 'col_flap_l', type: 'box', parentNode: doorOffsets.l, layer: 'mechanism' });
  addAutoCollider(doorOffsets.r, { name: 'col_flap_r', type: 'box', parentNode: doorOffsets.r, layer: 'mechanism' });
  if (archSignBox) {
    addAutoCollider(archSignBox, { name: 'col_overhead_sign', type: 'box', parentNode: animGroup, layer: 'architecture' });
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