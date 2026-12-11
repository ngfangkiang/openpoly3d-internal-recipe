// Asset: galvanized_fluke_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Danforth-style hot-dip galvanized marine fluke anchor with articulated fluke crown, bow shackle, and optional oak deck cradle.
// Rig: hinge_mechanism (lever_pivot for fluke tilt, shackle_pivot for bow shackle) | Pivot: bottom-center

export const meta = {
  id: 'galvanized_fluke_anchor',
  name: 'Galvanized Fluke Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_hinge', 'nautical_hardware', 'customizable_colorway'],
  sceneTags: ['anchor', 'fluke', 'galvanized', 'nautical', 'fishing', 'dock', 'maritime', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bow shackle eye at top of shank for attaching mooring chain, rope, or retrieval buoy line',
    top_stack: 'Crown bridge top surface for small coiled line or marker tag',
    interior_socket: 'Base deck stowage center for small nautical pickups or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hot_dip_zinc',
      options: ['hot_dip_zinc', 'salt_weathered', 'harbor_patrol']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flukeSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasDeckCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Hot-Dip Galvanized Hero',
      values: { colorway: 'hot_dip_zinc', accentColor: '', flukeSpan: 0.72, hasDeckCradle: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Skiff Anchor',
      values: { colorway: 'salt_weathered', accentColor: '', flukeSpan: 0.56, hasDeckCradle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Trawler Anchor',
      values: { colorway: 'hot_dip_zinc', accentColor: '', flukeSpan: 0.88, hasDeckCradle: true, openAmount: 0.75, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'harbor_patrol', accentColor: '#00E5FF', flukeSpan: 0.74, hasDeckCradle: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Seabed Set',
      values: { colorway: 'harbor_patrol', accentColor: '#FF9E2C', flukeSpan: 0.84, hasDeckCradle: false, openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_dock_cleat',
    'coiled_mooring_rope',
    'maritime_marker_buoy',
    'galvanized_anchor_chain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hot_dip_zinc', 'salt_weathered', 'harbor_patrol'], 'hot_dip_zinc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flukeSpan = clamp(options.flukeSpan, 0.56, 0.88, 0.72);
  const hasDeckCradle = options.hasDeckCradle !== undefined ? Boolean(options.hasDeckCradle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, flukeSpan, hasDeckCradle, openAmount, nightMode, scale: scaleVal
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
    hot_dip_zinc: {
      galv: '#BCC8D4',
      forged: '#4A5460',
      pin: '#D4A24C',
      rubber: '#2C3138',
      wood: '#8E6139',
      rope: '#C8B088',
      beacon: '#FF9E2C'
    },
    salt_weathered: {
      galv: '#9CA8B4',
      forged: '#38404A',
      pin: '#B58844',
      rubber: '#262B31',
      wood: '#6F6356',
      rope: '#B2A38A',
      beacon: '#00E5FF'
    },
    harbor_patrol: {
      galv: '#C4CFD9',
      forged: '#323E4E',
      pin: '#D94B3D',
      rubber: '#252A32',
      wood: '#5E422C',
      rope: '#DCE3EB',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hot_dip_zinc;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const stockW = flukeSpan * S;
  const stockHalfW = stockW * 0.5;
  const rStock = 0.022 * S;
  const deckH = hasDeckCradle ? 0.048 * S : 0.0;
  const stockY = hasDeckCradle ? (deckH + 0.072 * S) : (rStock + 0.042 * S);
  const shankH = 0.78 * S;
  const shankWBot = 0.074 * S;
  const shankWTop = 0.056 * S;
  const shankD = 0.028 * S;
  const shankTopY = stockY + shankH;
  const flukeOffsetX = stockHalfW * 0.44;
  const flukeW = Math.min(0.165 * S, stockHalfW * 0.42);
  const flukeH = 0.54 * S;
  const flukeD = 0.022 * S;
  const chockX = stockHalfW * 0.80;
  const rShackle = 0.015 * S;
  const rPin = 0.013 * S;
  const rBolt = 0.010 * S;
  const rRope = 0.015 * S;
  const flukeTiltRad = openAmount * 0.58;

  const L = strictLayout({
    S, stockW, stockHalfW, rStock, deckH, stockY,
    shankH, shankWBot, shankWTop, shankD, shankTopY,
    flukeOffsetX, flukeW, flukeH, flukeD, chockX,
    rShackle, rPin, rBolt, rRope, flukeTiltRad
  });

  const matGalv = makeMat('mat_anchor_galv', 'metal_hardware', {
    color: pal.galv,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matForged = makeMat('mat_anchor_forged', 'secondary_trim', {
    color: pal.forged,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matPin = makeMat('mat_anchor_pin', 'metal_hardware', {
    color: pal.pin,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_anchor_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_anchor_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hot_dip_zinc;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_anchor_galv) matByName.mat_anchor_galv.color.set(p.galv);
    if (matByName.mat_anchor_forged) matByName.mat_anchor_forged.color.set(p.forged);
    if (matByName.mat_anchor_pin) matByName.mat_anchor_pin.color.set(p.pin);
    if (matByName.mat_anchor_rubber) matByName.mat_anchor_rubber.color.set(p.rubber);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_anchor_beacon) {
      matByName.mat_anchor_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_anchor_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_anchor_beacon, bHex, 1.35);
    }
  });

  // 1. Horizontal Stabilizer Stock Rod & End Hardware
  const stockRodGeo = makeLatheProfile([
    [0, -L.stockHalfW],
    [L.rStock * 0.82, -L.stockHalfW],
    [L.rStock, -L.stockHalfW + 0.012 * S],
    [L.rStock, L.stockHalfW - 0.012 * S],
    [L.rStock * 0.82, L.stockHalfW],
    [0, L.stockHalfW]
  ], 16, null, 35);
  const stockRod = markNamedPart(makeMesh('anchor_stock_rod', stockRodGeo, matGalv));
  stockRod.rotation.z = -Math.PI * 0.5;
  stockRod.position.set(0, L.stockY, 0);
  animGroup.add(stockRod);
  stockRodGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStock * 1.48, 0],
    [L.rStock * 1.56, 0.010 * S],
    [L.rStock * 1.52, 0.040 * S],
    [L.rStock * 1.18, 0.052 * S],
    [0, 0.054 * S]
  ], 14, null, 32);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rStock * 1.44, -0.018 * S],
    [L.rStock * 1.50, -0.010 * S],
    [L.rStock * 1.50, 0.010 * S],
    [L.rStock * 1.44, 0.018 * S],
    [0, 0.018 * S]
  ], 12, null, 32));
  const nutGeo = new THREE.CylinderGeometry(L.rBolt * 1.35, L.rBolt * 1.35, 0.018 * S, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const bumper = makeMesh(`stock_bumper_${tag}`, endCapGeo, matRubber);
    bumper.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    bumper.position.set(sx * (L.stockHalfW - 0.008 * S), L.stockY, 0);
    animGroup.add(bumper);

    const collar = makeMesh(`stock_collar_${tag}`, collarGeo, matForged);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sx * (L.stockHalfW - 0.036 * S), L.stockY, 0);
    animGroup.add(collar);

    const nut = makeMesh(`stock_end_nut_${tag}`, nutGeo, matPin);
    nut.rotation.z = -Math.PI * 0.5;
    nut.position.set(sx * (L.stockHalfW + 0.044 * S), L.stockY, 0);
    animGroup.add(nut);
  }
  endCapGeo.dispose(); collarGeo.dispose(); nutGeo.dispose();

  // 2. Central Forged Shank, Crown Clevis & Padeye Head
  const shankPts = [
    [-L.shankWBot * 0.5, 0],
    [L.shankWBot * 0.5, 0],
    [L.shankWTop * 0.5, L.shankH - 0.055 * S],
    [L.shankWTop * 0.64, L.shankH - 0.012 * S],
    [L.shankWTop * 0.34, L.shankH + 0.032 * S],
    [-L.shankWTop * 0.34, L.shankH + 0.032 * S],
    [-L.shankWTop * 0.64, L.shankH - 0.012 * S],
    [-L.shankWTop * 0.5, L.shankH - 0.055 * S]
  ];
  const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shankPts, L.shankD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matGalv));
  shankMesh.position.set(0, L.stockY, 0);
  animGroup.add(shankMesh);
  shankGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.shankH * 0.72, L.shankD + 0.010 * S, 0.004 * S, 1, 2.6));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rib = makeMesh(`shank_flange_${idx === 0 ? 'r' : 'l'}`, ribGeo, matForged);
    rib.position.set(sx * (L.shankWBot * 0.44), L.stockY + L.shankH * 0.46, 0);
    rib.rotation.z = sx * 0.016;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankWBot * 1.48, 0.072 * S, 0.074 * S, 0.014 * S, 2, 2.4));
  const clevisMesh = markNamedPart(makeMesh('crown_clevis_hub', clevisGeo, matForged));
  clevisMesh.position.set(0, L.stockY, 0);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const stopLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankWBot * 0.96, 0.036 * S, 0.092 * S, 0.008 * S, 1, 2.8));
  const stopLug = makeMesh('crown_stop_lug', stopLugGeo, matGalv);
  stopLug.position.set(0, L.stockY + 0.044 * S, 0);
  animGroup.add(stopLug);
  stopLugGeo.dispose();

  const eyeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.034 * S, -0.022 * S],
    [0.038 * S, -0.014 * S],
    [0.038 * S, 0.014 * S],
    [0.034 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14, null, 35));
  const eyeCollar = makeMesh('shank_padeye_boss', eyeCollarGeo, matForged);
  eyeCollar.rotation.x = Math.PI * 0.5;
  eyeCollar.position.set(0, L.shankTopY - 0.004 * S, 0);
  animGroup.add(eyeCollar);
  eyeCollarGeo.dispose();

  const beaconBandGeo = makeRoundedBox(L.shankWTop * 1.24, 0.028 * S, L.shankD + 0.016 * S, 0.008 * S, 2, 2.4);
  const beaconBand = markNamedPart(makeMesh('shank_night_beacon', beaconBandGeo, matBeacon, false));
  beaconBand.position.set(0, L.shankTopY - 0.088 * S, 0);
  animGroup.add(beaconBand);
  beaconBandGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_anchor_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333C46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HDG 12KG', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MARINE GRADE', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('shank_spec_plate', shankMesh, matStampDecal, [L.shankWTop * 0.88, 0.082 * S], {
    face: '+z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Articulated Bow Shackle at Shank Padeye
  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.shankTopY - 0.004 * S, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_rest_offset', { rot: [0, 0, 0.08] });

  const bowPts = [
    [0, 0.008 * S, -0.028 * S],
    [0, 0.048 * S, -0.046 * S],
    [0, 0.096 * S, -0.036 * S],
    [0, 0.122 * S, 0],
    [0, 0.096 * S, 0.036 * S],
    [0, 0.048 * S, 0.046 * S],
    [0, 0.008 * S, 0.028 * S]
  ];
  const shackleBowGeo = makeTaperedTube(bowPts, L.rShackle, 18, 10, { capEnds: true });
  const shackleBow = markNamedPart(makeMesh('shackle_bow', shackleBowGeo, matGalv));
  shackleOffset.add(shackleBow);
  shackleBowGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rShackle * 1.42, -0.012 * S],
    [L.rShackle * 1.42, 0.012 * S],
    [0, 0.012 * S]
  ], 12, null, 35));
  for (const [idx, sz] of [-1, 1].entries()) {
    const ear = makeMesh(`shackle_ear_${idx === 0 ? 'b' : 'f'}`, earGeo, matGalv);
    ear.rotation.x = Math.PI * 0.5;
    ear.position.set(0, 0, sz * 0.030 * S);
    shackleOffset.add(ear);
  }
  earGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.048 * S],
    [L.rPin, -0.048 * S],
    [L.rPin, 0.044 * S],
    [L.rPin * 1.55, 0.046 * S],
    [L.rPin * 1.55, 0.062 * S],
    [0, 0.064 * S]
  ], 14, null, 32);
  const clevisPin = markNamedPart(makeMesh('shackle_clevis_pin', pinGeo, matPin));
  clevisPin.rotation.x = Math.PI * 0.5;
  shackleOffset.add(clevisPin);
  pinGeo.dispose();

  const pinHandleGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 12);
  const pinHandle = makeMesh('shackle_pin_eye', pinHandleGeo, matPin);
  pinHandle.rotation.y = Math.PI * 0.5;
  pinHandle.position.set(0, 0, 0.068 * S);
  shackleOffset.add(pinHandle);
  pinHandleGeo.dispose();

  // 4. Pivoting Dual Fluke & Crown Assembly (lever_pivot)
  const flukePivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.stockY, 0], {
    role: 'fluke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const flukeOffset = makeOffsetGroup(flukePivot, 'fluke_tilt_offset', { rot: [L.flukeTiltRad, 0, 0] });

  const crownBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flukeOffsetX * 2.15, 0.048 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const crownBar = markNamedPart(makeMesh('fluke_crown_bridge', crownBarGeo, matForged));
  crownBar.position.set(0, -0.018 * S, 0);
  flukeOffset.add(crownBar);
  crownBarGeo.dispose();

  const flukePts = [
    [-L.flukeW * 0.48, -0.025 * S],
    [L.flukeW * 0.48, -0.025 * S],
    [L.flukeW * 0.52, L.flukeH * 0.24],
    [L.flukeW * 0.34, L.flukeH * 0.68],
    [0, L.flukeH],
    [-L.flukeW * 0.34, L.flukeH * 0.68],
    [-L.flukeW * 0.52, L.flukeH * 0.24]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeD, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  const spinePts = [
    [-0.018 * S, 0.01 * S],
    [0.018 * S, 0.01 * S],
    [0.012 * S, L.flukeH * 0.72],
    [0, L.flukeH * 0.88],
    [-0.012 * S, L.flukeH * 0.72]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.014 * S, 0.0035 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));

  const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flukeW * 0.92, 0.054 * S, 0.088 * S, 0.010 * S, 1, 2.8));
  const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.036 * S],
    [L.rStock * 1.62, -0.036 * S],
    [L.rStock * 1.66, -0.028 * S],
    [L.rStock * 1.66, 0.028 * S],
    [L.rStock * 1.62, 0.036 * S],
    [0, 0.036 * S]
  ], 14, null, 34));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const fx = sx * L.flukeOffsetX;

    const fluke = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matGalv));
    fluke.position.set(fx, 0, 0);
    flukeOffset.add(fluke);

    for (const [sIdx, sz] of [-1, 1].entries()) {
      const fTag = sIdx === 0 ? 'b' : 'f';
      const spine = makeMesh(`fluke_spine_${tag}_${fTag}`, spineGeo, matForged);
      spine.position.set(fx, 0, sz * (L.flukeD * 0.5 + 0.003 * S));
      flukeOffset.add(spine);

      const bolt = makeMesh(`crown_bolt_${tag}_${fTag}`, boltGeo, matPin);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(fx, -0.020 * S, sz * 0.044 * S);
      flukeOffset.add(bolt);
    }

    const palm = makeMesh(`tripping_palm_${tag}`, palmGeo, matForged);
    palm.position.set(fx, -0.026 * S, 0);
    flukeOffset.add(palm);

    const sleeve = makeMesh(`crown_hinge_sleeve_${tag}`, sleeveGeo, matGalv);
    sleeve.rotation.z = -Math.PI * 0.5;
    sleeve.position.set(fx, 0, 0);
    flukeOffset.add(sleeve);

    makeStrutBetween(`fluke_gusset_${tag}`, [sx * (L.shankWBot * 0.72), -0.015 * S, 0], [fx, 0.085 * S, 0], [0.014 * S, 0.011 * S], matForged, {
      embed: 0.014 * S, radialSeg: 8, parent: flukeOffset
    });
  }
  flukeGeo.dispose(); spineGeo.dispose(); palmGeo.dispose(); sleeveGeo.dispose(); boltGeo.dispose();

  // 5. Optional Oak Dock Stowage Cradle, Cleat & Coiled Mooring Rope
  if (hasDeckCradle) {
    const deckW = L.stockW + 0.06 * S;
    const deckD = 0.28 * S;
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckH, deckD, 0.010 * S, 2, 2.6));
    const deckPlank = markNamedPart(makeMesh('dock_cradle_base', deckGeo, matWood));
    deckPlank.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckPlank);
    deckGeo.dispose();

    const chockH = L.stockY - L.deckH + 0.014 * S;
    const chockPts = [
      [-0.085 * S, 0],
      [0.085 * S, 0],
      [0.062 * S, chockH],
      [0.028 * S, chockH],
      [0.020 * S, chockH - 0.024 * S],
      [-0.020 * S, chockH - 0.024 * S],
      [-0.028 * S, chockH],
      [-0.062 * S, chockH]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.056 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
    }));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const deckBoltGeo = new THREE.CylinderGeometry(L.rBolt * 1.2, L.rBolt * 1.2, 0.014 * S, 8);

    for (const [idx, sx] of [-1, 1].entries()) {
      const tag = idx === 0 ? 'r' : 'l';
      const cx = sx * L.chockX;

      const chock = markNamedPart(makeMesh(`cradle_chock_${tag}`, chockGeo, matWood));
      chock.position.set(cx, L.deckH - 0.008 * S, 0);
      animGroup.add(chock);

      for (const [bIdx, sz] of [-1, 1].entries()) {
        const bTag = bIdx === 0 ? 'b' : 'f';
        const bracket = makeMesh(`cradle_bracket_${tag}_${bTag}`, bracketGeo, matForged);
        bracket.position.set(cx, L.deckH + 0.010 * S, sz * 0.092 * S);
        animGroup.add(bracket);

        const dBolt = makeMesh(`cradle_bolt_${tag}_${bTag}`, deckBoltGeo, matPin);
        dBolt.position.set(cx, L.deckH + 0.026 * S, sz * 0.092 * S);
        animGroup.add(dBolt);
      }
    }
    chockGeo.dispose(); bracketGeo.dispose(); deckBoltGeo.dispose();

    // Asymmetric Coiled Mooring Rope on Left-Rear Deck Corner (clear of fluke swing)
    const ropeCoilX = -L.chockX;
    const ropeCoilZ = -0.098 * S;
    for (let ci = 0; ci < 3; ci++) {
      const rLoop = (0.044 - ci * 0.004) * S;
      const coilGeo = new THREE.TorusGeometry(rLoop, L.rRope * 0.72, 8, 18);
      const coil = makeMesh(`mooring_rope_coil_${ci + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(ropeCoilX, L.deckH + L.rRope * 0.65 + ci * L.rRope * 1.12, ropeCoilZ);
      animGroup.add(coil);
      coilGeo.dispose();
    }

    // Brass Dock Cleat on Right-Front Deck Corner
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.6));
    const cleatBase = makeMesh('dock_cleat_base', cleatBaseGeo, matPin);
    cleatBase.position.set(L.chockX, L.deckH + 0.006 * S, 0.114 * S);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatHornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const cleatHorn = makeMesh('dock_cleat_horn', cleatHornGeo, matPin);
    cleatHorn.position.set(L.chockX, L.deckH + 0.024 * S, 0.114 * S);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    const matBerthDecal = makeCanvasDecal('mat_dock_berth_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A341C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F6E7C8';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 24);
    }, { width: 192, height: 64, roughness: 0.34, metalness: 0.35 });

    mountSurfaceDecal('cradle_berth_plaque', deckPlank, matBerthDecal, [0.16 * S, 0.036 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Colliders
  addSocket('slot_1', shackleOffset, [0, 0.122 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', flukeOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.stockY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_anchor_body',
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