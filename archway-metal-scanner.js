// Asset: archway_metal_scanner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Walk-through security archway metal detector with recessed coil bays, zone LEDs,
// overhead LCD telemetry header, articulated exit barrier gate, and asymmetric divesting tray.

export const meta = {
  id: 'archway_metal_scanner',
  name: 'Archway Metal Scanner',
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
  affordances: ['placeable_floor', 'walkthrough_trigger', 'security_scanner', 'customizable_colorway'],
  sceneTags: ['security', 'scanner', 'airport', 'checkpoint', 'trigger', 'detector', 'archway', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of walk-through threshold mat for scan beam VFX or trigger pickups',
    top_stack: 'Top center of overhead electronics header for stacking beacons or cameras',
    slot_1: 'Side security divesting bin tray for keys, phones, or small contraband props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airport_silver',
      options: ['airport_silver', 'tactical_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.94,
      max: 1.36,
      step: 0.06
    },
    hasSideTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    gateOpen: {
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
      label: 'Airport Silver Checkpoint',
      values: { colorway: 'airport_silver', accentColor: '', archWidth: 1.12, hasSideTray: true, gateOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tactical Portal',
      values: { colorway: 'tactical_slate', accentColor: '', archWidth: 0.94, hasSideTray: false, gateOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Hazard Checkpoint',
      values: { colorway: 'hazard_amber', accentColor: '', archWidth: 1.36, hasSideTray: true, gateOpen: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Alert Lockdown',
      values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', archWidth: 1.18, hasSideTray: true, gateOpen: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Gate Express Lane',
      values: { colorway: 'airport_silver', accentColor: '#00E5FF', archWidth: 1.24, hasSideTray: false, gateOpen: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'security_xray_conveyor',
    'handheld_metal_wand',
    'airport_stanchion_barrier',
    'security_tray_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airport_silver', 'tactical_slate', 'hazard_amber'], 'airport_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 0.94, 1.36, 1.12);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const gateOpen = clamp(options.gateOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasSideTray, gateOpen, nightMode, scale: scaleVal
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
    airport_silver: { body: '#CBD4DF', trim: '#3B4452', rubber: '#262B33', metal: '#B8C4D0', tray: '#2F6FD6', led: '#00E5FF', alert: '#FF3B6B' },
    tactical_slate: { body: '#495362', trim: '#252B35', rubber: '#1D2128', metal: '#8E9AA8', tray: '#525E6E', led: '#3FB950', alert: '#FF3B6B' },
    hazard_amber:   { body: '#D9A036', trim: '#343A44', rubber: '#23272F', metal: '#C4CDD6', tray: '#3D4654', led: '#FF9E2C', alert: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.airport_silver;
  const ledHex = resolveHex(accentColor, nightMode ? pal.alert : pal.led);

  const S = scaleVal;
  const totalW = archWidth * S;
  const pillarW = 0.16 * S;
  const pillarD = 0.68 * S;
  const pillarH = 2.02 * S;
  const footH = 0.056 * S;
  const floorMatH = 0.022 * S;
  const headerH = 0.27 * S;
  const headerW = totalW + 0.07 * S;
  const headerD = pillarD + 0.04 * S;
  const pillarX = totalW * 0.5 - pillarW * 0.5;
  const clearHalfW = pillarX - pillarW * 0.5;
  const pillarCenterY = footH + pillarH * 0.5 - 0.012 * S;
  const headerCenterY = footH + pillarH + headerH * 0.5 - 0.024 * S;
  const headerTopY = headerCenterY + headerH * 0.5;
  const gateY = 0.96 * S;
  const gateArmLen = clearHalfW * 1.84;
  const trayX = -(totalW * 0.5 + 0.195 * S);
  const trayY = 0.88 * S;
  const trayW = 0.34 * S;
  const trayD = 0.50 * S;
  const rBeacon = 0.056 * S;
  const rLens = 0.018 * S;

  const L = strictLayout({
    S, totalW, pillarW, pillarD, pillarH, footH, floorMatH,
    headerH, headerW, headerD, pillarX, clearHalfW,
    pillarCenterY, headerCenterY, headerTopY,
    gateY, gateArmLen, trayX, trayY, trayW, trayD,
    rBeacon, rLens,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
  });

  const matBody = makeMat('mat_scanner_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.08
  });
  const matRubber = makeMat('mat_scanner_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_scanner_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_scanner_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: '#A6E1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_scanner_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.34,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airport_silver;
    const activeLed = rHex(applied.accentColor, applied.nightMode ? p.alert : p.led);
    if (matByName.mat_scanner_body) matByName.mat_scanner_body.color.set(p.body);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
    if (matByName.mat_scanner_metal) matByName.mat_scanner_metal.color.set(p.metal);
    if (matByName.mat_scanner_tray) matByName.mat_scanner_tray.color.set(p.tray);
    if (matByName.mat_scanner_led) {
      matByName.mat_scanner_led.color.set(activeLed);
      setDayEmissive(matByName.mat_scanner_led, activeLed, 0.34);
      setNightEmissive(matByName.mat_scanner_led, activeLed, 1.55);
    }
  });

  // Floor threshold mat & non-slip tread strips
  const floorMatGeo = makeRoundedBox(L.clearHalfW * 2 + 0.04 * S, L.floorMatH, L.pillarD * 0.92, 0.008 * S, 1, 2.4);
  const floorMat = markNamedPart(makeMesh('scanner_floor_mat', floorMatGeo, matRubber));
  floorMat.position.set(0, L.floorMatH * 0.5, 0);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const treadGeo = makeRoundedBox(L.clearHalfW * 1.65, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.4);
  for (const [ti, tz] of [[-0.22, -0.22], [-0.08, -0.08], [0.08, 0.08], [0.22, 0.22]].entries()) {
    const tread = makeMesh(`scanner_floor_tread_${ti + 1}`, treadGeo, matTrim);
    tread.position.set(0, L.floorMatH + 0.004 * S, tz[0] * S);
    animGroup.add(tread);
  }
  treadGeo.dispose();

  const guideStripGeo = makeRoundedBox(0.032 * S, 0.007 * S, L.pillarD * 0.78, 0.003 * S, 1, 2.2);
  const guideStrip = makeMesh('scanner_walkway_guide_led', guideStripGeo, matLed, false);
  guideStrip.position.set(0, L.floorMatH + 0.005 * S, 0);
  animGroup.add(guideStrip);
  guideStripGeo.dispose();

  // Twin side detection pillars (left +X, right -X)
  const colPillarLNodes = [];
  const colPillarRNodes = [];
  const bootGeo = makeRoundedBox(L.pillarW + 0.048 * S, L.footH, L.pillarD + 0.056 * S, 0.016 * S, 2, 2.4, 0.94);
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.026 * S, 2, L.smooth));
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.16 * S, L.pillarD * 0.82, 0.004 * S, 1, 2.4));
  const ledFrameGeo = makeRoundedBox(0.042 * S, L.pillarH * 0.82, 0.022 * S, 0.006 * S, 1, 2.4);
  const ledSegGeo = makeRoundedBox(0.024 * S, 0.21 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const cellRingGeo = makeLatheProfile([[0, 0], [L.rLens * 1.35, 0], [L.rLens * 1.35, 0.014 * S], [L.rLens * 0.95, 0.018 * S], [0, 0.018 * S]], 10);
  const cellLensGeo = new THREE.SphereGeometry(L.rLens * 0.72, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const colArr = sx > 0 ? colPillarLNodes : colPillarRNodes;

    const boot = markNamedPart(makeMesh(`scanner_boot_${tag}`, bootGeo, matRubber));
    boot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(boot);
    colArr.push(boot);

    const pillar = markNamedPart(makeMesh(`scanner_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, L.pillarCenterY, 0);
    animGroup.add(pillar);
    colArr.push(pillar);

    // Outer recessed electromagnetic sensor bay (native +x / -x orientation)
    const bayGeo = makeRecessedPanel(0.032 * S, L.pillarH * 0.72, L.pillarD * 0.72, 0.042 * S, 0.020 * S, 0.008 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const bay = makeMesh(`scanner_coil_bay_${tag}`, bayGeo, matTrim);
    bay.position.set(px + sx * (L.pillarW * 0.5 + 0.004 * S), L.pillarCenterY, 0);
    animGroup.add(bay);
    bayGeo.dispose();

    // Inner steel kick plate
    const kick = makeMesh(`scanner_kick_plate_${tag}`, kickGeo, matMetal);
    kick.position.set(px - sx * (L.pillarW * 0.5 + 0.004 * S), L.footH + 0.095 * S, 0);
    animGroup.add(kick);

    // Inner passage infrared photocell sensors (knee & waist height)
    for (const [ci, cy] of [0.56, 1.18].entries()) {
      const ring = makeMesh(`scanner_photocell_ring_${tag}_${ci + 1}`, cellRingGeo, matTrim);
      ring.rotation.z = sx * Math.PI * 0.5;
      ring.position.set(px - sx * (L.pillarW * 0.5 - 0.002 * S), cy * S, 0.14 * S);
      animGroup.add(ring);

      const lens = makeMesh(`scanner_photocell_lens_${tag}_${ci + 1}`, cellLensGeo, matLed, false);
      lens.position.set(px - sx * (L.pillarW * 0.5 + 0.012 * S), cy * S, 0.14 * S);
      animGroup.add(lens);
    }

    // Front (+Z) and rear (-Z) vertical multi-zone LED pacing columns
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const frame = makeMesh(`scanner_led_frame_${tag}_${zTag}`, ledFrameGeo, matTrim);
      frame.position.set(px, L.pillarCenterY, sz * (L.pillarD * 0.5 + 0.004 * S));
      animGroup.add(frame);

      for (let zi = 0; zi < 6; zi++) {
        const segY = L.footH + 0.30 * S + zi * 0.275 * S;
        const seg = makeMesh(`scanner_zone_led_${tag}_${zTag}_${zi + 1}`, ledSegGeo, matLed, false);
        seg.position.set(px, segY, sz * (L.pillarD * 0.5 + 0.013 * S));
        animGroup.add(seg);
      }
    }
  }
  bootGeo.dispose();
  pillarGeo.dispose();
  kickGeo.dispose();
  ledFrameGeo.dispose();
  ledSegGeo.dispose();
  cellRingGeo.dispose();
  cellLensGeo.dispose();

  // Rear-left power conduit elbow for 360-degree industrial realism
  const conduitGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.05 * S], [0.022 * S, 0.065 * S], [0, 0.065 * S]], 10);
  const conduit = makeMesh('scanner_rear_conduit', conduitGeo, matMetal);
  conduit.rotation.x = -Math.PI * 0.5;
  conduit.position.set(L.pillarX, L.footH + 0.14 * S, -(L.pillarD * 0.5 - 0.006 * S));
  animGroup.add(conduit);
  conduitGeo.dispose();

  // Overhead electronics bridge header
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.030 * S, 2, L.smooth, 0.96));
  const headerMesh = markNamedPart(makeMesh('scanner_header_unit', headerGeo, matBody));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  // Corner reinforcement gusset brackets joining pillars to header
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, L.pillarD * 0.78, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`scanner_header_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matMetal);
    gusset.position.set(sx * (L.pillarX - L.pillarW * 0.44), L.headerCenterY - L.headerH * 0.52, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Front (+Z) recessed digital telemetry display bay + glass cover
  const dispW = Math.min(L.headerW * 0.64, 0.68 * S);
  const dispH = L.headerH * 0.66;
  const dispBayGeo = makeRecessedPanel(dispW, dispH, 0.036 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
  const dispBay = markNamedPart(makeMesh('scanner_front_display_bay', dispBayGeo, matTrim));
  dispBay.position.set(0, L.headerCenterY, L.headerD * 0.5 + 0.006 * S);
  animGroup.add(dispBay);
  dispBayGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_scanner_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3B52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = nightMode ? '#FF3B6B' : '#00E5FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(nightMode ? 'METAL ALERT' : 'PASS CLEAR', 28, h * 0.34, w * 0.62);

    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ZONE 01-06  CNT:0428', 28, h * 0.72, w * 0.62);

    for (let b = 0; b < 6; b++) {
      const barH = 22 + b * 14;
      ctx2d.fillStyle = (nightMode && b >= 4) ? '#FF3B6B' : '#3FB950';
      ctx2d.fillRect(w - 156 + b * 22, h - 32 - barH, 14, barH);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('scanner_front_lcd_screen', dispBay, matLcdDecal, [dispW - 0.062 * S, dispH - 0.056 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const lensGlassGeo = makeRoundedBox(dispW - 0.056 * S, dispH - 0.052 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const lensGlass = makeMesh('scanner_display_glass', lensGlassGeo, matGlass, false);
  lensGlass.position.set(0, L.headerCenterY, L.headerD * 0.5 + 0.022 * S);
  animGroup.add(lensGlass);
  lensGlassGeo.dispose();

  // Flanking front status indicator lamps on header
  const indGeo = makeRoundedBox(0.058 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ind = makeMesh(`scanner_header_indicator_${sx > 0 ? 'l' : 'r'}`, indGeo, matLed, false);
    ind.position.set(sx * (dispW * 0.5 + 0.075 * S), L.headerCenterY, L.headerD * 0.5 + 0.008 * S);
    animGroup.add(ind);
  }
  indGeo.dispose();

  // Rear (-Z) operator service panel & status decal
  const rearBayGeo = makeRecessedPanel(dispW * 0.72, dispH * 0.78, 0.028 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = makeMesh('scanner_rear_service_bay', rearBayGeo, matTrim);
  rearBay.position.set(0, L.headerCenterY, -(L.headerD * 0.5 + 0.004 * S));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_scanner_rear_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7A8C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-CTRL  CAL:OK', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('FREQ 14.2kHz  PWR ON', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, transparent: false, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('scanner_rear_status_decal', rearBay, matRearDecal, [dispW * 0.56, dispH * 0.56], {
    face: '-z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Top-down roof cooling vents & overhead 360-degree status beacon pod
  const ventGeo = makeRoundedBox(0.18 * S, 0.016 * S, L.headerD * 0.52, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const vent = makeMesh(`scanner_top_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sx * (L.headerW * 0.30), L.headerTopY + 0.004 * S, 0);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const beaconPedGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.42, 0], [L.rBeacon * 1.24, 0.032 * S], [L.rBeacon * 1.04, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const beaconPed = markNamedPart(makeMesh('scanner_beacon_pedestal', beaconPedGeo, matTrim));
  beaconPed.position.set(0, L.headerTopY - 0.008 * S, 0);
  animGroup.add(beaconPed);
  beaconPedGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.048 * S], [L.rBeacon * 0.76, 0.086 * S], [L.rBeacon * 0.32, 0.104 * S], [0, 0.108 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('scanner_alarm_beacon', beaconDomeGeo, matLed, false));
  beaconDome.position.set(0, L.headerTopY + 0.032 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const guardArcGeo = new THREE.TorusGeometry(L.rBeacon * 1.28, 0.010 * S, 8, 16, Math.PI);
  const guardArc = makeMesh('scanner_beacon_guard', guardArcGeo, matMetal);
  guardArc.position.set(0, L.headerTopY + 0.032 * S, 0);
  animGroup.add(guardArc);
  guardArcGeo.dispose();

  // Articulated exit security barrier gate (door_l_pivot on front-left pillar)
  const hingePos = [L.pillarX - L.pillarW * 0.5 + 0.014 * S, L.gateY, L.pillarD * 0.5 + 0.022 * S];
  const hingeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.15 * S, 0.068 * S, 0.014 * S, 1, 2.4));
  const hingeHousing = makeMesh('scanner_gate_hinge_housing', hingeHousingGeo, matMetal);
  hingeHousing.position.set(hingePos[0], hingePos[1], hingePos[2] - 0.016 * S);
  animGroup.add(hingeHousing);
  hingeHousingGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, hingePos, {
    role: 'barrier_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-92, 0] },
    defaultOpenRatio: gateOpen
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -gateOpen * 1.52, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateArmLen, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.4));
  const armMesh = markNamedPart(makeMesh('scanner_barrier_arm', armGeo, matBody));
  armMesh.position.set(-L.gateArmLen * 0.5, 0, 0);
  doorLOffset.add(armMesh);
  armGeo.dispose();

  const tipCapGeo = makeRoundedBox(0.036 * S, 0.078 * S, 0.038 * S, 0.010 * S, 1, 2.4);
  const tipCap = makeMesh('scanner_barrier_tip_led', tipCapGeo, matLed, false);
  tipCap.position.set(-L.gateArmLen - 0.008 * S, 0, 0);
  doorLOffset.add(tipCap);
  tipCapGeo.dispose();

  const matStripeDecal = makeCanvasDecal('mat_scanner_stripe', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D63B48';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 22, h);
      ctx2d.lineTo(sx + 48, 0);
      ctx2d.lineTo(sx + 26, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 64, transparent: false, roughness: 0.36, metalness: 0.06 });
  mountSurfaceDecal('scanner_barrier_stripe_front', armMesh, matStripeDecal, [L.gateArmLen * 0.78, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  // Asymmetric side divesting valet tray & handheld wand holster (structure knob)
  if (hasSideTray) {
    const trayGroup = makeGroup('scanner_side_tray_group');
    animGroup.add(trayGroup);

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.034 * S, L.trayD, 0.012 * S, 2, 2.4));
    const shelf = markNamedPart(makeMesh('scanner_valet_shelf', shelfGeo, matBody));
    shelf.position.set(L.trayX, L.trayY, 0);
    trayGroup.add(shelf);
    shelfGeo.dispose();

    // Twin steel diagonal support struts embedding into right pillar and shelf
    const pillarOuterX = -(L.totalW * 0.5 - 0.018 * S);
    for (const [si, sz] of [-0.17, 0.17].entries()) {
      makeStrutBetween(
        `scanner_tray_brace_${si + 1}`,
        [pillarOuterX, L.trayY - 0.24 * S, sz * S],
        [L.trayX - L.trayW * 0.22, L.trayY - 0.012 * S, sz * S],
        0.016 * S, matMetal, { embed: 0.020 * S, parent: trayGroup }
      );
    }

    // Hollow divesting bin resting on valet shelf
    const binH = 0.088 * S;
    const binGeo = makeRecessedPanel(L.trayW * 0.84, binH, L.trayD * 0.76, 0.024 * S, binH * 0.74, 0.010 * S, { upAxis: '+y' });
    const bin = markNamedPart(makeMesh('scanner_divesting_bin', binGeo, matTray));
    bin.position.set(L.trayX, L.trayY + 0.017 * S + binH * 0.5, -0.02 * S);
    trayGroup.add(bin);
    binGeo.dispose();

    // Handheld metal-detector wand docked in front-side holster ring
    const holsterX = L.trayX - L.trayW * 0.34;
    const holsterZ = L.trayD * 0.36;
    const holsterGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
    holsterGeo.rotateX(Math.PI * 0.5);
    const holster = makeMesh('scanner_wand_holster', holsterGeo, matMetal);
    holster.position.set(holsterX, L.trayY + 0.026 * S, holsterZ);
    trayGroup.add(holster);
    holsterGeo.dispose();

    const wandHandleGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.022 * S, 0.12 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const wandHandle = makeMesh('scanner_docked_wand_handle', wandHandleGeo, matTrim);
    wandHandle.position.set(holsterX, L.trayY + 0.018 * S, holsterZ);
    trayGroup.add(wandHandle);
    wandHandleGeo.dispose();

    const wandPaddleGeo = makeRoundedBox(0.056 * S, 0.19 * S, 0.020 * S, 0.008 * S, 1, 2.4);
    const wandPaddle = makeMesh('scanner_docked_wand_paddle', wandPaddleGeo, matRubber);
    wandPaddle.position.set(holsterX, L.trayY - 0.068 * S, holsterZ);
    trayGroup.add(wandPaddle);
    wandPaddleGeo.dispose();
  }

  // Standard sockets & walk-through-safe analytical colliders
  addSocket('interior_socket', animGroup, [0, L.floorMatH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY + 0.13 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    hasSideTray ? [L.trayX, L.trayY + 0.042 * S, -0.02 * S] : [-L.pillarX, L.headerTopY, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(colPillarLNodes, { name: 'col_scanner_pillar_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(colPillarRNodes, { name: 'col_scanner_pillar_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(headerMesh, { name: 'col_scanner_header', type: 'box', parentNode: animGroup, layer: 'prop' });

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