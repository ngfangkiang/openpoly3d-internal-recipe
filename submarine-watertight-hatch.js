// Asset: submarine_watertight_hatch | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow bolted deck coaming + rear-hinged domed cover + rotary locking handwheel + side pressure gauge manifold

export const meta = {
  id: 'submarine_watertight_hatch',
  name: 'Submarine Watertight Hatch',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['submarine', 'hatch', 'nautical', 'industrial', 'retro_tech', 'watertight', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed hatch trunk cavity for ladder gear, cargo, or status VFX',
    top_stack: 'Top center of closed hatch cover above locking wheel for props or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'naval_slate',
      options: ['naval_slate', 'abyssal_yellow', 'rust_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasPressureGauge: {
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
      label: 'Naval Slate Hatch',
      values: { colorway: 'naval_slate', accentColor: '', hatchDiameter: 0.96, hasPressureGauge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Escape Hatch',
      values: { colorway: 'naval_slate', accentColor: '', hatchDiameter: 0.78, hasPressureGauge: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Deep-Sea Bathyscaphe Hatch',
      values: { colorway: 'abyssal_yellow', accentColor: '', hatchDiameter: 1.18, hasPressureGauge: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dive Alert Hatch',
      values: { colorway: 'naval_slate', accentColor: '#00E5FF', hatchDiameter: 1.02, hasPressureGauge: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Weathered Wreck Hatch',
      values: { colorway: 'rust_relic', accentColor: '#FF9E2C', hatchDiameter: 1.10, hasPressureGauge: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'submarine_pressure_valve',
    'nautical_bulkhead_lamp',
    'diving_bell_console',
    'watertight_supply_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['naval_slate', 'abyssal_yellow', 'rust_relic'], 'naval_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchDiameter = clamp(options.hatchDiameter, 0.78, 1.18, 0.96);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchDiameter, hasPressureGauge, openAmount, nightMode, scale: scaleVal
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
    naval_slate:    { hull: '#4A5B6B', steel: '#2E3640', brass: '#D4A24C', rubber: '#262A30', wheel: '#C93B4B', beacon: '#FF9E2C' },
    abyssal_yellow: { hull: '#D8A22E', steel: '#363D47', brass: '#B8C4D0', rubber: '#24282E', wheel: '#2F6FD6', beacon: '#00E5FF' },
    rust_relic:     { hull: '#7A4A35', steel: '#3A3533', brass: '#B88944', rubber: '#2B2624', wheel: '#A8382B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.naval_slate;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rCoaming = hatchDiameter * 0.5 * S;
  const rFlange = rCoaming + 0.095 * S;
  const rInner = rCoaming - 0.056 * S;
  const flangeH = 0.048 * S;
  const coamingH = 0.34 * S;
  const floorThick = 0.055 * S;
  const rGasket = rInner + 0.026 * S;
  const rGasketTube = 0.014 * S;
  const hingeY = coamingH + 0.022 * S;
  const hingeZ = -(rCoaming + 0.042 * S);
  const hingeSpanX = rCoaming * 0.36;
  const lidCenterZ = -hingeZ;
  const rLid = rCoaming + 0.022 * S;
  const lidBottomY = -0.014 * S;
  const lidRimTopY = 0.052 * S;
  const lidDomeH = 0.095 * S;
  const wheelBaseY = lidRimTopY + lidDomeH;
  const wheelShaftH = 0.092 * S;
  const rWheel = rLid * 0.44;
  const rWheelTube = 0.019 * S;
  const rGauge = 0.068 * S;
  const rBeacon = 0.032 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, rCoaming, rFlange, rInner, flangeH, coamingH, floorThick,
    rGasket, rGasketTube, hingeY, hingeZ, hingeSpanX, lidCenterZ,
    rLid, lidBottomY, lidRimTopY, lidDomeH, wheelBaseY, wheelShaftH,
    rWheel, rWheelTube, rGauge, rBeacon, smoothness, hasPressureGauge
  });

  const matHull = makeMat('mat_hatch_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hatch_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hatch_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWheel = makeMat('mat_hatch_wheel', 'cloth_accent', {
    color: pal.wheel, roughness: 0.40, metalness: 0.14
  });
  const matGlass = makeMat('mat_hatch_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_hatch_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hatch_hull) matByName.mat_hatch_hull.color.set(p.hull);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_brass) matByName.mat_hatch_brass.color.set(p.brass);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_wheel) matByName.mat_hatch_wheel.color.set(p.wheel);
    if (matByName.mat_hatch_beacon) {
      matByName.mat_hatch_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hatch_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_hatch_beacon, bHex, 1.45);
    }
  });

  // 1. Hollow Watertight Coaming & Deck Flange (watertight lathe cavity)
  const coamingPts = [
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, L.flangeH * 0.78],
    [L.rFlange - 0.014 * S, L.flangeH],
    [L.rCoaming + 0.018 * S, L.flangeH],
    [L.rCoaming, L.flangeH + 0.022 * S],
    [L.rCoaming, L.coamingH - 0.020 * S],
    [L.rCoaming + 0.016 * S, L.coamingH - 0.012 * S],
    [L.rCoaming + 0.016 * S, L.coamingH],
    [L.rInner + 0.010 * S, L.coamingH],
    [L.rInner, L.coamingH - 0.012 * S],
    [L.rInner, L.floorThick + 0.012 * S],
    [L.rInner - 0.012 * S, L.floorThick],
    [0, L.floorThick]
  ];
  const coamingGeo = makeLatheProfile(coamingPts, 28, null, 34);
  const coamingMesh = markNamedPart(makeMesh('hatch_coaming_base', coamingGeo, matHull));
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  // Vulcanized rubber seal gasket seated along top rim
  const gasketGeo = new THREE.TorusGeometry(L.rGasket, L.rGasketTube, 10, 28);
  const gasketMesh = markNamedPart(makeMesh('hatch_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.coamingH + L.rGasketTube * 0.28, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Interior access trunk ladder rungs (visible when hatch opens)
  const rungHalfX = L.rInner * 0.44;
  const rungZ = -L.rInner * 0.76;
  for (const [rIdx, rY] of [[1, L.floorThick + L.coamingH * 0.28], [2, L.floorThick + L.coamingH * 0.58]]) {
    makeStrutBetween(
      `hatch_trunk_rung_${rIdx}`,
      [-rungHalfX, rY, rungZ],
      [rungHalfX, rY, rungZ],
      0.014 * S,
      matSteel,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 12 Hex flange anchor bolts
  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.024 * S, 6);
  const rBoltRing = L.rCoaming + (L.rFlange - L.rCoaming) * 0.56;
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const bolt = makeMesh(`hatch_flange_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.sin(ang) * rBoltRing, L.flangeH + 0.008 * S, Math.cos(ang) * rBoltRing);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4 Structural gusset buttresses bridging coaming to deck flange
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.088 * S, 0], [0.018 * S, 0.145 * S], [0, 0.145 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const [gIdx, deg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
    const rad = (deg * Math.PI) / 180;
    const g = makeMesh(`hatch_gusset_${gIdx}`, gussetGeo, matSteel);
    g.position.set(Math.sin(rad) * (L.rCoaming - 0.012 * S), L.flangeH - 0.006 * S, Math.cos(rad) * (L.rCoaming - 0.012 * S));
    g.rotation.y = rad - Math.PI / 2;
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // Front bulkhead stencil plate + hazard decal (+Z)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.026 * S, 0.006 * S, 2, L.smoothness));
  const plateMesh = markNamedPart(makeMesh('hatch_stencil_plate', plateGeo, matSteel));
  plateMesh.position.set(0, L.flangeH + (L.coamingH - L.flangeH) * 0.50, L.rCoaming + 0.006 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_hatch_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B22C';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#1C2026';
    for (let x = -24; x < w + 24; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x + 4, 20); ctx2d.lineTo(x - 10, 20);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 20); ctx2d.lineTo(x + 14, h - 20); ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 10, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HATCH-04', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('WATERTIGHT SEAL', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('hatch_front_stencil', plateMesh, matStencilDecal, [0.21 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Heavy Hinge Knuckles & Counterbalance Spring (-Z back_34 detail)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.11 * S, 0.072 * S, 0.010 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const kMesh = makeMesh(`hatch_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    kMesh.position.set(sx * L.hingeSpanX, L.hingeY - 0.025 * S, L.hingeZ + 0.022 * S);
    animGroup.add(kMesh);
  }
  knuckleGeo.dispose();

  makeStrutBetween(
    'hatch_hinge_pin',
    [-L.hingeSpanX - 0.048 * S, L.hingeY, L.hingeZ],
    [L.hingeSpanX + 0.048 * S, L.hingeY, L.hingeZ],
    0.018 * S,
    matBrass,
    { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
  );

  const springGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.18 * S], [0.024 * S, 0.195 * S], [0, 0.195 * S]
  ], 14, null, 35);
  const springCyl = markNamedPart(makeMesh('hatch_counterbalance_cyl', springGeo, matSteel));
  springCyl.position.set(0, L.flangeH + 0.025 * S, -(L.rCoaming + 0.034 * S));
  animGroup.add(springCyl);
  springGeo.dispose();

  // 3. Articulated Hinged Hatch Cover (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidPts = [
    [0, L.lidBottomY + 0.018 * S],
    [L.rInner - 0.012 * S, L.lidBottomY + 0.018 * S],
    [L.rInner - 0.008 * S, L.lidBottomY],
    [L.rLid, L.lidBottomY],
    [L.rLid + 0.012 * S, L.lidBottomY + 0.014 * S],
    [L.rLid + 0.012 * S, L.lidRimTopY - 0.010 * S],
    [L.rLid - 0.010 * S, L.lidRimTopY],
    [L.rLid * 0.80, L.lidRimTopY + L.lidDomeH * 0.48],
    [L.rLid * 0.50, L.lidRimTopY + L.lidDomeH * 0.86],
    [L.rLid * 0.24, L.lidRimTopY + L.lidDomeH],
    [0, L.lidRimTopY + L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidPts, 28, null, 34);
  const lidMesh = markNamedPart(makeMesh('hatch_lid_dome', lidGeo, matHull));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin forged hinge strap arms connecting lid dome to hinge pin
  const armLen = L.lidCenterZ - L.rLid * 0.42;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, armLen, 0.008 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`hatch_lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matSteel);
    arm.position.set(sx * (L.hingeSpanX * 0.72), 0.014 * S, armLen * 0.5 - 0.008 * S);
    lidOffset.add(arm);
  }
  armGeo.dispose();

  // 4 Cast radial dome ribs
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, L.rLid * 0.62, 0.007 * S, 2, L.smoothness));
  for (const [rIdx, deg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
    const rad = (deg * Math.PI) / 180;
    const rib = makeMesh(`hatch_lid_rib_${rIdx}`, ribGeo, matSteel);
    const dist = L.rLid * 0.54;
    rib.position.set(Math.sin(rad) * dist, L.lidRimTopY + L.lidDomeH * 0.44, L.lidCenterZ + Math.cos(rad) * dist);
    rib.rotation.y = rad;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Armored porthole viewport on forward-left quadrant (+Z, +X asymmetry)
  const portGroup = makeGroup('hatch_porthole_assembly');
  portGroup.position.set(L.rLid * 0.22, L.lidRimTopY + L.lidDomeH * 0.46, L.lidCenterZ + L.rLid * 0.56);
  portGroup.rotation.set(0.24, 0.34, 0);
  lidOffset.add(portGroup);

  const portBezelGeo = makeLatheProfile([
    [0, -0.022 * S], [0.092 * S, -0.022 * S], [0.092 * S, 0.018 * S],
    [0.072 * S, 0.024 * S], [0.066 * S, 0.014 * S], [0.066 * S, -0.006 * S], [0, -0.006 * S]
  ], 18, null, 34);
  const portBezel = markNamedPart(makeMesh('hatch_porthole_bezel', portBezelGeo, matBrass));
  portGroup.add(portBezel);
  portBezelGeo.dispose();

  const portGlassGeo = new THREE.CylinderGeometry(0.065 * S, 0.065 * S, 0.010 * S, 16);
  const portGlass = makeMesh('hatch_porthole_glass', portGlassGeo, matGlass, false);
  portGlass.position.set(0, 0.008 * S, 0);
  portGroup.add(portGlass);
  portGlassGeo.dispose();

  const portGlowGeo = new THREE.TorusGeometry(0.056 * S, 0.006 * S, 8, 18);
  const portGlow = makeMesh('hatch_porthole_ring', portGlowGeo, matBeacon, false);
  portGlow.rotation.x = Math.PI / 2;
  portGlow.position.set(0, 0.002 * S, 0);
  portGroup.add(portGlow);
  portGlowGeo.dispose();

  // 4 Perimeter dog-latch clamps around lid rim
  const dogHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.058 * S, 0.054 * S, 0.008 * S, 2, L.smoothness));
  const dogHandleGeo = makeTaperedTube(
    [[0, 0, 0], [0, 0.032 * S, 0.028 * S], [0, 0.038 * S, 0.088 * S]],
    [0.011 * S, 0.011 * S, 0.014 * S], 8, 8
  );
  for (const [dIdx, deg] of [[1, 0], [2, 90], [3, -90], [4, 155]]) {
    const rad = (deg * Math.PI) / 180;
    const dogGrp = makeGroup(`hatch_dog_latch_${dIdx}`);
    dogGrp.position.set(Math.sin(rad) * (L.rLid + 0.004 * S), L.lidRimTopY * 0.45, L.lidCenterZ + Math.cos(rad) * (L.rLid + 0.004 * S));
    dogGrp.rotation.y = rad;
    const housing = makeMesh(`hatch_dog_housing_${dIdx}`, dogHousingGeo, matSteel);
    const handle = makeMesh(`hatch_dog_handle_${dIdx}`, dogHandleGeo, matBrass);
    handle.position.set(0, 0.014 * S, 0.010 * S);
    dogGrp.add(housing, handle);
    lidOffset.add(dogGrp);
  }
  dogHousingGeo.dispose();
  dogHandleGeo.dispose();

  // 4. Articulated Central Locking Handwheel (wheel_pivot on lidOffset)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', lidOffset, [0, L.wheelBaseY, L.lidCenterZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

  const spindleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.068 * S, -0.018 * S], [0.056 * S, 0.016 * S],
    [0.032 * S, 0.022 * S], [0.032 * S, L.wheelShaftH - 0.012 * S],
    [0.044 * S, L.wheelShaftH - 0.008 * S], [0.044 * S, L.wheelShaftH + 0.022 * S],
    [0.024 * S, L.wheelShaftH + 0.034 * S], [0, L.wheelShaftH + 0.034 * S]
  ], 16, null, 34);
  const spindleMesh = markNamedPart(makeMesh('hatch_wheel_hub', spindleGeo, matBrass));
  wheelOffset.add(spindleMesh);
  spindleGeo.dispose();

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, L.rWheelTube, 12, 28);
  const wheelRim = markNamedPart(makeMesh('hatch_wheel_rim', wheelRimGeo, matWheel));
  wheelRim.rotation.x = Math.PI / 2;
  wheelRim.position.set(0, L.wheelShaftH, 0);
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.046 * S, 0.012 * S, 2, 2.4));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);
    makeStrutBetween(
      `hatch_wheel_spoke_${i + 1}`,
      [sx * 0.026 * S, L.wheelShaftH, cz * 0.026 * S],
      [sx * L.rWheel, L.wheelShaftH, cz * L.rWheel],
      0.013 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: wheelOffset }
    );
    const grip = makeMesh(`hatch_wheel_grip_${i + 1}`, gripGeo, matRubber);
    grip.position.set(sx * L.rWheel, L.wheelShaftH, cz * L.rWheel);
    grip.rotation.y = ang;
    wheelOffset.add(grip);
  }
  gripGeo.dispose();

  // 5. Optional Side Pressure Gauge Manifold & Status Beacon (+X asymmetric detail)
  if (L.hasPressureGauge) {
    const gaugeX = L.rCoaming + 0.108 * S;
    const gaugeY = L.coamingH * 0.72;
    const gaugeGroup = makeGroup('hatch_gauge_manifold');
    gaugeGroup.position.set(gaugeX, gaugeY, 0.04 * S);
    animGroup.add(gaugeGroup);

    // Copper pressure pipe bridging coaming wall to gauge body
    const pipeGeo = makeTaperedTube([
      [-0.125 * S, -0.095 * S, 0],
      [-0.045 * S, -0.095 * S, 0],
      [0, -0.068 * S, 0],
      [0, 0, 0]
    ], 0.016 * S, 12, 8);
    const pipeMesh = markNamedPart(makeMesh('hatch_pressure_pipe', pipeGeo, matBrass));
    gaugeGroup.add(pipeMesh);
    pipeGeo.dispose();

    // Gauge housing (native +Z face for crisp circular decal)
    const circlePts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      circlePts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
    }
    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(circlePts, 0.048 * S, 0.007 * S, {
      axis: 'z', bevelSegments: 2
    }));
    const gaugeBody = markNamedPart(makeMesh('hatch_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_hatch_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F5F0E1';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, -0.35, 0.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#222831';
      ctx2d.lineWidth = 4;
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#222831';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.48, w * 0.5);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
      ctx2d.stroke();
      ctx2d.fillStyle = '#222831';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.14, metalness: 0.10 });

    mountSurfaceDecal('hatch_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: gaugeGroup
    });

    // Status beacon lamp atop the gauge manifold
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
    ], 14, null, 34);
    const beaconBase = makeMesh('hatch_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(0, L.rGauge - 0.006 * S, 0);
    gaugeGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65);
    const beaconDome = markNamedPart(makeMesh('hatch_status_beacon', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, L.rGauge + 0.022 * S, 0);
    gaugeGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.005 * S, 6, 16);
    const cageRing = makeMesh('hatch_beacon_cage', cageGeo, matBrass);
    cageRing.rotation.x = Math.PI / 2;
    cageRing.position.set(0, L.rGauge + 0.036 * S, 0);
    gaugeGroup.add(cageRing);
    cageGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorThick + L.coamingH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.wheelBaseY + L.wheelShaftH + 0.036 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_hatch_body',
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