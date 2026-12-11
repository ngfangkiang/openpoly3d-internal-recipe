// Asset: explosive_red_fuel_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'explosive_red_fuel_barrel',
  name: 'Explosive Red Fuel Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['barrel', 'fuel', 'explosive', 'hazard', 'industrial', 'destructible', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center deck or roll-cage plane for stacking small crates, flares, or props',
    slot_1: 'Top pressure-relief vent anchor for warning flames, steam, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_crimson',
      options: ['hazard_crimson', 'industrial_amber', 'toxic_bio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.12,
      step: 0.04
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
      label: 'Hazard Crimson Drum',
      values: { colorway: 'hazard_crimson', accentColor: '', barrelHeight: 0.94, hasSafetyCage: true, valveOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Drum',
      values: { colorway: 'hazard_crimson', accentColor: '', barrelHeight: 0.78, hasSafetyCage: false, valveOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Tank',
      values: { colorway: 'industrial_amber', accentColor: '', barrelHeight: 1.12, hasSafetyCage: true, valveOpen: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Critical Barrel',
      values: { colorway: 'hazard_crimson', accentColor: '#FF3B30', barrelHeight: 0.96, hasSafetyCage: true, valveOpen: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Bio-Fuel Drum',
      values: { colorway: 'toxic_bio', accentColor: '#3FB950', barrelHeight: 1.04, hasSafetyCage: false, valveOpen: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'industrial_jerrycan',
    'hazard_warning_sign',
    'detonator_plunger_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_crimson', 'industrial_amber', 'toxic_bio'], 'hazard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.78, 1.12, 0.94);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasSafetyCage, valveOpen, nightMode, scale: scaleVal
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
    hazard_crimson:   { body: '#C92A32', stripe: '#F4EBD6', steel: '#363D47', brass: '#D4A24C', rubber: '#262A32', beacon: '#FF3B30', label: 'FLAMMABLE' },
    industrial_amber: { body: '#D4761C', stripe: '#2B3038', steel: '#3B434E', brass: '#DCA84E', rubber: '#23272E', beacon: '#FF9E2C', label: 'COMBUSTIBLE' },
    toxic_bio:        { body: '#2E854E', stripe: '#E8D54B', steel: '#343C44', brass: '#C7A14A', rubber: '#22272D', beacon: '#3FB950', label: 'VOLATILE' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseH = 0.036 * S;
  const drumH = barrelHeight * S;
  const rDrum = 0.285 * S;
  const rBelly = rDrum * 1.032;
  const rHoop = rBelly + 0.014 * S;
  const topDeckY = baseH + drumH - 0.032 * S;
  const rimTopY = baseH + drumH;
  const bandH = drumH * 0.34;
  const bandCenterY = baseH + drumH * 0.50;
  const rGauge = 0.050 * S;
  const rBung = 0.044 * S;
  const rVent = 0.026 * S;
  const rBeacon = 0.030 * S;
  const cageTopY = rimTopY + 0.135 * S;
  const rCage = rDrum * 0.86;
  const topStackY = hasSafetyCage ? cageTopY + 0.012 * S : rimTopY;

  const L = strictLayout({
    S, baseH, drumH, rDrum, rBelly, rHoop, topDeckY, rimTopY,
    bandH, bandCenterY, rGauge, rBung, rVent, rBeacon,
    cageTopY, rCage, topStackY, hasSafetyCage
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matBody = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
    microKind: 'metal', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_barrel_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.32,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_barrel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_barrel_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#A8DFF4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_barrel_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_stripe) matByName.mat_barrel_stripe.color.set(p.stripe);
    if (matByName.mat_barrel_steel) matByName.mat_barrel_steel.color.set(p.steel);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_barrel_beacon) {
      matByName.mat_barrel_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrel_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_barrel_beacon, bHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary: Molded Rubber Base Bumper Ring
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rDrum * 0.96, 0],
    [L.rDrum * 1.035, 0.008 * S],
    [L.rDrum * 1.045, L.baseH * 0.65],
    [L.rDrum * 1.015, L.baseH + 0.010 * S],
    [L.rDrum * 0.90, L.baseH + 0.010 * S],
    [0, L.baseH + 0.006 * S]
  ], radialSeg);
  const bumperMesh = markNamedPart(makeMesh('barrel_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Primary: Stamped Steel Fuel Drum with Rolled Chimes & Recessed Top Deck
  const drumGeo = makeLatheProfile([
    [0, L.baseH],
    [L.rDrum * 0.94, L.baseH],
    [L.rDrum * 1.012, L.baseH + 0.012 * S],
    [L.rDrum * 1.018, L.baseH + 0.036 * S],
    [L.rDrum * 0.992, L.baseH + 0.056 * S],
    [L.rBelly * 0.995, L.baseH + L.drumH * 0.24],
    [L.rBelly, L.baseH + L.drumH * 0.50],
    [L.rBelly * 0.995, L.baseH + L.drumH * 0.76],
    [L.rDrum * 0.992, L.rimTopY - 0.056 * S],
    [L.rDrum * 1.022, L.rimTopY - 0.034 * S],
    [L.rDrum * 1.026, L.rimTopY - 0.008 * S],
    [L.rDrum * 0.995, L.rimTopY],
    [L.rDrum * 0.948, L.rimTopY],
    [L.rDrum * 0.928, L.topDeckY],
    [0, L.topDeckY]
  ], radialSeg);
  const drumMesh = markNamedPart(makeMesh('barrel_drum_body', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // 3. Primary Contrast: Center Painted Hazard Band (Host for Front & Rear Decals)
  const rBandOuter = L.rBelly + 0.0055 * S;
  const bandHalfH = L.bandH * 0.5;
  const bandGeo = makeLatheProfile([
    [0, -bandHalfH],
    [L.rBelly * 0.97, -bandHalfH],
    [rBandOuter, -bandHalfH + 0.008 * S],
    [rBandOuter, bandHalfH - 0.008 * S],
    [L.rBelly * 0.97, bandHalfH],
    [0, bandHalfH]
  ], radialSeg);
  const bandMesh = markNamedPart(makeMesh('barrel_center_band', bandGeo, matStripe));
  bandMesh.position.set(0, L.bandCenterY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 4. Secondary: 3 Reinforced Rolling Hoops + Rear Clamping Lugs & Bolts
  const hoopFracs = [0.22, 0.78, 0.93];
  const hoopGeo = new THREE.TorusGeometry(L.rBelly + 0.004 * S, 0.015 * S, lodSeg(10, 8), radialSeg);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.042 * S, 0.007 * S, 1, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.054 * S, 6);
  boltGeo.rotateZ(Math.PI / 2);

  for (const [idx, frac] of hoopFracs.entries()) {
    const hy = L.baseH + L.drumH * frac;
    const hoop = markNamedPart(makeMesh(`barrel_hoop_${idx + 1}`, hoopGeo, matSteel));
    hoop.rotation.x = Math.PI / 2;
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    const lugAngle = Math.PI + 0.32;
    const lugR = L.rHoop + 0.006 * S;
    const lx = Math.sin(lugAngle) * lugR;
    const lz = Math.cos(lugAngle) * lugR;
    const lug = makeMesh(`barrel_hoop_lug_${idx + 1}`, lugGeo, matSteel);
    lug.position.set(lx, hy, lz);
    lug.rotation.y = lugAngle;
    animGroup.add(lug);

    const bolt = makeMesh(`barrel_hoop_bolt_${idx + 1}`, boltGeo, matBrass);
    bolt.position.set(lx, hy, lz);
    bolt.rotation.y = lugAngle;
    animGroup.add(bolt);
  }
  hoopGeo.dispose();
  lugGeo.dispose();
  boltGeo.dispose();

  // Rear vertical crimped weld seam for back_34 richness
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.drumH * 0.86, 0.014 * S, 0.005 * S, 1, smoothVal));
  const seamMesh = makeMesh('barrel_back_seam', seamGeo, matSteel);
  seamMesh.position.set(0, L.baseH + L.drumH * 0.50, -(L.rBelly + 0.002 * S));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // 5. Secondary Top Deck Hardware: Main Brass Fill Bung & Vent Plug
  const bungCollarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBung * 1.18, -0.008 * S],
    [L.rBung * 1.15, 0.014 * S],
    [L.rBung * 0.92, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const bungCollar = makeMesh('barrel_main_bung_collar', bungCollarGeo, matSteel);
  bungCollar.position.set(-0.105 * S, L.topDeckY, 0.072 * S);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBung, 0],
    [L.rBung, 0.028 * S],
    [L.rBung * 0.78, 0.036 * S],
    [L.rBung * 0.55, 0.036 * S],
    [L.rBung * 0.50, 0.026 * S],
    [0, 0.026 * S]
  ], 8);
  const bungCap = markNamedPart(makeMesh('barrel_main_bung', bungCapGeo, matBrass));
  bungCap.position.set(-0.105 * S, L.topDeckY + 0.012 * S, 0.072 * S);
  animGroup.add(bungCap);
  bungCapGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rVent * 1.25, -0.008 * S],
    [L.rVent * 1.20, 0.016 * S],
    [L.rVent * 0.85, 0.028 * S],
    [0, 0.028 * S]
  ], 8);
  const ventMesh = markNamedPart(makeMesh('barrel_vent_plug', ventGeo, matBrass));
  ventMesh.position.set(0.115 * S, L.topDeckY, -0.078 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // 6. Secondary Top Deck Hardware: Pressure Gauge Manifold + Circular Dial Decal
  const gaugeX = 0.098 * S;
  const gaugeZ = 0.078 * S;
  const gaugeCenterY = L.topDeckY + 0.078 * S;

  const stemGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.022 * S, -0.010 * S],
    [0.022 * S, 0.016 * S],
    [0.014 * S, 0.020 * S],
    [0.014 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 10);
  const gaugeStem = makeMesh('barrel_gauge_stem', stemGeo, matBrass);
  gaugeStem.position.set(gaugeX, L.topDeckY, gaugeZ);
  animGroup.add(gaugeStem);
  stemGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rGauge * 0.92, -0.022 * S],
    [L.rGauge, -0.014 * S],
    [L.rGauge, 0.020 * S],
    [L.rGauge * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI / 2);
  const gaugeBody = markNamedPart(makeMesh('barrel_gauge_body', gaugeBodyGeo, matSteel));
  gaugeBody.position.set(gaugeX, gaugeCenterY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.0075 * S, 8, 18);
  const gaugeBezel = makeMesh('barrel_gauge_bezel', bezelGeo, matBrass);
  gaugeBezel.position.set(gaugeX, gaugeCenterY, gaugeZ + 0.021 * S);
  animGroup.add(gaugeBezel);
  bezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_barrel_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B9E5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.45);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.45, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D92B2B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.fillStyle = '#22252A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.45);

    ctx2d.strokeStyle = '#D92B2B';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.34);
    ctx2d.stroke();

    ctx2d.fillStyle = '#22252A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('barrel_gauge_dial_decal', gaugeBody, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    conformToSurface: false,
    parent: animGroup
  });

  const glassGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.35);
  glassGeo.rotateX(Math.PI / 2);
  const gaugeGlass = makeMesh('barrel_gauge_glass', glassGeo, matGlass, false);
  gaugeGlass.position.set(gaugeX, gaugeCenterY, gaugeZ + 0.008 * S);
  animGroup.add(gaugeGlass);
  glassGeo.dispose();

  // 7. Secondary Top Deck Hardware: Localized Emissive Pressure-Warning Beacon
  const beaconX = -0.105 * S;
  const beaconZ = -0.082 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBeacon * 1.32, -0.008 * S],
    [L.rBeacon * 1.25, 0.022 * S],
    [L.rBeacon * 1.05, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const beaconBase = makeMesh('barrel_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(beaconX, L.topDeckY, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.92, 0],
    [L.rBeacon * 0.94, 0.026 * S],
    [L.rBeacon * 0.68, 0.046 * S],
    [0, 0.054 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('barrel_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(beaconX, L.topDeckY + 0.022 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.005 * S, 6, 14);
  const beaconGuard = makeMesh('barrel_beacon_guard', guardRingGeo, matBrass);
  beaconGuard.rotation.x = Math.PI / 2;
  beaconGuard.position.set(beaconX, L.topDeckY + 0.056 * S, beaconZ);
  animGroup.add(beaconGuard);
  guardRingGeo.dispose();

  // 8. Articulated Mechanism: Hinged Pressure-Relief Valve Lever (Zeroed Rest Pose)
  const valveBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.072 * S, 0.009 * S, 1, smoothVal));
  const valveBlock = markNamedPart(makeMesh('barrel_valve_block', valveBlockGeo, matBrass));
  valveBlock.position.set(0, L.topDeckY + 0.018 * S, -0.024 * S);
  animGroup.add(valveBlock);
  valveBlockGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.topDeckY + 0.036 * S, -0.024 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 1.18, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.145 * S, 0.005 * S, 1, smoothVal));
  const leverArm = markNamedPart(makeMesh('barrel_lever_arm', leverArmGeo, matSteel));
  leverArm.position.set(0, 0.010 * S, 0.062 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, smoothVal));
  const leverGrip = markNamedPart(makeMesh('barrel_lever_grip', leverGripGeo, matRubber));
  leverGrip.position.set(0, 0.014 * S, 0.132 * S);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
  const leverPin = makeMesh('barrel_lever_pin', pinRingGeo, matBrass);
  leverPin.position.set(0.022 * S, 0.008 * S, 0.018 * S);
  leverOffset.add(leverPin);
  pinRingGeo.dispose();

  // 9. Conditional Structure: Top Roll-Cage, Side Carry Handles & Lower Rub-Rails
  if (hasSafetyCage) {
    const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.013 * S, lodSeg(10, 8), radialSeg);
    const cageRing = markNamedPart(makeMesh('barrel_cage_ring', cageRingGeo, matSteel));
    cageRing.rotation.x = Math.PI / 2;
    cageRing.position.set(0, L.cageTopY, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    const postAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [pIdx, ang] of postAngles.entries()) {
      const pBot = [Math.cos(ang) * (L.rDrum * 0.96), L.rimTopY - 0.012 * S, Math.sin(ang) * (L.rDrum * 0.96)];
      const pTop = [Math.cos(ang) * L.rCage, L.cageTopY, Math.sin(ang) * L.rCage];
      const post = makeStrutBetween(`barrel_cage_post_${pIdx + 1}`, pBot, pTop, 0.012 * S, matSteel, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
      if (pIdx === 0) markNamedPart(post);
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.135 * S, 0.006 * S, 1, smoothVal));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.145 * S, 0.022 * S, 0.007 * S, 1, smoothVal));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const hx = sx * (L.rBelly + 0.004 * S);
      const hy = L.baseH + L.drumH * 0.67;

      const plate = makeMesh(`barrel_handle_plate_${sideTag}`, plateGeo, matSteel);
      plate.position.set(hx, hy, 0);
      animGroup.add(plate);

      const handleGeo = makeTaperedTube([
        [hx, hy, -0.048 * S],
        [hx + sx * 0.046 * S, hy - 0.008 * S, -0.042 * S],
        [hx + sx * 0.052 * S, hy - 0.012 * S, 0],
        [hx + sx * 0.046 * S, hy - 0.008 * S, 0.042 * S],
        [hx, hy, 0.048 * S]
      ], 0.0105 * S, 12, 8);
      const handle = markNamedPart(makeMesh(`barrel_handle_${sideTag}`, handleGeo, matRubber));
      animGroup.add(handle);
      handleGeo.dispose();

      for (const rz of [-0.048 * S, 0.048 * S]) {
        const riv = makeMesh(`barrel_handle_rivet_${sideTag}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(hx + sx * 0.011 * S, hy + 0.020 * S, rz);
        animGroup.add(riv);
      }
    }

    for (const [bIdx, bAng] of postAngles.entries()) {
      const pad = makeMesh(`barrel_bumper_pad_${bIdx + 1}`, padGeo, matRubber);
      const padR = L.rBelly + 0.005 * S;
      pad.position.set(Math.sin(bAng) * padR, L.baseH + L.drumH * 0.125, Math.cos(bAng) * padR);
      pad.rotation.y = bAng;
      animGroup.add(pad);
    }

    plateGeo.dispose();
    rivetGeo.dispose();
    padGeo.dispose();
  }

  // 10. Tertiary: Front Explosive Hazard Stencil & Rear UN Spec Decal
  const matFrontHazard = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillRect(0, h - 28, w, 28);

    ctx2d.fillStyle = '#F2C94C';
    for (let sx = -40; sx < w + 40; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 22, 0);
      ctx2d.lineTo(sx + 6, 28);
      ctx2d.lineTo(sx - 16, 28);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 28);
      ctx2d.lineTo(sx + 22, h - 28);
      ctx2d.lineTo(sx + 6, h);
      ctx2d.lineTo(sx - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Hazard Flame Diamond
    const dx = w * 0.24;
    const dy = h * 0.50;
    const dr = 68;
    ctx2d.fillStyle = '#D92B2B';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr);
    ctx2d.lineTo(dx + dr, dy);
    ctx2d.lineTo(dx, dy + dr);
    ctx2d.lineTo(dx - dr, dy);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 7;
    ctx2d.stroke();

    // Stylized Flame Icon inside diamond
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - 38);
    ctx2d.quadraticCurveTo(dx + 28, dy - 6, dx + 18, dy + 22);
    ctx2d.quadraticCurveTo(dx, dy + 34, dx - 18, dy + 22);
    ctx2d.quadraticCurveTo(dx - 28, dy - 4, dx, dy - 38);
    ctx2d.fill();

    ctx2d.fillStyle = '#F2C94C';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - 12);
    ctx2d.quadraticCurveTo(dx + 12, dy + 6, dx + 6, dy + 20);
    ctx2d.quadraticCurveTo(dx, dy + 24, dx - 6, dy + 20);
    ctx2d.quadraticCurveTo(dx - 12, dy + 6, dx, dy - 12);
    ctx2d.fill();

    // Bold Warning Copy
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = '900 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DANGER', w * 0.42, h * 0.46, w * 0.52);

    ctx2d.fillStyle = '#B8232A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.label, w * 0.42, h * 0.68, w * 0.52);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('barrel_front_hazard_decal', bandMesh, matFrontHazard, [0.36 * S, 0.18 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_barrel_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4EBD6';
    ctx2d.fillRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UN 1203 · 200L', w * 0.5, 52, w - 48);

    for (let bx = 36; bx < w - 36; bx += 10) {
      ctx2d.fillRect(bx, 66, (bx % 20 === 0 ? 5 : 2), 36);
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05 });

  mountSurfaceDecal('barrel_rear_spec_decal', bandMesh, matRearSpec, [0.24 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 11. Strongly-Bound Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [beaconX, L.topDeckY + 0.082 * S, beaconZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_barrel_body',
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