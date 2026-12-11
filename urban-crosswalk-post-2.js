// Asset: urban_crosswalk_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'urban_crosswalk_post',
  name: 'Urban Crosswalk Post',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_button', 'pedestrian_signal', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['urban', 'crosswalk', 'traffic', 'signal', 'pedestrian', 'signage', 'street', 'post'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the crosswalk post for cameras, sensors, or rooftop props',
    slot_1: 'Mid-pole side bracket mount for auxiliary street signs, banners, or sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_yellow',
      options: ['municipal_yellow', 'metro_graphite', 'heritage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.50,
      max: 3.60,
      step: 0.05
    },
    hasCrosswalkSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopBeacon: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Municipal Yellow Crosswalk',
      values: { colorway: 'municipal_yellow', accentColor: '', postHeight: 3.05, hasCrosswalkSign: true, hasTopBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Post',
      values: { colorway: 'metro_graphite', accentColor: '', postHeight: 2.50, hasCrosswalkSign: false, hasTopBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Heritage Boulevard Post',
      values: { colorway: 'heritage_green', accentColor: '', postHeight: 3.60, hasCrosswalkSign: true, hasTopBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Illuminated Crossing',
      values: { colorway: 'metro_graphite', accentColor: '#00E5FF', postHeight: 3.15, hasCrosswalkSign: true, hasTopBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sign-Only Crossing Post',
      values: { colorway: 'municipal_yellow', accentColor: '#FF9E2C', postHeight: 2.85, hasCrosswalkSign: true, hasTopBeacon: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_traffic_bollard',
    'street_corner_trash_bin',
    'city_bus_stop_shelter',
    'sidewalk_fire_hydrant'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_yellow', 'metro_graphite', 'heritage_green'], 'municipal_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.50, 3.60, 3.05);
  const hasCrosswalkSign = options.hasCrosswalkSign !== undefined ? Boolean(options.hasCrosswalkSign) : true;
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasCrosswalkSign, hasTopBeacon, nightMode, scale: scaleVal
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
    municipal_yellow: {
      pole: '#4A525D',
      housing: '#E6B23A',
      iron: '#2E343C',
      steel: '#B8C4D0',
      concrete: '#8A9099',
      beacon: '#FF9E2C',
      buttonCap: '#D4A24C'
    },
    metro_graphite: {
      pole: '#3A414A',
      housing: '#525964',
      iron: '#252A32',
      steel: '#C4CFD9',
      concrete: '#7A828E',
      beacon: '#00E5FF',
      buttonCap: '#B8C4D0'
    },
    heritage_green: {
      pole: '#2E5443',
      housing: '#3B6E56',
      iron: '#24302B',
      steel: '#D4A24C',
      concrete: '#8E8A80',
      beacon: '#FF9E2C',
      buttonCap: '#E0B45A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.088 * S;
  const rPlinthBot = 0.205 * S;
  const rPlinthTop = 0.178 * S;
  const skirtH = 0.34 * S;
  const rPoleBot = 0.068 * S;
  const rPoleTop = 0.055 * S;

  const btnY = Math.min(1.12 * S, postH * 0.44);
  const btnW = 0.165 * S;
  const btnH = 0.285 * S;
  const btnD = 0.115 * S;
  const btnZ = rPoleBot + btnD * 0.5 + 0.018 * S;

  const sigW = 0.39 * S;
  const sigH = 0.42 * S;
  const sigD = 0.21 * S;
  const sigRecess = 0.046 * S;
  const sigY = postH - 0.54 * S;
  const sigZ = rPoleTop + sigD * 0.5 + 0.075 * S;

  const signY = sigY - 0.46 * S;
  const signSize = 0.34 * S;
  const signX = rPoleTop + signSize * 0.62 + 0.065 * S;

  const beaconH = hasTopBeacon ? 0.24 * S : 0.085 * S;

  const L = strictLayout({
    S, postH, plinthH, rPlinthBot, rPlinthTop, skirtH, rPoleBot, rPoleTop,
    btnY, btnW, btnH, btnD, btnZ,
    sigW, sigH, sigD, sigRecess, sigY, sigZ,
    signY, signSize, signX, beaconH
  });

  const matConcrete = makeMat('mat_post_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPole = makeMat('mat_post_body', 'primary_surface', {
    color: pal.pole,
    roughness: 0.44,
    metalness: 0.24,
    hdrMetalness: 0.55,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_post_housing', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.42,
    metalness: 0.14,
    hdrMetalness: 0.35
  });
  const matSteel = makeMat('mat_post_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matButtonCap = makeMat('mat_post_button_cap', 'metal_hardware', {
    color: pal.buttonCap,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_post_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignalScreen = makeCanvasDecal('mat_signal_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2B3340';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Subtle LED dot grid
    ctx2d.fillStyle = 'rgba(255,255,255,0.04)';
    for (let gy = 36; gy < h - 32; gy += 16) {
      for (let gx = 36; gx < w - 32; gx += 16) {
        ctx2d.fillRect(gx, gy, 4, 4);
      }
    }

    // Left half: Walking pedestrian figure in crisp emerald/cyan
    ctx2d.fillStyle = '#2EE88A';
    ctx2d.strokeStyle = '#2EE88A';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    // Head
    ctx2d.beginPath();
    ctx2d.arc(w * 0.31, h * 0.25, 24, 0, Math.PI * 2);
    ctx2d.fill();

    // Torso
    ctx2d.lineWidth = 24;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.34);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.stroke();

    // Arms
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.29, h * 0.38);
    ctx2d.lineTo(w * 0.42, h * 0.47);
    ctx2d.moveTo(w * 0.29, h * 0.38);
    ctx2d.lineTo(w * 0.17, h * 0.49);
    ctx2d.stroke();

    // Legs in stride
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.55);
    ctx2d.lineTo(w * 0.40, h * 0.78);
    ctx2d.moveTo(w * 0.28, h * 0.55);
    ctx2d.lineTo(w * 0.18, h * 0.78);
    ctx2d.stroke();

    // Divider line
    ctx2d.strokeStyle = '#283240';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, h * 0.16);
    ctx2d.lineTo(w * 0.52, h * 0.84);
    ctx2d.stroke();

    // Right half: Amber countdown digits + WALK banner
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 132px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18', w * 0.74, h * 0.44, w * 0.36);

    ctx2d.fillStyle = '#2EE88A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('WALK', w * 0.74, h * 0.73, w * 0.36);
  }, {
    width: 512,
    height: 512,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.15
  });

  const matButtonPlate = makeCanvasDecal('mat_button_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C138';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH BUTTON', w * 0.5, h * 0.26, w - 40);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FOR WALK', w * 0.5, h * 0.48, w - 40);

    // Bold horizontal crossing arrow
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.74);
    ctx2d.lineTo(w * 0.72, h * 0.74);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.62);
    ctx2d.lineTo(w * 0.80, h * 0.74);
    ctx2d.lineTo(w * 0.62, h * 0.86);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.12,
    transparent: false
  });

  const matCrosswalkSign = makeCanvasDecal('mat_crosswalk_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C438';
    ctx2d.fillRect(0, 0, w, h);

    // Diamond border inside square UV
    ctx2d.strokeStyle = '#1B2028';
    ctx2d.lineWidth = 12;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    // Pedestrian silhouette
    ctx2d.fillStyle = '#1B2028';
    ctx2d.strokeStyle = '#1B2028';
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.52, h * 0.27, 17, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.36);
    ctx2d.lineTo(w * 0.48, h * 0.56);
    ctx2d.stroke();

    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.49, h * 0.41);
    ctx2d.lineTo(w * 0.64, h * 0.49);
    ctx2d.moveTo(w * 0.49, h * 0.41);
    ctx2d.lineTo(w * 0.35, h * 0.51);
    ctx2d.moveTo(w * 0.48, h * 0.55);
    ctx2d.lineTo(w * 0.61, h * 0.74);
    ctx2d.moveTo(w * 0.48, h * 0.55);
    ctx2d.lineTo(w * 0.37, h * 0.74);
    ctx2d.stroke();

    // Crosswalk dashed lines at bottom
    for (let sx = 0; sx < 4; sx++) {
      ctx2d.fillRect(w * (0.20 + sx * 0.16), h * 0.81, w * 0.11, h * 0.06);
    }
  }, {
    width: 256,
    height: 256,
    roughness: 0.34,
    metalness: 0.14,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_post_concrete) matByName.mat_post_concrete.color.set(p.concrete);
    if (matByName.mat_post_body) matByName.mat_post_body.color.set(p.pole);
    if (matByName.mat_post_housing) matByName.mat_post_housing.color.set(p.housing);
    if (matByName.mat_post_steel) matByName.mat_post_steel.color.set(p.steel);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_button_cap) matByName.mat_post_button_cap.color.set(p.buttonCap);
    if (matByName.mat_post_beacon_core) {
      matByName.mat_post_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_post_beacon_core, bHex, 0.26);
      setNightEmissive(matByName.mat_post_beacon_core, bHex, 1.55);
    }
    if (matByName.mat_signal_screen) {
      setDayEmissive(matByName.mat_signal_screen, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_signal_screen, '#FFFFFF', 1.15);
    }
  });

  // --- 1. Concrete Sidewalk Plinth, Fluted Cast-Iron Skirt & Anchor Bolts ---
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.42],
    [L.rPlinthTop, L.plinthH * 0.85],
    [L.rPlinthTop - 0.012 * S, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('post_plinth_base', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [0.148 * S, L.plinthH - 0.012 * S],
    [0.148 * S, L.plinthH + 0.036 * S],
    [0.128 * S, L.plinthH + 0.058 * S],
    [0.114 * S, L.plinthH + L.skirtH * 0.65],
    [0.095 * S, L.plinthH + L.skirtH * 0.88],
    [L.rPoleBot * 1.16, L.plinthH + L.skirtH],
    [0, L.plinthH + L.skirtH]
  ], 16);
  const skirtMesh = markNamedPart(makeMesh('post_skirt_flange', skirtGeo, matPole));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.010 * S],
    [0.015 * S, 0.010 * S],
    [0.015 * S, 0.028 * S],
    [0.011 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 6));
  const rBoltRing = 0.132 * S;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`post_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * rBoltRing, L.plinthH + 0.026 * S, Math.sin(ang) * rBoltRing);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- 2. Main Tapered Steel Pole, Collars & Rear Access Hatch ---
  const poleGeo = makeLatheProfile([
    [0, L.plinthH],
    [L.rPoleBot, L.plinthH],
    [L.rPoleBot * 0.94, L.postH * 0.45],
    [L.rPoleTop, L.postH],
    [0, L.postH]
  ], 18);
  const poleMesh = markNamedPart(makeMesh('post_main_shaft', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rPoleBot * 1.24, -0.026 * S],
    [L.rPoleBot * 1.32, -0.010 * S],
    [L.rPoleBot * 1.32, 0.010 * S],
    [L.rPoleBot * 1.24, 0.026 * S],
    [0, 0.026 * S]
  ], 18);
  const collarLow = makeMesh('post_collar_low', collarGeo, matIron);
  collarLow.position.set(0, L.plinthH + L.skirtH + 0.04 * S, 0);
  animGroup.add(collarLow);

  const collarHigh = makeMesh('post_collar_high', collarGeo, matIron);
  collarHigh.position.set(0, L.sigY - 0.30 * S, 0);
  collarHigh.scale.set(0.90, 1.0, 0.90);
  animGroup.add(collarHigh);
  collarGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.21 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const hatchMesh = markNamedPart(makeMesh('post_rear_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.plinthH + L.skirtH + 0.24 * S, -(L.rPoleBot * 0.96));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rIdx, ry] of [[1, 0.072 * S], [2, -0.072 * S]]) {
    const rev = makeMesh(`post_hatch_rivet_${rIdx}`, rivetGeo, matSteel);
    rev.position.set(0, L.plinthH + L.skirtH + 0.24 * S + ry, -(L.rPoleBot * 0.96 + 0.015 * S));
    animGroup.add(rev);
  }
  rivetGeo.dispose();

  // --- 3. Interactive Pedestrian Push-Button Box (+Z) ---
  const btnBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.btnW, L.btnH, L.btnD, 0.016 * S, 2, 2.4));
  const btnBoxMesh = markNamedPart(makeMesh('button_box_body', btnBoxGeo, matHousing));
  btnBoxMesh.position.set(0, L.btnY, L.btnZ);
  animGroup.add(btnBoxMesh);
  btnBoxGeo.dispose();

  const btnHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.btnW + 0.022 * S, 0.028 * S, L.btnD + 0.034 * S, 0.009 * S, 2, 2.4));
  const btnHood = makeMesh('button_box_hood', btnHoodGeo, matIron);
  btnHood.position.set(0, L.btnY + L.btnH * 0.5 + 0.008 * S, L.btnZ + 0.014 * S);
  btnHood.rotation.x = 0.14;
  animGroup.add(btnHood);
  btnHoodGeo.dispose();

  const clampRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleBot * 2.24, 0.028 * S, L.rPoleBot * 2.42, 0.010 * S, 2, 2.2));
  for (const [cIdx, cy] of [[1, L.btnY + L.btnH * 0.30], [2, L.btnY - L.btnH * 0.30]]) {
    const cl = makeMesh(`button_clamp_${cIdx}`, clampRingGeo, matSteel);
    cl.position.set(0, cy, 0.022 * S);
    animGroup.add(cl);
  }
  clampRingGeo.dispose();

  mountSurfaceDecal('button_sign_decal', btnBoxMesh, matButtonPlate, [L.btnW * 0.78, L.btnH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.062 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnFrontZ = L.btnZ + L.btnD * 0.5;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.046 * S, -0.012 * S],
    [0.046 * S, 0.014 * S],
    [0.038 * S, 0.022 * S],
    [0.030 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16));
  const btnBezel = markNamedPart(makeMesh('button_bezel_ring', bezelGeo, matIron));
  btnBezel.rotation.x = Math.PI * 0.5;
  btnBezel.position.set(0, L.btnY - 0.072 * S, btnFrontZ);
  animGroup.add(btnBezel);
  bezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.021 * S, 0.028 * S],
    [0.009 * S, 0.033 * S],
    [0, 0.034 * S]
  ], 16);
  const btnCap = markNamedPart(makeMesh('button_dome_cap', btnCapGeo, matButtonCap));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(0, L.btnY - 0.072 * S, btnFrontZ + 0.010 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  const waitLedGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const waitLed = markNamedPart(makeMesh('button_wait_led', waitLedGeo, matBeaconCore, false));
  waitLed.position.set(0, L.btnY - 0.012 * S, btnFrontZ + 0.004 * S);
  animGroup.add(waitLed);
  waitLedGeo.dispose();

  // --- 4. Upper Pedestrian Signal Head, Visor Hood, Screen & Rear Conduit ---
  const sigHousingGeo = makeRecessedPanel(L.sigW, L.sigH, L.sigD, 0.038 * S, L.sigRecess, 0.014 * S, { upAxis: '+z' });
  const sigHousing = markNamedPart(makeMesh('signal_housing', sigHousingGeo, matHousing));
  sigHousing.position.set(0, L.sigY, L.sigZ);
  animGroup.add(sigHousing);
  sigHousingGeo.dispose();

  makeStrutBetween('signal_mount_arm_top', [0, L.sigY + 0.13 * S, 0], [0, L.sigY + 0.13 * S, L.sigZ - L.sigD * 0.35], 0.022 * S, matSteel, {
    embed: 0.025 * S, radialSeg: 10, parent: animGroup
  });
  makeStrutBetween('signal_mount_arm_bot', [0, L.sigY - 0.13 * S, 0], [0, L.sigY - 0.13 * S, L.sigZ - L.sigD * 0.35], 0.022 * S, matSteel, {
    embed: 0.025 * S, radialSeg: 10, parent: animGroup
  });

  // Wrap-around sun visor hood (U-profile extruded along Z, stepped proud of housing)
  const vOutW = L.sigW * 0.5 + 0.016 * S;
  const vInW = L.sigW * 0.5 - 0.012 * S;
  const vTopY = L.sigH * 0.5 + 0.016 * S;
  const vInTopY = L.sigH * 0.5 - 0.012 * S;
  const vBotY = -L.sigH * 0.16;
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-vOutW, vBotY],
    [-vOutW, vTopY],
    [vOutW, vTopY],
    [vOutW, vBotY],
    [vInW, vBotY],
    [vInW, vInTopY],
    [-vInW, vInTopY],
    [-vInW, vBotY]
  ], 0.145 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
  const visorMesh = markNamedPart(makeMesh('signal_visor_hood', visorGeo, matIron));
  visorMesh.position.set(0, L.sigY, L.sigZ + L.sigD * 0.5 + 0.052 * S);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  // Recessed LED display decal + outer glass cover
  mountSurfaceDecal('signal_screen_decal', sigHousing, matSignalScreen, [L.sigW - 0.088 * S, L.sigH - 0.088 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.sigRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.sigW - 0.082 * S, L.sigH - 0.082 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('signal_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.sigY, L.sigZ + L.sigD * 0.5 - 0.012 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // Back-3/4 details: Rear junction box, conduit cable & cooling louver ribs
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.068 * S, 0.010 * S, 2, 2.4));
  const jboxMesh = markNamedPart(makeMesh('signal_rear_jbox', jboxGeo, matIron));
  jboxMesh.position.set(0, L.sigY - 0.02 * S, L.sigZ - L.sigD * 0.5 - 0.024 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [0, L.sigY - 0.07 * S, L.sigZ - L.sigD * 0.5 - 0.020 * S],
    [0.042 * S, L.sigY - 0.16 * S, L.sigZ - L.sigD * 0.5 - 0.055 * S],
    [0.036 * S, L.sigY - 0.24 * S, 0.035 * S],
    [0, L.sigY - 0.26 * S, -0.010 * S]
  ], 0.015 * S, 14, 8);
  const conduitMesh = makeMesh('signal_conduit_pipe', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sigW * 0.66, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.2));
  for (const [lIdx, ly] of [[1, 0.125 * S], [2, 0.088 * S]]) {
    const luv = makeMesh(`signal_louver_${lIdx}`, louverGeo, matIron);
    luv.position.set(0, L.sigY + ly, L.sigZ - L.sigD * 0.5 - 0.006 * S);
    animGroup.add(luv);
  }
  louverGeo.dispose();

  // --- 5. Optional Side Diamond Crosswalk Sign (+X Asymmetric Focal Accent) ---
  if (hasCrosswalkSign) {
    const signClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPoleTop * 2.4, 0.046 * S, L.rPoleTop * 2.4, 0.010 * S, 2, 2.2));
    const signClamp = makeMesh('sign_clamp_collar', signClampGeo, matSteel);
    signClamp.position.set(0, L.signY, 0);
    animGroup.add(signClamp);
    signClampGeo.dispose();

    makeStrutBetween('sign_bracket_arm', [0, L.signY, 0], [L.signX - L.signSize * 0.36, L.signY, 0], 0.018 * S, matSteel, {
      embed: 0.024 * S, radialSeg: 10, parent: animGroup
    });

    const halfDiag = L.signSize * 0.5;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signSize, L.signSize, 0.026 * S, 0.018 * S, 2, 2.4));
    const signPlate = markNamedPart(makeMesh('sign_diamond_plate', signGeo, matHousing));
    signPlate.position.set(L.signX, L.signY, 0);
    signPlate.rotation.z = Math.PI * 0.25;
    animGroup.add(signPlate);
    signGeo.dispose();

    mountSurfaceDecal('sign_decal_front', signPlate, matCrosswalkSign, [L.signSize * 0.86, L.signSize * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_decal_back', signPlate, matCrosswalkSign, [L.signSize * 0.86, L.signSize * 0.86], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const signBoltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [bIdx, by] of [[1, halfDiag * 0.45], [2, -halfDiag * 0.45]]) {
      const sb = makeMesh(`sign_bolt_${bIdx}`, signBoltGeo, matSteel);
      sb.position.set(L.signX - halfDiag * 0.45, L.signY + by * 0.25, -0.016 * S);
      animGroup.add(sb);
    }
    signBoltGeo.dispose();
  }

  // --- 6. Top Finial Crown or Flashing Amber Beacon ---
  const finialGeo = makeLatheProfile([
    [0, L.postH - 0.018 * S],
    [L.rPoleTop * 1.38, L.postH - 0.018 * S],
    [L.rPoleTop * 1.48, L.postH + 0.015 * S],
    [L.rPoleTop * 1.20, L.postH + 0.048 * S],
    [hasTopBeacon ? L.rPoleTop * 1.15 : L.rPoleTop * 0.55, L.postH + 0.072 * S],
    [0, L.postH + (hasTopBeacon ? 0.072 : 0.088) * S]
  ], 18);
  const finialCap = markNamedPart(makeMesh('post_finial_cap', finialGeo, matIron));
  animGroup.add(finialCap);
  finialGeo.dispose();

  if (hasTopBeacon) {
    const bBaseY = L.postH + 0.062 * S;
    const coreGeo = makeLatheProfile([
      [0, bBaseY],
      [0.036 * S, bBaseY],
      [0.044 * S, bBaseY + 0.055 * S],
      [0.034 * S, bBaseY + 0.115 * S],
      [0, bBaseY + 0.132 * S]
    ], 14);
    const coreBulb = markNamedPart(makeMesh('beacon_core_bulb', coreGeo, matBeaconCore, false));
    animGroup.add(coreBulb);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, bBaseY],
      [0.074 * S, bBaseY],
      [0.078 * S, bBaseY + 0.068 * S],
      [0.068 * S, bBaseY + 0.135 * S],
      [0.042 * S, bBaseY + 0.168 * S],
      [0, bBaseY + 0.178 * S]
    ], 18);
    const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false));
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const topCapGeo = makeLatheProfile([
      [0, bBaseY + 0.164 * S],
      [0.056 * S, bBaseY + 0.164 * S],
      [0.048 * S, bBaseY + 0.186 * S],
      [0, bBaseY + 0.194 * S]
    ], 14);
    const topCap = makeMesh('beacon_top_cap', topCapGeo, matIron);
    animGroup.add(topCap);
    topCapGeo.dispose();

    const rCage = 0.086 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      makeStrutBetween(
        `beacon_cage_strut_${i + 1}`,
        [Math.cos(ang) * rCage, bBaseY - 0.008 * S, Math.sin(ang) * rCage],
        [Math.cos(ang) * (rCage * 0.55), bBaseY + 0.176 * S, Math.sin(ang) * (rCage * 0.55)],
        0.007 * S,
        matSteel,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.postH + L.beaconH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rPoleBot + 0.025 * S, L.postH * 0.56, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, skirtMesh, poleMesh, btnBoxMesh], {
    name: 'col_crosswalk_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([sigHousing, visorMesh], {
    name: 'col_signal_head',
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