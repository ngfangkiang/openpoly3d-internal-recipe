// Asset: timed_gate_door | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'timed_gate_door',
  name: 'Timed Gate Door',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'timed_trigger', 'customizable_colorway'],
  sceneTags: ['gameplay', 'trigger', 'gate', 'door', 'timed', 'puzzle', 'dungeon', 'mechanism'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the overhead countdown housing for beacons or status VFX',
    interior_socket: 'Center threshold of the gate passage for trigger zones or floor VFX',
    slot_1: 'Side relay bracket on the left pier for auxiliary switches or indicator nodes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_iron',
      options: ['arcane_iron', 'temple_bronze', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.50,
      max: 2.40,
      step: 0.10
    },
    hasSidePylons: {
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
      label: 'Arcane Iron Timed Gate',
      values: { colorway: 'arcane_iron', accentColor: '', gateWidth: 1.90, hasSidePylons: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Industrial Airlock Gate',
      values: { colorway: 'hazard_industrial', accentColor: '', gateWidth: 1.50, hasSidePylons: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Temple Bronze Portal',
      values: { colorway: 'temple_bronze', accentColor: '', gateWidth: 2.40, hasSidePylons: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Countdown Night Gate',
      values: { colorway: 'arcane_iron', accentColor: '#00E5FF', gateWidth: 2.00, hasSidePylons: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unflanked Temple Gate',
      values: { colorway: 'temple_bronze', accentColor: '#FF9E2C', gateWidth: 2.10, hasSidePylons: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'wall_lever_switch',
    'timed_hourglass_pedestal',
    'laser_tripwire_emitter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_iron', 'temple_bronze', 'hazard_industrial'], 'arcane_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 1.50, 2.40, 1.90);
  const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gateWidth, hasSidePylons, openAmount, nightMode, scale: scaleVal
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
    arcane_iron:       { stone: '#6B7380', iron: '#38404B', trim: '#D4A24C', panel: '#4B5563', glow: '#00E5FF' },
    temple_bronze:     { stone: '#96846B', iron: '#524334', trim: '#E0B04B', panel: '#6A5642', glow: '#FF9E2C' },
    hazard_industrial: { stone: '#737B84', iron: '#2F3640', trim: '#E6A82E', panel: '#46505C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = gateWidth * S;
  const pillarW = 0.28 * S;
  const pillarD = 0.36 * S;
  const openW = totalW - pillarW * 2;
  const openH = 2.02 * S;
  const plinthH = 0.11 * S;
  const sillH = 0.044 * S;
  const capH = 0.095 * S;
  const pillarH = openH - capH;
  const pillarX = openW * 0.5 + pillarW * 0.5;
  const lintelW = totalW + 0.18 * S;
  const lintelH = 0.36 * S;
  const lintelD = pillarD + 0.06 * S;
  const lintelY = plinthH + openH + lintelH * 0.5;
  const corniceH = 0.068 * S;
  const corniceY = plinthH + openH + lintelH + corniceH * 0.5;
  const rClock = 0.22 * S;
  const clockDepth = 0.14 * S;
  const clockCenterY = corniceY + corniceH * 0.5 + rClock * 0.86;
  const clockFaceZ = clockDepth * 0.5 + 0.012 * S;
  const timerTopY = clockCenterY + rClock + 0.065 * S;
  const doorThick = 0.072 * S;
  const leafW = openW * 0.5 - 0.008 * S;
  const leafH = openH - 0.048 * S;
  const doorCenterY = plinthH + sillH * 0.5 + leafH * 0.5;
  const doorHingeZ = pillarD * 0.5 - 0.055 * S;
  const pylonX = totalW * 0.5 + 0.26 * S;
  const pylonH = 1.48 * S;
  const rHinge = 0.022 * S;
  const rRivet = 0.013 * S;
  const rGear = 0.115 * S;

  const L = strictLayout({
    S, totalW, pillarW, pillarD, openW, openH, plinthH, sillH, capH, pillarH,
    pillarX, lintelW, lintelH, lintelD, lintelY, corniceH, corniceY,
    rClock, clockDepth, clockCenterY, clockFaceZ, timerTopY,
    doorThick, leafW, leafH, doorCenterY, doorHingeZ,
    pylonX, pylonH, rHinge, rRivet, rGear, hasSidePylons
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_gate_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPanel = makeMat('mat_gate_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.56, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines'
  });
  const matGlow = makeMat('mat_gate_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_panel) matByName.mat_gate_panel.color.set(p.panel);
    if (matByName.mat_gate_emissive) {
      matByName.mat_gate_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_gate_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_gate_emissive, gHex, 1.55);
    }
  });

  // Threshold sill and stepped pier plinths
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openW + 0.06 * S, L.sillH, L.pillarD * 0.72, 0.012 * S, 2, smooth, 0.92));
  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', sillGeo, matIron));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const sillLedGeo = makeRoundedBox(L.openW * 0.24, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.4);
  for (const [idx, sx] of [-1, 0, 1].entries()) {
    const strip = makeMesh(`threshold_strip_${idx + 1}`, sillLedGeo, matGlow, false);
    strip.position.set(sx * L.openW * 0.30, L.sillH + 0.003 * S, 0);
    animGroup.add(strip);
  }
  sillLedGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, L.plinthH, L.pillarD + 0.08 * S, 0.018 * S, 2, smooth, 0.92));
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, 2, smooth, 0.97));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.065 * S, L.capH, L.pillarD + 0.065 * S, 0.016 * S, 2, smooth, 1.06));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.pillarH * 0.78, 0.032 * S, 0.008 * S, 1, 2.6));
  const conduitGeo = makeRoundedBox(0.034 * S, L.pillarH * 0.68, 0.018 * S, 0.006 * S, 1, 2.4);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.032 * S, 0.048 * S, L.pillarD + 0.032 * S, 0.010 * S, 1, 2.6));

  let pierL = null;
  let pierR = null;
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const px = sgn * L.pillarX;

    const plinth = markNamedPart(makeMesh(`gate_plinth_${side}`, plinthGeo, matIron));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pier = markNamedPart(makeMesh(`gate_pier_${side}`, pierGeo, matStone));
    pier.position.set(px, L.plinthH + L.pillarH * 0.5, 0);
    animGroup.add(pier);
    if (side === 'l') pierL = pier;
    else pierR = pier;

    const cap = makeMesh(`gate_cap_${side}`, capGeo, matIron);
    cap.position.set(px, L.plinthH + L.pillarH + L.capH * 0.5, 0);
    animGroup.add(cap);

    const midCollar = makeMesh(`gate_mid_collar_${side}`, collarGeo, matTrim);
    midCollar.position.set(px, L.plinthH + L.pillarH * 0.5, 0);
    animGroup.add(midCollar);

    for (const fz of [-1, 1]) {
      const fTag = fz > 0 ? 'f' : 'b';
      for (const rx of [-1, 1]) {
        const rib = makeMesh(`pier_rib_${side}_${fTag}_${rx > 0 ? 'o' : 'i'}`, ribGeo, matIron);
        rib.position.set(px + rx * 0.068 * S, L.plinthH + L.pillarH * 0.5, fz * (L.pillarD * 0.5 + 0.008 * S));
        animGroup.add(rib);
      }
      const conduit = makeMesh(`pier_conduit_${side}_${fTag}`, conduitGeo, matGlow, false);
      conduit.position.set(px, L.plinthH + L.pillarH * 0.5, fz * (L.pillarD * 0.5 + 0.006 * S));
      animGroup.add(conduit);
    }
  }
  plinthGeo.dispose(); pierGeo.dispose(); capGeo.dispose();
  ribGeo.dispose(); conduitGeo.dispose(); collarGeo.dispose();

  // Asymmetric left-side manual override relay box
  const relayBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.24 * S, 0.16 * S, 0.014 * S, 2, 2.5));
  const relayBox = markNamedPart(makeMesh('override_relay_box', relayBoxGeo, matIron));
  relayBox.position.set(L.pillarX + L.pillarW * 0.5 + 0.036 * S, L.plinthH + 1.12 * S, 0);
  animGroup.add(relayBox);
  relayBoxGeo.dispose();

  const relayGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const relayGem = makeMesh('override_relay_gem', relayGemGeo, matGlow, false);
  relayGem.position.set(L.pillarX + L.pillarW * 0.5 + 0.082 * S, L.plinthH + 1.15 * S, 0.035 * S);
  animGroup.add(relayGem);
  relayGemGeo.dispose();

  // Overhead lintel, cornice, countdown bar & rear mechanical gearbox
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.026 * S, 2, smooth, 0.98));
  const lintelMesh = markNamedPart(makeMesh('gate_lintel', lintelGeo, matStone));
  lintelMesh.position.set(0, L.lintelY, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW + 0.09 * S, L.corniceH, L.lintelD + 0.07 * S, 0.016 * S, 2, smooth, 0.92));
  const corniceMesh = markNamedPart(makeMesh('gate_cornice', corniceGeo, matIron));
  corniceMesh.position.set(0, L.corniceY, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const barFrameW = Math.min(L.openW * 0.88, 1.32 * S);
  const barFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(barFrameW, 0.125 * S, 0.044 * S, 0.012 * S, 2, 2.5));
  const barFrame = markNamedPart(makeMesh('countdown_bar_frame', barFrameGeo, matIron));
  barFrame.position.set(0, L.lintelY, L.lintelD * 0.5 + 0.014 * S);
  animGroup.add(barFrame);
  barFrameGeo.dispose();

  const segCount = 5;
  const segSpan = barFrameW - 0.10 * S;
  const segW = (segSpan / segCount) * 0.76;
  const segStep = segSpan / segCount;
  const segGeo = makeRoundedBox(segW, 0.064 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < segCount; i++) {
    const segX = -segSpan * 0.5 + segStep * (i + 0.5);
    const active = (i / segCount) < (1.0 - openAmount * 0.65);
    const seg = makeMesh(`countdown_seg_${i + 1}`, segGeo, active ? matGlow : matPanel, false);
    seg.position.set(segX, L.lintelY, L.lintelD * 0.5 + 0.032 * S);
    animGroup.add(seg);
  }
  segGeo.dispose();

  // Top-down finial beacons on cornice ends
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.045 * S], [0.036 * S, 0.085 * S], [0.042 * S, 0.115 * S], [0, 0.145 * S]
  ], 12));
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const finial = makeMesh(`cornice_finial_${side}`, finialGeo, matTrim);
    finial.position.set(sgn * (L.lintelW * 0.5 - 0.14 * S), L.corniceY + L.corniceH * 0.5 - 0.012 * S, 0);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Rear gearbox & twin interlocking gears for back-3/4 detail
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openW * 0.64, L.lintelH * 0.72, 0.11 * S, 0.018 * S, 2, 2.5));
  const gearboxMesh = markNamedPart(makeMesh('lintel_rear_gearbox', gearboxGeo, matIron));
  gearboxMesh.position.set(0, L.lintelY, -(L.lintelD * 0.5 + 0.042 * S));
  animGroup.add(gearboxMesh);
  gearboxGeo.dispose();

  const gearPts = makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [gi, gx] of [-L.rGear * 0.92, L.rGear * 0.92].entries()) {
    const gear = makeMesh(`rear_drive_gear_${gi + 1}`, gearGeo, matTrim);
    gear.position.set(gx, L.lintelY, -(L.lintelD * 0.5 + 0.095 * S));
    gear.rotation.z = gi * 0.31;
    animGroup.add(gear);
  }
  gearGeo.dispose();

  // Overhead circular countdown timer housing + dial decal + articulated timer hand
  const clockHouseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.clockDepth * 0.5],
    [L.rClock * 1.12, -L.clockDepth * 0.5],
    [L.rClock * 1.18, -L.clockDepth * 0.28],
    [L.rClock * 1.18, L.clockDepth * 0.28],
    [L.rClock * 1.12, L.clockDepth * 0.5],
    [0, L.clockDepth * 0.5]
  ], 20));
  clockHouseGeo.rotateX(Math.PI * 0.5);
  const clockHouse = markNamedPart(makeMesh('timer_clock_housing', clockHouseGeo, matIron));
  clockHouse.position.set(0, L.clockCenterY, 0);
  animGroup.add(clockHouse);
  clockHouseGeo.dispose();

  const clockBezelGeo = new THREE.TorusGeometry(L.rClock * 1.04, 0.024 * S, 10, 24);
  const clockBezel = makeMesh('timer_clock_bezel', clockBezelGeo, matTrim);
  clockBezel.position.set(0, L.clockCenterY, L.clockDepth * 0.5 + 0.004 * S);
  animGroup.add(clockBezel);
  clockBezelGeo.dispose();

  const clockPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rClock * 1.65, 0.09 * S, L.clockDepth * 1.25, 0.014 * S, 2, 2.5));
  const clockPedestal = makeMesh('timer_clock_pedestal', clockPedestalGeo, matTrim);
  clockPedestal.position.set(0, L.corniceY + L.corniceH * 0.5 + 0.028 * S, 0);
  animGroup.add(clockPedestal);
  clockPedestalGeo.dispose();

  const matTimerDial = makeCanvasDecal('mat_timer_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1C232D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.84, -Math.PI * 0.5, Math.PI * 1.15);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    for (let t = 0; t < 12; t++) {
      const ang = (t / 12) * Math.PI * 2;
      const r0 = t % 3 === 0 ? r * 0.66 : r * 0.74;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12', cx, cy - r * 0.46, 48);
    ctx2d.fillText('6', cx, cy + r * 0.48, 48);
    ctx2d.fillText('3', cx + r * 0.48, cy, 48);
    ctx2d.fillText('9', cx - r * 0.48, cy, 48);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.82, nightUseAccent: true
  });
  mountSurfaceDecal('timer_dial_face', clockHouse, matTimerDial, [L.rClock * 1.92, L.rClock * 1.92], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const timerHandPivot = markNamedPart(mountPivotAtLocal('timer_hand_pivot', animGroup, [0, L.clockCenterY, L.clockFaceZ], {
    role: 'timer_dial_hand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 0] },
    defaultOpenRatio: openAmount
  }));
  const timerHandOffset = makeOffsetGroup(timerHandPivot, 'timer_hand_offset', { rot: [0, 0, -openAmount * Math.PI * 1.6] });

  const handGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, -0.025 * S], [0.016 * S, -0.025 * S], [0.007 * S, L.rClock * 0.72], [0, L.rClock * 0.82], [-0.007 * S, L.rClock * 0.72]],
    0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const handMesh = markNamedPart(makeMesh('timer_pointer_hand', handGeo, matGlow, false));
  handMesh.position.set(0, 0, 0.008 * S);
  timerHandOffset.add(handMesh);
  handGeo.dispose();

  const handHubGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const handHub = makeMesh('timer_pointer_hub', handHubGeo, matTrim);
  handHub.position.set(0, 0, 0.014 * S);
  timerHandOffset.add(handHub);
  handHubGeo.dispose();

  // Articulated double gate door leaves (door_l_pivot, door_r_pivot)
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.13 * S, 10);
  const leafSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafH, L.doorThick, 0.014 * S, 2, smooth));
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW + 0.008 * S, 0.085 * S, L.doorThick + 0.022 * S, 0.010 * S, 1, 2.6));
  const stileVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.leafH + 0.006 * S, L.doorThick + 0.020 * S, 0.010 * S, 1, 2.6));
  const grilleBarGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, L.leafH * 0.34, 8);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const lockHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.24 * S, L.doorThick + 0.044 * S, 0.014 * S, 2, 2.5));
  const lockCoreGeo = makeRoundedBox(0.038 * S, 0.14 * S, L.doorThick + 0.056 * S, 0.008 * S, 1, 2.4);

  let doorLOffset = null;
  let doorROffset = null;
  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const hingeX = isLeft ? -L.openW * 0.5 : L.openW * 0.5;
    const inwardDir = isLeft ? 1 : -1;
    const openSign = isLeft ? -1 : 1;

    for (const hyFrac of [-0.34, 0.34]) {
      const hingeKnuckle = makeMesh(`door_hinge_${side}_${hyFrac > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
      hingeKnuckle.position.set(hingeX - inwardDir * 0.006 * S, L.doorCenterY + hyFrac * L.leafH, L.doorHingeZ);
      animGroup.add(hingeKnuckle);
    }

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.doorCenterY, L.doorHingeZ], {
      role: 'gate_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: isLeft ? [-95, 0] : [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
      rot: [0, openSign * openAmount * 1.42, 0]
    });
    if (isLeft) doorLOffset = doorOffset;
    else doorROffset = doorOffset;

    const leafCenterX = inwardDir * (L.leafW * 0.5 + 0.004 * S);
    const leafSlab = markNamedPart(makeMesh(`gate_door_leaf_${side}`, leafSlabGeo, matPanel));
    leafSlab.position.set(leafCenterX, 0, 0);
    doorOffset.add(leafSlab);

    for (const [rIdx, ry] of [-L.leafH * 0.44, 0, L.leafH * 0.44].entries()) {
      const rail = makeMesh(`door_rail_${side}_${rIdx + 1}`, railHGeo, matIron);
      rail.position.set(leafCenterX, ry, 0);
      doorOffset.add(rail);
    }

    for (const [sIdx, sxOff] of [-L.leafW * 0.44, L.leafW * 0.44].entries()) {
      const stile = makeMesh(`door_stile_${side}_${sIdx + 1}`, stileVGeo, matIron);
      stile.position.set(leafCenterX + sxOff, 0, 0);
      doorOffset.add(stile);
    }

    // Upper reinforced vertical grille bars on front & back faces
    for (let b = 0; b < 3; b++) {
      const bx = leafCenterX + (b - 1) * (L.leafW * 0.22);
      for (const fz of [-1, 1]) {
        const bar = makeMesh(`door_bar_${side}_${b + 1}_${fz > 0 ? 'f' : 'b'}`, grilleBarGeo, matTrim);
        bar.position.set(bx, L.leafH * 0.22, fz * (L.doorThick * 0.5 + 0.010 * S));
        doorOffset.add(bar);
      }
    }

    // Diagonal structural brace across lower panel (front & back)
    const pBotA = [leafCenterX - L.leafW * 0.36, -L.leafH * 0.38, 0];
    const pBotB = [leafCenterX + L.leafW * 0.36, -L.leafH * 0.06, 0];
    for (const fz of [-1, 1]) {
      const zOff = fz * (L.doorThick * 0.5 + 0.008 * S);
      makeStrutBetween(
        `door_brace_${side}_${fz > 0 ? 'f' : 'b'}`,
        [pBotA[0], pBotA[1], zOff],
        [pBotB[0], pBotB[1], zOff],
        0.018 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
      );
    }

    // Meeting-edge timed mag-lock housing & glowing core
    const lockX = inwardDir * (L.leafW - 0.048 * S);
    const lockHalf = makeMesh(`door_maglock_${side}`, lockHalfGeo, matTrim);
    lockHalf.position.set(lockX, 0.02 * S, 0);
    doorOffset.add(lockHalf);

    const lockCore = makeMesh(`door_maglock_core_${side}`, lockCoreGeo, matGlow, false);
    lockCore.position.set(lockX + inwardDir * 0.016 * S, 0.02 * S, 0);
    doorOffset.add(lockCore);

    // Chunky 1.5x rivets on front and back rails
    for (const fz of [-1, 1]) {
      for (const rx of [-0.36, 0.36]) {
        for (const ry of [-0.44, 0.44]) {
          const rvt = makeMesh(`door_rivet_${side}_${fz > 0 ? 'f' : 'b'}_${rx > 0 ? 'i' : 'o'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
          rvt.position.set(leafCenterX + rx * L.leafW, ry * L.leafH, fz * (L.doorThick * 0.5 + 0.014 * S));
          doorOffset.add(rvt);
        }
      }
    }
  }
  hingeGeo.dispose(); leafSlabGeo.dispose(); railHGeo.dispose();
  stileVGeo.dispose(); grilleBarGeo.dispose(); rivetGeo.dispose();
  lockHalfGeo.dispose(); lockCoreGeo.dispose();

  // Optional flanking timed energy pylons (structure knob)
  if (L.hasSidePylons) {
    const pyBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.018 * S, 2, smooth, 0.88));
    const pyShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pylonH * 0.62, 0.16 * S, 0.018 * S, 2, smooth, 0.90));
    const pyCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
    const pyCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.095 * S, 0.055 * S], [0.048 * S, 0.11 * S], [0, 0.14 * S]
    ], 10));

    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const px = sgn * L.pylonX;

      const pyBase = markNamedPart(makeMesh(`side_pylon_base_${side}`, pyBaseGeo, matIron));
      pyBase.position.set(px, 0.07 * S, 0);
      animGroup.add(pyBase);

      const pyShaft = markNamedPart(makeMesh(`side_pylon_shaft_${side}`, pyShaftGeo, matStone));
      pyShaft.position.set(px, 0.14 * S + L.pylonH * 0.31, 0);
      animGroup.add(pyShaft);

      const crystalY = 0.14 * S + L.pylonH * 0.62 + 0.11 * S;
      const pyCrystal = makeMesh(`side_pylon_crystal_${side}`, pyCrystalGeo, matGlow, false);
      pyCrystal.scale.set(0.85, 1.45, 0.85);
      pyCrystal.position.set(px, crystalY, 0);
      animGroup.add(pyCrystal);

      const pyCap = makeMesh(`side_pylon_cap_${side}`, pyCapGeo, matTrim);
      pyCap.position.set(px, crystalY + 0.11 * S, 0);
      animGroup.add(pyCap);

      // Structural power conduit struts bridging pylon to main pier
      for (const [cIdx, cy] of [0.42 * S, 1.02 * S].entries()) {
        makeStrutBetween(
          `pylon_conduit_${side}_${cIdx + 1}`,
          [sgn * (L.pillarX + L.pillarW * 0.42), cy, 0],
          [px - sgn * 0.05 * S, cy, 0],
          0.024 * S, matTrim, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    pyBaseGeo.dispose(); pyShaftGeo.dispose(); pyCrystalGeo.dispose(); pyCapGeo.dispose();
  }

  // Standard sockets
  addSocket('top_stack', animGroup, [0, L.timerTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.sillH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pillarX + L.pillarW * 0.5 + 0.08 * S, L.plinthH + 1.12 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical colliders (5 total: 2 piers, lintel, 2 articulated door leaves)
  addAutoCollider(pierL, { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierR, { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(lintelMesh, { name: 'col_gate_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorLOffset, { name: 'col_gate_door_l', type: 'box', parentNode: doorLOffset, layer: 'mechanism' });
  addAutoCollider(doorROffset, { name: 'col_gate_door_r', type: 'box', parentNode: doorROffset, layer: 'mechanism' });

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