// Asset: urban_beach_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'urban_beach_ball',
  name: 'Urban Beach Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'physics_ball', 'party_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'beach', 'ball', 'minigame', 'streetwear', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top polar cap center for small party hats, flags, or floating status VFX',
    slot_1: 'Front equatorial badge anchor for stickers, tags, or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_pop',
      options: ['metro_pop', 'sunset_boardwalk', 'neon_skate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.02
    },
    panelCount: {
      type: 'select',
      group: 'structure',
      default: '6',
      options: ['6', '8']
    },
    hasStreetStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLedPods: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Pop Hero Ball',
      values: { colorway: 'metro_pop', accentColor: '', ballRadius: 0.34, panelCount: '6', hasStreetStand: true, hasLedPods: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Classic Beach Ball',
      values: { colorway: 'sunset_boardwalk', accentColor: '', ballRadius: 0.24, panelCount: '6', hasStreetStand: false, hasLedPods: false, nightMode: false }
    },
    grand_max: {
      label: 'Giant Boardwalk Arena Ball',
      values: { colorway: 'sunset_boardwalk', accentColor: '', ballRadius: 0.48, panelCount: '8', hasStreetStand: true, hasLedPods: true, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Skate Night Party Ball',
      values: { colorway: 'neon_skate', accentColor: '#00E5FF', ballRadius: 0.36, panelCount: '8', hasStreetStand: true, hasLedPods: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Freestanding 8-Panel Street Ball',
      values: { colorway: 'neon_skate', accentColor: '#FF9E2C', ballRadius: 0.38, panelCount: '8', hasStreetStand: false, hasLedPods: true, nightMode: false }
    }
  },
  relatedAssets: [
    'urban_boombox_speaker',
    'street_cone_barricade',
    'boardwalk_beverage_cooler',
    'inflatable_palm_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_pop', 'sunset_boardwalk', 'neon_skate'], 'metro_pop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballRadius = clamp(options.ballRadius, 0.24, 0.48, 0.34);
  const panelCountStr = pick(String(options.panelCount || '6'), ['6', '8'], '6');
  const nPanels = Number(panelCountStr);
  const hasStreetStand = options.hasStreetStand !== undefined ? Boolean(options.hasStreetStand) : true;
  const hasLedPods = options.hasLedPods !== undefined ? Boolean(options.hasLedPods) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    ballRadius,
    panelCount: panelCountStr,
    hasStreetStand,
    hasLedPods,
    nightMode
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
    metro_pop:        { primary: '#2F6FD6', secondary: '#C93B4B', cream: '#FFF6E5', trim: '#2E333B', rubber: '#363C45', cleat: '#FF9E2C', metal: '#B8C4D0', led: '#00E5FF' },
    sunset_boardwalk: { primary: '#E85D4A', secondary: '#F2B83B', cream: '#FFF6E5', trim: '#3B4250', rubber: '#3A3F47', cleat: '#2F6FD6', metal: '#D4A24C', led: '#FF9E2C' },
    neon_skate:       { primary: '#2A2F3D', secondary: '#3B8C5A', cream: '#EEF5FB', trim: '#1F232C', rubber: '#262A33', cleat: '#FF3B6B', metal: '#B8C4D0', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_pop;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = ballRadius / 0.34;
  const rBall = ballRadius;
  const rCore = rBall * 0.935;
  const rCap = rBall * 0.32;
  const standH = 0.095 * S;
  const rStandOuter = rBall * 0.78;
  const rStandInner = rBall * 0.56;
  const seatDrop = Math.sqrt(Math.max(0.01, rBall * rBall - rStandInner * rStandInner));
  const yBallCenter = hasStreetStand
    ? Math.max(rBall + 0.022 * S, standH * 0.72 + seatDrop)
    : rBall;
  const beltLatRad = (36 * Math.PI) / 180;
  const rBelt = rBall * Math.cos(beltLatRad) + 0.005 * S;
  const yBelt = yBallCenter + rBall * Math.sin(beltLatRad);
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const L = strictLayout({
    S,
    rBall,
    rCore,
    rCap,
    standH,
    rStandOuter,
    rStandInner,
    yBallCenter,
    beltLatRad,
    rBelt,
    yBelt,
    nPanels,
    hasStreetStand,
    hasLedPods,
    smoothVal
  });

  const matPrimary = makeMat('mat_ball_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    aoMode: 'warm'
  });
  const matSecondary = makeMat('mat_ball_secondary', 'cloth_accent', {
    color: pal.secondary,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    aoMode: 'warm'
  });
  const matCream = makeMat('mat_ball_cream', 'primary_surface', {
    color: pal.cream,
    roughness: 0.36,
    metalness: 0.03,
    clearcoat: 0.30,
    clearcoatRoughness: 0.24,
    aoMode: 'warm'
  });
  const matTrim = makeMat('mat_ball_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_stand_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCleat = makeMat('mat_stand_cleat', 'secondary_trim', {
    color: pal.cleat,
    roughness: 0.44,
    metalness: 0.08
  });
  const matValve = makeMat('mat_valve_rubber', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ball_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matLedCore = makeMat('mat_ball_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_pop;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ball_primary) matByName.mat_ball_primary.color.set(p.primary);
    if (matByName.mat_ball_secondary) matByName.mat_ball_secondary.color.set(p.secondary);
    if (matByName.mat_ball_cream) matByName.mat_ball_cream.color.set(p.cream);
    if (matByName.mat_ball_trim) matByName.mat_ball_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_stand_cleat) matByName.mat_stand_cleat.color.set(p.cleat);
    if (matByName.mat_valve_rubber) matByName.mat_valve_rubber.color.set(p.cream);
    if (matByName.mat_ball_metal) matByName.mat_ball_metal.color.set(p.metal);
    if (matByName.mat_ball_led) {
      matByName.mat_ball_led.color.set(lHex);
      setDayEmissive(matByName.mat_ball_led, lHex, 0.20);
      setNightEmissive(matByName.mat_ball_led, lHex, 1.45);
    }
  });

  const ballGroup = markNamedPart(makeGroup('beach_ball_assembly'));
  ballGroup.position.set(0, L.yBallCenter, 0);
  animGroup.add(ballGroup);

  const corePairs = [];
  const coreSteps = 12;
  for (let i = 0; i <= coreSteps; i++) {
    const theta = -Math.PI * 0.5 + (Math.PI * i) / coreSteps;
    const rx = i === 0 || i === coreSteps ? 0 : L.rCore * Math.cos(theta);
    corePairs.push([rx, L.rCore * Math.sin(theta)]);
  }
  const coreGeo = makeLatheProfile(corePairs, 18);
  const coreMesh = markNamedPart(makeMesh('ball_inner_core', coreGeo, matTrim));
  ballGroup.add(coreMesh);
  coreGeo.dispose();

  const goreProfile = [
    [-1.00, -0.10],
    [-0.72, -0.68],
    [-0.36, -0.96],
    [0.00, -1.04],
    [0.36, -0.96],
    [0.72, -0.68],
    [1.00, -0.10],
    [0.65, 0.25],
    [0.00, 0.35],
    [-0.65, 0.25]
  ];
  const latMax = (74 * Math.PI) / 180;
  const gorePath = [];
  const goreStations = [];
  const goreSteps = 8;
  const halfSectorSin = Math.sin(Math.PI / L.nPanels);
  for (let k = 0; k <= goreSteps; k++) {
    const t = k / goreSteps;
    const lat = -latMax + 2 * latMax * t;
    gorePath.push([0, L.rCore * Math.sin(lat), L.rCore * Math.cos(lat)]);
    const halfArcW = L.rBall * halfSectorSin * Math.cos(lat) * 0.99;
    const puffDepth = L.rBall * (0.045 + 0.020 * Math.cos(lat));
    goreStations.push({ t, profile: goreProfile, scaleX: halfArcW, scaleY: puffDepth });
  }
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: 10,
    radialSeg: 10,
    normalHint: [1, 0, 0],
    smoothCapNormals: true
  });

  const seamPath = [];
  const seamSteps = 10;
  const rSeam = L.rBall * 0.956;
  for (let k = 0; k <= seamSteps; k++) {
    const lat = -latMax + (2 * latMax * k) / seamSteps;
    seamPath.push([0, rSeam * Math.sin(lat), rSeam * Math.cos(lat)]);
  }
  const seamGeo = makeTaperedTube(seamPath, 0.0085 * S, 10, 6, { profile: 'round', capEnds: true });

  const panelMats = [matPrimary, matCream, matSecondary, matCream];
  let frontGoreMesh = null;
  let backGoreMesh = null;
  for (let i = 0; i < L.nPanels; i++) {
    const az = (i * Math.PI * 2) / L.nPanels;
    const pMat = L.nPanels === 6
      ? (i % 3 === 0 ? matPrimary : i % 3 === 1 ? matCream : matSecondary)
      : panelMats[i % 4];
    const goreMesh = makeMesh(`ball_gore_${i + 1}`, goreGeo, pMat);
    goreMesh.rotation.y = az;
    ballGroup.add(goreMesh);
    if (i === 0) frontGoreMesh = goreMesh;
    if (i === L.nPanels / 2) backGoreMesh = goreMesh;

    const seamMesh = makeMesh(`ball_seam_${i + 1}`, seamGeo, matTrim);
    seamMesh.rotation.y = az + Math.PI / L.nPanels;
    ballGroup.add(seamMesh);
  }
  goreGeo.dispose();
  seamGeo.dispose();

  const capPairs = [];
  const capLatStart = Math.acos(Math.min(0.95, L.rCap / L.rBall));
  const capSteps = 6;
  capPairs.push([0, L.rBall * Math.sin(capLatStart) - 0.025 * S]);
  for (let i = 0; i <= capSteps; i++) {
    const lat = capLatStart + ((Math.PI * 0.5 - capLatStart) * i) / capSteps;
    const r = i === capSteps ? 0 : (L.rBall + 0.008 * S) * Math.cos(lat);
    capPairs.push([r, (L.rBall + 0.008 * S) * Math.sin(lat)]);
  }
  const capGeo = makeLatheProfile(capPairs, 18);
  const topCap = markNamedPart(makeMesh('ball_cap_top', capGeo, matCream));
  ballGroup.add(topCap);
  const botCap = markNamedPart(makeMesh('ball_cap_bottom', capGeo, matTrim));
  botCap.rotation.x = Math.PI;
  ballGroup.add(botCap);
  capGeo.dispose();

  const capRingGeo = new THREE.TorusGeometry(L.rCap * 0.99, 0.009 * S, 8, 18);
  const capRingY = L.rBall * Math.sin(capLatStart) + 0.004 * S;
  const topRing = makeMesh('ball_cap_ring_top', capRingGeo, matTrim);
  topRing.rotation.x = Math.PI * 0.5;
  topRing.position.set(0, capRingY, 0);
  ballGroup.add(topRing);

  const botRing = makeMesh('ball_cap_ring_bottom', capRingGeo, matTrim);
  botRing.rotation.x = Math.PI * 0.5;
  botRing.position.set(0, -capRingY, 0);
  ballGroup.add(botRing);
  capRingGeo.dispose();

  const valveLat = (60 * Math.PI) / 180;
  const valveAz = (36 * Math.PI) / 180;
  const vNx = Math.cos(valveLat) * Math.sin(valveAz);
  const vNy = Math.sin(valveLat);
  const vNz = Math.cos(valveLat) * Math.cos(valveAz);
  const valveGroup = markNamedPart(makeGroup('ball_valve_assembly'));
  valveGroup.position.set(vNx * (L.rBall - 0.006 * S), vNy * (L.rBall - 0.006 * S), vNz * (L.rBall - 0.006 * S));
  valveGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(vNx, vNy, vNz).normalize());
  ballGroup.add(valveGroup);

  const valveFlangeGeo = makeLatheProfile([
    [0, -0.010 * S], [0.036 * S, -0.010 * S], [0.036 * S, 0.006 * S],
    [0.024 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  valveGroup.add(makeMesh('valve_flange', valveFlangeGeo, matValve));
  valveFlangeGeo.dispose();

  const valveStemGeo = makeLatheProfile([
    [0, 0.006 * S], [0.016 * S, 0.006 * S], [0.015 * S, 0.032 * S],
    [0.019 * S, 0.036 * S], [0.016 * S, 0.040 * S], [0, 0.040 * S]
  ], 12);
  valveGroup.add(makeMesh('valve_stem', valveStemGeo, matValve));
  valveStemGeo.dispose();

  const valvePlugGeo = makeLatheProfile([
    [0, 0.034 * S], [0.017 * S, 0.034 * S], [0.020 * S, 0.048 * S],
    [0.014 * S, 0.054 * S], [0, 0.054 * S]
  ], 12);
  valveGroup.add(makeMesh('valve_plug', valvePlugGeo, matCleat));
  valvePlugGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [0.024 * S, 0.008 * S, 0],
    [0.038 * S, 0.024 * S, 0],
    [0.034 * S, 0.044 * S, 0],
    [0.016 * S, 0.048 * S, 0]
  ], 0.0045 * S, 8, 6, { profile: 'strap', capEnds: true });
  valveGroup.add(makeMesh('valve_tether', tetherGeo, matTrim));
  tetherGeo.dispose();

  const matUrbanDecal = makeCanvasDecal('mat_urban_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.roundRect(16, 44, w - 32, h - 88, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('URBAN', w * 0.5, h * 0.43, w - 72);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STREET 88', w * 0.5, h * 0.64, w - 72);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08 });

  const matPolarDecal = makeCanvasDecal('mat_polar_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.54, h * 0.56);
    ctx2d.lineTo(w * 0.62, h * 0.80);
    ctx2d.lineTo(w * 0.28, h * 0.46);
    ctx2d.lineTo(w * 0.46, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  if (frontGoreMesh) {
    mountSurfaceDecal('ball_decal_front', frontGoreMesh, matUrbanDecal, [L.rBall * 0.68, L.rBall * 0.68], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: ballGroup
    });
  }
  if (backGoreMesh) {
    mountSurfaceDecal('ball_decal_back', backGoreMesh, matUrbanDecal, [L.rBall * 0.68, L.rBall * 0.68], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: ballGroup
    });
  }
  mountSurfaceDecal('ball_decal_top', topCap, matPolarDecal, [L.rCap * 1.48, L.rCap * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballGroup
  });

  if (L.hasLedPods) {
    const beltGeo = new THREE.TorusGeometry(L.rBelt, 0.011 * S, 8, 28);
    const beltMesh = markNamedPart(makeMesh('ball_led_strap', beltGeo, matTrim));
    beltMesh.rotation.x = Math.PI * 0.5;
    beltMesh.position.set(0, L.yBelt, 0);
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.030 * S, 0.009 * S, 2, L.smoothVal));
    const podLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const az = (Math.PI * 0.25) + (i * Math.PI * 0.5);
      const px = Math.sin(az) * (L.rBelt + 0.004 * S);
      const pz = Math.cos(az) * (L.rBelt + 0.004 * S);
      const podGroup = makeGroup(`ball_led_pod_${i + 1}`);
      podGroup.position.set(px, L.yBelt, pz);
      podGroup.rotation.y = az;
      podGroup.rotation.x = -L.beltLatRad;
      animGroup.add(podGroup);

      const housing = makeMesh(`ball_pod_housing_${i + 1}`, podHousingGeo, matMetal);
      podGroup.add(housing);

      const lens = makeMesh(`ball_pod_lens_${i + 1}`, podLensGeo, matLedCore, false);
      lens.position.set(0, 0, 0.014 * S);
      lens.scale.set(1.3, 0.8, 0.55);
      podGroup.add(lens);
    }
    podHousingGeo.dispose();
    podLensGeo.dispose();
  }

  if (L.hasStreetStand) {
    const standPairs = [
      [L.rStandInner - 0.015 * S, 0],
      [L.rStandOuter, 0],
      [L.rStandOuter + 0.008 * S, L.standH * 0.24],
      [L.rStandOuter - 0.012 * S, L.standH * 0.88],
      [L.rStandOuter - 0.036 * S, L.standH],
      [L.rStandInner + 0.018 * S, L.standH],
      [L.rStandInner - 0.015 * S, L.standH * 0.42],
      [L.rStandInner - 0.015 * S, 0]
    ];
    const standGeo = makeLatheProfile(standPairs, 24);
    const standMesh = markNamedPart(makeMesh('urban_cradle_ring', standGeo, matRubber));
    animGroup.add(standMesh);
    standGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.standH * 0.72, 0.052 * S, 0.012 * S, 2, L.smoothVal));
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 8);
    for (let i = 0; i < 4; i++) {
      const az = (Math.PI * 0.25) + (i * Math.PI * 0.5);
      const rCleat = L.rStandOuter - 0.006 * S;
      const cleat = makeMesh(`stand_bumper_cleat_${i + 1}`, cleatGeo, matCleat);
      cleat.position.set(Math.sin(az) * rCleat, L.standH * 0.44, Math.cos(az) * rCleat);
      cleat.rotation.y = az;
      animGroup.add(cleat);

      const bolt = makeMesh(`stand_cleat_bolt_${i + 1}`, boltGeo, matMetal);
      bolt.position.set(Math.sin(az) * (rCleat + 0.022 * S), L.standH * 0.44, Math.cos(az) * (rCleat + 0.022 * S));
      bolt.rotation.x = Math.PI * 0.5;
      bolt.rotation.z = -az;
      animGroup.add(bolt);
    }
    cleatGeo.dispose();
    boltGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.yBallCenter + L.rBall + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.yBallCenter, L.rBall + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_trail']
  });

  addAutoCollider(ballGroup, {
    name: 'col_beach_ball',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasStreetStand) {
    addAutoCollider(animGroup, {
      name: 'col_street_stand',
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