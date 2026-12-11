// Asset: sewer_manhole_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial municipal sewer manhole hatch with hollow shaft, ladder rungs, hinged cast-iron lid, and optional safety bollards/wheel lock.

export const meta = {
  id: 'sewer_manhole_hatch',
  name: 'Sewer Manhole Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'level_entrance', 'customizable_colorway'],
  sceneTags: ['sewer', 'manhole', 'hatch', 'urban', 'industrial', 'utility', 'trigger', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow sewer shaft for steam VFX, glowing pickup, or subterranean trigger',
    top_stack: 'Top center of hinged manhole lid for stacking cones, crates, or props',
    slot_1: 'Concrete apron side corner for traffic cone, lantern, or maintenance tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'hazard_yellow', 'rust_industrial']
    },
    hatchDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasSafetyBollards: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWheelLock: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Municipal Street Hatch',
      values: { colorway: 'municipal_iron', hatchDiameter: 1.00, hasSafetyBollards: true, hasWheelLock: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Manhole',
      values: { colorway: 'municipal_iron', hatchDiameter: 0.80, hasSafetyBollards: false, hasWheelLock: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Pressurized Access Hatch',
      values: { colorway: 'hazard_yellow', hatchDiameter: 1.25, hasSafetyBollards: true, hasWheelLock: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Maintenance Open Hatch',
      values: { colorway: 'hazard_yellow', hatchDiameter: 1.05, hasSafetyBollards: true, hasWheelLock: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rusted Valve-Lock Bunker Hatch',
      values: { colorway: 'rust_industrial', hatchDiameter: 1.10, hasSafetyBollards: false, hasWheelLock: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_traffic_cone',
    'industrial_steam_valve',
    'portable_work_lantern',
    'sewer_drain_grate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'hazard_yellow', 'rust_industrial'], 'municipal_iron');
  const hatchDiameter = clamp(options.hatchDiameter, 0.80, 1.30, 1.00);
  const hasSafetyBollards = options.hasSafetyBollards !== undefined ? Boolean(options.hasSafetyBollards) : true;
  const hasWheelLock = Boolean(options.hasWheelLock);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, hatchDiameter, hasSafetyBollards, hasWheelLock, openAmount, nightMode, scale: scaleVal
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
    municipal_iron: {
      concrete: '#7A828E',
      iron: '#3E4652',
      ironDark: '#2C323B',
      trim: '#D4A24C',
      hazard: '#E8A828',
      rubber: '#252930',
      sump: '#1E2D2B',
      glow: '#FF9E2C',
      sumpGlow: '#2EE6A6'
    },
    hazard_yellow: {
      concrete: '#737A84',
      iron: '#444C58',
      ironDark: '#2B3038',
      trim: '#F0B429',
      hazard: '#F5B81D',
      rubber: '#23272E',
      sump: '#1B2A2E',
      glow: '#00E5FF',
      sumpGlow: '#00E5FF'
    },
    rust_industrial: {
      concrete: '#78736C',
      iron: '#5A4338',
      ironDark: '#3B2D26',
      trim: '#C87D44',
      hazard: '#C94B3B',
      rubber: '#2A2523',
      sump: '#232A1F',
      glow: '#FF7A2F',
      sumpGlow: '#7CE84B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;

  const S = scaleVal;
  const rLid = hatchDiameter * 0.5 * S;
  const rShaft = rLid * 0.80;
  const rCollarOuter = rLid + 0.105 * S;
  const rApronOuter = rCollarOuter + 0.145 * S;
  const apronH = 0.105 * S;
  const collarH = 0.068 * S;
  const lidSeatY = apronH + collarH;
  const lidThick = 0.048 * S;
  const lidDomeH = 0.018 * S;
  const lidHingeY = lidSeatY + lidThick * 0.58;
  const lidHingeZ = -(rLid + 0.044 * S);
  const lidLocalY = lidSeatY - lidHingeY;
  const lidCenterLocalZ = -lidHingeZ;
  const wheelH = 0.145 * S;
  const rWheel = Math.min(0.165 * S, rLid * 0.34);
  const bollardX = rCollarOuter + 0.068 * S;
  const bollardH = 0.24 * S;
  const rBollard = 0.022 * S;
  const smoothVal = roleProfile.smoothness || 2.45;
  const L = strictLayout({
    S, rLid, rShaft, rCollarOuter, rApronOuter, apronH, collarH,
    lidSeatY, lidThick, lidDomeH, lidHingeY, lidHingeZ, lidLocalY, lidCenterLocalZ,
    wheelH, rWheel, bollardX, bollardH, rBollard, smoothVal
  });

  const matConcrete = makeMat('mat_hatch_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_hatch_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIronDark = makeMat('mat_hatch_iron_dark', 'metal_hardware', {
    color: pal.ironDark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal'
  });
  const matTrim = makeMat('mat_hatch_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_hatch_hazard', 'primary_surface', {
    color: pal.hazard, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSump = makeMat('mat_hatch_sump', 'stone_mineral', {
    color: pal.sump, roughness: 0.22, metalness: 0.12
  });
  const matGlow = makeMat('mat_hatch_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.12,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });
  const matSumpGlow = makeMat('mat_hatch_sump_glow', 'emissive_core', {
    color: pal.sumpGlow, roughness: 0.18, metalness: 0.08,
    emissive: pal.sumpGlow, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: pal.sumpGlow, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.sumpGlow, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    if (matByName.mat_hatch_concrete) matByName.mat_hatch_concrete.color.set(p.concrete);
    if (matByName.mat_hatch_iron) matByName.mat_hatch_iron.color.set(p.iron);
    if (matByName.mat_hatch_iron_dark) matByName.mat_hatch_iron_dark.color.set(p.ironDark);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_hazard) matByName.mat_hatch_hazard.color.set(p.hazard);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_sump) matByName.mat_hatch_sump.color.set(p.sump);
    if (matByName.mat_hatch_glow) {
      matByName.mat_hatch_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_hatch_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_hatch_glow, p.glow, 1.55);
    }
    if (matByName.mat_hatch_sump_glow) {
      matByName.mat_hatch_sump_glow.color.set(p.sumpGlow);
      setDayEmissive(matByName.mat_hatch_sump_glow, p.sumpGlow, 0.12);
      setNightEmissive(matByName.mat_hatch_sump_glow, p.sumpGlow, 1.15);
    }
  });

  // Build 2D polygon rings for true hollow shaft geometry
  const ringSeg = lodSeg(24, 16);
  const apronPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    apronPts.push([Math.cos(a) * L.rApronOuter, Math.sin(a) * L.rApronOuter]);
  }
  const shaftHolePts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = -(i / ringSeg) * Math.PI * 2;
    shaftHolePts.push([Math.cos(a) * L.rShaft, Math.sin(a) * L.rShaft]);
  }
  const collarOuterPts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    collarOuterPts.push([Math.cos(a) * L.rCollarOuter, Math.sin(a) * L.rCollarOuter]);
  }
  const shaftInnerHolePts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = -(i / ringSeg) * Math.PI * 2;
    shaftInnerHolePts.push([Math.cos(a) * (L.rShaft - 0.032 * S), Math.sin(a) * (L.rShaft - 0.032 * S)]);
  }
  const shaftWallOuterPts = [];
  for (let i = 0; i < ringSeg; i++) {
    const a = (i / ringSeg) * Math.PI * 2;
    shaftWallOuterPts.push([Math.cos(a) * (L.rShaft + 0.012 * S), Math.sin(a) * (L.rShaft + 0.012 * S)]);
  }

  // Primary: Concrete street apron with true hollow circular bore
  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, L.apronH - 0.016 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 3, bevelSegments: 2, holes: [shaftHolePts]
  }));
  const apronMesh = markNamedPart(makeMesh('manhole_concrete_apron', apronGeo, matConcrete));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  apronMesh.userData.aoOccluder = false;
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Primary: Cast-iron circular collar ring seated above concrete apron
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarOuterPts, L.collarH, 0.008 * S, {
    axis: 'y', bevelSegments: 2, holes: [shaftHolePts]
  }));
  const collarMesh = markNamedPart(makeMesh('manhole_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.apronH + L.collarH * 0.5 - 0.004 * S, 0);
  collarMesh.userData.aoOccluder = false;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Secondary: Dark inner shaft liner ring + recessed sump floor & drain grate
  const shaftWallH = L.apronH + L.collarH - 0.036 * S;
  const shaftWallGeo = makeBeveledExtrude(shaftWallOuterPts, shaftWallH, 0.004 * S, {
    axis: 'y', bevelSegments: 1, holes: [shaftInnerHolePts]
  });
  const shaftWallMesh = markNamedPart(makeMesh('manhole_shaft_wall', shaftWallGeo, matIronDark));
  shaftWallMesh.position.set(0, 0.018 * S + shaftWallH * 0.5, 0);
  shaftWallMesh.userData.aoOccluder = false;
  animGroup.add(shaftWallMesh);
  shaftWallGeo.dispose();

  const sumpGeo = makeLatheProfile([
    [0, 0], [L.rShaft + 0.004 * S, 0], [L.rShaft + 0.004 * S, 0.018 * S], [0, 0.018 * S]
  ], ringSeg);
  const sumpMesh = markNamedPart(makeMesh('manhole_sump_floor', sumpGeo, matSump));
  sumpMesh.position.set(0, 0.006 * S, 0);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  // Subtle subterranean sump glow ring inside shaft bottom
  const sumpGlowGeo = new THREE.TorusGeometry(L.rShaft * 0.62, 0.010 * S, 6, lodSeg(18, 12));
  const sumpGlowMesh = makeMesh('manhole_sump_glow_ring', sumpGlowGeo, matSumpGlow, false);
  sumpGlowMesh.rotation.x = Math.PI / 2;
  sumpGlowMesh.position.set(0, 0.028 * S, 0);
  animGroup.add(sumpGlowMesh);
  sumpGlowGeo.dispose();

  // Drain grate bars across shaft sump floor
  for (let i = 0; i < 4; i++) {
    const gx = (-0.54 + i * 0.36) * L.rShaft;
    const halfSpan = Math.sqrt(Math.max(0.01, L.rShaft * L.rShaft - gx * gx)) * 0.90;
    const barGeo = makeRoundedBox(0.022 * S, 0.014 * S, halfSpan * 2, 0.004 * S, 1, 2.4);
    const bar = makeMesh(`manhole_sump_grate_${i + 1}`, barGeo, matIronDark);
    bar.position.set(gx, 0.032 * S, 0);
    animGroup.add(bar);
    barGeo.dispose();
  }

  // Interior steel ladder rungs anchored on front (+Z) inner shaft wall
  const rungW = Math.min(0.24 * S, L.rShaft * 0.72);
  const rungZWall = L.rShaft - 0.018 * S;
  const rungZInner = L.rShaft - 0.088 * S;
  for (let ri = 0; ri < 2; ri++) {
    const ry = 0.055 * S + ri * 0.068 * S;
    const rungGeo = makeTaperedTube([
      [-rungW * 0.5, ry, rungZWall],
      [-rungW * 0.5, ry, rungZInner],
      [rungW * 0.5, ry, rungZInner],
      [rungW * 0.5, ry, rungZWall]
    ], 0.011 * S, lodSeg(14, 10), 6);
    const rung = markNamedPart(makeMesh(`manhole_ladder_rung_${ri + 1}`, rungGeo, matTrim));
    animGroup.add(rung);
    rungGeo.dispose();
  }

  // Tertiary: 8 chunky hex-domed anchor bolts around cast-iron collar flange
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.026 * S]
  ], 6));
  const boltR = L.rLid + 0.055 * S;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`manhole_collar_bolt_${i + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(a) * boltR, L.lidSeatY - 0.006 * S, Math.sin(a) * boltR);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Rear heavy hinge knuckle lugs + horizontal hinge pin at Z = L.lidHingeZ
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.086 * S, 0.010 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    const lug = markNamedPart(makeMesh(`manhole_hinge_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIronDark));
    lug.position.set(sx * 0.115 * S, L.lidHingeY - 0.014 * S, L.lidHingeZ + 0.006 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.165 * S], [0.020 * S, -0.165 * S], [0.020 * S, 0.165 * S], [0, 0.165 * S]
  ], 10));
  const pinMesh = markNamedPart(makeMesh('manhole_hinge_pin', pinGeo, matTrim));
  pinMesh.rotation.z = Math.PI / 2;
  pinMesh.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // Front (+Z) locking latch housing + glowing status indicator beacon
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.064 * S, 0.095 * S, 0.012 * S, 2, L.smoothVal));
  const latchBase = markNamedPart(makeMesh('manhole_latch_housing', latchBaseGeo, matIronDark));
  latchBase.position.set(0, L.apronH + 0.032 * S, L.rCollarOuter + 0.012 * S);
  animGroup.add(latchBase);
  latchBaseGeo.dispose();

  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const latchCatch = makeMesh('manhole_latch_catch', latchCatchGeo, matTrim);
  latchCatch.position.set(0, L.lidSeatY - 0.006 * S, L.rCollarOuter - 0.008 * S);
  animGroup.add(latchCatch);
  latchCatchGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.026 * S]
  ], 12);
  const beaconMesh = markNamedPart(makeMesh('manhole_status_beacon', beaconGeo, matGlow, false));
  beaconMesh.position.set(0, L.apronH + 0.062 * S, L.rCollarOuter + 0.034 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Rear rubber bumper stop behind hinge (strictly outside lid sweep arc)
  const stopGeo = makeRoundedBox(0.16 * S, 0.044 * S, 0.048 * S, 0.010 * S, 2, 2.4);
  const stopMesh = makeMesh('manhole_rear_bumper_stop', stopGeo, matRubber);
  stopMesh.position.set(0, L.apronH + 0.018 * S, L.lidHingeZ - 0.082 * S);
  animGroup.add(stopMesh);
  stopGeo.dispose();

  // Optional Structure #1: Twin side U-shaped hazard safety bollards (outside lid sweep plane)
  if (hasSafetyBollards) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 1, 2.6));
    const railSpanZ = L.rLid * 0.42;
    const railPts = [
      [0, L.apronH - 0.008 * S, -railSpanZ],
      [0, L.apronH + L.bollardH * 0.84, -railSpanZ],
      [0, L.apronH + L.bollardH, -railSpanZ * 0.68],
      [0, L.apronH + L.bollardH, railSpanZ * 0.68],
      [0, L.apronH + L.bollardH * 0.84, railSpanZ],
      [0, L.apronH - 0.008 * S, railSpanZ]
    ];
    const railGeo = makeTaperedTube(railPts, L.rBollard, lodSeg(20, 12), 8);
    const bandGeo = new THREE.CylinderGeometry(L.rBollard + 0.004 * S, L.rBollard + 0.004 * S, 0.036 * S, 8);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rail = markNamedPart(makeMesh(`manhole_safety_rail_${sideTag}`, railGeo, matHazard));
      rail.position.set(sx * L.bollardX, 0, 0);
      animGroup.add(rail);

      for (const sz of [-1, 1]) {
        const plate = makeMesh(`manhole_bollard_plate_${sideTag}_${sz > 0 ? 'f' : 'b'}`, plateGeo, matIronDark);
        plate.position.set(sx * L.bollardX, L.apronH + 0.008 * S, sz * railSpanZ);
        animGroup.add(plate);

        const band = makeMesh(`manhole_bollard_band_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bandGeo, matRubber);
        band.position.set(sx * L.bollardX, L.apronH + L.bollardH * 0.52, sz * railSpanZ);
        animGroup.add(band);
      }
    }
    plateGeo.dispose();
    railGeo.dispose();
    bandGeo.dispose();
  }

  // Zeroed Rest Pose Hinge Pivot (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  // Sculpted cast-iron manhole lid disc (watertight lathe profile with seating lip & subtle crown)
  const lidProfile = [
    [0, -0.016 * S],
    [L.rShaft - 0.014 * S, -0.016 * S],
    [L.rShaft - 0.008 * S, 0],
    [L.rLid, 0],
    [L.rLid, L.lidThick * 0.78],
    [L.rLid - 0.018 * S, L.lidThick],
    [L.rLid * 0.42, L.lidThick + L.lidDomeH],
    [0, L.lidThick + L.lidDomeH]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, lodSeg(28, 18)));
  const lidDisc = markNamedPart(makeMesh('manhole_lid_disc', lidGeo, matIron));
  lidDisc.position.set(0, L.lidLocalY, L.lidCenterLocalZ);
  lidOffset.add(lidDisc);
  lidGeo.dispose();

  // Underside rubber seal gasket + structural cross-ribs (detailed back/open underside view)
  const gasketGeo = new THREE.TorusGeometry(L.rShaft - 0.016 * S, 0.011 * S, 8, lodSeg(22, 14));
  const gasketMesh = makeMesh('manhole_lid_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.lidLocalY - 0.012 * S, L.lidCenterLocalZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const underRibGeo = makeRoundedBox(L.rShaft * 1.52, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4);
  for (let ui = 0; ui < 2; ui++) {
    const uRib = makeMesh(`manhole_lid_under_rib_${ui + 1}`, underRibGeo, matIronDark);
    uRib.position.set(0, L.lidLocalY - 0.018 * S, L.lidCenterLocalZ);
    uRib.rotation.y = ui * (Math.PI / 2);
    lidOffset.add(uRib);
  }
  underRibGeo.dispose();

  // Top outer tread ring + 8 chunky radial tread spokes (clear center plateau for emblem decal)
  const rimRingGeo = new THREE.TorusGeometry(L.rLid * 0.88, 0.014 * S, 8, lodSeg(26, 16));
  const rimRing = makeMesh('manhole_lid_rim_ring', rimRingGeo, matIronDark);
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(0, L.lidLocalY + L.lidThick + 0.004 * S, L.lidCenterLocalZ);
  lidOffset.add(rimRing);
  rimRingGeo.dispose();

  const spokeLen = L.rLid * 0.42;
  const spokeMidR = L.rLid * 0.64;
  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, spokeLen, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const spoke = makeMesh(`manhole_lid_spoke_${i + 1}`, spokeGeo, matIronDark);
    spoke.position.set(
      Math.sin(a) * spokeMidR,
      L.lidLocalY + L.lidThick + L.lidDomeH * 0.55,
      L.lidCenterLocalZ + Math.cos(a) * spokeMidR
    );
    spoke.rotation.y = a;
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Center raised medallion rim
  const bossRingGeo = new THREE.TorusGeometry(L.rLid * 0.40, 0.012 * S, 8, lodSeg(22, 14));
  const bossRing = makeMesh('manhole_lid_center_boss', bossRingGeo, matTrim);
  bossRing.rotation.x = Math.PI / 2;
  bossRing.position.set(0, L.lidLocalY + L.lidThick + L.lidDomeH + 0.002 * S, L.lidCenterLocalZ);
  lidOffset.add(bossRing);
  bossRingGeo.dispose();

  // Circular cast-iron municipal utility emblem decal (strictly clipCircle + shape: 'circle')
  const matLidDecal = makeCanvasDecal('mat_manhole_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#333A44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#6D7785';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEWER', cx, cy - 22, w * 0.62);
    ctx2d.fillStyle = '#CBD3DC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SECTOR 04', cx, cy + 20, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.32 });

  const emblemDia = L.rLid * 0.72;
  mountSurfaceDecal('manhole_lid_emblem', lidDisc, matLidDecal, [emblemDia, emblemDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // Twin hinge straps bridging lid edge cleanly into lid_pivot hinge pin
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const strap = markNamedPart(makeStrutBetween(
      `manhole_lid_hinge_strap_${sideTag}`,
      [sx * 0.072 * S, 0, 0],
      [sx * 0.072 * S, L.lidLocalY + L.lidThick * 0.68, L.lidCenterLocalZ - L.rLid * 0.76],
      [0.018 * S, 0.020 * S],
      matTrim,
      { embedA: 0.016 * S, embedB: 0.020 * S, radialSeg: 8, parent: lidOffset }
    ));
    strap.name = `manhole_lid_hinge_strap_${sideTag}`;
  }

  // Front chunky D-ring pull handle + locking hasp on lid front (+Z) rim
  const handleZ = L.lidCenterLocalZ + L.rLid * 0.76;
  const handleY = L.lidLocalY + L.lidThick + 0.010 * S;
  const handlePts = [
    [-0.085 * S, handleY - 0.012 * S, handleZ],
    [-0.085 * S, handleY + 0.052 * S, handleZ],
    [0.085 * S, handleY + 0.052 * S, handleZ],
    [0.085 * S, handleY - 0.012 * S, handleZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, lodSeg(14, 10), 8);
  const handleMesh = markNamedPart(makeMesh('manhole_lid_pull_handle', handleGeo, matHazard));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const hMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`manhole_lid_handle_mount_${sx > 0 ? 'l' : 'r'}`, hMountGeo, matIronDark);
    hm.position.set(sx * 0.085 * S, handleY, handleZ);
    lidOffset.add(hm);
  }
  hMountGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const haspMesh = makeMesh('manhole_lid_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, L.lidLocalY + L.lidThick * 0.28, L.lidCenterLocalZ + L.rLid + 0.016 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Optional Structure #2: Center submarine-style 4-spoke locking wheel on lid
  if (hasWheelLock) {
    const stemBaseY = L.lidLocalY + L.lidThick + L.lidDomeH - 0.010 * S;
    const wheelTopY = L.lidLocalY + L.lidThick + L.lidDomeH + L.wheelH;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.026 * S], [0.026 * S, 0.032 * S],
      [0.026 * S, L.wheelH], [0.040 * S, L.wheelH + 0.010 * S], [0, L.wheelH + 0.022 * S]
    ], 12));
    const stemMesh = markNamedPart(makeMesh('manhole_wheel_stem', stemGeo, matIronDark));
    stemMesh.position.set(0, stemBaseY, L.lidCenterLocalZ);
    lidOffset.add(stemMesh);
    stemGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.018 * S, 8, lodSeg(20, 14));
    const wheelRim = markNamedPart(makeMesh('manhole_lock_wheel_rim', wheelRimGeo, matHazard));
    wheelRim.rotation.x = Math.PI / 2;
    wheelRim.position.set(0, wheelTopY, L.lidCenterLocalZ);
    lidOffset.add(wheelRim);
    wheelRimGeo.dispose();

    const wSpokeGeo = makeRoundedBox(0.022 * S, 0.020 * S, L.rWheel * 1.92, 0.006 * S, 1, 2.4);
    for (let wi = 0; wi < 2; wi++) {
      const ws = makeMesh(`manhole_lock_wheel_spoke_${wi + 1}`, wSpokeGeo, matTrim);
      ws.position.set(0, wheelTopY, L.lidCenterLocalZ);
      ws.rotation.y = wi * (Math.PI / 2) + Math.PI / 4;
      lidOffset.add(ws);
    }
    wSpokeGeo.dispose();
  }

  // Standard sockets (top_stack co-moves with lidOffset)
  const topStackY = L.lidLocalY + L.lidThick + L.lidDomeH + (hasWheelLock ? L.wheelH + 0.022 * S : 0.006 * S);
  addSocket('interior_socket', animGroup, [0, L.apronH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, topStackY, L.lidCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rCollarOuter + 0.02 * S, L.apronH, L.rCollarOuter * 0.56], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  // Low-poly analytical physics colliders
  addAutoCollider([apronMesh, collarMesh], {
    name: 'col_manhole_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidDisc], {
    name: 'col_manhole_lid',
    type: 'box',
    parentNode: lidOffset,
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