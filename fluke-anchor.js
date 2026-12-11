// Asset: fluke_anchor | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted Danforth-style maritime fluke anchor with articulated shank hinge, bow shackle,
// optional harbor oak deck cradle, coiled hemp mooring rope, and night depth beacon.

export const meta = {
  id: 'fluke_anchor',
  name: 'Fluke Anchor',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hinged_mechanism', 'maritime_hardware', 'customizable_colorway'],
  sceneTags: ['fishing', 'maritime', 'anchor', 'fluke', 'harbor', 'nautical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the forged bow shackle for attaching mooring chains, buoys, or winch hooks',
    interior_socket: 'Front crown staging point for small maritime props or status markers',
    slot_1: 'Mid-shank collar mount for depth beacons or harbor tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'weathered_iron', 'brass_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flukeSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    riggingStyle: {
      type: 'select',
      group: 'structure',
      default: 'cradle_and_rope',
      options: ['cradle_and_rope', 'rope_only', 'bare_anchor']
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harbor Galvanized Anchor',
      values: { colorway: 'galvanized_steel', accentColor: '', flukeSpan: 0.88, riggingStyle: 'cradle_and_rope', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Anchor',
      values: { colorway: 'weathered_iron', accentColor: '', flukeSpan: 0.65, riggingStyle: 'bare_anchor', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Trawler Anchor',
      values: { colorway: 'brass_harbor', accentColor: '', flukeSpan: 1.15, riggingStyle: 'cradle_and_rope', openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Mooring Beacon Anchor',
      values: { colorway: 'weathered_iron', accentColor: '#00E5FF', flukeSpan: 0.90, riggingStyle: 'rope_only', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Biting Fluke Anchor',
      values: { colorway: 'brass_harbor', accentColor: '#FF9E2C', flukeSpan: 1.05, riggingStyle: 'bare_anchor', openAmount: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'coiled_nautical_rope',
    'wooden_fishing_crate',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'weathered_iron', 'brass_harbor'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flukeSpan = clamp(options.flukeSpan, 0.65, 1.15, 0.88);
  const riggingStyle = pick(options.riggingStyle, ['cradle_and_rope', 'rope_only', 'bare_anchor'], 'cradle_and_rope');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, flukeSpan, riggingStyle, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    galvanized_steel: {
      steel: '#AEBAC6', darkIron: '#434C57', hardware: '#D4A24C',
      rubber: '#2E343D', timber: '#8D5E38', rope: '#C9B186', beacon: '#FF9E2C'
    },
    weathered_iron: {
      steel: '#5A636E', darkIron: '#333942', hardware: '#A88246',
      rubber: '#252A31', timber: '#6E4726', rope: '#B89E72', beacon: '#00E5FF'
    },
    brass_harbor: {
      steel: '#C79A4B', darkIron: '#4E3E2E', hardware: '#E5BC64',
      rubber: '#3A2E25', timber: '#7E4D2B', rope: '#D6BF94', beacon: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const hasCradle = riggingStyle === 'cradle_and_rope';
  const hasRope = riggingStyle === 'cradle_and_rope' || riggingStyle === 'rope_only';
  const stockW = flukeSpan * S;
  const stockHalfW = stockW * 0.5;
  const rStock = 0.030 * S;
  const rBumper = 0.044 * S;
  const cradleBaseH = hasCradle ? 0.088 * S : 0;
  const cradleBaseW = stockW * 0.90;
  const cradleBaseD = 0.28 * S;
  const stockY = hasCradle ? (cradleBaseH + 0.058 * S) : (rBumper + 0.022 * S);
  const hingeY = stockY + 0.018 * S;
  const flukeX = stockW * 0.235;
  const flukeW = Math.min(0.22 * S, stockW * 0.26);
  const flukeH = (0.64 + (flukeSpan - 0.65) * 0.22) * S;
  const flukeThick = 0.028 * S;
  const shankLen = 0.94 * S;
  const shankW = 0.074 * S;
  const shankD = 0.056 * S;
  const rCoil = 0.105 * S;
  const rRope = 0.021 * S;
  const ropeCenterX = Math.max(flukeX + 0.04 * S, 0.22 * S);
  const ropeCenterZ = (hasCradle ? cradleBaseD * 0.5 : 0.10 * S) + rCoil + 0.032 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, hasCradle, hasRope, stockW, stockHalfW, rStock, rBumper,
    cradleBaseH, cradleBaseW, cradleBaseD, stockY, hingeY,
    flukeX, flukeW, flukeH, flukeThick, shankLen, shankW, shankD,
    rCoil, rRope, ropeCenterX, ropeCenterZ, smoothVal
  });

  const matSteel = makeMat('mat_anchor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_anchor_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_anchor_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_anchor_bumper', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matTimber = makeMat('mat_cradle_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket'
  });
  const matBeacon = makeMat('mat_depth_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_anchor_steel) matByName.mat_anchor_steel.color.set(p.steel);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.darkIron);
    if (matByName.mat_anchor_hardware) matByName.mat_anchor_hardware.color.set(p.hardware);
    if (matByName.mat_anchor_bumper) matByName.mat_anchor_bumper.color.set(p.rubber);
    if (matByName.mat_cradle_timber) matByName.mat_cradle_timber.color.set(p.timber);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_depth_beacon) {
      matByName.mat_depth_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_depth_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_depth_beacon, bHex, 1.40);
    }
  });

  const stockGeo = makeLatheProfile([
    [0, -L.stockHalfW],
    [L.rStock * 0.86, -L.stockHalfW],
    [L.rStock, -L.stockHalfW + 0.014 * S],
    [L.rStock, L.stockHalfW - 0.014 * S],
    [L.rStock * 0.86, L.stockHalfW],
    [0, L.stockHalfW]
  ], 18);
  const stockBar = markNamedPart(makeMesh('anchor_stock_bar', stockGeo, matSteel));
  stockBar.rotation.z = -Math.PI * 0.5;
  stockBar.position.set(0, L.stockY, 0);
  animGroup.add(stockBar);
  stockGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rBumper * 0.82, -0.028 * S],
    [L.rBumper, -0.014 * S],
    [L.rBumper, 0.014 * S],
    [L.rBumper * 0.82, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const stockCollarGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rStock * 1.28, -0.016 * S],
    [L.rStock * 1.34, 0],
    [L.rStock * 1.28, 0.016 * S],
    [0, 0.016 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`anchor_stock_bumper_${tag}`, bumperGeo, matRubber);
    bumper.rotation.z = -Math.PI * 0.5;
    bumper.position.set(sx * (L.stockHalfW - 0.018 * S), L.stockY, 0);
    animGroup.add(bumper);

    const collar = makeMesh(`anchor_stock_collar_${tag}`, stockCollarGeo, matHardware);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sx * (L.stockHalfW - 0.072 * S), L.stockY, 0);
    animGroup.add(collar);
  }
  bumperGeo.dispose();
  stockCollarGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.115 * S, 0.142 * S, 0.018 * S, 2, L.smoothVal, 0.92));
  const crownBlock = markNamedPart(makeMesh('anchor_crown_block', crownGeo, matDarkIron));
  crownBlock.position.set(0, L.stockY + 0.010 * S, 0);
  animGroup.add(crownBlock);
  crownGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.048 * S, 0.165 * S, 0.012 * S, 2, L.smoothVal, 0.90));
  const crownHeel = makeMesh('anchor_crown_heel', heelGeo, matDarkIron);
  crownHeel.position.set(0, L.stockY - 0.042 * S, 0);
  animGroup.add(crownHeel);
  heelGeo.dispose();

  const palmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.082 * S, -0.052 * S],
    [0.082 * S, -0.052 * S],
    [0.056 * S, 0.072 * S],
    [-0.056 * S, 0.072 * S]
  ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }));
  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.026 * S, 6)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const palm = makeMesh(`anchor_tripping_palm_${tag}`, palmGeo, matDarkIron);
    palm.position.set(sx * 0.082 * S, L.stockY + 0.018 * S, 0);
    animGroup.add(palm);

    const nut = makeMesh(`anchor_hinge_nut_${tag}`, nutGeo, matHardware);
    nut.rotation.z = Math.PI * 0.5;
    nut.position.set(sx * 0.102 * S, L.hingeY, 0);
    animGroup.add(nut);
  }
  palmGeo.dispose();
  nutGeo.dispose();

  const flukePts = [
    [-L.flukeW * 0.42, 0],
    [L.flukeW * 0.42, 0],
    [L.flukeW * 0.50, L.flukeH * 0.24],
    [L.flukeW * 0.34, L.flukeH * 0.64],
    [0, L.flukeH],
    [-L.flukeW * 0.34, L.flukeH * 0.64],
    [-L.flukeW * 0.50, L.flukeH * 0.24]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, L.flukeThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.flukeH * 0.72, L.flukeThick + 0.024 * S, 0.008 * S, 2, 2.3, 0.45));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flukeW * 0.58, 0.088 * S, 0.086 * S, 0.014 * S, 2, L.smoothVal, 0.85));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flukeGroup = makeOffsetGroup(animGroup, `fluke_assembly_${tag}`, {
      rot: [0, 0, sx * 0.055],
      pos: [sx * L.flukeX, L.stockY - 0.018 * S, 0]
    });

    const blade = markNamedPart(makeMesh(`anchor_fluke_blade_${tag}`, flukeGeo, matSteel));
    blade.position.set(0, 0, 0);
    flukeGroup.add(blade);

    const spine = makeMesh(`anchor_fluke_spine_${tag}`, spineGeo, matDarkIron);
    spine.position.set(0, L.flukeH * 0.38, 0);
    flukeGroup.add(spine);

    const gusset = makeMesh(`anchor_fluke_gusset_${tag}`, gussetGeo, matDarkIron);
    gusset.position.set(0, 0.020 * S, 0);
    flukeGroup.add(gusset);
  }
  flukeGeo.dispose();
  spineGeo.dispose();
  gussetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'shank_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: openAmount
  }));
  const shankOffset = makeOffsetGroup(leverPivot, 'shank_open_offset', {
    rot: [openAmount * 0.62, 0, 0]
  });

  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW, L.shankLen, L.shankD, 0.013 * S, 2, L.smoothVal, 0.78));
  const shankMesh = markNamedPart(makeMesh('anchor_shank_shaft', shankGeo, matSteel));
  shankMesh.position.set(0, L.shankLen * 0.5, 0);
  shankOffset.add(shankMesh);
  shankGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW + 0.022 * S, 0.064 * S, L.shankD + 0.022 * S, 0.010 * S, 2, 2.5));
  const collarBot = makeMesh('anchor_shank_collar_bot', collarBotGeo, matDarkIron);
  collarBot.position.set(0, 0.12 * S, 0);
  shankOffset.add(collarBot);
  collarBotGeo.dispose();

  const collarMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW * 0.94 + 0.020 * S, 0.072 * S, L.shankD * 0.94 + 0.020 * S, 0.011 * S, 2, 2.5));
  const collarMid = makeMesh('anchor_shank_collar_mid', collarMidGeo, matHardware);
  collarMid.position.set(0, L.shankLen * 0.64, 0);
  shankOffset.add(collarMid);
  collarMidGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`anchor_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkIron);
      rv.position.set(sx * (L.shankW * 0.44), L.shankLen * 0.64, sz * (L.shankD * 0.5 + 0.010 * S));
      shankOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  const beaconBezelGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.018 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const beaconBezel = makeMesh('anchor_beacon_bezel', beaconBezelGeo, matDarkIron);
  beaconBezel.rotation.x = Math.PI * 0.5;
  beaconBezel.position.set(0, L.shankLen * 0.64, L.shankD * 0.5 + 0.006 * S);
  shankOffset.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 1)));
  const beaconLens = markNamedPart(makeMesh('anchor_depth_beacon', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(0, L.shankLen * 0.64, L.shankD * 0.5 + 0.026 * S);
  shankOffset.add(beaconLens);
  beaconLensGeo.dispose();

  const matShankDecal = makeCanvasDecal('mat_anchor_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A323B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E6CE';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('45 KG', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FLUKE-IV', w * 0.5, h * 0.70, w - 28);
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('anchor_shank_decal', shankMesh, matShankDecal, [0.056 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: shankOffset
  });

  const headBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shankW * 1.12, 0.115 * S, 0.115 * S, 0.024 * S, 2, L.smoothVal));
  const headBoss = markNamedPart(makeMesh('anchor_shank_head', headBossGeo, matSteel));
  headBoss.position.set(0, L.shankLen + 0.018 * S, 0);
  shankOffset.add(headBoss);
  headBossGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.028 * S, 0.011 * S, 8, 16);
  const eyeRing = makeMesh('anchor_shank_eye_ring', eyeRingGeo, matHardware);
  eyeRing.rotation.y = Math.PI * 0.5;
  eyeRing.position.set(0, L.shankLen + 0.032 * S, 0);
  shankOffset.add(eyeRing);
  eyeRingGeo.dispose();

  const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', shankOffset, [0, L.shankLen + 0.032 * S, 0], {
    role: 'shackle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: openAmount
  }));
  const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_open_offset', {
    rot: [-openAmount * 0.36, 0, 0]
  });

  const pinGeo = makeLatheProfile([
    [0, -0.074 * S],
    [0.018 * S, -0.074 * S],
    [0.018 * S, -0.056 * S],
    [0.013 * S, -0.056 * S],
    [0.013 * S, 0.056 * S],
    [0.022 * S, 0.056 * S],
    [0.022 * S, 0.078 * S],
    [0, 0.078 * S]
  ], 14);
  const shacklePin = makeMesh('anchor_shackle_pin', pinGeo, matHardware);
  shacklePin.rotation.z = -Math.PI * 0.5;
  shackleOffset.add(shacklePin);
  pinGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`anchor_shackle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matDarkIron);
    lug.position.set(sx * 0.048 * S, 0.008 * S, 0);
    shackleOffset.add(lug);
  }
  lugGeo.dispose();

  const bowPts = [
    [-0.048 * S, 0.016 * S, 0],
    [-0.068 * S, 0.072 * S, 0],
    [-0.048 * S, 0.132 * S, 0],
    [0, 0.156 * S, 0],
    [0.048 * S, 0.132 * S, 0],
    [0.068 * S, 0.072 * S, 0],
    [0.048 * S, 0.016 * S, 0]
  ];
  const bowGeo = makeTaperedTube(bowPts, 0.017 * S, 20, 10, { capEnds: true });
  const shackleBow = markNamedPart(makeMesh('anchor_shackle_bow', bowGeo, matDarkIron));
  shackleOffset.add(shackleBow);
  bowGeo.dispose();

  if (L.hasCradle) {
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleBaseW, L.cradleBaseH, L.cradleBaseD, 0.016 * S, 2, L.smoothVal, 0.94));
    const cradleBeam = markNamedPart(makeMesh('cradle_timber_base', beamGeo, matTimber));
    cradleBeam.position.set(0, L.cradleBaseH * 0.5, 0);
    animGroup.add(cradleBeam);
    beamGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.105 * S, 0],
      [0.105 * S, 0],
      [0.088 * S, 0.072 * S],
      [0.036 * S, 0.072 * S],
      [0.022 * S, 0.040 * S],
      [-0.022 * S, 0.040 * S],
      [-0.036 * S, 0.072 * S],
      [-0.088 * S, 0.072 * S]
    ], 0.056 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.092 * S, L.cradleBaseD + 0.016 * S, 0.006 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const chockX = sx * (L.stockHalfW - 0.115 * S);
      const chock = makeMesh(`cradle_chock_${tag}`, chockGeo, matTimber);
      chock.position.set(chockX, L.cradleBaseH - 0.008 * S, 0);
      animGroup.add(chock);

      const strap = makeMesh(`cradle_strap_${tag}`, strapGeo, matHardware);
      strap.position.set(chockX, L.cradleBaseH * 0.5, 0);
      animGroup.add(strap);
    }
    chockGeo.dispose();
    strapGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_cradle_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2814';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B45A';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F5D68B';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARBOR NO. 7', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('cradle_nameplate_decal', cradleBeam, matPlaque, [0.22 * S, 0.052 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  if (L.hasRope) {
    for (let tier = 0; tier < 3; tier++) {
      const rRing = L.rCoil - tier * 0.008 * S;
      const yRing = L.rRope + tier * (L.rRope * 1.72);
      const pts = [];
      const segs = 16;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push([L.ropeCenterX + Math.cos(a) * rRing, yRing, L.ropeCenterZ + Math.sin(a) * rRing]);
      }
      const coilGeo = makeTaperedTube(pts, L.rRope, 24, 8, { closed: true });
      const coilMesh = makeMesh(`mooring_rope_coil_${tier + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }

    const bindGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.rRope * 5.6, 0.048 * S, 0.006 * S, 1, 2.5));
    for (const [bIdx, ang] of [[1, 0.4], [2, Math.PI + 0.4]]) {
      const bind = makeMesh(`mooring_rope_bind_${bIdx}`, bindGeo, matRubber);
      bind.position.set(
        L.ropeCenterX + Math.cos(ang) * (L.rCoil - 0.008 * S),
        L.rRope * 2.75,
        L.ropeCenterZ + Math.sin(ang) * (L.rCoil - 0.008 * S)
      );
      bind.rotation.y = -ang;
      animGroup.add(bind);
    }
    bindGeo.dispose();

    const leadPts = [
      [L.ropeCenterX - L.rCoil * 0.42, L.rRope * 4.4, L.ropeCenterZ - L.rCoil * 0.72],
      [L.ropeCenterX - L.rCoil * 0.65, L.stockY * 0.86, L.ropeCenterZ * 0.52],
      [L.flukeX * 0.52, L.stockY + 0.012 * S, 0.036 * S]
    ];
    const leadGeo = makeTaperedTube(leadPts, L.rRope * 0.86, 14, 8, { capEnds: true });
    const leadMesh = markNamedPart(makeMesh('mooring_rope_lead', leadGeo, matRope));
    animGroup.add(leadMesh);
    leadGeo.dispose();
  }

  addSocket('top_stack', shackleOffset, [0, 0.156 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.stockY + 0.075 * S, 0.085 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', shankOffset, [0, L.shankLen * 0.64, L.shankD * 0.5 + 0.032 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_anchor_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shankOffset, {
    name: 'col_anchor_shank',
    type: 'box',
    parentNode: shankOffset,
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