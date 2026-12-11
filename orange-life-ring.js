// Asset: orange_life_ring | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'orange_life_ring',
  name: 'Orange Life Ring',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_mountable', 'rescue_prop', 'customizable_colorway'],
  sceneTags: ['maritime', 'harbor', 'dock', 'lifebuoy', 'rescue', 'fishing', 'safety', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear bulkhead or pier-post mounting anchor facing -Z',
    top_stack: 'Top crown anchor for status markers or hanging hook',
    interior_socket: 'Center opening of the life ring for coiled gear or pickup props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'coast_guard_red', 'harbor_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.02
    },
    hasRescueBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDockCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Safety Orange Dock Ring',
      values: { colorway: 'safety_orange', accentColor: '', ringDiameter: 0.76, hasRescueBeacon: true, hasDockCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Portable Buoy',
      values: { colorway: 'safety_orange', accentColor: '', ringDiameter: 0.62, hasRescueBeacon: false, hasDockCradle: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Coast Guard Station',
      values: { colorway: 'coast_guard_red', accentColor: '', ringDiameter: 0.92, hasRescueBeacon: true, hasDockCradle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Strobe Rescue Ring',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', ringDiameter: 0.78, hasRescueBeacon: true, hasDockCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Harbor Yellow Throw Buoy',
      values: { colorway: 'harbor_yellow', accentColor: '#00E5FF', ringDiameter: 0.82, hasRescueBeacon: true, hasDockCradle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'coiled_harbor_rope',
    'brass_ship_lantern',
    'fishing_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'coast_guard_red', 'harbor_yellow'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringDiameter = clamp(options.ringDiameter, 0.62, 0.92, 0.76);
  const hasRescueBeacon = options.hasRescueBeacon !== undefined ? Boolean(options.hasRescueBeacon) : true;
  const hasDockCradle = options.hasDockCradle !== undefined ? Boolean(options.hasDockCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringDiameter, hasRescueBeacon, hasDockCradle, nightMode, scale: scaleVal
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
    safety_orange:   { buoy: '#F26419', band: '#F4F7FA', rope: '#E4D2B4', keeper: '#2E3A4A', wood: '#8B5E3C', iron: '#3E4652', brass: '#D4A24C', beacon: '#FF9E2C', whip: '#1F3A5F' },
    coast_guard_red: { buoy: '#D63638', band: '#F8FAFC', rope: '#DCC8A6', keeper: '#27303F', wood: '#754C2E', iron: '#363E4A', brass: '#D9A74A', beacon: '#00E5FF', whip: '#1D2D44' },
    harbor_yellow:   { buoy: '#E8AE1C', band: '#F8FAFC', rope: '#526072', keeper: '#2C3542', wood: '#805536', iron: '#3A414A', brass: '#CFA049', beacon: '#FF6B1A', whip: '#243447' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const ringD = ringDiameter * S;
  const rTube = clamp(ringD * 0.148, 0.085 * S, 0.145 * S, 0.112 * S);
  const rMajor = ringD * 0.5 - rTube;
  const tubeAspect = 0.84;
  const halfThickZ = rTube * tubeAspect;
  const rRope = 0.017 * S;
  const cradleBaseH = 0.072 * S;
  const cradlePadH = 0.016 * S;
  const cradleLift = hasDockCradle ? (cradleBaseH + cradlePadH + 0.045 * S) : 0;
  const ringCenterY = cradleLift + rMajor + rTube;
  const cradleW = Math.max(ringD * 0.72, 0.48 * S);
  const cradleD = Math.max(halfThickZ * 2.55, 0.28 * S);

  const L = strictLayout({
    S, ringD, rTube, rMajor, tubeAspect, halfThickZ, rRope,
    cradleBaseH, cradlePadH, cradleLift, ringCenterY, cradleW, cradleD,
    hasRescueBeacon, hasDockCradle
  });

  const matBuoy = makeMat('mat_buoy_orange', 'primary_surface', {
    color: pal.buoy, roughness: 0.42, metalness: 0.04,
    clearcoat: 0.22, clearcoatRoughness: 0.36, aoMode: 'warm'
  });
  const matBand = makeMat('mat_reflective_band', 'secondary_trim', {
    color: pal.band, roughness: 0.24, metalness: 0.16,
    emissive: '#FFF4E0', emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: '#FFF4E0', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF4E0', nightEmissiveIntensity: 0.32
  });
  const matRope = makeMat('mat_grab_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85
  });
  const matWhip = makeMat('mat_rope_whipping', 'cloth_accent', {
    color: pal.whip, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matKeeper = makeMat('mat_strap_keeper', 'secondary_trim', {
    color: pal.keeper, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_marine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBeacon = makeMat('mat_rescue_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_orange) matByName.mat_buoy_orange.color.set(p.buoy);
    if (matByName.mat_reflective_band) {
      matByName.mat_reflective_band.color.set(p.band);
      setDayEmissive(matByName.mat_reflective_band, '#FFF4E0', 0.0);
      setNightEmissive(matByName.mat_reflective_band, '#FFF4E0', 0.32);
    }
    if (matByName.mat_grab_rope) matByName.mat_grab_rope.color.set(p.rope);
    if (matByName.mat_rope_whipping) matByName.mat_rope_whipping.color.set(p.whip);
    if (matByName.mat_strap_keeper) matByName.mat_strap_keeper.color.set(p.keeper);
    if (matByName.mat_marine_brass) matByName.mat_marine_brass.color.set(p.brass);
    if (matByName.mat_dock_iron) matByName.mat_dock_iron.color.set(p.iron);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_rescue_beacon) {
      matByName.mat_rescue_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rescue_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_rescue_beacon, bHex, 1.55);
    }
  });

  const evalRingPt = (angRad, rOffset = 0, zOffset = 0) => [
    Math.cos(angRad) * (L.rMajor + rOffset),
    L.ringCenterY + Math.sin(angRad) * (L.rMajor + rOffset),
    zOffset
  ];

  // Primary: Molded oblate-section life ring torus
  const ringPts = [];
  const ringPathSeg = lodSeg(28, 18);
  for (let i = 0; i < ringPathSeg; i++) {
    const a = (i / ringPathSeg) * Math.PI * 2;
    ringPts.push(evalRingPt(a));
  }
  const ringGeo = makeTaperedTube(ringPts, L.rTube, ringPathSeg, lodSeg(14, 10), {
    closed: true,
    profile: 'round',
    aspect: L.tubeAspect,
    normalHint: [0, 0, 1]
  });
  const ringMesh = markNamedPart(makeMesh('life_ring_body', ringGeo, matBuoy));
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // Secondary: 4 SOLAS retro-reflective bands + chunky strap keepers + double-sided rivets + cleat eyes
  const bandAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const bandHalfArc = 0.215;
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, L.halfThickZ * 2.16, 0.012 * S, 2, 2.35));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const cleatLoopGeo = new THREE.TorusGeometry(0.025 * S, 0.008 * S, 7, 12);

  for (let i = 0; i < bandAngles.length; i++) {
    const aMid = bandAngles[i];
    const bandPts = [];
    const bandSteps = 7;
    for (let j = 0; j <= bandSteps; j++) {
      const t = j / bandSteps;
      const a = aMid - bandHalfArc + t * bandHalfArc * 2;
      bandPts.push(evalRingPt(a));
    }
    const bandGeo = makeTaperedTube(bandPts, L.rTube + 0.006 * S, 8, lodSeg(12, 8), {
      profile: 'round',
      aspect: L.tubeAspect + 0.01,
      capEnds: true,
      normalHint: [0, 0, 1]
    });
    const bandMesh = markNamedPart(makeMesh(`reflective_band_${i + 1}`, bandGeo, matBand));
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const keeper = markNamedPart(makeMesh(`strap_keeper_${i + 1}`, keeperGeo, matKeeper));
    const kPos = evalRingPt(aMid, L.rTube * 0.78, 0);
    keeper.position.set(kPos[0], kPos[1], kPos[2]);
    keeper.rotation.z = aMid;
    animGroup.add(keeper);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`keeper_rivet_${i + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      const rPos = evalRingPt(aMid, L.rTube * 0.80, sz * (L.halfThickZ * 1.09));
      rivet.position.set(rPos[0], rPos[1], rPos[2]);
      animGroup.add(rivet);
    }

    const cleatLoop = makeMesh(`keeper_cleat_${i + 1}`, cleatLoopGeo, matBrass);
    const cPos = evalRingPt(aMid, L.rTube + 0.022 * S, 0);
    cleatLoop.position.set(cPos[0], cPos[1], cPos[2]);
    cleatLoop.rotation.z = aMid;
    cleatLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(cleatLoop);
  }
  keeperGeo.dispose();
  rivetGeo.dispose();
  cleatLoopGeo.dispose();

  // Secondary: 4 Scalloped braided perimeter grab-rope arcs + whipping collars
  const whipGeo = new THREE.CylinderGeometry(L.rRope * 1.24, L.rRope * 1.24, 0.032 * S, 8);
  for (let i = 0; i < 4; i++) {
    const a0 = bandAngles[i];
    const a1 = i < 3 ? bandAngles[i + 1] : bandAngles[0] + Math.PI * 2;
    const isBottomArc = i === 2;
    const arcPts = [];
    const arcSteps = 10;
    for (let j = 0; j <= arcSteps; j++) {
      const t = j / arcSteps;
      const a = a0 + (a1 - a0) * t;
      const sag = Math.sin(t * Math.PI);
      const radialLift = isBottomArc ? (0.018 * S + sag * 0.012 * S) : (0.024 * S + sag * 0.048 * S);
      const pt = evalRingPt(a, L.rTube + radialLift, isBottomArc ? (sag * 0.026 * S) : 0);
      if (isBottomArc) {
        pt[1] = Math.max(pt[1], L.rRope + 0.014 * S);
      }
      arcPts.push(pt);
    }
    const ropeGeo = makeTaperedTube(arcPts, L.rRope, lodSeg(14, 10), lodSeg(8, 6), {
      profile: 'round',
      capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh(`grab_rope_arc_${i + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    for (const [wIdx, wT] of [[1, 0.09], [2, 0.91]]) {
      const aW = a0 + (a1 - a0) * wT;
      const wPt = evalRingPt(aW, L.rTube + (isBottomArc ? 0.022 * S : 0.032 * S), isBottomArc ? 0.008 * S : 0);
      if (isBottomArc) wPt[1] = Math.max(wPt[1], L.rRope + 0.016 * S);
      const whip = makeMesh(`rope_whipping_${i + 1}_${wIdx}`, whipGeo, matWhip);
      whip.position.set(wPt[0], wPt[1], wPt[2]);
      whip.rotation.z = aW;
      animGroup.add(whip);
    }
  }
  whipGeo.dispose();

  // Tertiary: Front & back maritime stencil plaques + crisp 256x128 canvas decals
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4));
  const frontPlaque = markNamedPart(makeMesh('ring_plaque_front', plaqueGeo, matKeeper));
  frontPlaque.position.set(0, L.ringCenterY + L.rMajor, L.halfThickZ - 0.004 * S);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('ring_plaque_back', plaqueGeo, matKeeper));
  backPlaque.position.set(0, L.ringCenterY + L.rMajor, -(L.halfThickZ - 0.004 * S));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_buoy_stencil_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4F7FA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F26419';
    ctx2d.fillRect(18, 18, 14, h - 36);
    ctx2d.fillRect(w - 32, 18, 14, h - 36);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESCUE 01', w * 0.5, h * 0.44, w - 76);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SOLAS MARINE', w * 0.5, h * 0.74, w - 80);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.12 });

  mountSurfaceDecal('buoy_stencil_front', frontPlaque, matFrontStencil, [0.155 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_buoy_stencil_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT HARBOR', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('UNIT #04-B', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.14 });

  mountSurfaceDecal('buoy_stencil_back', backPlaque, matBackStencil, [0.155 * S, 0.052 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Structure Knob 1: Asymmetric Waterproof LED Rescue Strobe Beacon + Emergency Throw-Line & Whistle
  if (L.hasRescueBeacon) {
    const beaconAng = 0.22 * Math.PI;
    const beaconBasePt = evalRingPt(beaconAng, L.rTube * 0.92, 0);
    const beaconOutX = Math.cos(beaconAng);
    const beaconOutY = Math.sin(beaconAng);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.halfThickZ * 1.45, 0.010 * S, 2, 2.4));
    const beaconClamp = markNamedPart(makeMesh('beacon_mount_clamp', clampGeo, matKeeper));
    beaconClamp.position.set(beaconBasePt[0], beaconBasePt[1], 0);
    beaconClamp.rotation.z = beaconAng - Math.PI * 0.5;
    animGroup.add(beaconClamp);
    clampGeo.dispose();

    const beaconBodyGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.032 * S, 0.016 * S],
      [0.029 * S, 0.068 * S],
      [0.034 * S, 0.076 * S],
      [0.027 * S, 0.084 * S],
      [0, 0.084 * S]
    ], lodSeg(14, 10));
    const beaconBody = markNamedPart(makeMesh('rescue_beacon_housing', beaconBodyGeo, matIron));
    beaconBody.position.set(
      beaconBasePt[0] + beaconOutX * 0.012 * S,
      beaconBasePt[1] + beaconOutY * 0.012 * S,
      0
    );
    beaconBody.rotation.z = beaconAng - Math.PI * 0.5;
    animGroup.add(beaconBody);
    beaconBodyGeo.dispose();

    const lensGeo = makeFaceted(makeLatheProfile([
      [0, 0],
      [0.025 * S, 0],
      [0.024 * S, 0.034 * S],
      [0.016 * S, 0.048 * S],
      [0, 0.052 * S]
    ], 10));
    const beaconLens = markNamedPart(makeMesh('rescue_beacon_lens', lensGeo, matBeacon, false));
    beaconLens.position.set(
      beaconBasePt[0] + beaconOutX * 0.090 * S,
      beaconBasePt[1] + beaconOutY * 0.090 * S,
      0
    );
    beaconLens.rotation.z = beaconAng - Math.PI * 0.5;
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(0.030 * S, 0.005 * S, 6, 14);
    const beaconCage = makeMesh('rescue_beacon_cage', cageGeo, matBrass);
    beaconCage.position.set(
      beaconBasePt[0] + beaconOutX * 0.118 * S,
      beaconBasePt[1] + beaconOutY * 0.118 * S,
      0
    );
    beaconCage.rotation.z = beaconAng - Math.PI * 0.5;
    beaconCage.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconCage);
    cageGeo.dispose();

    // Opposite-diagonal brass carabiner + coiled emergency whistle lanyard on lower-left keeper
    const carabAng = Math.PI * 1.25;
    const carabPt = evalRingPt(carabAng, L.rTube + 0.038 * S, 0.022 * S);
    const carabGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 7, 14);
    const carabiner = markNamedPart(makeMesh('rescue_carabiner', carabGeo, matBrass));
    carabiner.position.set(carabPt[0], carabPt[1], carabPt[2]);
    carabiner.rotation.set(0.25, 0.35, carabAng);
    animGroup.add(carabiner);
    carabGeo.dispose();

    const whistleGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0.004 * S],
      [0.014 * S, 0.018 * S],
      [0.012 * S, 0.052 * S],
      [0.008 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 10);
    const whistle = markNamedPart(makeMesh('rescue_whistle', whistleGeo, matBrass));
    whistle.position.set(carabPt[0] - 0.014 * S, Math.max(carabPt[1] - 0.068 * S, 0.028 * S), carabPt[2] + 0.008 * S);
    whistle.rotation.z = 0.22;
    animGroup.add(whistle);
    whistleGeo.dispose();

    makeStrutBetween(
      'whistle_lanyard',
      carabPt,
      [carabPt[0] - 0.010 * S, Math.max(carabPt[1] - 0.032 * S, 0.048 * S), carabPt[2] + 0.006 * S],
      0.0045 * S,
      matWhip,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Structure Knob 2: Chunky Wooden & Galvanized-Iron Dockside Rescue Cradle
  if (L.hasDockCradle) {
    const padGeo = makeRoundedBox(0.11 * S, L.cradlePadH, L.cradleD * 0.86, 0.005 * S, 1, 2.8);
    for (const [pIdx, sx] of [[1, -1], [2, 1]]) {
      const pad = makeMesh(`cradle_pad_${pIdx}`, padGeo, matKeeper);
      pad.position.set(sx * (L.cradleW * 0.38), L.cradlePadH * 0.5, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleBaseH, L.cradleD, 0.014 * S, 2, 2.4, 0.94));
    const cradleBase = markNamedPart(makeMesh('dock_cradle_base', plinthGeo, matWood));
    cradleBase.position.set(0, L.cradlePadH + L.cradleBaseH * 0.5, 0);
    animGroup.add(cradleBase);
    plinthGeo.dispose();

    const seatY = L.cradlePadH + L.cradleBaseH;
    const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 8);
    const bumperGeo = makeRoundedBox(0.068 * S, 0.026 * S, L.halfThickZ * 2.15, 0.009 * S, 2, 2.4);

    for (const [sIdx, sx] of [[1, -1], [2, 1]]) {
      const seatAng = Math.PI * 1.5 + sx * 0.42;
      const contactPt = evalRingPt(seatAng, L.rTube * 0.84, 0);
      const armBaseX = sx * (L.cradleW * 0.34);

      for (const [zIdx, sz] of [[1, -1], [2, 1]]) {
        const zOff = sz * (L.halfThickZ * 0.72);
        makeStrutBetween(
          `cradle_arm_${sIdx}_${zIdx}`,
          [armBaseX, seatY - 0.012 * S, zOff],
          [contactPt[0], contactPt[1] - 0.008 * S, zOff],
          [0.016 * S, 0.014 * S],
          matIron,
          { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }

      const bumper = markNamedPart(makeMesh(`cradle_bumper_${sIdx}`, bumperGeo, matKeeper));
      bumper.position.set(contactPt[0], contactPt[1] - 0.008 * S, 0);
      bumper.rotation.z = sx * 0.42;
      animGroup.add(bumper);

      const bolt = makeMesh(`cradle_bolt_${sIdx}`, boltGeo, matBrass);
      bolt.position.set(armBaseX, seatY + 0.005 * S, L.cradleD * 0.36);
      animGroup.add(bolt);

      const boltBack = makeMesh(`cradle_bolt_back_${sIdx}`, boltGeo, matBrass);
      boltBack.position.set(armBaseX, seatY + 0.005 * S, -L.cradleD * 0.36);
      animGroup.add(boltBack);
    }
    bumperGeo.dispose();
    boltGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    const cradlePlate = makeMesh('cradle_brass_plate', plateGeo, matBrass);
    cradlePlate.position.set(0, L.cradlePadH + L.cradleBaseH * 0.5, L.cradleD * 0.5 - 0.002 * S);
    animGroup.add(cradlePlate);
    plateGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.ringCenterY, -L.halfThickZ], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.ringCenterY + L.rMajor + L.rTube, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_orange_life_ring',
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