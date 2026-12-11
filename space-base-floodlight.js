// Asset: space_base_floodlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (articulated yaw/pitch floodlight yoke)

export const meta = {
  id: 'space_base_floodlight',
  name: 'Space Base Floodlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'aimable_head', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'base', 'floodlight', 'lamp', 'industrial', 'outpost', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_emit_front: 'Front floodlight emitter origin along +Z beam direction for spotlight or VFX cone attachment',
    power_port: 'Rear umbilical power coupling port on the battery pedestal',
    top_beacon: 'Top mounting point above floodlight array for warning beacon or telemetry antenna'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lunar_white',
      options: ['lunar_white', 'mars_hazard', 'orbital_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.70,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    lampHeadCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarWing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltDeg: {
      type: 'number',
      group: 'state',
      default: 12,
      min: -15,
      max: 40,
      step: 5
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Lunar Outpost Twin Floodlight',
      values: { colorway: 'lunar_white', accentColor: '', mastHeight: 2.70, lampHeadCount: 2, hasSolarWing: true, tiltDeg: 12, nightMode: false }
    },
    compact_min: {
      label: 'Compact Orbital Worklamp',
      values: { colorway: 'orbital_slate', accentColor: '', mastHeight: 2.20, lampHeadCount: 1, hasSolarWing: false, tiltDeg: 5, nightMode: false }
    },
    grand_max: {
      label: 'Mars Landing Pad Triple Tower',
      values: { colorway: 'mars_hazard', accentColor: '', mastHeight: 3.60, lampHeadCount: 3, hasSolarWing: true, tiltDeg: 18, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Active Array',
      values: { colorway: 'lunar_white', accentColor: '#00E5FF', mastHeight: 2.80, lampHeadCount: 2, hasSolarWing: true, tiltDeg: 20, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Industrial Flood Rig',
      values: { colorway: 'mars_hazard', accentColor: '#FF9E2C', mastHeight: 3.10, lampHeadCount: 3, hasSolarWing: false, tiltDeg: -5, nightMode: false }
    }
  },
  relatedAssets: [
    'space_base_power_cell',
    'lunar_comm_relay_mast',
    'airlock_hazard_beacon',
    'eva_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lunar_white', 'mars_hazard', 'orbital_slate'], 'lunar_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.20, 3.60, 2.70);
  const lampHeadCount = clampInt(options.lampHeadCount, 1, 3, 2);
  const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
  const tiltDeg = clamp(options.tiltDeg, -15, 40, 12);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, lampHeadCount, hasSolarWing, tiltDeg, nightMode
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
    lunar_white:   { body: '#D9E1EA', trim: '#38404B', metal: '#98A6B8', accent: '#E68A2E', core: '#E6F9FF', beacon: '#FF9E2C' },
    mars_hazard:   { body: '#D9922B', trim: '#2E343D', metal: '#8894A4', accent: '#C93B4B', core: '#FFF3D6', beacon: '#FF4D3B' },
    orbital_slate: { body: '#5A6778', trim: '#2B313B', metal: '#B2C0CF', accent: '#2F6FD6', core: '#D4F5FF', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.lunar_white;
  const coreHex = resolveHex(accentColor, pal.core);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const footH = 0.055;
  const hubY = 0.14;
  const pedestalW = 0.62;
  const pedestalH = 0.52;
  const pedestalD = 0.58;
  const pedestalBaseY = hubY;
  const pedestalTopY = pedestalBaseY + pedestalH;
  const outriggerReach = 0.68;

  const mastBaseY = pedestalTopY - 0.03;
  const mastCrownY = mastHeight - 0.36;
  const mastSpan = mastCrownY - mastBaseY;
  const mastMidY = mastBaseY + mastSpan * 0.56;
  const rMastBase = 0.082;
  const rMastUpper = 0.056;

  const podW = lampHeadCount === 1 ? 0.56 : 0.38;
  const podH = 0.30;
  const podD = 0.20;
  const podGap = 0.045;
  const arrayW = lampHeadCount * podW + (lampHeadCount - 1) * podGap;
  const yokeW = arrayW + 0.16;
  const yokeArmH = 0.25;
  const yokeBaseY = mastCrownY + 0.02;
  const trunnionY = yokeBaseY + yokeArmH;
  const tiltRad = (tiltDeg * Math.PI) / 180;

  const rBolt = 0.015;
  const rCable = 0.018;
  const rCage = 0.010;
  const rKnob = 0.042;
  const rBeacon = 0.044;

  const L = strictLayout({
    footH, hubY, pedestalW, pedestalH, pedestalD, pedestalBaseY, pedestalTopY, outriggerReach,
    mastBaseY, mastCrownY, mastSpan, mastMidY, rMastBase, rMastUpper,
    podW, podH, podD, podGap, arrayW, yokeW, yokeArmH, yokeBaseY, trunnionY, tiltRad,
    rBolt, rCable, rCage, rKnob, rBeacon,
    lampHeadCount, hasSolarWing
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const weatheringMode = roleProfile.weatheringPreset || 'subtle';

  const matBody = makeMat('mat_flood_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.32,
    weathering: weatheringMode
  });
  const matTrim = makeMat('mat_flood_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.26,
    weathering: weatheringMode
  });
  const matMetal = makeMat('mat_flood_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.22,
    weathering: weatheringMode
  });
  const matAccent = makeMat('mat_flood_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.12,
    weathering: weatheringMode
  });
  const matGlass = makeMat('mat_flood_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_flood_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_flood_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
    const cHex = rHex(applied.accentColor, p.core);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_flood_body) matByName.mat_flood_body.color.set(p.body);
    if (matByName.mat_flood_trim) matByName.mat_flood_trim.color.set(p.trim);
    if (matByName.mat_flood_metal) matByName.mat_flood_metal.color.set(p.metal);
    if (matByName.mat_flood_accent) matByName.mat_flood_accent.color.set(p.accent);
    if (matByName.mat_flood_core) {
      matByName.mat_flood_core.color.set(cHex);
      setDayEmissive(matByName.mat_flood_core, cHex, 0.22);
      setNightEmissive(matByName.mat_flood_core, cHex, 1.65);
    }
    if (matByName.mat_flood_beacon) {
      matByName.mat_flood_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_flood_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_flood_beacon, bHex, 1.45);
    }
  });

  const baseTowerGroup = makeGroup('floodlight_base_tower');
  animGroup.add(baseTowerGroup);

  // 1. Outrigger Stabilizer Base (grounded cleanly at y = 0)
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.04],
    [0.24, 0.04],
    [0.28, 0.075],
    [0.28, L.hubY + 0.02],
    [0.22, L.hubY + 0.04],
    [0, L.hubY + 0.04]
  ], lodSeg(12, 8)));
  const hubMesh = markNamedPart(makeMesh('stabilizer_hub', hubGeo, matTrim));
  baseTowerGroup.add(hubMesh);
  hubGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, L.footH, 0.20, 0.016, 2, smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.022, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const fx = Math.cos(ang) * L.outriggerReach;
    const fz = Math.sin(ang) * L.outriggerReach;
    const pad = makeMesh(`outrigger_pad_${i + 1}`, padGeo, matTrim);
    pad.position.set(fx, L.footH * 0.5, fz);
    pad.rotation.y = -ang;
    baseTowerGroup.add(pad);

    const bolt = makeMesh(`outrigger_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(fx, L.footH + 0.008, fz);
    baseTowerGroup.add(bolt);

    const innerX = Math.cos(ang) * 0.22;
    const innerZ = Math.sin(ang) * 0.22;
    makeStrutBetween(
      `outrigger_arm_${i + 1}`,
      [innerX, L.hubY - 0.01, innerZ],
      [fx * 0.92, L.footH * 0.65, fz * 0.92],
      [0.040, 0.030],
      matMetal,
      { embed: 0.025, radialSeg: 8, parent: baseTowerGroup }
    );
    makeStrutBetween(
      `outrigger_brace_${i + 1}`,
      [innerX * 1.05, L.pedestalBaseY + 0.22, innerZ * 1.05],
      [fx * 0.78, L.footH + 0.02, fz * 0.78],
      [0.022, 0.018],
      matAccent,
      { embed: 0.022, radialSeg: 8, parent: baseTowerGroup }
    );
  }
  padGeo.dispose();
  boltGeo.dispose();

  // 2. Battery Power Pedestal & Recessed Side Bays
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.032, 2, smooth, 0.93));
  const pedMesh = markNamedPart(makeMesh('power_pedestal', pedGeo, matBody));
  pedMesh.position.set(0, L.pedestalBaseY + L.pedestalH * 0.5, 0);
  baseTowerGroup.add(pedMesh);
  pedGeo.dispose();

  const pedSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.03, 0.075, L.pedestalD + 0.03, 0.016, 2, smooth));
  const pedSkirt = makeMesh('pedestal_skirt', pedSkirtGeo, matTrim);
  pedSkirt.position.set(0, L.pedestalBaseY + 0.042, 0);
  baseTowerGroup.add(pedSkirt);
  pedSkirtGeo.dispose();

  const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 0.90, 0.055, L.pedestalD * 0.90, 0.016, 2, smooth));
  const pedCap = makeMesh('pedestal_top_deck', pedCapGeo, matTrim);
  pedCap.position.set(0, L.pedestalTopY + 0.012, 0);
  baseTowerGroup.add(pedCap);
  pedCapGeo.dispose();

  // Recessed side battery bays (+X and -X)
  const bayGeoL = makeRecessedPanel(0.05, 0.26, 0.34, 0.032, 0.026, 0.010, { upAxis: '+x' });
  const bayGeoR = makeRecessedPanel(0.05, 0.26, 0.34, 0.032, 0.026, 0.010, { upAxis: '-x' });
  const bayL = makeMesh('battery_bay_l', bayGeoL, matTrim);
  bayL.position.set(L.pedestalW * 0.485, L.pedestalBaseY + L.pedestalH * 0.52, 0);
  baseTowerGroup.add(bayL);
  const bayR = makeMesh('battery_bay_r', bayGeoR, matTrim);
  bayR.position.set(-L.pedestalW * 0.485, L.pedestalBaseY + L.pedestalH * 0.52, 0);
  baseTowerGroup.add(bayR);
  bayGeoL.dispose();
  bayGeoR.dispose();

  // Side battery cells + grab handles
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.16, 0.11, 0.008, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-0.075, 0.075]) {
      const cell = makeMesh(`battery_cell_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cellGeo, matAccent);
      cell.position.set(sx * (L.pedestalW * 0.485 + 0.004), L.pedestalBaseY + L.pedestalH * 0.52, sz);
      baseTowerGroup.add(cell);
    }
    const handlePts = [
      [sx * (L.pedestalW * 0.48), L.pedestalBaseY + L.pedestalH * 0.78, -0.11],
      [sx * (L.pedestalW * 0.56), L.pedestalBaseY + L.pedestalH * 0.78, -0.09],
      [sx * (L.pedestalW * 0.56), L.pedestalBaseY + L.pedestalH * 0.78, 0.09],
      [sx * (L.pedestalW * 0.48), L.pedestalBaseY + L.pedestalH * 0.78, 0.11]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013, 12, 8);
    const handle = makeMesh(`pedestal_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
    baseTowerGroup.add(handle);
    handleGeo.dispose();
  }
  cellGeo.dispose();

  // Front control console panel & telemetry screen decal
  const consoleGeo = makeRecessedPanel(0.32, 0.22, 0.055, 0.026, 0.024, 0.010, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.pedestalBaseY + L.pedestalH * 0.56, L.pedestalD * 0.485);
  baseTowerGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_flood_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#33A8FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PAD-04 FLOOD', 18, 38, w - 36);
    ctx2d.fillStyle = '#3FB950';
    for (let b = 0; b < 6; b++) {
      ctx2d.fillRect(18 + b * 24, 56, 18, 28);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(18 + 6 * 24, 56, 48, 28);
    ctx2d.fillStyle = '#C9D6E5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('PWR 98%  OK', 18, 110, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.20, metalness: 0.08,
    transparent: false,
    emissive: '#33C6FF', emissiveIntensity: nightMode ? 0.85 : 0.28,
    dayEmissive: '#33C6FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#33C6FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('console_screen_decal', consoleMesh, matConsoleDecal, [0.24, 0.14], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020,
    surfaceOffset: 0.004,
    parent: baseTowerGroup
  });

  // Front emergency stop button + status LED strip
  const eStopBase = makeMesh('estop_bezel', new THREE.CylinderGeometry(0.026, 0.030, 0.016, 8), matAccent);
  eStopBase.rotation.x = Math.PI * 0.5;
  eStopBase.position.set(0.19, L.pedestalBaseY + L.pedestalH * 0.62, L.pedestalD * 0.495);
  baseTowerGroup.add(eStopBase);

  const statusStripGeo = makeRoundedBox(0.24, 0.020, 0.016, 0.005, 1, 2.2);
  const statusStrip = makeMesh('status_led_strip', statusStripGeo, matBeacon, false);
  statusStrip.position.set(0, L.pedestalBaseY + L.pedestalH * 0.83, L.pedestalD * 0.485);
  baseTowerGroup.add(statusStrip);
  statusStripGeo.dispose();

  // Hazard stripe decal on front and rear lower skirts
  const matHazardDecal = makeCanvasDecal('mat_flood_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#20242B';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 48, roughness: 0.52, metalness: 0.04, transparent: false });
  mountSurfaceDecal('hazard_stripe_front', pedSkirt, matHazardDecal, [L.pedestalW * 0.78, 0.048], {
    face: '+z', surfaceOffset: 0.0045, parent: baseTowerGroup
  });
  mountSurfaceDecal('hazard_stripe_rear', pedSkirt, matHazardDecal, [L.pedestalW * 0.78, 0.048], {
    face: '-z', surfaceOffset: 0.0045, parent: baseTowerGroup
  });

  // Rear umbilical power port + junction block
  const rearPortGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.062, 0], [0.062, 0.045], [0.046, 0.055], [0.046, 0.085], [0, 0.085]
  ], 10));
  const rearPort = markNamedPart(makeMesh('rear_power_port', rearPortGeo, matMetal));
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(0, L.pedestalBaseY + L.pedestalH * 0.44, -L.pedestalD * 0.47);
  baseTowerGroup.add(rearPort);
  rearPortGeo.dispose();

  // 3. Telescoping Mast Column + Collars + Coiled Umbilical Power Cable
  const mastBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastBase * 1.48, 0],
    [L.rMastBase * 1.48, 0.06],
    [L.rMastBase * 1.16, 0.11],
    [L.rMastBase, 0.15],
    [L.rMastBase, L.mastSpan * 0.54],
    [L.rMastBase * 1.24, L.mastSpan * 0.54 + 0.02],
    [L.rMastBase * 1.24, L.mastSpan * 0.54 + 0.08],
    [L.rMastUpper * 1.08, L.mastSpan * 0.54 + 0.10],
    [0, L.mastSpan * 0.54 + 0.10]
  ], lodSeg(14, 10)));
  const mastLower = markNamedPart(makeMesh('mast_lower_stage', mastBaseGeo, matBody));
  mastLower.position.set(0, L.mastBaseY, 0);
  baseTowerGroup.add(mastLower);
  mastBaseGeo.dispose();

  const mastUpperLen = L.mastCrownY - L.mastMidY + 0.10;
  const mastUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMastUpper, 0],
    [L.rMastUpper, mastUpperLen - 0.08],
    [L.rMastUpper * 1.38, mastUpperLen - 0.06],
    [L.rMastUpper * 1.38, mastUpperLen],
    [0, mastUpperLen]
  ], lodSeg(14, 10)));
  const mastUpper = markNamedPart(makeMesh('mast_upper_stage', mastUpperGeo, matMetal));
  mastUpper.position.set(0, L.mastMidY - 0.06, 0);
  baseTowerGroup.add(mastUpper);
  mastUpperGeo.dispose();

  // Mast clamp collar + side stiffening fins
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMastBase * 2.65, 0.09, L.rMastBase * 2.65, 0.018, 2, smooth));
  const mastCollar = makeMesh('mast_lock_collar', collarGeo, matAccent);
  mastCollar.position.set(0, L.mastMidY + 0.01, 0);
  baseTowerGroup.add(mastCollar);
  collarGeo.dispose();

  const ribPts = [[-0.03, 0], [0.04, 0], [0.025, L.mastSpan * 0.44], [-0.03, L.mastSpan * 0.44]];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.026, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`mast_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
    rib.position.set(sx * (L.rMastBase + 0.014), L.mastBaseY + 0.14, 0);
    if (sx < 0) rib.rotation.y = Math.PI;
    baseTowerGroup.add(rib);
  }
  ribGeo.dispose();

  // Rear coiled power umbilical running from pedestal top to mast crown
  const cablePts = [];
  const coilSteps = 22;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const cy = L.pedestalTopY - 0.01 + t * (L.mastCrownY - L.pedestalTopY - 0.04);
    const waveX = Math.sin(t * Math.PI * 5.0) * 0.036;
    const cz = -L.rMastBase - 0.038 - Math.sin(t * Math.PI) * 0.026;
    cablePts.push([waveX, cy, cz]);
  }
  const cableGeo = makeTaperedTube(cablePts, L.rCable, lodSeg(26, 16), 7);
  const powerCable = markNamedPart(makeMesh('mast_power_cable', cableGeo, matTrim));
  baseTowerGroup.add(powerCable);
  cableGeo.dispose();

  // 4. Optional Asymmetric Auxiliary Solar Collector Wing (+X side of mid-mast)
  if (hasSolarWing) {
    const solarGroup = makeGroup('solar_wing_assembly');
    solarGroup.position.set(L.rMastBase + 0.02, L.mastMidY + 0.14, -0.02);
    baseTowerGroup.add(solarGroup);

    const mountArm = makeMesh('solar_mount_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.065, 0.075, 0.012, 1, 2.4)), matMetal);
    mountArm.position.set(0.06, 0, 0);
    solarGroup.add(mountArm);

    const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.42, 0.034, 0.010, 2, smooth));
    const panelFrame = markNamedPart(makeMesh('solar_panel_frame', panelFrameGeo, matTrim));
    panelFrame.position.set(0.38, 0.06, 0.02);
    panelFrame.rotation.set(-0.34, 0.12, 0.08);
    solarGroup.add(panelFrame);
    panelFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_flood_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#79B8FF';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 0; c <= cols; c++) {
        const x = (c / cols) * w;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x, h);
        ctx2d.stroke();
      }
      for (let r = 0; r <= rows; r++) {
        const y = (r / rows) * h;
        ctx2d.beginPath();
        ctx2d.moveTo(0, y);
        ctx2d.lineTo(w, y);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = 'rgba(130, 200, 255, 0.16)';
      ctx2d.fillRect(10, 10, w - 20, h * 0.32);
    }, { width: 256, height: 192, roughness: 0.18, metalness: 0.35, transparent: false });
    mountSurfaceDecal('solar_cells_decal', panelFrame, matSolarDecal, [0.50, 0.36], {
      face: '+z', surfaceOffset: 0.004, parent: solarGroup
    });

    makeStrutBetween(
      'solar_brace_strut',
      [-0.01, -0.22, 0],
      [0.28, -0.02, 0.01],
      [0.015, 0.012],
      matMetal,
      { embed: 0.02, radialSeg: 6, parent: solarGroup }
    );
  }

  // 5. Articulated Pan/Tilt Yoke & Modular Floodlight Pod Array
  const yokeYawPivot = markNamedPart(mountPivotAtLocal('yoke_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW + 0.06, 0.068, 0.11, 0.016, 2, smooth));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matTrim));
  yokeBar.position.set(0, 0.032, 0);
  yokeYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.yokeArmH + 0.04, 0.095, 0.014, 2, smooth));
  const knobGeo = new THREE.CylinderGeometry(L.rKnob, L.rKnob * 0.92, 0.036, 8);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`yoke_arm_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matMetal);
    arm.position.set(sx * (L.yokeW * 0.5), L.yokeArmH * 0.5 + 0.02, 0);
    yokeYawPivot.add(arm);

    const knob = makeMesh(`yoke_lock_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matAccent);
    knob.rotation.z = Math.PI * 0.5;
    knob.position.set(sx * (L.yokeW * 0.5 + 0.042), L.yokeArmH, 0);
    yokeYawPivot.add(knob);
  }
  yokeArmGeo.dispose();
  knobGeo.dispose();

  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', yokeYawPivot, [0, L.yokeArmH, 0], {
    role: 'lamp_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 55] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Horizontal carrier spine linking all lamp pods to yoke trunnions
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW - 0.02, 0.068, 0.072, 0.014, 1, 2.4));
  const carrierSpine = makeMesh('lamp_carrier_spine', spineGeo, matMetal);
  carrierSpine.position.set(0, 0, -L.podD * 0.25);
  lampHeadOffset.add(carrierSpine);
  spineGeo.dispose();

  // Build 1..3 Floodlight Pods
  const podHousingGeo = makeRecessedPanel(L.podW, L.podH, L.podD, 0.034, 0.075, 0.016, { upAxis: '+z' });
  const emitterGeo = makeRoundedBox(L.podW - 0.095, L.podH - 0.095, 0.024, 0.008, 1, 2.2);
  const lensGeo = makeRoundedBox(L.podW - 0.076, L.podH - 0.076, 0.012, 0.006, 1, 2.2);
  const visorTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.022, 0.024, 0.14, 0.008, 1, 2.4));
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, L.podH * 0.78, 0.055, 0.005, 1, 2.2));
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.44, L.podH * 0.44, 0.068, 0.012, 1, 2.4));

  for (let p = 0; p < lampHeadCount; p++) {
    const px = (p - (lampHeadCount - 1) * 0.5) * (L.podW + L.podGap);
    const podGroup = makeGroup(`flood_pod_${p + 1}`);
    podGroup.position.set(px, 0, 0.02);
    lampHeadOffset.add(podGroup);

    const housing = markNamedPart(makeMesh(`lamp_housing_${p + 1}`, podHousingGeo, matBody));
    podGroup.add(housing);

    const emitter = makeMesh(`lamp_emitter_${p + 1}`, emitterGeo, matCore, false);
    emitter.position.set(0, 0, L.podD * 0.5 - 0.056);
    podGroup.add(emitter);

    const lens = makeMesh(`lamp_lens_${p + 1}`, lensGeo, matGlass, false);
    lens.position.set(0, 0, L.podD * 0.5 - 0.016);
    podGroup.add(lens);

    const visor = makeMesh(`lamp_visor_${p + 1}`, visorTopGeo, matTrim);
    visor.position.set(0, L.podH * 0.5 + 0.006, L.podD * 0.5 + 0.036);
    visor.rotation.x = 0.22;
    podGroup.add(visor);

    // Rear heatsink fins + ballast box (back_34 & top_down detail)
    const rearBox = makeMesh(`lamp_ballast_${p + 1}`, rearBoxGeo, matTrim);
    rearBox.position.set(0, -0.01, -L.podD * 0.5 - 0.024);
    podGroup.add(rearBox);

    for (let f = -2; f <= 2; f++) {
      const fin = makeMesh(`lamp_fin_${p + 1}_${f + 3}`, finGeo, matMetal);
      fin.position.set(f * (L.podW * 0.17), 0, -L.podD * 0.5 - 0.022);
      podGroup.add(fin);
    }

    // Protective front tubular bumper bars
    const halfBarW = L.podW * 0.44;
    const halfBarH = L.podH * 0.34;
    const barZ = L.podD * 0.5 + 0.024;
    makeStrutBetween(`cage_top_${p + 1}`, [-halfBarW, halfBarH, barZ], [halfBarW, halfBarH, barZ], L.rCage, matMetal, { embed: 0.010, radialSeg: 6, parent: podGroup });
    makeStrutBetween(`cage_bot_${p + 1}`, [-halfBarW, -halfBarH, barZ], [halfBarW, -halfBarH, barZ], L.rCage, matMetal, { embed: 0.010, radialSeg: 6, parent: podGroup });
    for (const sx of [-1, 1]) {
      makeStrutBetween(`cage_side_${p + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * halfBarW, -halfBarH, barZ], [sx * halfBarW, halfBarH, barZ], L.rCage, matMetal, { embed: 0.010, radialSeg: 6, parent: podGroup });
      makeStrutBetween(`cage_tie_${p + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * halfBarW, 0, barZ], [sx * halfBarW, 0, L.podD * 0.5 - 0.02], L.rCage * 0.9, matMetal, { embed: 0.012, radialSeg: 6, parent: podGroup });
    }
  }
  podHousingGeo.dispose();
  emitterGeo.dispose();
  lensGeo.dispose();
  visorTopGeo.dispose();
  finGeo.dispose();
  rearBoxGeo.dispose();

  // Top Warning Beacon mounted cleanly on central pod / bridge
  const beaconPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068, 0], [0.068, 0.026], [0.052, 0.044], [0, 0.044]
  ], 10));
  const beaconPlinth = markNamedPart(makeMesh('top_beacon_base', beaconPlinthGeo, matTrim));
  beaconPlinth.position.set(0, L.podH * 0.5 + 0.008, -0.02);
  lampHeadOffset.add(beaconPlinth);
  beaconPlinthGeo.dispose();

  const beaconDome = makeMesh('top_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
  beaconDome.scale.set(1.0, 1.25, 1.0);
  beaconDome.position.set(0, L.podH * 0.5 + 0.068, -0.02);
  lampHeadOffset.add(beaconDome);

  // Sockets & Analytical Colliders
  addSocket('light_emit_front', lampHeadOffset, [0, 0, L.podD * 0.5 + 0.045], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });
  addSocket('power_port', animGroup, [0, L.pedestalBaseY + L.pedestalH * 0.44, -L.pedestalD * 0.5 - 0.055], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_beacon', lampHeadOffset, [0, L.podH * 0.5 + 0.13, -0.02], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseTowerGroup, {
    name: 'col_floodlight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lampHeadOffset, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: lampHeadOffset,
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