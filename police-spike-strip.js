// Asset: police_spike_strip | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical deployable police spike strip with hinged reel housing, arming lever, prismatic spike carrier, and strobe beacons.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'police_spike_strip',
  name: 'Police Spike Strip',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_trap', 'vehicle_hazard', 'customizable_colorway'],
  sceneTags: ['police', 'spike_strip', 'roadblock', 'trap', 'tactical', 'street', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the right-side deployment reel case cavity for spare spike cartridges or telemetry modules',
    top_stack: 'Top center of the deployment case lid for magnetic beacons, radios, or small tactical props',
    slot_1: 'Center top of the spike strip rail for warning VFX or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_police',
      options: ['metro_police', 'highway_hazard', 'tactical_swat']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stripLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.20
    },
    spikeRows: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double']
    },
    hasWarningBeacons: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Patrol Deployed',
      values: { colorway: 'metro_police', accentColor: '', stripLength: 1.80, spikeRows: 'double', hasWarningBeacons: true, deployAmount: 1.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stowed Strip',
      values: { colorway: 'tactical_swat', accentColor: '', stripLength: 1.20, spikeRows: 'single', hasWarningBeacons: false, deployAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Highway Wide Barricade',
      values: { colorway: 'highway_hazard', accentColor: '', stripLength: 2.40, spikeRows: 'double', hasWarningBeacons: true, deployAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Pursuit Strobe',
      values: { colorway: 'metro_police', accentColor: '#00E5FF', stripLength: 2.00, spikeRows: 'double', hasWarningBeacons: true, deployAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Half-Armed Highway Trap',
      values: { colorway: 'highway_hazard', accentColor: '#FF9E2C', stripLength: 1.60, spikeRows: 'single', hasWarningBeacons: true, deployAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'police_road_barricade',
    'traffic_warning_cone_cluster',
    'portable_police_strobe_beacon',
    'tactical_evidence_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_police', 'highway_hazard', 'tactical_swat'], 'metro_police');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripLength = clamp(options.stripLength, 1.20, 2.40, 1.80);
  const spikeRows = pick(options.spikeRows, ['single', 'double'], 'double');
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stripLength, spikeRows, hasWarningBeacons, deployAmount, nightMode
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
    metro_police:   { rubber: '#2B3038', trim: '#2A5CAA', steel: '#C2CDD8', iron: '#3A424D', sleeve: '#E54D3C', beacon: '#00B8FF', strobeB: '#FF3B4E', stencilBg: '#1D2430', stencilInk: '#F5C43D' },
    highway_hazard: { rubber: '#2C2F34', trim: '#E8A825', steel: '#C5CFD9', iron: '#383E46', sleeve: '#FF6B2B', beacon: '#FF9E2C', strobeB: '#FF453A', stencilBg: '#22252A', stencilInk: '#FFD23F' },
    tactical_swat:  { rubber: '#262A30', trim: '#4A5564', steel: '#B4C0CC', iron: '#30363F', sleeve: '#D94336', beacon: '#FF3B5C', strobeB: '#00E5FF', stencilBg: '#1C2026', stencilInk: '#E6EDF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_police;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = roleProfile ? roleProfile.smoothness : 2.45;

  const baseW = stripLength;
  const halfStrip = baseW * 0.5;
  const baseH = 0.068;
  const baseD = 0.28;
  const rampD = 0.095;
  const rampH = 0.056;
  const channelWall = 0.036;
  const channelDepth = 0.044;
  const channelFloorY = baseH - channelDepth;
  const spikeLift = 0.034;

  const caseW = 0.28;
  const caseH = 0.185;
  const caseD = baseD + 0.048;
  const caseX = halfStrip + caseW * 0.5 - 0.018;
  const caseLidH = 0.034;

  const anchorW = 0.16;
  const anchorH = 0.098;
  const anchorD = baseD + 0.028;
  const anchorX = -halfStrip - anchorW * 0.5 + 0.018;

  const isDoubleRow = spikeRows === 'double';
  const bayCount = Math.max(5, Math.round(baseW / 0.24));
  const spikeCountPerRow = Math.max(6, Math.round(baseW / 0.19));

  const L = strictLayout({
    baseW, halfStrip, baseH, baseD, rampD, rampH,
    channelWall, channelDepth, channelFloorY, spikeLift,
    caseW, caseH, caseD, caseX, caseLidH,
    anchorW, anchorH, anchorD, anchorX,
    bayCount, spikeCountPerRow,
    rSpike: 0.014,
    rSleeve: 0.021,
    rSpool: 0.072,
    rBeacon: 0.034,
    rBolt: 0.009
  });

  const matRubber = makeMat('mat_strip_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_strip_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_strip_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_strip_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSleeve = makeMat('mat_strip_sleeve', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.66, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_strip_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matBeacon = makeMat('mat_strip_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStrobeB = makeMat('mat_strip_strobe_b', 'emissive_core', {
    color: pal.strobeB, roughness: 0.14, metalness: 0.10,
    emissive: pal.strobeB, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: pal.strobeB, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.strobeB, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_police;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_strip_rubber) matByName.mat_strip_rubber.color.set(p.rubber);
    if (matByName.mat_strip_trim) matByName.mat_strip_trim.color.set(p.trim);
    if (matByName.mat_strip_steel) matByName.mat_strip_steel.color.set(p.steel);
    if (matByName.mat_strip_iron) matByName.mat_strip_iron.color.set(p.iron);
    if (matByName.mat_strip_sleeve) matByName.mat_strip_sleeve.color.set(p.sleeve);
    if (matByName.mat_strip_beacon) {
      matByName.mat_strip_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_strip_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_strip_beacon, bHex, 1.55);
    }
    if (matByName.mat_strip_strobe_b) {
      matByName.mat_strip_strobe_b.color.set(p.strobeB);
      setDayEmissive(matByName.mat_strip_strobe_b, p.strobeB, 0.20);
      setNightEmissive(matByName.mat_strip_strobe_b, p.strobeB, 1.45);
    }
  });

  // --- Primary Base Channel & Drive-Over Approach Ramps ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.channelWall, L.channelDepth, 0.010, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('spike_base_channel', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const rampPts = [
    [-0.012, 0],
    [L.rampD, 0],
    [L.rampD, 0.012],
    [0.012, L.rampH],
    [-0.012, L.rampH]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.baseW - 0.036, 0.005, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 1
  }));
  const rampFront = markNamedPart(makeMesh('approach_ramp_front', rampGeo, matRubber));
  rampFront.position.set(0, 0, L.baseD * 0.5);
  animGroup.add(rampFront);

  const rampRear = markNamedPart(makeMesh('approach_ramp_rear', rampGeo, matRubber));
  rampRear.rotation.y = Math.PI;
  rampRear.position.set(0, 0, -L.baseD * 0.5);
  animGroup.add(rampRear);
  rampGeo.dispose();

  // Rubberized anti-slip tread ribs & reflective studs along front/rear ramps
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.014, L.rampD * 0.72, 0.004, 1, smooth));
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.012, 0.016, 0.003, 1, 2.4));
  const treadCount = Math.max(6, Math.round(L.baseW / 0.22));
  for (let i = 0; i < treadCount; i++) {
    const tx = -L.halfStrip + 0.14 + (i / Math.max(1, treadCount - 1)) * (L.baseW - 0.28);
    for (const sz of [-1, 1]) {
      const tread = makeMesh(`ramp_tread_${sz > 0 ? 'f' : 'b'}_${i}`, treadGeo, matIron);
      tread.position.set(tx, L.rampH * 0.52, sz * (L.baseD * 0.5 + L.rampD * 0.42));
      tread.rotation.x = sz * 0.42;
      animGroup.add(tread);

      if (i % 2 === 0) {
        const stud = makeMesh(`hazard_stud_${sz > 0 ? 'f' : 'b'}_${i}`, studGeo, matTrim);
        stud.position.set(tx, L.baseH + 0.004, sz * (L.baseD * 0.5 - L.channelWall * 0.5));
        animGroup.add(stud);
      }
    }
  }
  treadGeo.dispose();
  studGeo.dispose();

  // --- Prismatic Spike Carrier Rail & Staggered Hollow-Point Spikes ---
  const spikeRailPivot = markNamedPart(mountPivotAtLocal('spike_rail_pivot', animGroup, [0, L.channelFloorY, 0], {
    role: 'spike_elevation',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.spikeLift] },
    defaultOpenRatio: deployAmount
  }));
  const spikeRailOffset = makeOffsetGroup(spikeRailPivot, 'spike_rail_offset', {
    rot: [0, 0, 0],
    pos: [0, deployAmount * L.spikeLift, 0]
  });

  const carrierW = L.baseW - 0.095;
  const carrierD = L.baseD - L.channelWall * 2 - 0.024;
  const carrierH = 0.022;
  const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(carrierW, carrierH, carrierD, 0.005, 1, smooth));
  const carrierMesh = markNamedPart(makeMesh('spike_carrier_bar', carrierGeo, matIron));
  carrierMesh.position.set(0, carrierH * 0.5, 0);
  spikeRailOffset.add(carrierMesh);
  carrierGeo.dispose();

  // Pantograph / accordion steel scissor cross-links along carrier
  const baySpan = (carrierW - 0.08) / L.bayCount;
  const linkZ = carrierD * 0.36;
  for (let b = 0; b < L.bayCount; b++) {
    const x0 = -(carrierW - 0.08) * 0.5 + b * baySpan;
    const x1 = x0 + baySpan;
    makeStrutBetween(`scissor_link_a_${b}`, [x0, carrierH + 0.006, -linkZ], [x1, carrierH + 0.006, linkZ], 0.0065, matSteel, {
      embed: 0.008, radialSeg: 6, parent: spikeRailOffset
    });
    makeStrutBetween(`scissor_link_b_${b}`, [x0, carrierH + 0.015, linkZ], [x1, carrierH + 0.015, -linkZ], 0.0065, matSteel, {
      embed: 0.008, radialSeg: 6, parent: spikeRailOffset
    });
  }

  // Hollow-point steel spike + tactical safety collar lathe profiles (closed watertight ends)
  const spikePts = [
    [0, 0],
    [L.rSpike, 0],
    [L.rSpike * 0.96, 0.014],
    [L.rSpike * 0.72, 0.042],
    [L.rSpike * 0.42, 0.072],
    [L.rSpike * 0.14, 0.092],
    [0, 0.096]
  ];
  const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile(spikePts, 8));
  const sleevePts = [
    [0, 0],
    [L.rSleeve, 0],
    [L.rSleeve, 0.018],
    [L.rSpike * 1.15, 0.028],
    [0, 0.028]
  ];
  const sleeveGeo = makeLatheProfile(sleevePts, 8);

  const rowOffsetsZ = isDoubleRow ? [-carrierD * 0.26, carrierD * 0.26] : [0];
  for (let rIdx = 0; rIdx < rowOffsetsZ.length; rIdx++) {
    const rz = rowOffsetsZ[rIdx];
    const rowStagger = isDoubleRow && rIdx === 1 ? 0.5 : 0.0;
    const count = isDoubleRow && rIdx === 1 ? L.spikeCountPerRow - 1 : L.spikeCountPerRow;
    const spanX = carrierW - 0.16;
    const stepX = spanX / Math.max(1, L.spikeCountPerRow - 1);
    for (let s = 0; s < count; s++) {
      const sx = -spanX * 0.5 + (s + rowStagger) * stepX;
      const sleeve = makeMesh(`spike_sleeve_r${rIdx}_${s}`, sleeveGeo, matSleeve);
      sleeve.position.set(sx, carrierH - 0.004, rz);
      spikeRailOffset.add(sleeve);

      const spike = makeMesh(`spike_quill_r${rIdx}_${s}`, spikeGeo, matSteel);
      spike.position.set(sx, carrierH + 0.012, rz);
      spikeRailOffset.add(spike);
    }
  }
  spikeGeo.dispose();
  sleeveGeo.dispose();

  // --- Right-Side (+X) Tactical Deployment Reel Case (Hollow Cavity + Hinged Lid + Lever) ---
  const caseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, 0.032, L.caseH * 0.62, 0.012, { upAxis: '+y' });
  const caseMesh = markNamedPart(makeMesh('deploy_reel_case', caseGeo, matTrim));
  caseMesh.position.set(L.caseX, L.caseH * 0.5, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  // Protective corner bumpers on reel case
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.caseH * 0.88, 0.044, 0.008, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`case_bumper_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(L.caseX + sx * (L.caseW * 0.5 - 0.012), L.caseH * 0.46, sz * (L.caseD * 0.5 - 0.012));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Internal coiled pull-cord reel inside hollow case cavity
  const spoolPts = [
    [0, 0],
    [L.rSpool, 0],
    [L.rSpool, 0.012],
    [L.rSpool * 0.68, 0.014],
    [L.rSpool * 0.68, 0.056],
    [L.rSpool, 0.058],
    [L.rSpool, 0.070],
    [0, 0.070]
  ];
  const spoolGeo = makeLatheProfile(spoolPts, 14);
  const spoolMesh = markNamedPart(makeMesh('deploy_cord_spool', spoolGeo, matIron));
  spoolMesh.position.set(L.caseX, L.caseH * 0.38, 0);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const cordWrapGeo = makeLatheProfile([
    [0, 0], [L.rSpool * 0.88, 0], [L.rSpool * 0.90, 0.020], [L.rSpool * 0.88, 0.040], [0, 0.040]
  ], 14);
  const cordWrap = makeMesh('deploy_cord_wrap', cordWrapGeo, matSleeve);
  cordWrap.position.set(L.caseX, L.caseH * 0.38 + 0.015, 0);
  animGroup.add(cordWrap);
  cordWrapGeo.dispose();

  // Circular tension gauge decal on top cap of spool hub
  const matGaugeDecal = makeCanvasDecal('mat_tension_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#18202A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.8, Math.PI * 1.6);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B4E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.6, Math.PI * 2.1);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.25, metalness: 0.15 });
  mountSurfaceDecal('spool_tension_gauge', spoolMesh, matGaugeDecal, [L.rSpool * 1.4, L.rSpool * 1.4], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Hinged deployment case lid (rear rim Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.caseX, L.caseH, -L.caseD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: deployAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-deployAmount * 1.32, 0, 0]
  });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.016, L.caseLidH, L.caseD - 0.012, 0.009, 1, smooth));
  const lidMesh = markNamedPart(makeMesh('deploy_case_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.caseLidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Rear hinge knuckles & front latch clasp on lid
  const knuckleGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.044, 8);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const hx of [-0.075, 0.075]) {
    const knuckle = makeMesh(`case_hinge_${hx > 0 ? 'r' : 'l'}`, knuckleGeo, matIron);
    knuckle.position.set(hx, 0, 0.006);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.036, 0.018, 0.005, 1, 2.6));
  const latch = makeMesh('case_front_latch', latchGeo, matSteel);
  latch.position.set(0, 0.004, L.caseD - 0.002);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Arming lever pivot on outer +X side of deployment reel case
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.caseX + L.caseW * 0.5 + 0.006, L.caseH * 0.56, 0], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: deployAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_arm_offset', {
    rot: [(deployAmount - 0.5) * 1.35, 0, 0]
  });

  const leverBossGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.020, 10);
  leverBossGeo.rotateZ(Math.PI * 0.5);
  const leverBoss = makeMesh('arming_lever_boss', leverBossGeo, matIron);
  leverBoss.position.set(0.006, 0, 0);
  leverOffset.add(leverBoss);
  leverBossGeo.dispose();

  makeStrutBetween('arming_lever_shaft', [0.016, 0, 0], [0.022, 0.095, 0], 0.009, matSteel, {
    embed: 0.010, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.038, 0.056, 0.010, 1, 2.2));
  const leverKnob = markNamedPart(makeMesh('arming_lever_grip', knobGeo, matSleeve));
  leverKnob.position.set(0.024, 0.105, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // Front unobstructed badge decal on deployment reel case (+Z face)
  const matPoliceDecal = makeCanvasDecal('mat_police_case_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencilInk;
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 42, h - 26);
      ctx2d.lineTo(sx + 24, h - 26);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLICE · STOP', w * 0.5, h * 0.42, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('case_front_badge', caseMesh, matPoliceDecal, [L.caseW * 0.68, L.caseH * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- Left-Side (-X) Weighted Anchor Block & Tactical Pull Handle ---
  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.anchorW, L.anchorH, L.anchorD, 0.014, 1, smooth));
  const anchorMesh = markNamedPart(makeMesh('anchor_end_block', anchorGeo, matIron));
  anchorMesh.position.set(L.anchorX, L.anchorH * 0.5, 0);
  animGroup.add(anchorMesh);
  anchorGeo.dispose();

  const handleCurve = [
    [L.anchorX - L.anchorW * 0.45, L.anchorH * 0.55, -0.075],
    [L.anchorX - L.anchorW * 0.5 - 0.068, L.anchorH * 0.55, -0.068],
    [L.anchorX - L.anchorW * 0.5 - 0.076, L.anchorH * 0.55, 0],
    [L.anchorX - L.anchorW * 0.5 - 0.068, L.anchorH * 0.55, 0.068],
    [L.anchorX - L.anchorW * 0.45, L.anchorH * 0.55, 0.075]
  ];
  const handleGeo = makeTaperedTube(handleCurve, 0.013, 14, 8, { profile: 'round' });
  const pullHandle = markNamedPart(makeMesh('anchor_pull_handle', handleGeo, matSleeve));
  animGroup.add(pullHandle);
  handleGeo.dispose();

  // Steel anchor pin socketed into the -X block
  const pinPts = [
    [0, 0], [0.012, 0], [0.012, 0.078], [0.022, 0.084], [0.022, 0.098], [0, 0.098]
  ];
  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile(pinPts, 8));
  const anchorPin = makeMesh('anchor_ground_pin', pinGeo, matSteel);
  anchorPin.position.set(L.anchorX - 0.025, L.anchorH * 0.45, -L.anchorD * 0.28);
  animGroup.add(anchorPin);
  pinGeo.dispose();

  // Top hazard chevron decal on unobstructed +Y face of anchor block
  const matHazardTop = makeCanvasDecal('mat_anchor_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5C43D';
    for (let sy = -w; sy < h + w; sy += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, sy);
      ctx2d.lineTo(w, sy + 42);
      ctx2d.lineTo(w, sy + 60);
      ctx2d.lineTo(0, sy + 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(14, h * 0.34, w - 28, h * 0.32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.5, w - 36);
  }, { width: 128, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('anchor_top_chevron', anchorMesh, matHazardTop, [L.anchorW * 0.72, L.anchorD * 0.74], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- Optional Structure Knob: Magnetic Police LED Strobe Beacons & Reflector Paddles ---
  if (hasWarningBeacons) {
    const podBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.018], [L.rBeacon * 0.92, 0.024], [0, 0.024]
    ], 12));
    const coreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.54, 0.026], [L.rBeacon * 0.25, 0.036], [0, 0.038]
    ], 10);
    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.88, 0.026], [L.rBeacon * 0.58, 0.044], [0, 0.050]
    ], 12);

    // Strobe A on deployment case lid (moves with lid!)
    const podBaseA = markNamedPart(makeMesh('beacon_base_case', podBaseGeo, matIron));
    podBaseA.position.set(0, L.caseLidH - 0.004, L.caseD * 0.5);
    lidOffset.add(podBaseA);

    const coreA = makeMesh('beacon_core_case', coreGeo, matBeacon, false);
    coreA.position.set(0, L.caseLidH + 0.014, L.caseD * 0.5);
    lidOffset.add(coreA);

    const domeA = makeMesh('beacon_dome_case', domeGeo, matGlass, false);
    domeA.position.set(0, L.caseLidH + 0.014, L.caseD * 0.5);
    lidOffset.add(domeA);

    // Strobe B on left anchor block
    const podBaseB = markNamedPart(makeMesh('beacon_base_anchor', podBaseGeo, matIron));
    podBaseB.position.set(L.anchorX + 0.015, L.anchorH - 0.004, L.anchorD * 0.22);
    animGroup.add(podBaseB);

    const coreB = makeMesh('beacon_core_anchor', coreGeo, matStrobeB, false);
    coreB.position.set(L.anchorX + 0.015, L.anchorH + 0.014, L.anchorD * 0.22);
    animGroup.add(coreB);

    const domeB = makeMesh('beacon_dome_anchor', domeGeo, matGlass, false);
    domeB.position.set(L.anchorX + 0.015, L.anchorH + 0.014, L.anchorD * 0.22);
    animGroup.add(domeB);

    podBaseGeo.dispose();
    coreGeo.dispose();
    domeGeo.dispose();

    // Twin reflective side marker paddles on rear ramp edges
    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.042, 0.012, 0.004, 1, 2.4));
    for (const [idx, px] of [[-L.halfStrip * 0.55], [L.halfStrip * 0.55]].map((v, i) => [i, v[0]])) {
      const paddle = makeMesh(`reflector_paddle_${idx}`, paddleGeo, idx === 0 ? matBeacon : matStrobeB, false);
      paddle.position.set(px, L.baseH + 0.018, -L.baseD * 0.5 + 0.018);
      animGroup.add(paddle);
    }
    paddleGeo.dispose();
  } else {
    // Compact armed status LED indicator on front corner of case when beacons are off
    const ledGeo = new THREE.SphereGeometry(0.014, 10, 8);
    const statusLed = makeMesh('case_status_led', ledGeo, matBeacon, false);
    statusLed.position.set(L.caseX + L.caseW * 0.34, L.caseH * 0.80, L.caseD * 0.5 + 0.004);
    animGroup.add(statusLed);
    ledGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.caseX, L.caseH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.caseLidH + (hasWarningBeacons ? 0.068 : 0.004), L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + L.spikeLift + 0.085, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([baseMesh, rampFront, rampRear], {
    name: 'col_spike_strip_rail',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(caseMesh, {
    name: 'col_deploy_reel_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(anchorMesh, {
    name: 'col_anchor_block',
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