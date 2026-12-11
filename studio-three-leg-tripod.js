// Asset: studio_three_leg_tripod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Three-leg telescoping camera tripod with central spider hub, optional mid-spreader,
// prismatic center column, 360-degree fluid pan base, and articulating tilt head + pan bar.

export const meta = {
  id: 'studio_three_leg_tripod',
  name: 'Studio Three-Leg Tripod',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camera_support', 'adjustable_height', 'tilt_head', 'customizable_colorway'],
  sceneTags: ['tripod', 'camera', 'studio', 'creator', 'photography', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Quick-release camera mounting plate on top of the articulating tilt head',
    interior_socket: 'Under-column counterweight hook for a stabilizing sandbag or accessory pouch',
    monitor_slot: 'Side cold-shoe boss on the spider hub for a field monitor or studio LED light'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_crimson',
      options: ['carbon_crimson', 'studio_silver', 'field_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    legSpreadDeg: {
      type: 'number',
      group: 'proportion',
      default: 24,
      min: 16,
      max: 34,
      step: 2
    },
    hasMidSpreader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Carbon Pro Tripod',
      values: {
        colorway: 'carbon_crimson',
        accentColor: '',
        tripodHeight: 1.32,
        legSpreadDeg: 24,
        hasMidSpreader: true,
        tiltAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Studio Rig',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        tripodHeight: 0.95,
        legSpreadDeg: 30,
        hasMidSpreader: false,
        tiltAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Cinema Tripod',
      values: {
        colorway: 'carbon_crimson',
        accentColor: '#FF9E2C',
        tripodHeight: 1.65,
        legSpreadDeg: 20,
        hasMidSpreader: true,
        tiltAmount: 0.4,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Studio Tally Rig',
      values: {
        colorway: 'carbon_crimson',
        accentColor: '#00E5FF',
        tripodHeight: 1.35,
        legSpreadDeg: 24,
        hasMidSpreader: true,
        tiltAmount: -0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Angle Field Tripod',
      values: {
        colorway: 'field_olive',
        accentColor: '#FF9E2C',
        tripodHeight: 1.05,
        legSpreadDeg: 34,
        hasMidSpreader: false,
        tiltAmount: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'studio_cinema_camera',
    'studio_softbox_keylight',
    'creator_boom_mic_stand',
    'studio_field_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_crimson', 'studio_silver', 'field_olive'], 'carbon_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.95, 1.65, 1.32);
  const legSpreadDeg = clamp(options.legSpreadDeg, 16, 34, 24);
  const hasMidSpreader = options.hasMidSpreader !== undefined ? Boolean(options.hasMidSpreader) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, legSpreadDeg, hasMidSpreader, tiltAmount, nightMode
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
    carbon_crimson: {
      carbon: '#2B3038',
      metal: '#48515E',
      rubber: '#20242A',
      accent: '#C93B4B',
      steel: '#B8C4D0',
      glow: '#00E5FF'
    },
    studio_silver: {
      carbon: '#5B6472',
      metal: '#AEB9C7',
      rubber: '#2B3038',
      accent: '#2F6FD6',
      steel: '#D8E1EA',
      glow: '#00E5FF'
    },
    field_olive: {
      carbon: '#3E4A3D',
      metal: '#5A6254',
      rubber: '#252924',
      accent: '#D4A24C',
      steel: '#B8C0B4',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.034;
  const headStackH = 0.235;
  const spiderY = tripodHeight - headStackH;
  const spreadRad = (legSpreadDeg * Math.PI) / 180;
  const rYoke = 0.068;
  const legDropY = spiderY - footH;
  const legRunR = legDropY * Math.tan(spreadRad);
  const rFootOrbit = rYoke + legRunR;
  const tSpread = 0.56;
  const spreadY = spiderY - legDropY * tSpread;
  const columnStroke = 0.22;
  const columnLift = Math.abs(tiltAmount) * 0.075;

  const L = strictLayout({
    tripodHeight,
    footH,
    headStackH,
    spiderY,
    spreadRad,
    rYoke,
    legDropY,
    legRunR,
    rFootOrbit,
    tSpread,
    spreadY,
    columnStroke,
    columnLift,
    rHub: 0.056,
    hubH: 0.076,
    rCol: 0.022,
    rUpper: 0.022,
    rMid: 0.0175,
    rLower: 0.013,
    rFootBase: 0.028,
    rPan: 0.048,
    panH: 0.046,
    headBaseH: 0.072,
    plateW: 0.088,
    plateH: 0.018,
    plateD: 0.112,
    panBarLen: 0.28,
    hasMidSpreader
  });

  const matCarbon = makeMat('mat_tripod_carbon', 'primary_surface', {
    color: pal.carbon,
    roughness: 0.44,
    metalness: 0.16,
    microKind: 'carbon_weave',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMetal = makeMat('mat_tripod_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_tripod_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_tripod_accent', 'metal_hardware', {
    color: accentHex,
    roughness: 0.24,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_tripod_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_tripod_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_tripod_glass', 'glass_clear', {
    color: '#AEE8F8',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tripod_carbon) matByName.mat_tripod_carbon.color.set(p.carbon);
    if (matByName.mat_tripod_metal) matByName.mat_tripod_metal.color.set(p.metal);
    if (matByName.mat_tripod_rubber) matByName.mat_tripod_rubber.color.set(p.rubber);
    if (matByName.mat_tripod_accent) matByName.mat_tripod_accent.color.set(aHex);
    if (matByName.mat_tripod_steel) matByName.mat_tripod_steel.color.set(p.steel);
    if (matByName.mat_tripod_glow) {
      matByName.mat_tripod_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tripod_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_tripod_glow, gHex, 1.45);
    }
  });

  // 1. Central Spider Crown Hub
  const spiderGeo = makeLatheProfile([
    [0, -L.hubH * 0.5],
    [L.rHub * 0.86, -L.hubH * 0.5],
    [L.rHub, -L.hubH * 0.34],
    [L.rHub, L.hubH * 0.32],
    [L.rHub * 0.82, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ], 18);
  const spiderHub = markNamedPart(makeMesh('tripod_spider_hub', spiderGeo, matMetal));
  spiderHub.position.set(0, L.spiderY, 0);
  animGroup.add(spiderHub);
  spiderGeo.dispose();

  const lockRingPts = makeCogPoints(16, L.rCol + 0.020, L.rCol + 0.015, 0.46);
  const lockRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockRingPts, 0.024, 0.004, { axis: 'y', bevelSegments: 1 }));
  const colLockRing = markNamedPart(makeMesh('tripod_column_lock_collar', lockRingGeo, matAccent));
  colLockRing.position.set(0, L.spiderY + L.hubH * 0.5 + 0.010, 0);
  animGroup.add(colLockRing);
  lockRingGeo.dispose();

  // Spirit bubble level on top-front shoulder of spider
  const levelBezelGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.015, 0.010], [0.011, 0.012], [0, 0.012]
  ], 12);
  const levelBezel = makeMesh('tripod_level_bezel', levelBezelGeo, matSteel);
  levelBezel.position.set(0.026, L.spiderY + L.hubH * 0.48, 0.036);
  const levelCore = makeMesh('tripod_level_bubble', new THREE.SphereGeometry(0.0095, 10, 8), matGlow, false);
  levelCore.scale.set(1, 0.55, 1);
  levelCore.position.set(0.026, L.spiderY + L.hubH * 0.48 + 0.010, 0.036);
  const levelGlass = makeMesh('tripod_level_glass', new THREE.SphereGeometry(0.0115, 10, 8), matGlass, false);
  levelGlass.scale.set(1, 0.62, 1);
  levelGlass.position.set(0.026, L.spiderY + L.hubH * 0.48 + 0.011, 0.036);
  animGroup.add(levelBezel, levelCore, levelGlass);
  levelBezelGeo.dispose();

  // Side accessory cold-shoe boss on +X face of spider hub (hosts monitor_slot)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.036, 0.034, 0.006, 2, 2.5));
  const coldShoeBoss = markNamedPart(makeMesh('tripod_accessory_boss', bossGeo, matMetal));
  coldShoeBoss.position.set(L.rHub + 0.008, L.spiderY, 0);
  const coldShoeLip = makeMesh('tripod_cold_shoe_rail', makeRoundedBox(0.010, 0.026, 0.026, 0.003, 1, 2.6), matAccent);
  coldShoeLip.position.set(L.rHub + 0.024, L.spiderY, 0);
  animGroup.add(coldShoeBoss, coldShoeLip);
  bossGeo.dispose();

  // Lower center column guide tube + counterweight hook
  const guideTubeLen = L.hasMidSpreader ? (L.spiderY - L.spreadY + 0.04) : 0.14;
  const guideGeo = makeLatheProfile([
    [0, -guideTubeLen],
    [L.rCol + 0.007, -guideTubeLen],
    [L.rCol + 0.007, 0.01],
    [0, 0.01]
  ], 14);
  const guideTube = makeMesh('tripod_column_guide_sleeve', guideGeo, matCarbon);
  guideTube.position.set(0, L.spiderY - L.hubH * 0.42, 0);
  animGroup.add(guideTube);
  guideGeo.dispose();

  const hookY = L.spiderY - L.hubH * 0.42 - guideTubeLen;
  const hookCapGeo = makeLatheProfile([
    [0, -0.022], [L.rCol + 0.010, -0.022], [L.rCol + 0.010, 0.006], [0, 0.006]
  ], 12);
  const hookCap = makeMesh('tripod_column_endcap', hookCapGeo, matAccent);
  hookCap.position.set(0, hookY, 0);
  const hookRing = markNamedPart(makeMesh('tripod_counterweight_hook', new THREE.TorusGeometry(0.018, 0.0045, 8, 14), matSteel));
  hookRing.position.set(0, hookY - 0.032, 0);
  animGroup.add(hookCap, hookRing);
  hookCapGeo.dispose();

  // 2. Three Telescoping Legs (0 deg, 120 deg, 240 deg)
  const LEG_ANGLES = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.054, 0.064, 0.009, 2, 2.4));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.018, 0.030, 0.005, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.064, 8);
  const flipLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.038, 0.022, 0.005, 1, 2.5));
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFootBase, 0],
    [L.rFootBase * 0.96, 0.010],
    [L.rLower + 0.008, L.footH],
    [L.rLower + 0.005, L.footH + 0.012],
    [0, L.footH + 0.012]
  ], 14);
  const footFerruleGeo = makeLatheProfile([
    [0, 0],
    [L.rLower + 0.007, 0],
    [L.rLower + 0.007, 0.014],
    [0, 0.014]
  ], 12);

  for (const [idx, ang] of LEG_ANGLES.entries()) {
    const legNum = idx + 1;
    const ux = Math.sin(ang);
    const uz = Math.cos(ang);
    const pTop = [ux * L.rYoke, L.spiderY, uz * L.rYoke];
    const pBot = [ux * L.rFootOrbit, L.footH, uz * L.rFootOrbit];

    // Spider Yoke + Angle Release Latch + Pivot Bolt
    const yoke = markNamedPart(makeMesh(`tripod_leg_${legNum}_yoke`, yokeGeo, matMetal));
    yoke.position.set(ux * (L.rYoke - 0.010), L.spiderY, uz * (L.rYoke - 0.010));
    yoke.rotation.y = ang;

    const latch = makeMesh(`tripod_leg_${legNum}_angle_latch`, latchGeo, matAccent);
    latch.position.set(ux * (L.rYoke + 0.008), L.spiderY + 0.030, uz * (L.rYoke + 0.008));
    latch.rotation.y = ang;

    const bolt = makeMesh(`tripod_leg_${legNum}_hinge_bolt`, boltGeo, matSteel);
    bolt.position.set(ux * L.rYoke, L.spiderY, uz * L.rYoke);
    bolt.rotation.order = 'YXZ';
    bolt.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(yoke, latch, bolt);

    // 3 Telescoping Leg Segments
    const pSec1End = lerp3(pTop, pBot, 0.42);
    const pSec2End = lerp3(pTop, pBot, 0.74);

    const upperLeg = markNamedPart(makeStrutBetween(
      `tripod_leg_${legNum}_upper`, pTop, pSec1End, L.rUpper, matCarbon,
      { parent: animGroup, embed: 0.014, radialSeg: 12 }
    ));
    void upperLeg;

    // Knurled foam comfort grip wrap on upper leg
    makeStrutBetween(
      `tripod_leg_${legNum}_grip`, lerp3(pTop, pBot, 0.08), lerp3(pTop, pBot, 0.26), L.rUpper + 0.005, matRubber,
      { parent: animGroup, embed: 0.004, radialSeg: 12 }
    );

    // Upper Flip-Lock Collar & Tab
    makeStrutBetween(
      `tripod_leg_${legNum}_lock_upper`, lerp3(pTop, pBot, 0.395), lerp3(pTop, pBot, 0.445), L.rUpper + 0.0055, matMetal,
      { parent: animGroup, embed: 0.002, radialSeg: 12 }
    );
    const pLock1 = lerp3(pTop, pBot, 0.42);
    const tab1 = makeMesh(`tripod_leg_${legNum}_tab_upper`, flipLeverGeo, matAccent);
    tab1.position.set(pLock1[0] + ux * (L.rUpper + 0.011), pLock1[1], pLock1[2] + uz * (L.rUpper + 0.011));
    tab1.rotation.order = 'YXZ';
    tab1.rotation.set(L.spreadRad, ang, 0);
    animGroup.add(tab1);

    // Mid Carbon Segment
    makeStrutBetween(
      `tripod_leg_${legNum}_mid`, lerp3(pTop, pBot, 0.41), pSec2End, L.rMid, matCarbon,
      { parent: animGroup, embed: 0.014, radialSeg: 12 }
    );

    // Lower Flip-Lock Collar & Tab
    makeStrutBetween(
      `tripod_leg_${legNum}_lock_lower`, lerp3(pTop, pBot, 0.715), lerp3(pTop, pBot, 0.765), L.rMid + 0.005, matMetal,
      { parent: animGroup, embed: 0.002, radialSeg: 12 }
    );
    const pLock2 = lerp3(pTop, pBot, 0.74);
    const tab2 = makeMesh(`tripod_leg_${legNum}_tab_lower`, flipLeverGeo, matAccent);
    tab2.scale.set(0.86, 0.86, 0.86);
    tab2.position.set(pLock2[0] + ux * (L.rMid + 0.009), pLock2[1], pLock2[2] + uz * (L.rMid + 0.009));
    tab2.rotation.order = 'YXZ';
    tab2.rotation.set(L.spreadRad, ang, 0);
    animGroup.add(tab2);

    // Lower Anodized Aluminum Segment
    makeStrutBetween(
      `tripod_leg_${legNum}_lower`, lerp3(pTop, pBot, 0.73), pBot, L.rLower, matMetal,
      { parent: animGroup, embed: 0.014, radialSeg: 10 }
    );

    // Grounded Rubber Foot Pad (flat on y = 0)
    const footPad = markNamedPart(makeMesh(`tripod_leg_${legNum}_foot`, footPadGeo, matRubber));
    footPad.position.set(pBot[0], 0, pBot[2]);
    const footFerrule = makeMesh(`tripod_leg_${legNum}_ferrule`, footFerruleGeo, matAccent);
    footFerrule.position.set(pBot[0], L.footH + 0.008, pBot[2]);
    animGroup.add(footPad, footFerrule);
  }
  yokeGeo.dispose();
  latchGeo.dispose();
  boltGeo.dispose();
  flipLeverGeo.dispose();
  footPadGeo.dispose();
  footFerruleGeo.dispose();

  // 3. Optional Mid-Level Stabilizer Spreader (Structure Knob)
  if (L.hasMidSpreader) {
    const spreadHubGeo = makeLatheProfile([
      [0, -0.024], [0.044, -0.024], [0.048, -0.012], [0.048, 0.012], [0.040, 0.024], [0, 0.024]
    ], 14);
    const spreadHub = markNamedPart(makeMesh('tripod_spreader_hub', spreadHubGeo, matMetal));
    spreadHub.position.set(0, L.spreadY, 0);
    const spreadStarPts = makeCogPoints(6, 0.056, 0.040, 0.42);
    const spreadStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spreadStarPts, 0.016, 0.004, { axis: 'y', bevelSegments: 1 }));
    const spreadStar = makeMesh('tripod_spreader_lock_star', spreadStarGeo, matAccent);
    spreadStar.position.set(0, L.spreadY + 0.028, 0);
    animGroup.add(spreadHub, spreadStar);
    spreadHubGeo.dispose();
    spreadStarGeo.dispose();

    for (const [idx, ang] of LEG_ANGLES.entries()) {
      const legNum = idx + 1;
      const ux = Math.sin(ang);
      const uz = Math.cos(ang);
      const pTop = [ux * L.rYoke, L.spiderY, uz * L.rYoke];
      const pBot = [ux * L.rFootOrbit, L.footH, uz * L.rFootOrbit];
      const pLegAnchor = lerp3(pTop, pBot, L.tSpread);
      const pHubAnchor = [ux * 0.034, L.spreadY, uz * 0.034];

      makeStrutBetween(
        `tripod_spreader_arm_${legNum}`, pHubAnchor, pLegAnchor, 0.010, matMetal,
        { parent: animGroup, embed: 0.014, radialSeg: 10 }
      );
      makeStrutBetween(
        `tripod_spreader_collar_${legNum}`, lerp3(pTop, pBot, L.tSpread - 0.022), lerp3(pTop, pBot, L.tSpread + 0.022), L.rMid + 0.0055, matMetal,
        { parent: animGroup, embed: 0.002, radialSeg: 10 }
      );
    }
  }

  // 4. Prismatic Center Column (column_slide_pivot)
  const columnPivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.spiderY + L.hubH * 0.5, 0], {
    role: 'column_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.columnStroke] },
    defaultOpenRatio: L.columnLift / L.columnStroke
  }));
  const columnOff = makeOffsetGroup(columnPivot, 'column_slide_offset', { pos: [0, L.columnLift, 0] });

  const colShaftGeo = makeLatheProfile([
    [0, -0.24],
    [L.rCol, -0.24],
    [L.rCol, 0.068],
    [L.rPan * 0.94, 0.072],
    [L.rPan * 0.94, 0.086],
    [0, 0.086]
  ], 16);
  const colShaft = markNamedPart(makeMesh('tripod_center_column', colShaftGeo, matCarbon));
  columnOff.add(colShaft);
  colShaftGeo.dispose();

  // 5. 360-Degree Fluid Pan Base (pan_head_pivot)
  const panPivot = markNamedPart(mountPivotAtLocal('pan_head_pivot', columnOff, [0, 0.086, 0], {
    role: 'pan_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const panOff = makeOffsetGroup(panPivot, 'pan_head_offset', { rot: [0, 0, 0] });

  const panDrumGeo = makeLatheProfile([
    [0, 0],
    [L.rPan, 0],
    [L.rPan, L.panH * 0.85],
    [L.rPan * 0.90, L.panH],
    [0, L.panH]
  ], 18);
  const panDrum = markNamedPart(makeMesh('tripod_pan_drum', panDrumGeo, matMetal));
  const panAccentRingGeo = makeLatheProfile([
    [0, 0], [L.rPan + 0.0025, 0], [L.rPan + 0.0025, 0.009], [0, 0.009]
  ], 18);
  const panAccentRing = makeMesh('tripod_pan_accent_ring', panAccentRingGeo, matAccent);
  panAccentRing.position.set(0, 0.006, 0);
  panOff.add(panDrum, panAccentRing);
  panDrumGeo.dispose();
  panAccentRingGeo.dispose();

  // Pan Lock Knob (-X side)
  const panKnobGeo = makeLatheProfile([
    [0, 0], [0.011, 0], [0.011, 0.018], [0.016, 0.022], [0.016, 0.036], [0, 0.036]
  ], 12);
  const panKnob = makeMesh('tripod_pan_lock_knob', panKnobGeo, matRubber);
  panKnob.rotation.z = Math.PI * 0.5;
  panKnob.position.set(-L.rPan + 0.004, L.panH * 0.52, 0);
  panOff.add(panKnob);
  panKnobGeo.dispose();

  // Twin Trunnion Cheeks rising from pan base to support tilt head
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.068, 0.068, 0.006, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`tripod_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matMetal);
    cheek.position.set(sgn * 0.038, L.panH + 0.028, 0);
    panOff.add(cheek);
  }
  cheekGeo.dispose();

  // Chunky Tension Drag Knob on +X cheek + Circular Brand Medallion Decal
  const dragKnobGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.028, 0.016], [0.024, 0.026], [0, 0.026]
  ], 16);
  const dragKnob = markNamedPart(makeMesh('tripod_tilt_drag_knob', dragKnobGeo, matRubber));
  dragKnob.rotation.z = -Math.PI * 0.5;
  dragKnob.position.set(0.044, L.panH + 0.040, 0);
  panOff.add(dragKnob);
  dragKnobGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_tripod_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO', w * 0.5, h * 0.5, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('tripod_drag_knob_cap', dragKnob, matDialDecal, [0.042, 0.042], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.003,
    parent: panOff
  });

  // 6. Articulating Tilt Head & Pan-Bar Handle (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', panOff, [0, L.panH + 0.040, 0], {
    role: 'tilt_head_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 75] },
    defaultOpenRatio: (tiltAmount + 1.0) * 0.5
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [tiltAmount * 0.62, 0, 0] });

  const cradleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, 0.078, 0.008, 2, 2.4));
  const cradleBody = markNamedPart(makeMesh('tripod_tilt_cradle', cradleBodyGeo, matMetal));
  cradleBody.position.set(0, 0.010, 0);
  leverOff.add(cradleBody);
  cradleBodyGeo.dispose();

  // Tally / Alignment Status LED Strip on front & rear of tilt cradle
  const tallyGeo = makeRoundedBox(0.036, 0.008, 0.008, 0.003, 1, 2.5);
  const tallyFront = makeMesh('tripod_tally_led_front', tallyGeo, matGlow, false);
  tallyFront.position.set(0, 0.018, 0.039);
  const tallyRear = makeMesh('tripod_tally_led_rear', tallyGeo, matGlow, false);
  tallyRear.position.set(0, 0.018, -0.039);
  leverOff.add(tallyFront, tallyRear);
  tallyGeo.dispose();

  // Arca-Swiss Quick-Release Clamp Saddle + Locking Lever
  const qrClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW + 0.014, 0.022, L.plateD + 0.012, 0.006, 2, 2.5));
  const qrClamp = markNamedPart(makeMesh('tripod_qr_clamp', qrClampGeo, matMetal));
  qrClamp.position.set(0, 0.042, 0);
  const qrReleaseLever = makeMesh('tripod_qr_release_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.016, 0.044, 0.005, 1, 2.5)), matAccent);
  qrReleaseLever.position.set(-L.plateW * 0.5 - 0.010, 0.042, -0.014);
  leverOff.add(qrClamp, qrReleaseLever);
  qrClampGeo.dispose();

  // Quick-Release Camera Plate + Rubber Grip Strips + 1/4" Mounting Stud
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.005, 2, 2.5));
  const qrPlate = markNamedPart(makeMesh('tripod_qr_plate', plateGeo, matCarbon));
  qrPlate.position.set(0, 0.058, 0);
  leverOff.add(qrPlate);
  plateGeo.dispose();

  const gripStripGeo = makeRoundedBox(L.plateW * 0.84, 0.005, 0.022, 0.002, 1, 2.6);
  for (const sz of [-0.032, 0.032]) {
    const strip = makeMesh(`tripod_plate_pad_${sz > 0 ? 'f' : 'b'}`, gripStripGeo, matRubber);
    strip.position.set(0, 0.068, sz);
    leverOff.add(strip);
  }
  gripStripGeo.dispose();

  const studGeo = makeLatheProfile([
    [0, 0], [0.009, 0], [0.009, 0.005], [0.0055, 0.005], [0.0055, 0.016], [0, 0.016]
  ], 10);
  const mountStud = makeMesh('tripod_camera_stud', studGeo, matSteel);
  mountStud.position.set(0, 0.067, 0.006);
  leverOff.add(mountStud);
  studGeo.dispose();

  // Rear-Swept Pan-Bar Control Handle (distinctive studio silhouette in all 4 views)
  const panBarRoot = [-0.024, 0.006, -0.034];
  const panBarElbow = [-0.038, -0.026, -0.145];
  const panBarTip = [-0.046, -0.095, -L.panBarLen];
  const panRosetteGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.014], [0, 0.014]], 12);
  const panRosette = makeMesh('tripod_panbar_rosette', panRosetteGeo, matAccent);
  panRosette.rotation.z = Math.PI * 0.5;
  panRosette.position.set(-0.024, 0.006, -0.026);
  leverOff.add(panRosette);
  panRosetteGeo.dispose();

  makeStrutBetween('tripod_panbar_arm_a', panBarRoot, panBarElbow, 0.0085, matSteel, { parent: leverOff, embed: 0.010, radialSeg: 10 });
  makeStrutBetween('tripod_panbar_arm_b', panBarElbow, panBarTip, 0.0085, matSteel, { parent: leverOff, embed: 0.010, radialSeg: 10 });
  makeStrutBetween('tripod_panbar_grip', lerp3(panBarElbow, panBarTip, 0.25), panBarTip, 0.0155, matRubber, { parent: leverOff, embed: 0.006, radialSeg: 12 });

  // Brand Badge Decal on Quick-Release Clamp Front Face
  const matBadgeDecal = makeCanvasDecal('mat_tripod_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MK-III PRO', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.20 });
  mountSurfaceDecal('tripod_clamp_badge', qrClamp, matBadgeDecal, [0.068, 0.016], {
    face: '+z',
    surfaceOffset: 0.003,
    parent: leverOff
  });

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', leverOff, [0, 0.070, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, hookY - 0.048, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [L.rHub + 0.032, L.spiderY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOff, {
    name: 'col_tripod_head',
    type: 'box',
    parentNode: leverOff,
    layer: 'mechanism'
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