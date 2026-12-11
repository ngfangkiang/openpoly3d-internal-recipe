// Asset: wire_grocery_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tapered wire-grid supermarket cart with swivel casters, hinged child-seat tray, and optional scanner dock.
export const meta = {
  id: 'wire_grocery_cart',
  name: 'Wire Grocery Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_cart', 'folding_child_seat', 'customizable_colorway'],
  sceneTags: ['retail', 'supermarket', 'grocery', 'shopping_cart', 'wire', 'store', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main wire basket cargo floor for groceries and item pickups',
    tabletop_center: 'Folding upper child-seat and fragile produce tray',
    slot_1: 'Lower tubular rack for heavy cases and bulk items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'supermarket_red',
      options: ['supermarket_red', 'fresh_teal', 'warehouse_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.14,
      step: 0.04
    },
    hasScannerDock: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Grocery Cart',
      values: { colorway: 'supermarket_red', accentColor: '', cartLength: 0.96, hasScannerDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Cart',
      values: { colorway: 'fresh_teal', accentColor: '', cartLength: 0.78, hasScannerDock: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Warehouse Bulk Cart',
      values: { colorway: 'warehouse_navy', accentColor: '', cartLength: 1.14, hasScannerDock: true, openAmount: 0.5, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Restock Smart Cart',
      values: { colorway: 'warehouse_navy', accentColor: '#00E5FF', cartLength: 1.00, hasScannerDock: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Seat Eco Cart',
      values: { colorway: 'fresh_teal', accentColor: '#FF9E2C', cartLength: 1.06, hasScannerDock: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'supermarket_checkout_counter',
    'retail_produce_display_bin',
    'plastic_shopping_basket_stack',
    'grocery_store_price_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['supermarket_red', 'fresh_teal', 'warehouse_navy'], 'supermarket_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 0.78, 1.14, 0.96);
  const hasScannerDock = options.hasScannerDock !== undefined ? Boolean(options.hasScannerDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartLength, hasScannerDock, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    supermarket_red: { primary: '#D6383F', steel: '#C4CDD6', dark: '#363D47', strap: '#2A2F38', glow: '#FF9E2C', brand: 'FRESH MART' },
    fresh_teal:      { primary: '#1F9E89', steel: '#C8D2DA', dark: '#323C46', strap: '#263038', glow: '#00E5FF', brand: 'ECO GROCER' },
    warehouse_navy:  { primary: '#2B5EA8', steel: '#B9C4CF', dark: '#2E343E', strap: '#232830', glow: '#00E5FF', brand: 'CLUB BULK' }
  };
  const pal = PALETTES[colorway] || PALETTES.supermarket_red;
  const primaryHex = resolveHex(accentColor, pal.primary);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartL = cartLength * S;
  const halfL = cartL * 0.5;
  const rWheel = 0.056 * S;
  const chassisY = rWheel * 2 + 0.048 * S;
  const rearW = 0.56 * S;
  const frontW = 0.44 * S;
  const basketBotY = 0.46 * S;
  const basketTopRearY = 0.88 * S;
  const basketTopFrontY = 0.80 * S;
  const basketRearZ = -halfL * 0.68;
  const basketFrontZ = halfL * 0.88;
  const handleY = 0.98 * S;
  const handleZ = -halfL * 0.94;
  const rTube = 0.014 * S;
  const rRim = 0.010 * S;
  const rWire = 0.0042 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, cartL, halfL, rWheel, chassisY, rearW, frontW,
    basketBotY, basketTopRearY, basketTopFrontY,
    basketRearZ, basketFrontZ, handleY, handleZ,
    rTube, rRim, rWire, smoothVal
  });

  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matPrimary = makeMat('mat_cart_primary', 'primary_surface', {
    color: primaryHex, roughness: 0.42, metalness: 0.04
  });
  const matDark = makeMat('mat_cart_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.08
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_cart_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.supermarket_red;
    const pHex = rHex(applied.accentColor, p.primary);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_primary) matByName.mat_cart_primary.color.set(pHex);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_dark) matByName.mat_cart_dark.color.set(p.dark);
    if (matByName.mat_cart_strap) matByName.mat_cart_strap.color.set(p.strap);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.45);
    }
  });

  const evalHalfW = (z) => {
    const t = clamp((z - L.basketRearZ) / Math.max(0.01, L.basketFrontZ - L.basketRearZ), 0, 1, 0);
    return (L.rearW * 0.5) * (1 - t) + (L.frontW * 0.5) * t;
  };
  const evalTopY = (z) => {
    const t = clamp((z - L.basketRearZ) / Math.max(0.01, L.basketFrontZ - L.basketRearZ), 0, 1, 0);
    return L.basketTopRearY * (1 - t) + L.basketTopFrontY * t;
  };

  // ---- 1. Swivel Caster Wheels (4 corners grounded at y = 0) ----
  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.88, -0.016 * S], [L.rWheel, -0.010 * S],
    [L.rWheel, 0.010 * S], [L.rWheel * 0.88, 0.016 * S], [0, 0.016 * S]
  ], 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rWheel * 0.44, -0.020 * S], [L.rWheel * 0.44, 0.020 * S], [0, 0.020 * S]
  ], 10);
  hubGeo.rotateZ(Math.PI * 0.5);
  const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.6));
  const stemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 8);

  const casterCoords = [
    ['fl',  L.frontW * 0.42,  L.basketFrontZ - 0.09 * S],
    ['fr', -L.frontW * 0.42,  L.basketFrontZ - 0.09 * S],
    ['rl',  L.rearW * 0.46,   L.basketRearZ - 0.04 * S],
    ['rr', -L.rearW * 0.46,   L.basketRearZ - 0.04 * S]
  ];
  for (const [tag, cx, cz] of casterCoords) {
    const tire = markNamedPart(makeMesh(`cart_wheel_${tag}`, wheelGeo, matRubber));
    tire.position.set(cx, L.rWheel, cz);
    const hub = makeMesh(`cart_hub_${tag}`, hubGeo, matSteel);
    hub.position.set(cx, L.rWheel, cz);
    const yokeTop = makeMesh(`cart_caster_yoke_${tag}`, yokeTopGeo, matSteel);
    yokeTop.position.set(cx, L.rWheel * 2 + 0.014 * S, cz + 0.006 * S);
    const stem = makeMesh(`cart_caster_stem_${tag}`, stemGeo, matDark);
    stem.position.set(cx, L.rWheel * 2 + 0.018 * S, cz + 0.006 * S);
    animGroup.add(tire, hub, yokeTop, stem);

    for (const fs of [-1, 1]) {
      makeStrutBetween(
        `cart_fork_${tag}_${fs > 0 ? 'l' : 'r'}`,
        [cx + fs * 0.020 * S, L.rWheel, cz],
        [cx + fs * 0.018 * S, L.rWheel * 2 + 0.014 * S, cz + 0.006 * S],
        0.0065 * S, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
      );
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); yokeTopGeo.dispose(); stemGeo.dispose();

  // ---- 2. Lower Tubular Chassis, Under-Tray & Rear Push Uprights ----
  const baseLoopPts = [
    [-L.rearW * 0.46, L.chassisY, L.basketRearZ - 0.06 * S],
    [-L.frontW * 0.42, L.chassisY, L.basketFrontZ - 0.04 * S],
    [-L.frontW * 0.24, L.chassisY, L.basketFrontZ + 0.02 * S],
    [ L.frontW * 0.24, L.chassisY, L.basketFrontZ + 0.02 * S],
    [ L.frontW * 0.42, L.chassisY, L.basketFrontZ - 0.04 * S],
    [ L.rearW * 0.46, L.chassisY, L.basketRearZ - 0.06 * S]
  ];
  const baseTubeGeo = makeTaperedTube(baseLoopPts, L.rTube, 24, 8, { capEnds: true });
  const baseFrameMesh = markNamedPart(makeMesh('cart_lower_chassis', baseTubeGeo, matSteel));
  animGroup.add(baseFrameMesh);
  baseTubeGeo.dispose();

  makeStrutBetween('cart_chassis_rear_bar', [-L.rearW * 0.46, L.chassisY, L.basketRearZ - 0.05 * S], [L.rearW * 0.46, L.chassisY, L.basketRearZ - 0.05 * S], L.rTube * 0.92, matSteel, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
  makeStrutBetween('cart_chassis_mid_bar', [-L.rearW * 0.42, L.chassisY, 0.04 * S], [L.rearW * 0.42, L.chassisY, 0.04 * S], L.rTube * 0.85, matSteel, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });

  // Lower bottle-rack wire tray
  for (let i = -2; i <= 2; i++) {
    const frac = i / 2.6;
    const xRear = frac * L.rearW * 0.40;
    const xFront = frac * L.frontW * 0.36;
    makeStrutBetween(`cart_lower_tray_wire_${i + 2}`, [xRear, L.chassisY + 0.014 * S, L.basketRearZ - 0.03 * S], [xFront, L.chassisY + 0.014 * S, L.basketFrontZ - 0.03 * S], L.rWire * 1.15, matSteel, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
  }
  const lowerNoseBump = makeMesh('cart_lower_nose_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.56, 0.036 * S, 0.036 * S, 0.012 * S, 2, L.smoothVal)), matPrimary);
  lowerNoseBump.position.set(0, L.chassisY, L.basketFrontZ + 0.026 * S);
  animGroup.add(lowerNoseBump);

  // Rear uprights & diagonal basket supports
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const uprightPts = [
      [sgn * L.rearW * 0.46, L.chassisY, L.basketRearZ - 0.05 * S],
      [sgn * L.rearW * 0.48, L.basketBotY, L.basketRearZ - 0.04 * S],
      [sgn * L.rearW * 0.50, L.basketTopRearY, L.basketRearZ - 0.02 * S],
      [sgn * L.rearW * 0.50, L.handleY, L.handleZ]
    ];
    const upGeo = makeTaperedTube(uprightPts, L.rTube, 18, 8, { capEnds: true });
    const upMesh = markNamedPart(makeMesh(`cart_upright_${tag}`, upGeo, matSteel));
    animGroup.add(upMesh);
    upGeo.dispose();

    makeStrutBetween(`cart_diag_strut_${tag}`, [sgn * L.frontW * 0.42, L.chassisY, L.basketFrontZ - 0.14 * S], [sgn * L.rearW * 0.46, L.basketBotY, L.basketRearZ + 0.04 * S], L.rTube * 0.85, matSteel, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    makeStrutBetween(`cart_front_prop_${tag}`, [sgn * L.frontW * 0.40, L.chassisY, L.basketFrontZ - 0.12 * S], [sgn * L.frontW * 0.44, L.basketBotY, L.basketFrontZ - 0.08 * S], L.rTube * 0.78, matSteel, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
  }

  // ---- 3. Tapered Open Wire-Grid Basket ----
  const topRimPts = [
    [-L.rearW * 0.50, L.basketTopRearY, L.basketRearZ],
    [-L.frontW * 0.50, L.basketTopFrontY, L.basketFrontZ],
    [ L.frontW * 0.50, L.basketTopFrontY, L.basketFrontZ],
    [ L.rearW * 0.50, L.basketTopRearY, L.basketRearZ],
    [-L.rearW * 0.50, L.basketTopRearY, L.basketRearZ]
  ];
  const topRimGeo = makeTaperedTube(topRimPts, L.rRim, 28, 6, { capEnds: true });
  const topRimMesh = markNamedPart(makeMesh('cart_basket_top_rim', topRimGeo, matSteel));
  animGroup.add(topRimMesh);
  topRimGeo.dispose();

  const botRimPts = [
    [-L.rearW * 0.45, L.basketBotY, L.basketRearZ + 0.02 * S],
    [-L.frontW * 0.45, L.basketBotY, L.basketFrontZ - 0.04 * S],
    [ L.frontW * 0.45, L.basketBotY, L.basketFrontZ - 0.04 * S],
    [ L.rearW * 0.45, L.basketBotY, L.basketRearZ + 0.02 * S],
    [-L.rearW * 0.45, L.basketBotY, L.basketRearZ + 0.02 * S]
  ];
  const botRimGeo = makeTaperedTube(botRimPts, L.rRim * 0.92, 24, 6, { capEnds: true });
  const botRimMesh = markNamedPart(makeMesh('cart_basket_bot_rim', botRimGeo, matSteel));
  animGroup.add(botRimMesh);
  botRimGeo.dispose();

  // Side walls wire grid (vertical ribs outer, horizontal rails inner by 0.005*S -> zero Z-fighting)
  const sideVertCount = 6;
  const sideHorizCount = 3;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    for (let i = 0; i <= sideVertCount; i++) {
      const t = i / sideVertCount;
      const zBot = (L.basketRearZ + 0.02 * S) * (1 - t) + (L.basketFrontZ - 0.04 * S) * t;
      const zTop = L.basketRearZ * (1 - t) + L.basketFrontZ * t;
      const xBot = sgn * ((L.rearW * 0.45) * (1 - t) + (L.frontW * 0.45) * t);
      const xTop = sgn * ((L.rearW * 0.50) * (1 - t) + (L.frontW * 0.50) * t);
      const yTop = evalTopY(zTop);
      makeStrutBetween(`cart_side_${tag}_v_${i}`, [xBot, L.basketBotY, zBot], [xTop, yTop, zTop], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    }
    for (let j = 1; j <= sideHorizCount; j++) {
      const f = j / (sideHorizCount + 1);
      const xRear = sgn * ((L.rearW * 0.45) * (1 - f) + (L.rearW * 0.50) * f - 0.005 * S);
      const xFront = sgn * ((L.frontW * 0.45) * (1 - f) + (L.frontW * 0.50) * f - 0.005 * S);
      const yRear = L.basketBotY * (1 - f) + L.basketTopRearY * f;
      const yFront = L.basketBotY * (1 - f) + L.basketTopFrontY * f;
      const zRear = (L.basketRearZ + 0.02 * S) * (1 - f) + L.basketRearZ * f;
      const zFront = (L.basketFrontZ - 0.04 * S) * (1 - f) + L.basketFrontZ * f;
      makeStrutBetween(`cart_side_${tag}_h_${j}`, [xRear, yRear, zRear], [xFront, yFront, zFront], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
    }
  }

  // Front nose wire grid
  for (let i = 1; i <= 4; i++) {
    const f = -1 + (2 * i) / 5;
    makeStrutBetween(`cart_front_v_${i}`, [f * L.frontW * 0.44, L.basketBotY, L.basketFrontZ - 0.04 * S], [f * L.frontW * 0.49, L.basketTopFrontY, L.basketFrontZ], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }
  for (let j = 1; j <= 3; j++) {
    const f = j / 4;
    const hw = L.frontW * (0.45 * (1 - f) + 0.50 * f);
    const y = L.basketBotY * (1 - f) + L.basketTopFrontY * f;
    const z = (L.basketFrontZ - 0.04 * S) * (1 - f) + L.basketFrontZ * f - 0.005 * S;
    makeStrutBetween(`cart_front_h_${j}`, [-hw, y, z], [hw, y, z], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }

  // Basket floor wire grid (longitudinal + transverse offset by 0.005*S in Y)
  for (let i = -2; i <= 2; i++) {
    const frac = i / 2.6;
    makeStrutBetween(`cart_floor_long_${i + 2}`, [frac * L.rearW * 0.43, L.basketBotY, L.basketRearZ + 0.02 * S], [frac * L.frontW * 0.43, L.basketBotY, L.basketFrontZ - 0.04 * S], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }
  for (let j = 1; j <= 5; j++) {
    const t = j / 6;
    const z = (L.basketRearZ + 0.02 * S) * (1 - t) + (L.basketFrontZ - 0.04 * S) * t;
    const hw = evalHalfW(z) * 0.90;
    makeStrutBetween(`cart_floor_cross_${j}`, [-hw, L.basketBotY + 0.005 * S, z], [hw, L.basketBotY + 0.005 * S, z], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }

  // Rear fixed lower wire gate bars
  for (let i = -2; i <= 2; i++) {
    const x = (i / 2.6) * L.rearW * 0.44;
    makeStrutBetween(`cart_rear_v_${i + 2}`, [x, L.basketBotY, L.basketRearZ + 0.02 * S], [x, L.basketTopRearY - 0.14 * S, L.basketRearZ + 0.01 * S], L.rWire, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
  }
  makeStrutBetween('cart_rear_mid_bar', [-L.rearW * 0.47, L.basketBotY + 0.14 * S, L.basketRearZ + 0.015 * S], [L.rearW * 0.47, L.basketBotY + 0.14 * S, L.basketRearZ + 0.015 * S], L.rWire * 1.1, matSteel, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });

  // ---- 4. Corner Bumpers & Front Brand Placard ----
  const cornerBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.016 * S, 2, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const topBump = makeMesh(`cart_bumper_top_${tag}`, cornerBumpGeo, matPrimary);
    topBump.position.set(sgn * L.frontW * 0.50, L.basketTopFrontY - 0.01 * S, L.basketFrontZ);
    const botBump = makeMesh(`cart_bumper_bot_${tag}`, cornerBumpGeo, matPrimary);
    botBump.position.set(sgn * L.frontW * 0.45, L.basketBotY + 0.01 * S, L.basketFrontZ - 0.03 * S);
    animGroup.add(topBump, botBump);
  }
  cornerBumpGeo.dispose();

  const placardMesh = markNamedPart(makeMesh('cart_front_placard', bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.68, 0.145 * S, 0.022 * S, 0.008 * S, 2, L.smoothVal)), matPrimary));
  placardMesh.position.set(0, L.basketBotY + 0.21 * S, L.basketFrontZ - 0.006 * S);
  placardMesh.rotation.x = -0.10;
  animGroup.add(placardMesh);

  const matBrandDecal = makeCanvasDecal('mat_cart_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = primaryHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = primaryHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brand, w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#363D47';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EXPRESS LANE', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.04, transparent: false });
  mountSurfaceDecal('cart_brand_graphic', placardMesh, matBrandDecal, [L.frontW * 0.60, 0.118 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const frontReflector = makeMesh('cart_front_reflector', bakeConvexEdgeHighlight(makeRoundedBox(L.frontW * 0.38, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matGlow, false);
  frontReflector.position.set(0, L.basketBotY + 0.08 * S, L.basketFrontZ - 0.020 * S);
  animGroup.add(frontReflector);

  // ---- 5. Rear Ergonomic Push Handle, Coin Lock & Optional Scanner Dock ----
  const handleBar = markNamedPart(makeMesh('cart_push_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.rearW + 0.04 * S, 0.038 * S, 0.040 * S, 0.014 * S, 2, L.smoothVal)), matPrimary));
  handleBar.position.set(0, L.handleY, L.handleZ);
  animGroup.add(handleBar);

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.052 * S, 0.012 * S, 2, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`cart_handle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matDark);
    cap.position.set(sgn * L.rearW * 0.50, L.handleY, L.handleZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const matHandleDecal = makeCanvasDecal('mat_cart_handle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLEASE BUCKLE CHILD', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 48, roughness: 0.38, metalness: 0.02, transparent: false });
  mountSurfaceDecal('cart_handle_label', handleBar, matHandleDecal, [L.rearW * 0.54, 0.024 * S], {
    face: '+y', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Right-side (-X) Coin-Lock Housing & Chain
  const coinLock = markNamedPart(makeMesh('cart_coin_lock', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.054 * S, 0.058 * S, 0.010 * S, 2, L.smoothVal)), matDark));
  coinLock.position.set(-L.rearW * 0.34, L.handleY - 0.032 * S, L.handleZ + 0.022 * S);
  const coinSlotLed = makeMesh('cart_coin_led', makeRoundedBox(0.024 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
  coinSlotLed.position.set(-L.rearW * 0.34, L.handleY - 0.026 * S, L.handleZ - 0.008 * S);
  const chainGeo = makeTaperedTube([
    [-L.rearW * 0.36, L.handleY - 0.056 * S, L.handleZ + 0.018 * S],
    [-L.rearW * 0.38, L.handleY - 0.115 * S, L.handleZ + 0.026 * S],
    [-L.rearW * 0.35, L.handleY - 0.155 * S, L.handleZ + 0.020 * S]
  ], 0.0055 * S, 10, 6, { capEnds: true });
  const coinChain = makeMesh('cart_coin_chain', chainGeo, matSteel);
  animGroup.add(coinLock, coinSlotLed, coinChain);
  chainGeo.dispose();

  if (hasScannerDock) {
    // Left-side (+X) Cup Holder & Self-Checkout Scanner Dock
    const cupRingGeo = makeLatheProfile([
      [0.032 * S, 0], [0.044 * S, 0], [0.048 * S, 0.075 * S], [0.040 * S, 0.075 * S],
      [0.038 * S, 0.012 * S], [0, 0.012 * S], [0, 0]
    ], 14);
    const cupHolder = markNamedPart(makeMesh('cart_cup_holder', cupRingGeo, matDark));
    cupHolder.position.set(L.rearW * 0.55, L.handleY - 0.095 * S, L.handleZ + 0.01 * S);
    animGroup.add(cupHolder);
    cupRingGeo.dispose();
    makeStrutBetween('cart_cup_bracket', [L.rearW * 0.50, L.handleY - 0.06 * S, L.handleZ + 0.01 * S], [L.rearW * 0.53, L.handleY - 0.06 * S, L.handleZ + 0.01 * S], 0.009 * S, matDark, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });

    const dockCradle = markNamedPart(makeMesh('cart_scanner_dock', makeRecessedPanel(0.088 * S, 0.105 * S, 0.068 * S, 0.012 * S, 0.042 * S, 0.006 * S, { upAxis: '+y' }), matDark));
    dockCradle.position.set(L.rearW * 0.24, L.handleY - 0.030 * S, L.handleZ + 0.048 * S);
    dockCradle.rotation.x = 0.22;
    const scanGrip = makeMesh('cart_scanner_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.095 * S, 0.036 * S, 0.010 * S, 2, L.smoothVal)), matRubber);
    scanGrip.position.set(L.rearW * 0.24, L.handleY + 0.012 * S, L.handleZ + 0.056 * S);
    scanGrip.rotation.x = 0.22;
    const scanHead = makeMesh('cart_scanner_head', bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.046 * S, 0.086 * S, 0.012 * S, 2, L.smoothVal)), matPrimary);
    scanHead.position.set(L.rearW * 0.24, L.handleY + 0.062 * S, L.handleZ + 0.082 * S);
    scanHead.rotation.x = 0.18;
    const scanLens = makeMesh('cart_scanner_lens', makeRoundedBox(0.046 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    scanLens.position.set(L.rearW * 0.24, L.handleY + 0.064 * S, L.handleZ + 0.124 * S);
    scanLens.rotation.x = 0.18;
    animGroup.add(dockCradle, scanGrip, scanHead, scanLens);
  }

  // ---- 6. Articulated Folding Child-Seat / Produce Flap (lid_pivot at upper-rear rim) ----
  const seatHingeY = L.basketTopRearY - 0.14 * S;
  const seatHingeZ = L.basketRearZ + 0.03 * S;
  const seatW = L.rearW * 0.86;
  const seatD = 0.21 * S;

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, seatHingeY, seatHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const seatFlap = markNamedPart(makeMesh('cart_child_seat_flap', bakeConvexEdgeHighlight(makeRoundedBox(seatW, 0.022 * S, seatD, 0.008 * S, 2, L.smoothVal)), matPrimary));
  seatFlap.position.set(0, 0, seatD * 0.5);
  lidOffset.add(seatFlap);

  const seatBack = makeMesh('cart_child_seat_back', bakeConvexEdgeHighlight(makeRoundedBox(seatW * 0.94, 0.13 * S, 0.018 * S, 0.006 * S, 2, L.smoothVal)), matPrimary);
  seatBack.position.set(0, 0.072 * S, seatD - 0.012 * S);
  seatBack.rotation.x = -0.14;
  lidOffset.add(seatBack);

  const beltStrap = makeMesh('cart_safety_strap', makeRoundedBox(seatW * 0.56, 0.026 * S, 0.010 * S, 0.004 * S, 1, 2.5), matStrap);
  beltStrap.position.set(0, 0.055 * S, seatD - 0.026 * S);
  const beltBuckle = makeMesh('cart_safety_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matDark);
  beltBuckle.position.set(0, 0.055 * S, seatD - 0.030 * S);
  lidOffset.add(beltStrap, beltBuckle);

  makeStrutBetween('cart_seat_hinge_rod', [-L.rearW * 0.47, 0, 0], [L.rearW * 0.47, 0, 0], L.rWire * 1.3, matSteel, { parent: lidOffset, embed: 0.006 * S, radialSeg: 6 });

  // ---- 7. Sockets & Physics Collider ----
  addSocket('interior_socket', animGroup, [0, L.basketBotY + 0.03 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('tabletop_center', lidOffset, [0, 0.018 * S, seatD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.chassisY + 0.035 * S, 0.04 * S], [0, 0, 0], {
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