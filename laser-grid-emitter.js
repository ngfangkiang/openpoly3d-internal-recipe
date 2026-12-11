// Asset: laser_grid_emitter | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Twin-pylon armored security laser grid emitter with hinged blast shutters, override lever & recessed lens bays.

export const meta = {
  id: 'laser_grid_emitter',
  name: 'Laser Grid Emitter',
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
  affordances: ['placeable_floor', 'kinetic_trap', 'security_barrier', 'toggleable_state', 'customizable_colorway'],
  sceneTags: ['scifi', 'laser', 'trap', 'security', 'trigger', 'emitter', 'barrier', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of floor threshold between emitter pylons for status VFX or floor trigger pads',
    top_stack: 'Top center of upper sensor bridge (or left pylon crown) for stacking alarms or signage',
    slot_1: 'Left pylon crown mount for auxiliary beacon or camera attachment',
    slot_2: 'Right pylon crown mount for auxiliary beacon or camera attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_industrial',
      options: ['hazard_industrial', 'cyber_sec', 'clean_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.10,
      max: 2.00,
      step: 0.10
    },
    beamCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTopBridge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.9,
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
      label: 'Hazard Laser Gate',
      values: { colorway: 'hazard_industrial', accentColor: '', gateWidth: 1.50, beamCount: 4, hasTopBridge: true, openAmount: 0.9, nightMode: false }
    },
    compact_min: {
      label: 'Compact Standby Barrier',
      values: { colorway: 'clean_lab', accentColor: '', gateWidth: 1.10, beamCount: 2, hasTopBridge: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Vault Grid',
      values: { colorway: 'cyber_sec', accentColor: '', gateWidth: 2.00, beamCount: 6, hasTopBridge: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Cyber Lockdown',
      values: { colorway: 'cyber_sec', accentColor: '#00E5FF', gateWidth: 1.60, beamCount: 5, hasTopBridge: true, openAmount: 1.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Top Amber Fence',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', gateWidth: 1.40, beamCount: 3, hasTopBridge: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'security_keycard_terminal',
    'floor_pressure_plate',
    'wall_mounted_sentry_camera',
    'power_junction_capacitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_industrial', 'cyber_sec', 'clean_lab'], 'hazard_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateWidth = clamp(options.gateWidth, 1.10, 2.00, 1.50);
  const beamCount = clampInt(options.beamCount, 2, 6, 4);
  const hasTopBridge = options.hasTopBridge !== undefined ? Boolean(options.hasTopBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.9);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateWidth, beamCount, hasTopBridge, openAmount, nightMode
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
    hazard_industrial: { hull: '#58616E', trim: '#2B3038', steel: '#B4C0CC', brass: '#D99B26', beam: '#FF2E4C', stripe: '#F2B83B' },
    cyber_sec:         { hull: '#384354', trim: '#1F2530', steel: '#9BA8B8', brass: '#5D8AA8', beam: '#00E5FF', stripe: '#00E5FF' },
    clean_lab:         { hull: '#DCE3EC', trim: '#434C59', steel: '#C2CDD9', brass: '#E07A38', beam: '#FF3B6B', stripe: '#E07A38' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
  const beamHex = resolveHex(accentColor, pal.beam);

  const pylonW = 0.28;
  const pylonD = 0.36;
  const pylonH = 1.38;
  const plinthH = 0.11;
  const plinthW = gateWidth + 0.16;
  const plinthD = 0.56;
  const pylonX = gateWidth * 0.5 - pylonW * 0.5;
  const innerHalfW = pylonX - pylonW * 0.5;
  const bayH = 0.92;
  const bayD = 0.20;
  const bayDepthX = 0.064;
  const bayCenterY = plinthH + 0.68;
  const pylonTopY = plinthH + pylonH;
  const bridgeH = 0.15;
  const bridgeD = 0.26;
  const bridgeY = pylonTopY - 0.04;
  const bridgeTopY = bridgeY + bridgeH;
  const isArmed = openAmount >= 0.25;
  const rBeam = 0.0085;
  const rLens = 0.032;
  const rBolt = 0.011;
  const rConduit = 0.018;
  const rBeacon = 0.048;
  const rCore = 0.034;

  const L = strictLayout({
    gateWidth, beamCount, hasTopBridge: hasTopBridge ? 1 : 0, openAmount,
    pylonW, pylonD, pylonH, plinthH, plinthW, plinthD,
    pylonX, innerHalfW, bayH, bayD, bayDepthX, bayCenterY,
    pylonTopY, bridgeH, bridgeD, bridgeY, bridgeTopY,
    rBeam, rLens, rBolt, rConduit, rBeacon, rCore
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matHull = makeMat('mat_emitter_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.48, metalness: 0.16, hdrMetalness: 0.32,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_emitter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_emitter_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_emitter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_emitter_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLaser = makeMat('mat_emitter_laser', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.08,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.65 : (isArmed ? 1.15 : 0.22),
    dayEmissive: beamHex, dayEmissiveIntensity: isArmed ? 1.15 : 0.22,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_emitter_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + 14, h);
      ctx2d.lineTo(i + 14 + h * 0.55, 0);
      ctx2d.lineTo(i + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LASER GRID', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  const matScreenDecal = makeCanvasDecal('mat_emitter_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = beamHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = beamHex;
    for (let r = 0; r < 3; r++) {
      ctx2d.fillRect(18, 22 + r * 16, w - 36, 4);
    }
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(isArmed ? 'GRID ARMED' : 'STANDBY', w * 0.5, h * 0.76, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.45,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
    const bHex = rHex(applied.accentColor, p.beam);
    const armed = clamp(applied.openAmount, 0, 1, 0.9) >= 0.25;
    if (matByName.mat_emitter_hull) matByName.mat_emitter_hull.color.set(p.hull);
    if (matByName.mat_emitter_trim) matByName.mat_emitter_trim.color.set(p.trim);
    if (matByName.mat_emitter_steel) matByName.mat_emitter_steel.color.set(p.steel);
    if (matByName.mat_emitter_brass) matByName.mat_emitter_brass.color.set(p.brass);
    if (matByName.mat_emitter_laser) {
      matByName.mat_emitter_laser.color.set(bHex);
      setDayEmissive(matByName.mat_emitter_laser, bHex, armed ? 1.15 : 0.22);
      setNightEmissive(matByName.mat_emitter_laser, bHex, 1.65);
    }
    if (matByName.mat_emitter_screen_decal) {
      setDayEmissive(matByName.mat_emitter_screen_decal, bHex, 0.45);
      setNightEmissive(matByName.mat_emitter_screen_decal, bHex, 1.15);
    }
  });

  // 1. Floor Threshold Plinth & Stabilizer Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 2, smoothVal, 0.95));
  const plinthMesh = markNamedPart(makeMesh('emitter_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const treadGeo = makeRoundedBox(L.innerHalfW * 1.92, 0.022, 0.24, 0.008, 1, 2.5);
  const treadMesh = markNamedPart(makeMesh('threshold_rail_plate', treadGeo, matSteel));
  treadMesh.position.set(0, L.plinthH + 0.005, 0);
  animGroup.add(treadMesh);
  treadGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.055, 0.14, 0.014, 1, 2.6, 0.90));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.04);
      const fz = sz * (L.plinthD * 0.5 - 0.06);
      const foot = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHull);
      foot.position.set(fx, 0.0275, fz);
      animGroup.add(foot);
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(fx + sx * 0.02, 0.058, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();

  mountSurfaceDecal('plinth_hazard_front', plinthMesh, matHazardDecal, [Math.min(0.68, L.innerHalfW * 1.35), 0.068], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: animGroup
  });
  mountSurfaceDecal('plinth_hazard_rear', plinthMesh, matHazardDecal, [Math.min(0.68, L.innerHalfW * 1.35), 0.068], {
    face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: animGroup
  });

  // 2. Central Front Diagnostic Console & Spinning Capacitor Core (core_pivot)
  const consoleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.15, 0.16, 0.016, 2, 2.4, 0.88));
  const consoleBase = markNamedPart(makeMesh('diagnostic_console', consoleBaseGeo, matHull));
  consoleBase.position.set(0, L.plinthH + 0.065, L.plinthD * 0.5 - 0.09);
  animGroup.add(consoleBase);
  consoleBaseGeo.dispose();

  mountSurfaceDecal('console_status_screen', consoleBase, matScreenDecal, [0.22, 0.085], {
    face: '+z', offsetUV: [0, 0.005], surfaceOffset: 0.0045, parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.175, L.plinthD * 0.5 - 0.09], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('capacitor_core_crystal', coreCrystalGeo, matLaser, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreDomeGeo = makeLatheProfile([
    [0, 0], [0.056, 0], [0.056, 0.035], [0.048, 0.072], [0.026, 0.095], [0, 0.102]
  ], 16);
  const coreDome = makeMesh('capacitor_core_dome', coreDomeGeo, matGlass, false);
  coreDome.position.set(0, L.plinthH + 0.132, L.plinthD * 0.5 - 0.09);
  animGroup.add(coreDome);
  coreDomeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.066, 0], [0.066, 0.022], [0.052, 0.026], [0, 0.026]
  ], 16);
  const coreCollar = makeMesh('capacitor_core_collar', collarGeo, matBrass);
  coreCollar.position.set(0, L.plinthH + 0.125, L.plinthD * 0.5 - 0.09);
  animGroup.add(coreCollar);
  collarGeo.dispose();

  // 3. Twin Armored Emitter Pylons + Recessed Lens Bays + Hinged Blast Shutters
  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.024, 2, smoothVal, 0.94));
  const pylonFootCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.05, 0.14, L.pylonD + 0.05, 0.018, 2, 2.5, 0.92));
  const pylonCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.03, 0.10, L.pylonD + 0.03, 0.016, 2, 2.5, 0.88));
  const rearBayGeo = makeRecessedPanel(L.pylonW * 0.68, L.pylonH * 0.44, 0.056, 0.026, 0.030, 0.008, { upAxis: '-z' });
  const finGeo = makeRoundedBox(L.pylonW * 0.50, 0.016, 0.024, 0.004, 1, 2.5);
  const lensNozzleGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens * 0.92, 0.018], [L.rLens * 0.74, 0.026], [0, 0.026]
  ], 14);
  const lensCoreGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.56, 0], [L.rLens * 0.48, 0.012], [0, 0.015]
  ], 12);
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.028], [0, 0.028]
  ], 14);
  const beaconBulbGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.58, 0.045], [0, 0.058]
  ], 12);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.048], [L.rBeacon * 0.68, 0.082], [0, 0.092]
  ], 14);
  const shutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.bayD * 0.5, -L.bayH * 0.48], [L.bayD * 0.5, -L.bayH * 0.48], [L.bayD * 0.5, L.bayH * 0.48], [-L.bayD * 0.5, L.bayH * 0.48]],
    0.020, 0.005, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
  ));

  const beamYs = [];
  for (let i = 0; i < L.beamCount; i++) {
    const frac = L.beamCount === 1 ? 0.5 : i / (L.beamCount - 1);
    beamYs.push(L.bayCenterY - L.bayH * 0.36 + frac * (L.bayH * 0.72));
  }

  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const px = sx * L.pylonX;
    const innerX = sx * L.innerHalfW;

    const pylon = markNamedPart(makeMesh(`pylon_body_${side}`, pylonBodyGeo, matHull));
    pylon.position.set(px, L.plinthH + L.pylonH * 0.5 - 0.01, 0);
    animGroup.add(pylon);

    const collar = makeMesh(`pylon_base_collar_${side}`, pylonFootCollarGeo, matTrim);
    collar.position.set(px, L.plinthH + 0.06, 0);
    animGroup.add(collar);

    const crown = markNamedPart(makeMesh(`pylon_crown_${side}`, pylonCrownGeo, matTrim));
    crown.position.set(px, L.pylonTopY - 0.04, 0);
    animGroup.add(crown);

    // Front vertical armor rib for 3/4 silhouette read
    const frontRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, L.pylonH * 0.72, 0.028, 0.008, 1, 2.5));
    const frontRib = makeMesh(`pylon_front_rib_${side}`, frontRibGeo, matSteel);
    frontRib.position.set(px + sx * 0.055, L.bayCenterY, L.pylonD * 0.5 + 0.006);
    animGroup.add(frontRib);
    frontRibGeo.dispose();

    // Rear recessed radiator fin bay (back_34 detail)
    const rearBay = makeMesh(`pylon_rear_radiator_${side}`, rearBayGeo, matTrim);
    rearBay.position.set(px, L.bayCenterY, -L.pylonD * 0.5 - 0.018);
    animGroup.add(rearBay);

    for (let fi = 0; fi < 5; fi++) {
      const fy = L.bayCenterY - L.pylonH * 0.16 + fi * (L.pylonH * 0.08);
      const fin = makeMesh(`pylon_fin_${side}_${fi}`, finGeo, matSteel);
      fin.position.set(px, fy, -L.pylonD * 0.5 - 0.026);
      animGroup.add(fin);
    }

    // Power conduit loop from plinth into outer pylon side
    const conduitPts = [
      [px + sx * (L.pylonW * 0.42), L.plinthH - 0.01, -0.08],
      [px + sx * (L.pylonW * 0.5 + 0.065), L.plinthH + 0.12, -0.08],
      [px + sx * (L.pylonW * 0.5 + 0.068), L.plinthH + 0.34, -0.04],
      [px + sx * (L.pylonW * 0.42), L.plinthH + 0.42, -0.02]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 12, 8, { profile: 'round', capEnds: true });
    const conduit = makeMesh(`pylon_conduit_${side}`, conduitGeo, matBrass);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // Top warning beacon strobe (top_down & night detail)
    const beaconBase = makeMesh(`pylon_beacon_base_${side}`, beaconBaseGeo, matSteel);
    beaconBase.position.set(px, L.pylonTopY + 0.005, 0);
    animGroup.add(beaconBase);
    const beaconBulb = makeMesh(`pylon_beacon_bulb_${side}`, beaconBulbGeo, matLaser, false);
    beaconBulb.position.set(px, L.pylonTopY + 0.025, 0);
    animGroup.add(beaconBulb);
    const beaconDome = makeMesh(`pylon_beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
    beaconDome.position.set(px, L.pylonTopY + 0.025, 0);
    animGroup.add(beaconDome);

    // Inner recessed optical emitter bay (proud of inner pylon wall -> zero Z-fighting)
    const innerBayGeo = makeRecessedPanel(L.bayDepthX, L.bayH, L.bayD, 0.026, 0.036, 0.007, {
      upAxis: side === 'l' ? '-x' : '+x'
    });
    const innerBay = markNamedPart(makeMesh(`emitter_bay_${side}`, innerBayGeo, matTrim));
    innerBay.position.set(innerX - sx * 0.022, L.bayCenterY, 0);
    animGroup.add(innerBay);
    innerBayGeo.dispose();

    // Emitter lens nozzles inside bay
    const lensMountX = innerX - sx * 0.020;
    for (let bi = 0; bi < beamYs.length; bi++) {
      const nozzle = makeMesh(`emitter_nozzle_${side}_${bi}`, lensNozzleGeo, matSteel);
      nozzle.rotation.z = side === 'l' ? Math.PI * 0.5 : -Math.PI * 0.5;
      nozzle.position.set(lensMountX, beamYs[bi], 0);
      animGroup.add(nozzle);

      const diode = makeMesh(`emitter_diode_${side}_${bi}`, lensCoreGeo, matLaser, false);
      diode.rotation.z = side === 'l' ? Math.PI * 0.5 : -Math.PI * 0.5;
      diode.position.set(lensMountX - sx * 0.020, beamYs[bi], 0);
      animGroup.add(diode);
    }

    // Articulated armored blast shutter (door_l_pivot / door_r_pivot)
    const hingeX = innerX - sx * 0.060;
    const hingeZ = L.bayD * 0.5;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.bayCenterY, hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 110] } : { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const openAngle = sx * (openAmount * 1.75);
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, openAngle, 0] });

    const shutter = markNamedPart(makeMesh(`shutter_plate_${side}`, shutterGeo, matHull));
    shutter.position.set(-sx * 0.008, 0, -L.bayD * 0.5);
    doorOffset.add(shutter);

    // Hinge knuckles bridging shutter to bay frame
    for (const ky of [-L.bayH * 0.34, L.bayH * 0.34]) {
      const knuckle = makeStrutBetween(
        `shutter_hinge_${side}_${ky > 0 ? 't' : 'b'}`,
        [hingeX + sx * 0.024, L.bayCenterY + ky, hingeZ - 0.012],
        [hingeX, L.bayCenterY + ky, hingeZ],
        0.012, matBrass, { embed: 0.008, parent: animGroup }
      );
      void knuckle;
    }
  }
  pylonBodyGeo.dispose(); pylonFootCollarGeo.dispose(); pylonCrownGeo.dispose();
  rearBayGeo.dispose(); finGeo.dispose(); lensNozzleGeo.dispose(); lensCoreGeo.dispose();
  beaconBaseGeo.dispose(); beaconBulbGeo.dispose(); beaconDomeGeo.dispose(); shutterGeo.dispose(); boltGeo.dispose();

  // 4. Hero Asymmetry: Right-Pylon Manual Override Lever (lever_pivot) & Left-Pylon Telemetry Antenna
  const boxX = -L.pylonX - L.pylonW * 0.5 - 0.022;
  const boxY = L.plinthH + 0.64;
  const breakerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.22, 0.16, 0.012, 1, 2.5));
  const breakerBox = markNamedPart(makeMesh('override_breaker_box', breakerBoxGeo, matTrim));
  breakerBox.position.set(boxX, boxY, 0.02);
  animGroup.add(breakerBox);
  breakerBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [boxX - 0.032, boxY, 0.02], {
    role: 'override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(0.5 - openAmount) * 1.15, 0, 0] });
  makeStrutBetween('override_lever_arm', [0, 0, 0], [-0.035, 0.13, 0], 0.010, matSteel, { embed: 0.010, parent: leverOffset });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.034, 0.078, 0.010, 1, 2.4));
  const leverGrip = markNamedPart(makeMesh('override_lever_grip', gripGeo, matBrass));
  leverGrip.position.set(-0.045, 0.135, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // Left-pylon asymmetric telemetry sensor dish
  const antBaseX = L.pylonX + L.pylonW * 0.5 + 0.016;
  const antBaseY = L.plinthH + 1.04;
  makeStrutBetween('telemetry_mast', [antBaseX - 0.03, antBaseY, -0.02], [antBaseX + 0.065, antBaseY + 0.12, -0.02], 0.010, matSteel, { embed: 0.015, parent: animGroup });
  const dishGeo = makeLatheProfile([
    [0, 0], [0.022, 0.004], [0.056, 0.018], [0.068, 0.032], [0.062, 0.036], [0.020, 0.014], [0, 0.010]
  ], 14);
  const dish = markNamedPart(makeMesh('telemetry_dish', dishGeo, matHull));
  dish.position.set(antBaseX + 0.065, antBaseY + 0.12, -0.02);
  dish.rotation.set(0.35, 0, -0.68);
  animGroup.add(dish);
  dishGeo.dispose();

  // 5. Optional Upper Armored Sensor Bridge (structure knob: hasTopBridge)
  if (hasTopBridge) {
    const bridgeW = L.gateWidth + 0.04;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeH, L.bridgeD, 0.020, 2, smoothVal, 0.94));
    const bridgeMesh = markNamedPart(makeMesh('emitter_top_bridge', bridgeGeo, matHull));
    bridgeMesh.position.set(0, L.bridgeY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const bridgeTrimGeo = makeRoundedBox(L.innerHalfW * 1.90, 0.038, L.bridgeD + 0.024, 0.008, 1, 2.5);
    const bridgeTrim = makeMesh('emitter_bridge_trim', bridgeTrimGeo, matTrim);
    bridgeTrim.position.set(0, L.bridgeY + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeTrim);
    bridgeTrimGeo.dispose();

    // Top bridge status eye
    const eyeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.08, 0.05, 0.012, 1, 2.4));
    const eyeHousing = makeMesh('bridge_sensor_pod', eyeHousingGeo, matTrim);
    eyeHousing.position.set(0, L.bridgeY + L.bridgeH * 0.5, L.bridgeD * 0.5 + 0.018);
    animGroup.add(eyeHousing);
    eyeHousingGeo.dispose();

    const eyeLensGeo = makeRoundedBox(0.12, 0.032, 0.018, 0.006, 1, 2.4);
    const eyeLens = makeMesh('bridge_sensor_lens', eyeLensGeo, matLaser, false);
    eyeLens.position.set(0, L.bridgeY + L.bridgeH * 0.5, L.bridgeD * 0.5 + 0.040);
    animGroup.add(eyeLens);
    eyeLensGeo.dispose();
  }

  // 6. Active Laser Grid Beams (embedded into emitter lenses & rails -> zero floating)
  if (isArmed) {
    const beamSpanX = L.innerHalfW - 0.025;
    for (let bi = 0; bi < beamYs.length; bi++) {
      makeStrutBetween(
        `laser_beam_h_${bi}`,
        [-beamSpanX, beamYs[bi], 0],
        [beamSpanX, beamYs[bi], 0],
        L.rBeam, matLaser, { embed: 0.018, radialSeg: 8, shadow: false, parent: animGroup }
      );
    }

    if (hasTopBridge) {
      const vCols = Math.max(2, Math.min(4, Math.round(L.gateWidth * 2)));
      for (let vi = 0; vi < vCols; vi++) {
        const vx = -L.innerHalfW * 0.68 + (vi / (vCols - 1)) * (L.innerHalfW * 1.36);
        makeStrutBetween(
          `laser_beam_v_${vi}`,
          [vx, L.plinthH + 0.01, 0],
          [vx, L.bridgeY + 0.01, 0],
          L.rBeam * 0.85, matLaser, { embed: 0.018, radialSeg: 8, shadow: false, parent: animGroup }
        );
      }
    } else {
      // Crossed diagonal laser beams anchored into the upper/lower lens nozzles
      makeStrutBetween(
        'laser_beam_diag_1',
        [-beamSpanX, beamYs[0], 0],
        [beamSpanX, beamYs[beamYs.length - 1], 0],
        L.rBeam * 0.82, matLaser, { embed: 0.018, radialSeg: 8, shadow: false, parent: animGroup }
      );
      makeStrutBetween(
        'laser_beam_diag_2',
        [beamSpanX, beamYs[0], 0],
        [-beamSpanX, beamYs[beamYs.length - 1], 0],
        L.rBeam * 0.82, matLaser, { embed: 0.018, radialSeg: 8, shadow: false, parent: animGroup }
      );
    }
  }

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.016, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [hasTopBridge ? 0 : L.pylonX, hasTopBridge ? L.bridgeTopY : L.pylonTopY + 0.115, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pylonX, L.pylonTopY + 0.115, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.pylonX, L.pylonTopY + 0.115, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthMesh, { name: 'col_emitter_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  const pylonLNode = animGroup.getObjectByName('pylon_body_l');
  const pylonRNode = animGroup.getObjectByName('pylon_body_r');
  if (pylonLNode) addAutoCollider(pylonLNode, { name: 'col_pylon_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (pylonRNode) addAutoCollider(pylonRNode, { name: 'col_pylon_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (hasTopBridge) {
    const bridgeNode = animGroup.getObjectByName('emitter_top_bridge');
    if (bridgeNode) addAutoCollider(bridgeNode, { name: 'col_top_bridge', type: 'box', parentNode: animGroup, layer: 'prop' });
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