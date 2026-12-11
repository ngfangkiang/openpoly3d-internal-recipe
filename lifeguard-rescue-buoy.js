// Asset: lifeguard_rescue_buoy | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi torpedo rescue can with recessed grab handles, retro-reflective bands, strobe beacon, and coiled tow harness.
export const meta = {
  id: 'lifeguard_rescue_buoy',
  name: 'Lifeguard Rescue Buoy',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_rescue_gear', 'emergency_beacon', 'customizable_colorway'],
  sceneTags: ['beach', 'lifeguard', 'rescue', 'buoy', 'outdoor', 'safety', 'coastal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_main: 'Primary front side grab handle for lifeguard hand or clip attachment',
    top_stack: 'Dorsal flat deck aft of beacon for stacking whistle, radio, or status FX',
    tow_anchor: 'Stern stainless D-ring anchor for tow lines or water-trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bay_red',
      options: ['bay_red', 'coast_orange', 'marine_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    buoyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.70,
      max: 1.10,
      step: 0.05
    },
    hasTowLine: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrobeBeacon: {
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
      label: 'Baywatch Rescue Can',
      values: { colorway: 'bay_red', accentColor: '', buoyLength: 0.86, hasTowLine: true, hasStrobeBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pool Buoy',
      values: { colorway: 'marine_yellow', accentColor: '', buoyLength: 0.70, hasTowLine: false, hasStrobeBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Offshore Surf Rescue Buoy',
      values: { colorway: 'coast_orange', accentColor: '', buoyLength: 1.10, hasTowLine: true, hasStrobeBeacon: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Surf Strobe Buoy',
      values: { colorway: 'bay_red', accentColor: '#FF9E2C', buoyLength: 0.90, hasTowLine: true, hasStrobeBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slick Patrol Tow Buoy',
      values: { colorway: 'marine_yellow', accentColor: '#00E5FF', buoyLength: 0.96, hasTowLine: true, hasStrobeBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lifeguard_watch_chair',
    'coastal_life_preserver_ring',
    'beach_safety_flag_stand',
    'waterproof_first_aid_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bay_red', 'coast_orange', 'marine_yellow'], 'bay_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const buoyLength = clamp(options.buoyLength, 0.70, 1.10, 0.86);
  const hasTowLine = options.hasTowLine !== undefined ? Boolean(options.hasTowLine) : true;
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, buoyLength, hasTowLine, hasStrobeBeacon, nightMode, scale: scaleVal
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
    bay_red:       { hull: '#D6323A', trim: '#2B313B', strap: '#232933', metal: '#B8C4D0', reflect: '#F4F7FA', beacon: '#FF9E2C' },
    coast_orange:  { hull: '#E85D26', trim: '#2A333E', strap: '#1E2733', metal: '#C2CCD6', reflect: '#FFF6E5', beacon: '#00E5FF' },
    marine_yellow: { hull: '#E5A928', trim: '#28323D', strap: '#20364D', metal: '#B8C4D0', reflect: '#FFFFFF', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.bay_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const buoyL = buoyLength * S;
  const halfL = buoyL * 0.5;
  const hullRy = 0.098 * S;
  const hullRz = 0.138 * S;
  const runnerH = 0.022 * S;
  const hullCenterY = runnerH + hullRy * 0.88;
  const rHandle = 0.015 * S;
  const rRope = 0.012 * S;
  const rBeacon = 0.044 * S;
  const rRing = 0.032 * S;
  const rRivet = 0.0085 * S;
  const rCage = 0.0065 * S;
  const rWhistle = 0.014 * S;
  const L = strictLayout({
    S, buoyL, halfL, hullRy, hullRz, runnerH, hullCenterY,
    rHandle, rRope, rBeacon, rRing, rRivet, rCage, rWhistle,
    hasTowLine, hasStrobeBeacon
  });

  const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.36,
    metalness: 0.04,
    clearcoat: 0.24,
    clearcoatRoughness: 0.26,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_buoy_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber',
    aoMode: 'warm'
  });
  const matStrap = makeMat('mat_buoy_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_buoy_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matReflect = makeMat('mat_buoy_reflect', 'secondary_trim', {
    color: pal.reflect,
    roughness: 0.22,
    metalness: 0.16,
    emissive: '#FFF6E5',
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.42
  });
  const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matStrobe = makeMat('mat_buoy_strobe', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bay_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
    if (matByName.mat_buoy_trim) matByName.mat_buoy_trim.color.set(p.trim);
    if (matByName.mat_buoy_strap) matByName.mat_buoy_strap.color.set(p.strap);
    if (matByName.mat_buoy_hardware) matByName.mat_buoy_hardware.color.set(p.metal);
    if (matByName.mat_buoy_reflect) {
      matByName.mat_buoy_reflect.color.set(p.reflect);
      setDayEmissive(matByName.mat_buoy_reflect, '#FFF6E5', 0.0);
      setNightEmissive(matByName.mat_buoy_reflect, '#FFF6E5', 0.42);
    }
    if (matByName.mat_buoy_strobe) {
      matByName.mat_buoy_strobe.color.set(bHex);
      setDayEmissive(matByName.mat_buoy_strobe, bHex, 0.22);
      setNightEmissive(matByName.mat_buoy_strobe, bHex, 1.65);
    }
  });

  // Shared hydro-hull cross-section (flattened bottom, rounded vinyl cheeks, gentle dorsal crown)
  const makeHullProfile = (seg = 16) => {
    const pts = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      const py = Math.cos(a);
      const pz = Math.sin(a);
      const flatBot = py < 0 ? py * 0.84 : py * 1.04;
      const chine = pz * (1.0 + 0.08 * Math.exp(-Math.pow((py + 0.15) * 2.2, 2)));
      pts.push([flatBot, chine]);
    }
    return pts;
  };
  const sHull = makeHullProfile(16);

  const hullPath = [
    [-L.halfL, 0, 0],
    [-L.halfL * 0.82, 0.004 * S, 0],
    [-L.halfL * 0.48, 0.008 * S, 0],
    [0, 0.010 * S, 0],
    [L.halfL * 0.46, 0.008 * S, 0],
    [L.halfL * 0.82, 0.004 * S, 0],
    [L.halfL, 0, 0]
  ];
  const hullStations = [
    { t: 0.0, profile: sHull, scaleX: L.hullRy * 0.34, scaleY: L.hullRz * 0.36 },
    { t: 0.12, profile: sHull, scaleX: L.hullRy * 0.72, scaleY: L.hullRz * 0.76 },
    { t: 0.30, profile: sHull, scaleX: L.hullRy * 0.96, scaleY: L.hullRz * 0.98 },
    { t: 0.52, profile: sHull, scaleX: L.hullRy * 1.02, scaleY: L.hullRz * 1.04 },
    { t: 0.74, profile: sHull, scaleX: L.hullRy * 0.94, scaleY: L.hullRz * 0.96 },
    { t: 0.90, profile: sHull, scaleX: L.hullRy * 0.64, scaleY: L.hullRz * 0.66 },
    { t: 1.0, profile: sHull, scaleX: L.hullRy * 0.24, scaleY: L.hullRz * 0.26 }
  ];

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 24,
    radialSeg: 18,
    normalHint: [0, 1, 0],
    binormalHint: [0, 0, 1],
    smoothStep: true,
    smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('buoy_hull_body', hullGeo, matHull));
  hullMesh.position.set(0, L.hullCenterY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Dual molded keel wear runners resting solidly at y = 0
  const runnerGeo = makeRoundedBox(L.buoyL * 0.56, L.runnerH * 1.55, 0.032 * S, 0.008 * S, 2, 2.35);
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const runner = markNamedPart(makeMesh(`buoy_runner_${tag}`, runnerGeo, matTrim));
    runner.position.set(0, L.runnerH * 0.78, sz * L.hullRz * 0.44);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // Bow rubberized impact nose cap (+X)
  const noseGeo = makeLatheProfile([
    [0, 0],
    [L.hullRz * 0.50, 0],
    [L.hullRz * 0.52, 0.024 * S],
    [L.hullRz * 0.36, 0.052 * S],
    [L.hullRz * 0.14, 0.068 * S],
    [0, 0.072 * S]
  ], 16, [1.0, 1.0, 0.78]);
  const noseBumper = markNamedPart(makeMesh('buoy_nose_bumper', noseGeo, matTrim));
  noseBumper.rotation.z = -Math.PI * 0.5;
  noseBumper.position.set(L.halfL - 0.026 * S, L.hullCenterY, 0);
  animGroup.add(noseBumper);
  noseGeo.dispose();

  // Stern tow-eye collar & marine stainless D-ring (-X)
  const tailCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.hullRz * 0.44, 0],
    [L.hullRz * 0.46, 0.022 * S],
    [L.hullRz * 0.34, 0.044 * S],
    [L.hullRz * 0.20, 0.056 * S],
    [0, 0.058 * S]
  ], 16, [1.0, 1.0, 0.80]));
  const tailCollar = markNamedPart(makeMesh('buoy_tail_collar', tailCollarGeo, matTrim));
  tailCollar.rotation.z = Math.PI * 0.5;
  tailCollar.position.set(-L.halfL + 0.024 * S, L.hullCenterY, 0);
  animGroup.add(tailCollar);
  tailCollarGeo.dispose();

  const tailRingGeo = new THREE.TorusGeometry(L.rRing, 0.0085 * S, 8, 16);
  const tailRing = markNamedPart(makeMesh('buoy_tail_ring', tailRingGeo, matMetal));
  tailRing.rotation.x = Math.PI * 0.5;
  tailRing.position.set(-L.halfL - 0.036 * S, L.hullCenterY, 0);
  animGroup.add(tailRing);
  tailRingGeo.dispose();

  // High-visibility retro-reflective wrap bands (contoured + stepped proud by 0.008*S)
  const makeBandLoop = (xPos, scaleMult) => {
    const pts = [];
    const seg = 20;
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2;
      const py = Math.cos(a);
      const pz = Math.sin(a);
      const ry = (py < 0 ? py * 0.84 : py * 1.04) * L.hullRy * scaleMult + (py >= 0 ? 0.008 * S : -0.005 * S);
      const rz = pz * L.hullRz * scaleMult + (pz >= 0 ? 0.008 * S : -0.008 * S);
      pts.push([xPos, L.hullCenterY + 0.008 * S + ry, rz]);
    }
    return makeTaperedTube(pts, 0.009 * S, 24, 8, { closed: true, profile: 'strap', aspect: 3.4, normalHint: [1, 0, 0] });
  };

  for (const [bTag, bx, sc] of [['f', L.halfL * 0.54, 0.92], ['r', -L.halfL * 0.54, 0.93]]) {
    const bandGeo = makeBandLoop(bx, sc);
    const bandMesh = markNamedPart(makeMesh(`buoy_reflect_band_${bTag}`, bandGeo, matReflect));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 4 Ergonomic Side Grab Handles (2 front +Z, 2 back -Z) with rubberized bosses & brass rivets
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.042 * S, 0.010 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleSpanX = L.buoyL * 0.16;
  const handleOutZ = L.hullRz + 0.048 * S;
  const handleBaseZ = L.hullRz * 0.86;

  for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
    for (const [endTag, cx] of [['r', L.halfL * 0.24], ['l', -L.halfL * 0.24]]) {
      const xA = cx - handleSpanX * 0.5;
      const xB = cx + handleSpanX * 0.5;
      const hY = L.hullCenterY + 0.004 * S;

      const handleGeo = makeTaperedTube([
        [xA, hY, sz * handleBaseZ],
        [xA + 0.014 * S, hY, sz * handleOutZ],
        [cx, hY, sz * (handleOutZ + 0.008 * S)],
        [xB - 0.014 * S, hY, sz * handleOutZ],
        [xB, hY, sz * handleBaseZ]
      ], [L.rHandle * 0.92, L.rHandle * 1.12, L.rHandle * 1.18, L.rHandle * 1.12, L.rHandle * 0.92], 14, 10, {
        profile: 'round',
        capEnds: true
      });
      const hMesh = markNamedPart(makeMesh(`buoy_handle_${sideTag}${endTag}`, handleGeo, matTrim));
      animGroup.add(hMesh);
      handleGeo.dispose();

      for (const [bIdx, bx] of [[1, xA], [2, xB]]) {
        const boss = makeMesh(`buoy_handle_boss_${sideTag}${endTag}_${bIdx}`, bossGeo, matTrim);
        boss.position.set(bx, hY, sz * (handleBaseZ + 0.010 * S));
        animGroup.add(boss);

        const riv = makeMesh(`buoy_rivet_${sideTag}${endTag}_${bIdx}`, rivetGeo, matMetal);
        riv.position.set(bx, hY + 0.016 * S, sz * (handleBaseZ + 0.026 * S));
        animGroup.add(riv);
      }
    }
  }
  bossGeo.dispose();
  rivetGeo.dispose();

  // Pressure relief vent plug on dorsal aft deck
  const ventGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.010 * S],
    [0.018 * S, 0.018 * S],
    [0, 0.019 * S]
  ], 12));
  const ventMesh = markNamedPart(makeMesh('buoy_vent_plug', ventGeo, matMetal));
  ventMesh.position.set(-L.halfL * 0.34, L.hullCenterY + L.hullRy * 0.92, 0);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // Hero Asymmetric Detail: Clipped Lifeguard Emergency Whistle on front-right handle boss
  const whistleClipGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  const whistleClip = makeMesh('buoy_whistle_clip', whistleClipGeo, matMetal);
  whistleClip.position.set(L.halfL * 0.24 + handleSpanX * 0.5, L.hullCenterY - 0.012 * S, handleOutZ - 0.010 * S);
  whistleClip.rotation.y = 0.4;
  animGroup.add(whistleClip);
  whistleClipGeo.dispose();

  const whistleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.052 * S, 0.008 * S, 2, 2.3));
  const whistleBody = markNamedPart(makeMesh('buoy_whistle_body', whistleGeo, matMetal));
  whistleBody.position.set(L.halfL * 0.24 + handleSpanX * 0.5 + 0.014 * S, L.hullCenterY - 0.036 * S, handleOutZ + 0.004 * S);
  whistleBody.rotation.set(0.28, -0.35, 0.18);
  animGroup.add(whistleBody);
  whistleGeo.dispose();

  // Optional Top-Mounted Waterproof Strobe Beacon (structure knob 1)
  if (hasStrobeBeacon) {
    const bX = L.halfL * 0.06;
    const bBaseY = L.hullCenterY + L.hullRy * 0.92;

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.48, 0],
      [L.rBeacon * 1.44, 0.018 * S],
      [L.rBeacon * 1.18, 0.032 * S],
      [0, 0.034 * S]
    ], 16));
    const plinth = markNamedPart(makeMesh('beacon_base_plinth', plinthGeo, matTrim));
    plinth.position.set(bX, bBaseY, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.14, 0],
      [L.rBeacon * 1.16, 0.014 * S],
      [L.rBeacon * 1.06, 0.022 * S],
      [0, 0.022 * S]
    ], 16));
    const collar = markNamedPart(makeMesh('beacon_collar', collarGeo, matMetal));
    collar.position.set(bX, bBaseY + 0.028 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [bX, bBaseY + 0.052 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const ledGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.54, 0],
      [L.rBeacon * 0.58, 0.026 * S],
      [L.rBeacon * 0.36, 0.044 * S],
      [0, 0.048 * S]
    ], 12);
    const ledCore = markNamedPart(makeMesh('beacon_led_core', ledGeo, matStrobe, false));
    ledCore.position.set(0, -0.004 * S, 0);
    beaconPivot.add(ledCore);
    ledGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.96, 0],
      [L.rBeacon * 0.94, 0.030 * S],
      [L.rBeacon * 0.76, 0.056 * S],
      [L.rBeacon * 0.42, 0.072 * S],
      [0, 0.076 * S]
    ], 16);
    const glassDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matGlass, false));
    glassDome.position.set(bX, bBaseY + 0.044 * S, 0);
    animGroup.add(glassDome);
    domeGeo.dispose();

    // Twin protective stainless roll-cage arches over the glass dome
    const cageH = 0.088 * S;
    const cageSpan = L.rBeacon * 1.18;
    const cageGeoA = makeTaperedTube([
      [bX - cageSpan, bBaseY + 0.020 * S, 0],
      [bX - cageSpan * 0.88, bBaseY + 0.044 * S + cageH * 0.65, 0],
      [bX, bBaseY + 0.044 * S + cageH, 0],
      [bX + cageSpan * 0.88, bBaseY + 0.044 * S + cageH * 0.65, 0],
      [bX + cageSpan, bBaseY + 0.020 * S, 0]
    ], L.rCage, 14, 8, { capEnds: true });
    const cageA = makeMesh('beacon_cage_a', cageGeoA, matMetal);
    animGroup.add(cageA);
    cageGeoA.dispose();

    const cageGeoB = makeTaperedTube([
      [bX, bBaseY + 0.020 * S, -cageSpan],
      [bX, bBaseY + 0.044 * S + cageH * 0.65, -cageSpan * 0.88],
      [bX, bBaseY + 0.044 * S + cageH, 0],
      [bX, bBaseY + 0.044 * S + cageH * 0.65, cageSpan * 0.88],
      [bX, bBaseY + 0.020 * S, cageSpan]
    ], L.rCage, 14, 8, { capEnds: true });
    const cageB = makeMesh('beacon_cage_b', cageGeoB, matMetal);
    animGroup.add(cageB);
    cageGeoB.dispose();
  }

  // Optional Coiled Tow Line & Padded Shoulder Strap (structure knob 2)
  let towGroup = null;
  if (hasTowLine) {
    towGroup = new THREE.Group();
    towGroup.name = 'buoy_tow_assembly';
    animGroup.add(towGroup);

    const shackleGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12);
    const shackle = makeMesh('tow_shackle', shackleGeo, matMetal);
    shackle.position.set(-L.halfL - 0.068 * S, L.hullCenterY - 0.004 * S, 0);
    towGroup.add(shackle);
    shackleGeo.dispose();

    const coilCx = -L.halfL - 0.21 * S;
    const coilCz = -0.04 * S;

    const leadGeo = makeTaperedTube([
      [-L.halfL - 0.072 * S, L.hullCenterY - 0.006 * S, 0],
      [-L.halfL - 0.115 * S, L.hullCenterY * 0.62, -0.015 * S],
      [-L.halfL - 0.145 * S, L.rRope * 2.0, -0.028 * S],
      [coilCx + 0.095 * S, L.rRope * 1.15, coilCz + 0.045 * S]
    ], L.rRope, 14, 8, { capEnds: true });
    const leadRope = markNamedPart(makeMesh('tow_line_lead', leadGeo, matStrap));
    towGroup.add(leadRope);
    leadGeo.dispose();

    const makeCoilLoop = (cx, yCenter, cz, rx, rz, wobble) => {
      const pts = [];
      const seg = 18;
      for (let i = 0; i < seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        pts.push([
          cx + Math.cos(a) * rx,
          yCenter + Math.sin(a * 2.0) * wobble,
          cz + Math.sin(a) * rz
        ]);
      }
      return makeTaperedTube(pts, L.rRope, 22, 8, { closed: true, profile: 'round' });
    };

    const coil1Geo = makeCoilLoop(coilCx, L.rRope * 1.05, coilCz, 0.125 * S, 0.115 * S, 0.001 * S);
    const coil1 = markNamedPart(makeMesh('tow_coil_1', coil1Geo, matStrap));
    towGroup.add(coil1);
    coil1Geo.dispose();

    const coil2Geo = makeCoilLoop(coilCx - 0.006 * S, L.rRope * 2.85, coilCz + 0.008 * S, 0.112 * S, 0.104 * S, 0.002 * S);
    const coil2 = makeMesh('tow_coil_2', coil2Geo, matStrap);
    towGroup.add(coil2);
    coil2Geo.dispose();

    const strapGeo = makeTaperedTube([
      [coilCx - 0.05 * S, L.rRope * 4.2, coilCz - 0.09 * S],
      [coilCx + 0.07 * S, L.rRope * 4.6, coilCz - 0.06 * S],
      [coilCx + 0.11 * S, L.rRope * 3.8, coilCz + 0.07 * S],
      [coilCx - 0.02 * S, L.rRope * 4.4, coilCz + 0.11 * S],
      [coilCx - 0.11 * S, L.rRope * 4.0, coilCz + 0.02 * S]
    ], 0.0065 * S, 20, 8, { closed: true, profile: 'strap', aspect: 3.6, normalHint: [0, 1, 0] });
    const shoulderStrap = markNamedPart(makeMesh('tow_shoulder_strap', strapGeo, matStrap));
    towGroup.add(shoulderStrap);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.8));
    const buckle = makeMesh('tow_strap_buckle', buckleGeo, matMetal);
    buckle.position.set(coilCx + 0.065 * S, L.rRope * 4.7, coilCz - 0.055 * S);
    buckle.rotation.set(0.08, 0.55, -0.06);
    towGroup.add(buckle);
    buckleGeo.dispose();
  }

  // 512x256 Crisp Lifeguard Safety Decals (Dorsal + Both Flanks for 4-View Polish)
  const matTopDecal = makeCanvasDecal('mat_buoy_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 18, w - 28, h - 36, 26);
    ctx2d.fill();
    ctx2d.strokeStyle = '#232933';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Red rescue cross on left
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(46, h * 0.5 - 14, 68, 28);
    ctx2d.fillRect(66, h * 0.5 - 34, 28, 68);

    // Bold RESCUE text with explicit maxWidth
    ctx2d.fillStyle = '#232933';
    ctx2d.font = '900 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESCUE', 132, h * 0.5 + 3, w - 168);
  }, { width: 512, height: 192, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('buoy_top_decal', hullMesh, matTopDecal, [0.22 * S, 0.085 * S], {
    face: '+y',
    offsetUV: [hasStrobeBeacon ? -0.14 * S : 0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSideDecal = makeCanvasDecal('mat_buoy_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(10, 14, w - 20, h - 28);
    ctx2d.fillStyle = '#232933';
    ctx2d.font = '900 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUARD', w * 0.5, h * 0.5 + 2, w - 44);
  }, { width: 384, height: 128, roughness: 0.34, metalness: 0.05 });

  mountSurfaceDecal('buoy_side_decal_f', hullMesh, matSideDecal, [0.18 * S, 0.060 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('buoy_side_decal_b', hullMesh, matSideDecal, [0.18 * S, 0.060 * S], {
    face: '-z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Strongly-Bound Sockets & Analytical Colliders
  addSocket('grip_main', animGroup, [L.halfL * 0.24, L.hullCenterY + 0.004 * S, handleOutZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [-L.halfL * 0.16, L.hullCenterY + L.hullRy, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tow_anchor', animGroup, [-L.halfL - 0.055 * S, L.hullCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_trail']
  });

  addAutoCollider(hullMesh, {
    name: 'col_buoy_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (towGroup) {
    addAutoCollider(towGroup, {
      name: 'col_tow_coil',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}