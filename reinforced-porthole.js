// Asset: reinforced_porthole | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wall-mounted heavy nautical/submarine bulkhead porthole with hinged viewport hatch,
// perimeter dog-clamp latches, optional protective storm-bar grille, and barometer pod.

export const meta = {
  id: 'reinforced_porthole',
  name: 'Reinforced Porthole',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_hatch', 'light_source', 'customizable_colorway'],
  sceneTags: ['porthole', 'bulkhead', 'submarine', 'nautical', 'hatch', 'industrial', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed bulkhead tunnel for cabin light or small prop mounting',
    top_stack: 'Upper rim of hinged hatch frame for status beacons or small attachments',
    wall_mount: 'Rear bulkhead mounting plane facing into the host wall'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_brass',
      options: ['naval_brass', 'submarine_steel', 'deep_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    portholeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    hasStormGrid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dogCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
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
    }
  },
  presets: {
    default_hero: {
      label: 'Naval Brass Porthole',
      values: { colorway: 'naval_brass', accentColor: '', portholeRadius: 0.42, hasStormGrid: true, dogCount: 4, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Hull Viewport',
      values: { colorway: 'submarine_steel', accentColor: '', portholeRadius: 0.32, hasStormGrid: false, dogCount: 2, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Armored Bulkhead Hatch',
      values: { colorway: 'deep_copper', accentColor: '', portholeRadius: 0.54, hasStormGrid: true, dogCount: 6, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Illuminated',
      values: { colorway: 'submarine_steel', accentColor: '#00E5FF', portholeRadius: 0.44, hasStormGrid: true, dogCount: 4, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Copper Observation Port',
      values: { colorway: 'deep_copper', accentColor: '#FF9E2C', portholeRadius: 0.48, hasStormGrid: false, dogCount: 6, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'bulkhead_pressure_valve',
    'submarine_telegraph_lever',
    'armored_bulkhead_door',
    'brass_wall_cage_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_brass', 'submarine_steel', 'deep_copper'], 'naval_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const portholeRadius = clamp(options.portholeRadius, 0.32, 0.54, 0.42);
  const hasStormGrid = options.hasStormGrid !== undefined ? Boolean(options.hasStormGrid) : true;
  const dogCount = clampInt(options.dogCount, 2, 6, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, portholeRadius, hasStormGrid, dogCount, openAmount, nightMode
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
    naval_brass:     { hull: '#46525E', brass: '#D4A24C', steel: '#3A414A', rubber: '#272B31', glass: '#8FD3F4', glow: '#FF9E2C' },
    submarine_steel: { hull: '#3B444F', brass: '#9AA7B5', steel: '#2C333C', rubber: '#23272D', glass: '#7CC6E8', glow: '#00E5FF' },
    deep_copper:     { hull: '#4B413A', brass: '#C87846', steel: '#393634', rubber: '#282422', glass: '#92D8C8', glow: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = portholeRadius / 0.42;
  const rOuter = portholeRadius;
  const rFlangeInner = rOuter * 0.66;
  const rHatchOuter = rOuter * 0.84;
  const rGlass = rOuter * 0.60;
  const rTunnelOuter = rOuter * 0.74;
  const rHinge = rHatchOuter + 0.022 * S;
  const flangeDepth = 0.056 * S;
  const tunnelDepth = 0.135 * S;
  const bezelDepth = 0.068 * S;
  const hatchZ = tunnelDepth;
  const rGauge = 0.088 * S;
  const rBolt = 0.017 * S;

  const L = strictLayout({
    S, rOuter, rFlangeInner, rHatchOuter, rGlass, rTunnelOuter, rHinge,
    flangeDepth, tunnelDepth, bezelDepth, hatchZ, rGauge, rBolt,
    hasStormGrid: hasStormGrid ? 1 : 0,
    dogCount
  });

  const makeCirclePts = (radius, segs, ccw = true) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (ccw ? 1 : -1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matHull = makeMat('mat_porthole_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.72,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_porthole_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_porthole_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_porthole_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matGlass = makeMat('mat_porthole_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCabinGlow = makeMat('mat_porthole_cabin_glow', 'emissive_core', {
    color: '#1E2C36',
    roughness: 0.20,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_porthole_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#F3EAD8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3138';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.15, Math.PI * 0.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#22262B';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#22262B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + r * 0.42, r * 0.9);

    const nAng = -Math.PI * 0.32;
    ctx2d.strokeStyle = '#B82936';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(nAng) * r * 0.18, cy - Math.sin(nAng) * r * 0.18);
    ctx2d.lineTo(cx + Math.cos(nAng) * r * 0.68, cy + Math.sin(nAng) * r * 0.68);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3138';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matPlateDecal = makeCanvasDecal('mat_porthole_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E261E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2DFB6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HULL-07 · 40 BAR', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_porthole_hull) matByName.mat_porthole_hull.color.set(p.hull);
    if (matByName.mat_porthole_brass) matByName.mat_porthole_brass.color.set(p.brass);
    if (matByName.mat_porthole_steel) matByName.mat_porthole_steel.color.set(p.steel);
    if (matByName.mat_porthole_rubber) matByName.mat_porthole_rubber.color.set(p.rubber);
    if (matByName.mat_porthole_glass) matByName.mat_porthole_glass.color.set(p.glass);
    if (matByName.mat_porthole_cabin_glow) {
      setDayEmissive(matByName.mat_porthole_cabin_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_porthole_cabin_glow, gHex, 1.40);
    }
    if (matByName.mat_porthole_gauge_decal) {
      setDayEmissive(matByName.mat_porthole_gauge_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_porthole_gauge_decal, gHex, 0.65);
    }
  });

  const ringSeg = lodSeg(32, 16);

  // Primary Bulkhead Mounting Flange & Recessed Tunnel Sleeve
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rOuter, ringSeg, true),
    L.flangeDepth,
    0.011 * S,
    { axis: 'z', holes: [makeCirclePts(L.rFlangeInner, ringSeg, false)], bevelSegments: 2 }
  ));
  const flangeMesh = markNamedPart(makeMesh('porthole_bulkhead_flange', flangeGeo, matHull));
  flangeMesh.position.set(0, 0, L.flangeDepth * 0.5);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const tunnelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rTunnelOuter, ringSeg, true),
    L.tunnelDepth - L.flangeDepth * 0.35,
    0.008 * S,
    { axis: 'z', holes: [makeCirclePts(L.rFlangeInner * 0.96, ringSeg, false)], bevelSegments: 2 }
  ));
  const tunnelMesh = markNamedPart(makeMesh('porthole_tunnel_collar', tunnelGeo, matBrass));
  tunnelMesh.position.set(0, 0, L.flangeDepth * 0.35 + (L.tunnelDepth - L.flangeDepth * 0.35) * 0.5);
  animGroup.add(tunnelMesh);
  tunnelGeo.dispose();

  // Rear Bulkhead Backing Plate & Recessed Cabin Illumination Disc (back_34 & interior polish)
  const rearPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rTunnelOuter * 1.02, 0],
    [L.rTunnelOuter * 1.02, 0.028 * S],
    [L.rFlangeInner * 0.98, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(24, 12));
  const rearPlate = markNamedPart(makeMesh('porthole_rear_bulkhead', rearPlateGeo, matSteel));
  rearPlate.rotation.x = Math.PI / 2;
  rearPlate.position.set(0, 0, 0);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const cabinDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rFlangeInner * 0.93, 0],
    [L.rFlangeInner * 0.93, 0.014 * S],
    [L.rFlangeInner * 0.88, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(24, 12));
  const cabinDisc = markNamedPart(makeMesh('porthole_cabin_backdrop', cabinDiscGeo, matCabinGlow, false));
  cabinDisc.rotation.x = Math.PI / 2;
  cabinDisc.position.set(0, 0, 0.036 * S);
  animGroup.add(cabinDisc);
  cabinDiscGeo.dispose();

  // Rear Bulkhead Mounting Gussets (back_34 detail, flush at z >= 0)
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.042 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const g = makeMesh(`porthole_rear_gusset_${i + 1}`, gussetGeo, matSteel);
    const rg = L.rOuter * 0.84;
    g.position.set(Math.cos(a) * rg, Math.sin(a) * rg, 0.022 * S);
    g.rotation.z = a;
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // Neoprene Pressure Gasket Ring seated on the front tunnel lip
  const gasketGeo = makeBeveledExtrude(
    makeCirclePts(L.rTunnelOuter * 0.97, ringSeg, true),
    0.018 * S,
    0.004 * S,
    { axis: 'z', holes: [makeCirclePts(L.rFlangeInner * 1.01, ringSeg, false)], bevelSegments: 1 }
  );
  const gasketMesh = markNamedPart(makeMesh('porthole_pressure_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0, L.tunnelDepth - 0.002 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 12 Chunky Hex Flange Bolts + Washers around the bulkhead mounting flange
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.38, L.rBolt * 1.45, 0.009 * S, 8);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022 * S, 6);
  const boltRingR = (L.rOuter + L.rTunnelOuter) * 0.51;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const bx = Math.cos(a) * boltRingR;
    const by = Math.sin(a) * boltRingR;
    const wMesh = makeMesh(`porthole_flange_washer_${i + 1}`, washerGeo, matSteel);
    wMesh.rotation.x = Math.PI / 2;
    wMesh.position.set(bx, by, L.flangeDepth + 0.004 * S);
    animGroup.add(wMesh);

    const bMesh = makeMesh(`porthole_flange_bolt_${i + 1}`, boltGeo, matBrass);
    bMesh.rotation.x = Math.PI / 2;
    bMesh.position.set(bx, by, L.flangeDepth + 0.015 * S);
    animGroup.add(bMesh);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // Lower Serial / Hull Pressure Nameplate Boss + Surface Decal
  const plateBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.078 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const plateBoss = markNamedPart(makeMesh('porthole_nameplate_boss', plateBossGeo, matBrass));
  plateBoss.position.set(0, -L.rOuter * 0.90, L.flangeDepth + 0.012 * S);
  animGroup.add(plateBoss);
  plateBossGeo.dispose();

  mountSurfaceDecal('porthole_serial_plate', plateBoss, matPlateDecal, [0.168 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Hero Detail: Upper-Right Pressurized Barometer Gauge Pod + Brass Conduit Pipe
  const gAng = 0.72;
  const gDist = L.rOuter + L.rGauge * 0.78;
  const gx = Math.cos(gAng) * gDist;
  const gy = Math.sin(gAng) * gDist;
  const gz = L.flangeDepth * 0.55;

  const conduitGeo = makeTaperedTube([
    [Math.cos(gAng) * (L.rTunnelOuter - 0.02 * S), Math.sin(gAng) * (L.rTunnelOuter - 0.02 * S), L.flangeDepth * 0.75],
    [Math.cos(gAng) * (L.rOuter + 0.01 * S), Math.sin(gAng) * (L.rOuter + 0.01 * S), gz + 0.015 * S],
    [gx, gy, gz + 0.012 * S]
  ], 0.020 * S, 12, 8);
  const conduitMesh = markNamedPart(makeMesh('porthole_gauge_conduit', conduitGeo, matBrass));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.94, 0],
    [L.rGauge, 0.012 * S],
    [L.rGauge, 0.056 * S],
    [L.rGauge * 0.92, 0.068 * S],
    [0, 0.068 * S]
  ], lodSeg(20, 12));
  const gaugeBody = markNamedPart(makeMesh('porthole_gauge_pod', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = Math.PI / 2;
  gaugeBody.position.set(gx, gy, gz);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  mountSurfaceDecal('porthole_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.011 * S, 8, lodSeg(20, 12));
  const gaugeRim = makeMesh('porthole_gauge_bezel', gaugeRimGeo, matSteel);
  gaugeRim.position.set(gx, gy, gz + 0.066 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  // Static Hinge Knuckles & Central Steel Pin on Left (-X) Side
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.044 * S, 0.058 * S, 0.009 * S, 1, 2.5));
  for (const [ki, ky] of [[1, 0.095 * S], [2, -0.095 * S]]) {
    const kn = makeMesh(`porthole_hinge_knuckle_${ki}`, knuckleGeo, matSteel);
    kn.position.set(-L.rHinge + 0.012 * S, ky, L.hatchZ + 0.008 * S);
    animGroup.add(kn);
    makeStrutBetween(`porthole_hinge_bridge_${ki}`,
      [-L.rTunnelOuter + 0.01 * S, ky, L.flangeDepth * 0.85],
      [-L.rHinge + 0.006 * S, ky, L.hatchZ + 0.008 * S],
      0.018 * S, matSteel, { parent: animGroup, embed: 0.014 * S }
    );
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.275 * S, 10);
  const hingePin = markNamedPart(makeMesh('porthole_hinge_pin', hingePinGeo, matBrass));
  hingePin.position.set(-L.rHinge, 0, L.hatchZ + 0.016 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Hinged Viewport Hatch Pivot (Zeroed Rest Pose, opens around -Y toward +Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.rHinge, 0, L.hatchZ + 0.016 * S], {
    role: 'hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'hatch_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  // Moving Hinge Straps bridging doorPivot to the hatch bezel
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  for (const [si, sy] of [[1, 0.048 * S], [2, -0.048 * S]]) {
    const st = makeMesh(`porthole_hatch_strap_${si}`, strapGeo, matBrass);
    st.position.set(0.038 * S, sy, 0.006 * S);
    doorOffset.add(st);
  }
  strapGeo.dispose();

  // Heavy Cast Hatch Bezel Ring
  const hatchBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rHatchOuter, ringSeg, true),
    L.bezelDepth,
    0.012 * S,
    { axis: 'z', holes: [makeCirclePts(L.rGlass * 0.96, ringSeg, false)], bevelSegments: 2 }
  ));
  const hatchBezel = markNamedPart(makeMesh('porthole_hatch_bezel', hatchBezelGeo, matBrass));
  hatchBezel.position.set(L.rHinge, 0, L.bezelDepth * 0.36);
  doorOffset.add(hatchBezel);
  hatchBezelGeo.dispose();

  // Inner Stepped Glass Retaining Ring + 8 Retainer Screws
  const retainerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rGlass * 1.09, ringSeg, true),
    0.020 * S,
    0.005 * S,
    { axis: 'z', holes: [makeCirclePts(L.rGlass * 0.94, ringSeg, false)], bevelSegments: 1 }
  ));
  const retainerMesh = markNamedPart(makeMesh('porthole_glass_retainer', retainerGeo, matSteel));
  retainerMesh.position.set(L.rHinge, 0, L.bezelDepth * 0.86);
  doorOffset.add(retainerMesh);
  retainerGeo.dispose();

  const microScrewGeo = new THREE.SphereGeometry(0.0085 * S, 6, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const sc = makeMesh(`porthole_retainer_screw_${i + 1}`, microScrewGeo, matBrass);
    sc.position.set(L.rHinge + Math.cos(a) * L.rGlass * 1.02, Math.sin(a) * L.rGlass * 1.02, L.bezelDepth * 0.99);
    doorOffset.add(sc);
  }
  microScrewGeo.dispose();

  // Thick Domed Viewport Glass Lens
  const domeH = 0.044 * S;
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass, 0],
    [L.rGlass, 0.012 * S],
    [L.rGlass * 0.78, 0.012 * S + domeH * 0.56],
    [L.rGlass * 0.42, 0.012 * S + domeH * 0.90],
    [0, 0.012 * S + domeH]
  ], lodSeg(24, 14));
  const glassMesh = markNamedPart(makeMesh('porthole_viewport_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI / 2;
  glassMesh.position.set(L.rHinge, 0, L.bezelDepth * 0.42);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Optional Protective Storm-Bar Grille (structure knob)
  if (hasStormGrid) {
    const gridZ = L.bezelDepth * 0.94 + domeH * 0.48;
    const barSpan = L.rGlass * 2.08;
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4));
    const hBar = markNamedPart(makeMesh('porthole_storm_bar_h', hBarGeo, matSteel));
    hBar.position.set(L.rHinge, 0, gridZ);
    doorOffset.add(hBar);
    hBarGeo.dispose();

    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, barSpan, 0.022 * S, 0.006 * S, 1, 2.4));
    const vBar = markNamedPart(makeMesh('porthole_storm_bar_v', vBarGeo, matSteel));
    vBar.position.set(L.rHinge, 0, gridZ + 0.009 * S);
    doorOffset.add(vBar);
    vBarGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rGlass * 0.34, 0.014 * S, 8, lodSeg(20, 12));
    const hubRing = markNamedPart(makeMesh('porthole_storm_ring', hubRingGeo, matSteel));
    hubRing.position.set(L.rHinge, 0, gridZ + 0.005 * S);
    doorOffset.add(hubRing);
    hubRingGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.042 * S, 0.007 * S, 1, 2.4));
    for (const [ci, cx, cy] of [[1, L.rGlass * 1.04, 0], [2, -L.rGlass * 1.04, 0], [3, 0, L.rGlass * 1.04], [4, 0, -L.rGlass * 1.04]]) {
      const cap = makeMesh(`porthole_storm_mount_${ci}`, capGeo, matBrass);
      cap.position.set(L.rHinge + cx, cy, gridZ - 0.016 * S);
      doorOffset.add(cap);
    }
    capGeo.dispose();
  }

  // Perimeter Dog-Clamp Latch Assemblies (2..6 structural latches)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.046 * S, 0.007 * S, 1, 2.4));
  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.068 * S, 0.007 * S, 1, 2.4));
  const dogStemGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.078 * S, 8);
  const dogHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.118 * S, 0.022 * S, 0.006 * S, 1, 2.4));

  const dogAngles = [];
  if (dogCount === 2) {
    dogAngles.push(-0.48, 0.48);
  } else {
    const startA = -Math.PI * 0.62;
    const endA = Math.PI * 0.62;
    for (let i = 0; i < dogCount; i++) {
      dogAngles.push(startA + (i / (dogCount - 1)) * (endA - startA));
    }
  }

  for (let i = 0; i < dogAngles.length; i++) {
    const a = dogAngles[i];
    const ca = Math.cos(a);
    const sa = Math.sin(a);

    // Receiver catch ear on moving hatch bezel
    const ear = makeMesh(`porthole_hatch_ear_${i + 1}`, earGeo, matBrass);
    ear.position.set(L.rHinge + ca * (L.rHatchOuter + 0.006 * S), sa * (L.rHatchOuter + 0.006 * S), L.bezelDepth * 0.44);
    ear.rotation.z = a;
    doorOffset.add(ear);

    // Static outer flange lug + swing-clear dog clamp handle
    const rLug = L.rHatchOuter + 0.038 * S;
    const lug = makeMesh(`porthole_dog_lug_${i + 1}`, lugBaseGeo, matSteel);
    lug.position.set(ca * rLug, sa * rLug, L.hatchZ - 0.008 * S);
    lug.rotation.z = a;
    animGroup.add(lug);

    const clampPivot = i === Math.floor(dogAngles.length / 2)
      ? markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ca * rLug, sa * rLug, L.hatchZ + 0.020 * S], {
          role: 'dog_clamp_lever',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['z'],
          limitsDeg: { z: [-90, 90] },
          defaultOpenRatio: openAmount
        }))
      : mountPivotAtLocal(`dog_clamp_${i + 1}_pivot`, animGroup, [ca * rLug, sa * rLug, L.hatchZ + 0.020 * S], null);

    const swingOut = openAmount > 0.02 ? 0.85 : 0.0;
    const clampOff = makeOffsetGroup(clampPivot, `dog_clamp_${i + 1}_offset`, {
      rot: [0, 0, a]
    });
    const armOff = makeOffsetGroup(clampOff, `dog_arm_${i + 1}_offset`, {
      rot: [0, swingOut, 0]
    });

    const stem = makeMesh(`porthole_dog_stem_${i + 1}`, dogStemGeo, matSteel);
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, 0, 0.036 * S);
    armOff.add(stem);

    const handle = makeMesh(`porthole_dog_handle_${i + 1}`, dogHandleGeo, matBrass);
    handle.position.set(0, 0, 0.072 * S);
    armOff.add(handle);
  }
  earGeo.dispose();
  lugBaseGeo.dispose();
  dogStemGeo.dispose();
  dogHandleGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0, L.tunnelDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', doorOffset, [L.rHinge, L.rHatchOuter, L.bezelDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'wall_mount',
    accepts: ['prop_small']
  });

  addAutoCollider([flangeMesh, tunnelMesh, rearPlate], {
    name: 'col_porthole_bulkhead',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hatchBezel, glassMesh], {
    name: 'col_porthole_hatch',
    type: 'box',
    parentNode: doorOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}