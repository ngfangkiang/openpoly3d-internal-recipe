// Asset: rusted_shopping_cart | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (rear nesting gate) | Facing: +Z

export const meta = {
  id: 'rusted_shopping_cart',
  name: 'Rusted Shopping Cart',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['debris', 'apocalypse', 'shopping_cart', 'rusted', 'urban', 'scavenger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside shopping cart basket for scavenged loot, crates, or supplies',
    top_stack: 'Upper rear child-seat tray on hinged gate for small props or beacons',
    slot_1: 'Lower under-chassis rack for heavy canisters or salvage boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tetanus_rust',
      options: ['tetanus_rust', 'oxidized_teal', 'charred_scrap']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.86,
      max: 1.24,
      step: 0.04
    },
    hasScrapCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Tetanus Rust Cart',
      values: { colorway: 'tetanus_rust', accentColor: '', cartLength: 1.04, hasScrapCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Scrap Cart',
      values: { colorway: 'charred_scrap', accentColor: '', cartLength: 0.86, hasScrapCargo: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long Scavenger Hauler',
      values: { colorway: 'oxidized_teal', accentColor: '', cartLength: 1.24, hasScrapCargo: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Scavenger',
      values: { colorway: 'tetanus_rust', accentColor: '#FF9E2C', cartLength: 1.08, hasScrapCargo: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Gate Empty Cart',
      values: { colorway: 'oxidized_teal', accentColor: '#00E5FF', cartLength: 1.16, hasScrapCargo: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rusted_oil_drum',
    'broken_traffic_cone',
    'scrap_metal_barricade',
    'dented_dumpster_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tetanus_rust', 'oxidized_teal', 'charred_scrap'], 'tetanus_rust');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 0.86, 1.24, 1.04);
  const hasScrapCargo = options.hasScrapCargo !== undefined ? Boolean(options.hasScrapCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasScrapCargo, openAmount, nightMode, scale: scaleVal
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
    tetanus_rust: {
      steel: '#8C5E44',
      darkRust: '#5C3322',
      chrome: '#9CA6B0',
      plastic: '#B54035',
      rubber: '#2C2F34',
      cargo: '#6E7348',
      cargoAlt: '#9C4834',
      tarp: '#7A6E58',
      beacon: '#FF9E2C'
    },
    oxidized_teal: {
      steel: '#6B7D7A',
      darkRust: '#5B4031',
      chrome: '#A6B4B8',
      plastic: '#2F6F75',
      rubber: '#2A2E33',
      cargo: '#8A6B42',
      cargoAlt: '#4A6475',
      tarp: '#6C7366',
      beacon: '#00E5FF'
    },
    charred_scrap: {
      steel: '#5A5552',
      darkRust: '#3F2A22',
      chrome: '#858C94',
      plastic: '#8C622B',
      rubber: '#232529',
      cargo: '#5B5F66',
      cargoAlt: '#7A3E2E',
      tarp: '#59544D',
      beacon: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tetanus_rust;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalL = cartLength * S;
  const rearW = 0.58 * S;
  const frontW = 0.46 * S;
  const rWheel = 0.062 * S;
  const wheelW = 0.036 * S;
  const baseY = 0.175 * S;
  const basketRearBotY = 0.48 * S;
  const basketFrontBotY = 0.53 * S;
  const basketRearTopY = 0.89 * S;
  const basketFrontTopY = 0.84 * S;
  const handleY = 0.96 * S;
  const handleZ = -totalL * 0.49;
  const basketRearZ = -totalL * 0.36;
  const basketFrontZ = totalL * 0.48;
  const baseRearZ = -totalL * 0.42;
  const baseFrontZ = totalL * 0.40;
  const rTube = 0.015 * S;
  const rWire = 0.0065 * S;
  const rHandle = 0.020 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, totalL, rearW, frontW, rWheel, wheelW, baseY,
    basketRearBotY, basketFrontBotY, basketRearTopY, basketFrontTopY,
    handleY, handleZ, basketRearZ, basketFrontZ, baseRearZ, baseFrontZ,
    rTube, rWire, rHandle, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matSteel = makeMat('mat_cart_rust_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72,
    microKind: 'metal', weathering: 'subtle'
  });
  const matDarkRust = makeMat('mat_cart_dark_rust', 'secondary_trim', {
    color: pal.darkRust, roughness: 0.82, metalness: 0.18, hdrMetalness: 0.36,
    microKind: 'stone', weathering: 'worn'
  });
  const matChrome = makeMat('mat_cart_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matPlastic = makeMat('mat_cart_plastic', 'cloth_accent', {
    color: pal.plastic, roughness: 0.46, metalness: 0.04, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCargo = makeMat('mat_cart_cargo', 'primary_surface', {
    color: pal.cargo, roughness: 0.68, metalness: 0.16, hdrMetalness: 0.38,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matCargoAlt = makeMat('mat_cart_cargo_alt', 'secondary_trim', {
    color: pal.cargoAlt, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.40,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTarp = makeMat('mat_cart_tarp', 'cloth_accent', {
    color: pal.tarp, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_cart_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tetanus_rust;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cart_rust_steel) matByName.mat_cart_rust_steel.color.set(p.steel);
    if (matByName.mat_cart_dark_rust) matByName.mat_cart_dark_rust.color.set(p.darkRust);
    if (matByName.mat_cart_chrome) matByName.mat_cart_chrome.color.set(p.chrome);
    if (matByName.mat_cart_plastic) matByName.mat_cart_plastic.color.set(p.plastic);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_cargo) matByName.mat_cart_cargo.color.set(p.cargo);
    if (matByName.mat_cart_cargo_alt) matByName.mat_cart_cargo_alt.color.set(p.cargoAlt);
    if (matByName.mat_cart_tarp) matByName.mat_cart_tarp.color.set(p.tarp);
    if (matByName.mat_cart_beacon) {
      matByName.mat_cart_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cart_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cart_beacon, bHex, 1.45);
    }
  });

  const halfWidthAtZ = (zVal) => {
    const t = Math.max(0, Math.min(1, (zVal - L.basketRearZ) / (L.basketFrontZ - L.basketRearZ)));
    return (L.rearW * 0.5) * (1 - t) + (L.frontW * 0.5) * t;
  };
  const botYAtZ = (zVal) => {
    const t = Math.max(0, Math.min(1, (zVal - L.basketRearZ) / (L.basketFrontZ - L.basketRearZ)));
    return L.basketRearBotY * (1 - t) + L.basketFrontBotY * t;
  };
  const topYAtZ = (zVal) => {
    const t = Math.max(0, Math.min(1, (zVal - L.basketRearZ) / (L.basketFrontZ - L.basketRearZ)));
    return L.basketRearTopY * (1 - t) + L.basketFrontTopY * t;
  };

  // ---- 1. Lower Tubular U-Chassis & 4 Caster Wheels ----
  const baseRearHalfW = L.rearW * 0.46;
  const baseFrontHalfW = L.frontW * 0.42;
  const chassisPts = [
    [-baseRearHalfW, L.baseY, L.baseRearZ],
    [-baseRearHalfW * 0.96, L.baseY, 0],
    [-baseFrontHalfW, L.baseY, L.baseFrontZ - 0.05 * S],
    [-baseFrontHalfW * 0.65, L.baseY, L.baseFrontZ],
    [baseFrontHalfW * 0.65, L.baseY, L.baseFrontZ],
    [baseFrontHalfW, L.baseY, L.baseFrontZ - 0.05 * S],
    [baseRearHalfW * 0.96, L.baseY, 0],
    [baseRearHalfW, L.baseY, L.baseRearZ]
  ];
  const chassisTubeGeo = makeTaperedTube(chassisPts, L.rTube * 1.15, { tubularSeg: 26, radialSeg: 8, capEnds: true });
  const chassisMesh = markNamedPart(makeMesh('cart_lower_chassis', chassisTubeGeo, matSteel));
  animGroup.add(chassisMesh);
  chassisTubeGeo.dispose();

  const rearAxleBar = makeStrutBetween(
    'cart_base_rear_bar',
    [-baseRearHalfW, L.baseY, L.baseRearZ + 0.03 * S],
    [baseRearHalfW, L.baseY, L.baseRearZ + 0.03 * S],
    L.rTube * 0.95, matDarkRust, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  rearAxleBar.castShadow = true;

  const rackW = baseFrontHalfW * 1.82;
  const rackD = (L.baseFrontZ - L.baseRearZ) * 0.76;
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, 0.018 * S, rackD, 0.006 * S, 1, smoothVal));
  const rackMesh = markNamedPart(makeMesh('cart_lower_rack', rackGeo, matDarkRust));
  rackMesh.position.set(0, L.baseY + 0.012 * S, (L.baseFrontZ + L.baseRearZ) * 0.5 + 0.02 * S);
  animGroup.add(rackMesh);
  rackGeo.dispose();

  for (const [si, sx] of [-0.34, -0.11, 0.11, 0.34].entries()) {
    makeStrutBetween(
      `cart_rack_slat_${si + 1}`,
      [sx * rackW, L.baseY + 0.022 * S, L.baseRearZ + 0.10 * S],
      [sx * rackW, L.baseY + 0.022 * S, L.baseFrontZ - 0.08 * S],
      L.rWire * 0.9, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const wheelTireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.72, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.36],
    [L.rWheel, L.wheelW * 0.36],
    [L.rWheel * 0.72, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  wheelTireGeo.rotateZ(Math.PI * 0.5);

  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.44, -L.wheelW * 0.56],
    [L.rWheel * 0.48, -L.wheelW * 0.35],
    [L.rWheel * 0.48, L.wheelW * 0.35],
    [L.rWheel * 0.44, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 10);
  hubGeo.rotateZ(Math.PI * 0.5);

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.018 * S, 0.058 * S, 0.005 * S, 1, 2.8));
  const forkCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseY - L.rWheel + 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.8));

  const casterDefs = [
    { tag: 'fl', x: baseFrontHalfW * 0.88, z: L.baseFrontZ - 0.07 * S, yaw: 0.36 },
    { tag: 'fr', x: -baseFrontHalfW * 0.88, z: L.baseFrontZ - 0.07 * S, yaw: -0.06 },
    { tag: 'rl', x: baseRearHalfW * 0.96, z: L.baseRearZ + 0.06 * S, yaw: 0.0 },
    { tag: 'rr', x: -baseRearHalfW * 0.96, z: L.baseRearZ + 0.06 * S, yaw: 0.0 }
  ];

  for (const c of casterDefs) {
    const casterGrp = makeGroup(`cart_caster_${c.tag}`);
    casterGrp.position.set(c.x, 0, c.z);
    casterGrp.rotation.y = c.yaw;
    animGroup.add(casterGrp);

    const mountPlate = makeMesh(`cart_caster_plate_${c.tag}`, plateGeo, matDarkRust);
    mountPlate.position.set(0, L.baseY - 0.012 * S, 0);
    casterGrp.add(mountPlate);

    const forkCenterY = (L.baseY - 0.014 * S + L.rWheel) * 0.5;
    for (const [fi, fx] of [-1, 1].entries()) {
      const cheek = makeMesh(`cart_caster_fork_${c.tag}_${fi}`, forkCheekGeo, matSteel);
      cheek.position.set(fx * (L.wheelW * 0.5 + 0.008 * S), forkCenterY, -0.006 * S);
      cheek.rotation.x = 0.14;
      casterGrp.add(cheek);
    }

    const tire = markNamedPart(makeMesh(`cart_wheel_${c.tag}`, wheelTireGeo, matRubber));
    tire.position.set(0, L.rWheel, -0.014 * S);
    casterGrp.add(tire);

    const hub = makeMesh(`cart_wheel_hub_${c.tag}`, hubGeo, matChrome);
    hub.position.set(0, L.rWheel, -0.014 * S);
    casterGrp.add(hub);
  }
  wheelTireGeo.dispose(); hubGeo.dispose(); plateGeo.dispose(); forkCheekGeo.dispose();

  // ---- 2. Rear A-Frame Uprights & Front Cantilever Struts ----
  const rearFrameHalfW = L.rearW * 0.5;
  for (const [si, sgn] of [-1, 1].entries()) {
    const side = sgn > 0 ? 'l' : 'r';
    const uprightPts = [
      [sgn * baseRearHalfW, L.baseY, L.baseRearZ + 0.03 * S],
      [sgn * rearFrameHalfW, L.basketRearBotY, L.basketRearZ - 0.02 * S],
      [sgn * rearFrameHalfW, L.basketRearTopY, L.basketRearZ - 0.02 * S],
      [sgn * rearFrameHalfW * 0.96, L.handleY, L.handleZ]
    ];
    const uprightGeo = makeTaperedTube(uprightPts, L.rTube * 1.1, { tubularSeg: 18, radialSeg: 8, capEnds: true });
    const upright = markNamedPart(makeMesh(`cart_rear_upright_${side}`, uprightGeo, matSteel));
    animGroup.add(upright);
    uprightGeo.dispose();

    const frontSupportZ = L.basketRearZ + (L.basketFrontZ - L.basketRearZ) * 0.34;
    makeStrutBetween(
      `cart_front_strut_${side}`,
      [sgn * (baseRearHalfW * 0.92), L.baseY + 0.01 * S, L.baseRearZ + 0.18 * S],
      [sgn * (halfWidthAtZ(frontSupportZ) * 0.92), botYAtZ(frontSupportZ) + 0.01 * S, frontSupportZ],
      L.rTube * 0.92, matDarkRust, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const midBraceZ = L.basketRearZ + (L.basketFrontZ - L.basketRearZ) * 0.16;
    makeStrutBetween(
      `cart_mid_brace_${side}`,
      [sgn * rearFrameHalfW, L.basketRearBotY - 0.01 * S, L.basketRearZ],
      [sgn * (halfWidthAtZ(midBraceZ) * 0.94), botYAtZ(midBraceZ), midBraceZ],
      L.rTube * 0.80, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const endCap = makeMesh(`cart_handle_cap_${side}`, endCapGeo, matPlastic);
    endCap.position.set(sgn * (rearFrameHalfW * 0.96), L.handleY, L.handleZ);
    animGroup.add(endCap);
    endCapGeo.dispose();
  }

  // ---- 3. Push Handle & Warning Plaque Decal ----
  const handleLen = rearFrameHalfW * 1.92;
  const handleGeo = makeTaperedTube(
    [[-handleLen * 0.5, L.handleY, L.handleZ], [handleLen * 0.5, L.handleY, L.handleZ]],
    L.rHandle, { tubularSeg: 8, radialSeg: 10, capEnds: true }
  );
  const handleMesh = markNamedPart(makeMesh('cart_push_handle', handleGeo, matPlastic));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.058 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = makeMesh('cart_handle_plaque', plaqueGeo, matDarkRust);
  plaqueMesh.position.set(0, L.handleY - 0.048 * S, L.handleZ + 0.018 * S);
  plaqueMesh.rotation.x = -0.32;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cart_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#23201E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 12, 0);
      ctx2d.lineTo(x - h + 12, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.fillRect(18, 12, w - 36, h - 24);
    ctx2d.fillStyle = '#3B2318';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO MART #04', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 80, roughness: 0.52, metalness: 0.10 });
  mountSurfaceDecal('cart_plaque_label', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.044 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 4. Tapered Wire-Mesh Basket (Primary + Secondary + Tertiary) ----
  const topRimPts = [
    [-L.rearW * 0.5, L.basketRearTopY, L.basketRearZ],
    [-L.frontW * 0.5, L.basketFrontTopY, L.basketFrontZ - 0.04 * S],
    [-L.frontW * 0.36, L.basketFrontTopY, L.basketFrontZ],
    [L.frontW * 0.36, L.basketFrontTopY, L.basketFrontZ],
    [L.frontW * 0.5, L.basketFrontTopY, L.basketFrontZ - 0.04 * S],
    [L.rearW * 0.5, L.basketRearTopY, L.basketRearZ]
  ];
  const topRimGeo = makeTaperedTube(topRimPts, L.rTube * 0.95, { tubularSeg: 24, radialSeg: 8, capEnds: true });
  const topRimMesh = markNamedPart(makeMesh('cart_basket_top_rim', topRimGeo, matChrome));
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  const botRimPts = [
    [-L.rearW * 0.48, L.basketRearBotY, L.basketRearZ],
    [-L.frontW * 0.46, L.basketFrontBotY, L.basketFrontZ - 0.03 * S],
    [-L.frontW * 0.34, L.basketFrontBotY, L.basketFrontZ],
    [L.frontW * 0.34, L.basketFrontBotY, L.basketFrontZ],
    [L.frontW * 0.46, L.basketFrontBotY, L.basketFrontZ - 0.03 * S],
    [L.rearW * 0.48, L.basketRearBotY, L.basketRearZ]
  ];
  const botRimGeo = makeTaperedTube(botRimPts, L.rTube * 0.90, { tubularSeg: 24, radialSeg: 8, capEnds: true });
  const botRimMesh = markNamedPart(makeMesh('cart_basket_bot_rim', botRimGeo, matDarkRust));
  animGroup.add(botRimMesh);
  botRimGeo.dispose();

  const floorLen = L.basketFrontZ - L.basketRearZ - 0.04 * S;
  const floorMidZ = (L.basketFrontZ + L.basketRearZ) * 0.5;
  const floorMidY = (L.basketRearBotY + L.basketFrontBotY) * 0.5;
  const floorSlopeX = -Math.atan2(L.basketFrontBotY - L.basketRearBotY, L.basketFrontZ - L.basketRearZ);
  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.94, 0.018 * S, floorLen, 0.005 * S, 1, 2.8));
  const floorMesh = markNamedPart(makeMesh('cart_basket_floor', floorGeo, matDarkRust));
  floorMesh.position.set(0, floorMidY, floorMidZ);
  floorMesh.rotation.x = floorSlopeX;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `cart_front_corner_${side}`,
      [sgn * L.frontW * 0.46, L.basketFrontBotY, L.basketFrontZ - 0.03 * S],
      [sgn * L.frontW * 0.50, L.basketFrontTopY, L.basketFrontZ - 0.04 * S],
      L.rTube * 0.85, matSteel, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.012 * S, 1, 2.4));
    const bumper = makeMesh(`cart_front_bumper_${side}`, bumperGeo, matPlastic);
    bumper.position.set(sgn * (L.frontW * 0.45), L.basketFrontTopY - 0.010 * S, L.basketFrontZ - 0.016 * S);
    animGroup.add(bumper);
    bumperGeo.dispose();

    const sideVertCount = 6;
    for (let vi = 1; vi <= sideVertCount; vi++) {
      const frac = vi / (sideVertCount + 1);
      const zPos = L.basketRearZ + frac * (L.basketFrontZ - L.basketRearZ - 0.04 * S);
      const hw = halfWidthAtZ(zPos);
      const bentX = (vi === 3 && sgn > 0) ? 0.014 * S : (rand() - 0.5) * 0.006 * S;
      makeStrutBetween(
        `cart_side_rib_${side}_${vi}`,
        [sgn * hw * 0.96, botYAtZ(zPos), zPos],
        [sgn * (hw + bentX), topYAtZ(zPos), zPos],
        L.rWire, vi % 2 === 0 ? matDarkRust : matSteel, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    for (const [hi, hf] of [0.33, 0.67].entries()) {
      const yRear = L.basketRearBotY + hf * (L.basketRearTopY - L.basketRearBotY);
      const yFront = L.basketFrontBotY + hf * (L.basketFrontTopY - L.basketFrontBotY);
      makeStrutBetween(
        `cart_side_rail_${side}_${hi + 1}`,
        [sgn * (L.rearW * 0.49), yRear, L.basketRearZ],
        [sgn * (L.frontW * 0.48), yFront, L.basketFrontZ - 0.03 * S],
        L.rWire * 1.05, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  for (const [fi, fxFrac] of [-0.62, -0.22, 0.22, 0.62].entries()) {
    makeStrutBetween(
      `cart_front_rib_${fi + 1}`,
      [fxFrac * L.frontW * 0.44, L.basketFrontBotY, L.basketFrontZ],
      [fxFrac * L.frontW * 0.44, L.basketFrontTopY, L.basketFrontZ],
      L.rWire, fi % 2 === 0 ? matSteel : matDarkRust, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }
  for (const [fhi, hf] of [0.35, 0.68].entries()) {
    const yF = L.basketFrontBotY + hf * (L.basketFrontTopY - L.basketFrontBotY);
    makeStrutBetween(
      `cart_front_rail_${fhi + 1}`,
      [-L.frontW * 0.44, yF, L.basketFrontZ],
      [L.frontW * 0.44, yF, L.basketFrontZ],
      L.rWire * 1.05, matSteel, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // ---- 5. Hero Asymmetry: Riveted Scrap Patch Plate (Left Flank) & Clamped Hazard Beacon (Right Handle) ----
  const patchZ = L.basketRearZ + (L.basketFrontZ - L.basketRearZ) * 0.55;
  const patchX = halfWidthAtZ(patchZ) + 0.012 * S;
  const patchY = (botYAtZ(patchZ) + topYAtZ(patchZ)) * 0.5;
  const wallYaw = Math.atan2((L.rearW - L.frontW) * 0.5, L.basketFrontZ - L.basketRearZ);

  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.16 * S, 0.24 * S, 0.004 * S, 1, 2.8));
  const patchMesh = markNamedPart(makeMesh('cart_scrap_patch', patchGeo, matDarkRust));
  patchMesh.position.set(patchX, patchY, patchZ);
  patchMesh.rotation.set(0.03, -wallYaw, 0.04);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0085 * S, 6, 5);
  for (const [bi, by, bz] of [[1, 0.055, 0.085], [2, 0.055, -0.085], [3, -0.055, 0.085], [4, -0.055, -0.085]]) {
    const bolt = makeMesh(`cart_patch_bolt_${bi}`, boltGeo, matChrome);
    bolt.position.set(0.009 * S, by * S, bz * S);
    patchMesh.add(bolt);
  }
  boltGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_cart_patch_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2B1D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0A438';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E0A438';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE 07', w * 0.5, h * 0.5, w - 32);
  }, { width: 192, height: 112, roughness: 0.62, metalness: 0.14 });
  mountSurfaceDecal('cart_patch_stencil', patchMesh, matStencilDecal, [0.20 * S, 0.12 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: patchMesh
  });

  const beaconGrp = makeGroup('cart_hazard_beacon');
  beaconGrp.position.set(-rearFrameHalfW * 0.68, L.handleY + 0.016 * S, L.handleZ);
  animGroup.add(beaconGrp);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  const beaconClamp = makeMesh('cart_beacon_clamp', clampGeo, matDarkRust);
  beaconClamp.position.set(0, -0.012 * S, 0);
  beaconGrp.add(beaconClamp);
  clampGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.022 * S], [L.rBeacon * 0.96, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const beaconBase = makeMesh('cart_beacon_base', beaconBaseGeo, matChrome);
  beaconBase.position.set(0, 0.012 * S, 0);
  beaconGrp.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.62, 0.036 * S], [L.rBeacon * 0.36, 0.054 * S], [0, 0.056 * S]
  ], 10);
  const beaconCore = markNamedPart(makeMesh('cart_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, 0.036 * S, 0);
  beaconGrp.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.94, 0.048 * S], [L.rBeacon * 0.66, 0.072 * S], [0, 0.078 * S]
  ], 12);
  const beaconDome = makeMesh('cart_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, 0.036 * S, 0);
  beaconGrp.add(beaconDome);
  beaconDomeGeo.dispose();

  const beaconCapGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.68, 0], [L.rBeacon * 0.52, 0.014 * S], [0, 0.016 * S]
  ], 10);
  const beaconCap = makeMesh('cart_beacon_cap', beaconCapGeo, matDarkRust);
  beaconCap.position.set(0, 0.106 * S, 0);
  beaconGrp.add(beaconCap);
  beaconCapGeo.dispose();

  // ---- 6. Hinged Rear Nesting Gate & Child Seat (`lid_pivot` -> Zeroed Rest Pose) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.basketRearTopY, L.basketRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const gateW = L.rearW * 0.90;
  const gateH = (L.basketRearTopY - L.basketRearBotY) - 0.025 * S;
  const gatePts = [
    [-gateW * 0.5, 0, 0],
    [-gateW * 0.5, -gateH, 0],
    [gateW * 0.5, -gateH, 0],
    [gateW * 0.5, 0, 0],
    [-gateW * 0.5, 0, 0]
  ];
  const gateFrameGeo = makeTaperedTube(gatePts, L.rWire * 1.35, { tubularSeg: 16, radialSeg: 6, capEnds: true });
  const gateFrame = markNamedPart(makeMesh('cart_rear_gate_frame', gateFrameGeo, matChrome));
  lidOffset.add(gateFrame);
  gateFrameGeo.dispose();

  for (const [gi, gxFrac] of [-0.32, -0.10, 0.10, 0.32].entries()) {
    makeStrutBetween(
      `cart_gate_bar_${gi + 1}`,
      [gxFrac * gateW, -0.008 * S, 0],
      [gxFrac * gateW, -gateH + 0.008 * S, 0],
      L.rWire * 0.9, matSteel, { embed: 0.006 * S, radialSeg: 6, parent: lidOffset }
    );
  }

  const childSeatGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW * 0.92, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const childSeat = markNamedPart(makeMesh('cart_child_seat_flap', childSeatGeo, matPlastic));
  childSeat.position.set(0, -0.095 * S, 0.018 * S);
  lidOffset.add(childSeat);
  childSeatGeo.dispose();

  // ---- 7. Optional Scavenged Scrap Cargo (`hasScrapCargo` Structure Knob) ----
  if (hasScrapCargo) {
    const cargoBaseY = botYAtZ(L.basketFrontZ * 0.45);

    const crateW = 0.22 * S;
    const crateH = 0.17 * S;
    const crateD = 0.24 * S;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('cart_cargo_crate', crateGeo, matCargo));
    crateMesh.position.set(0.08 * S, cargoBaseY + crateH * 0.5 + 0.006 * S, L.basketFrontZ * 0.56);
    crateMesh.rotation.set(floorSlopeX, -0.16, 0);
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const clasp = makeMesh('cart_crate_clasp', claspGeo, matChrome);
    clasp.position.set(0, 0.035 * S, crateD * 0.5 + 0.004 * S);
    crateMesh.add(clasp);
    claspGeo.dispose();

    const jerryW = 0.12 * S;
    const jerryH = 0.25 * S;
    const jerryD = 0.18 * S;
    const jerryGeo = bakeConvexEdgeHighlight(makeRoundedBox(jerryW, jerryH, jerryD, 0.016 * S, 1, 2.4));
    const jerryMesh = markNamedPart(makeMesh('cart_cargo_jerrycan', jerryGeo, matCargoAlt));
    jerryMesh.position.set(-0.11 * S, cargoBaseY + jerryH * 0.5 + 0.006 * S, L.basketFrontZ * 0.58);
    jerryMesh.rotation.set(floorSlopeX, 0.12, 0.04);
    animGroup.add(jerryMesh);
    jerryGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 8);
    const jerryCap = makeMesh('cart_jerrycan_cap', capGeo, matChrome);
    jerryCap.position.set(0, jerryH * 0.5, jerryD * 0.24);
    jerryMesh.add(jerryCap);
    capGeo.dispose();

    const tarpGeo = makeLatheProfile([
      [0, -0.17 * S],
      [0.056 * S, -0.16 * S],
      [0.062 * S, 0],
      [0.056 * S, 0.16 * S],
      [0, 0.17 * S]
    ], 12);
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarpMesh = markNamedPart(makeMesh('cart_cargo_tarp', tarpGeo, matTarp));
    tarpMesh.position.set(0.0, cargoBaseY + 0.064 * S, L.basketFrontZ * 0.16);
    tarpMesh.rotation.y = 0.08;
    animGroup.add(tarpMesh);
    tarpGeo.dispose();

    const strapGeo = makeLatheProfile([
      [0, -0.012 * S], [0.065 * S, -0.012 * S], [0.065 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    strapGeo.rotateZ(Math.PI * 0.5);
    for (const [sti, sx] of [-0.08 * S, 0.08 * S].entries()) {
      const strap = makeMesh(`cart_tarp_strap_${sti + 1}`, strapGeo, matRubber);
      strap.position.set(sx, 0, 0);
      tarpMesh.add(strap);
    }
    strapGeo.dispose();

    const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.010 * S, 1, 2.6));
    const batteryMesh = markNamedPart(makeMesh('cart_lower_battery_box', batteryGeo, matCargo));
    batteryMesh.position.set(-0.02 * S, L.baseY + 0.020 * S + 0.07 * S, 0.04 * S);
    batteryMesh.rotation.y = 0.10;
    animGroup.add(batteryMesh);
    batteryGeo.dispose();
  }

  // ---- 8. Strongly-Bound Sockets & Physics Collider ----
  addSocket('interior_socket', animGroup, [0, floorMidY + 0.12 * S, L.basketFrontZ * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, -0.01 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseY + 0.024 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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