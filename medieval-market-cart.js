// Asset: medieval_market_cart | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi two-wheeled merchant cart with spoked carriage wheels, striped flared awning,
// tilted produce crates (apples, pumpkins, artisan bread), rear push-handles, and warm hanging lantern.

export const meta = {
  id: 'medieval_market_cart',
  name: 'Medieval Market Cart',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'merchant_stall', 'night_lantern', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['market', 'cart', 'medieval', 'merchant', 'stall', 'village', 'produce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Customer-facing front counter edge on +Z',
    roof_mount: 'Top center of the awning ridge or cart rim for flags or signage',
    cargo_slot_1: 'Left cargo deck anchor for extra crates, baskets, or loot pickups',
    cargo_slot_2: 'Right cargo deck anchor for extra crates, baskets, or loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harvest_red',
      options: ['harvest_red', 'cobalt_bazaar', 'meadow_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.40,
      max: 2.08,
      step: 0.08
    },
    hasAwningCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProduceCargo: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Red Market Cart',
      values: { colorway: 'harvest_red', accentColor: '', cartWidth: 1.72, hasAwningCanopy: true, hasProduceCargo: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pushcart',
      values: { colorway: 'meadow_green', accentColor: '', cartWidth: 1.40, hasAwningCanopy: false, hasProduceCargo: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cobalt Bazaar Cart',
      values: { colorway: 'cobalt_bazaar', accentColor: '', cartWidth: 2.04, hasAwningCanopy: true, hasProduceCargo: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Stall',
      values: { colorway: 'harvest_red', accentColor: '#FF9E2C', cartWidth: 1.72, hasAwningCanopy: true, hasProduceCargo: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Top Harvest Cart',
      values: { colorway: 'meadow_green', accentColor: '#FFB830', cartWidth: 1.88, hasAwningCanopy: false, hasProduceCargo: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'medieval_market_stall',
    'wooden_produce_crate',
    'iron_street_lantern',
    'merchant_coin_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
    addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harvest_red', 'cobalt_bazaar', 'meadow_green'], 'harvest_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.40, 2.08, 1.72);
  const hasAwningCanopy = options.hasAwningCanopy !== undefined ? Boolean(options.hasAwningCanopy) : true;
  const hasProduceCargo = options.hasProduceCargo !== undefined ? Boolean(options.hasProduceCargo) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasAwningCanopy, hasProduceCargo, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    harvest_red:   { wood: '#9C6B3F', darkWood: '#664122', crate: '#B88A56', awningA: '#C93B4B', awningB: '#F6EEDB', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    cobalt_bazaar: { wood: '#8E623C', darkWood: '#59381E', crate: '#B28452', awningA: '#2F6FD6', awningB: '#F4EFE2', brass: '#E0B24C', iron: '#363E4A', glow: '#FFAE38' },
    meadow_green:  { wood: '#996C42', darkWood: '#5E3D22', crate: '#BA8F5C', awningA: '#3B8C5A', awningB: '#F5EFE0', brass: '#CFA048', iron: '#3C434B', glow: '#FFB840' }
  };
  const pal = PALETTES[colorway] || PALETTES.harvest_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.42 * S;
  const wheelW = 0.11 * S;
  const bedW = cartWidth * S;
  const bedD = 1.06 * S;
  const deckThick = 0.068 * S;
  const axleY = rWheel;
  const wheelZ = 0.08 * S;
  const wheelX = bedW * 0.5 + 0.10 * S;
  const deckY = rWheel + 0.14 * S;
  const wallH = 0.32 * S;
  const frontWallH = 0.22 * S;
  const bedTopY = deckY + wallH;
  const eaveY = deckY + 1.38 * S;
  const awningW = bedW + 0.34 * S;
  const awningD = bedD + 0.44 * S;
  const awningPitchH = 0.40 * S;
  const awningSag = 0.055 * S;
  const postW = 0.078 * S;
  const postX = bedW * 0.5 - 0.055 * S;
  const postZ = bedD * 0.5 - 0.055 * S;

  const L = strictLayout({
    S, rWheel, wheelW, bedW, bedD, deckThick, axleY, wheelZ, wheelX,
    deckY, wallH, frontWallH, bedTopY, eaveY, awningW, awningD, awningPitchH, awningSag,
    postW, postX, postZ, hasAwningCanopy, hasProduceCargo
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matCrateWood = makeMat('mat_cart_crate_wood', 'wood_natural', { color: pal.crate, roughness: 0.72, metalness: 0.02 });
  const matAwningA = makeMat('mat_cart_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matAwningB = makeMat('mat_cart_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, aoAxis: 'radial_x' });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
  const matLeather = makeMat('mat_cart_leather', 'cloth_accent', { color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matApple = makeMat('mat_produce_apple', 'primary_surface', { color: '#D63838', roughness: 0.22, metalness: 0.04 });
  const matPumpkin = makeMat('mat_produce_pumpkin', 'primary_surface', { color: '#E87A24', roughness: 0.44, metalness: 0.02 });
  const matLeaf = makeMat('mat_produce_leaf', 'primary_surface', { color: '#4A9E42', roughness: 0.52, metalness: 0.02 });
  const matBread = makeMat('mat_produce_bread', 'primary_surface', { color: '#C98A42', roughness: 0.72, metalness: 0.02 });
  const matWicker = makeMat('mat_cart_wicker', 'wood_natural', { color: '#B68A4C', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFEAC0', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harvest_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_crate_wood) matByName.mat_cart_crate_wood.color.set(p.crate);
    if (matByName.mat_cart_awning_a) matByName.mat_cart_awning_a.color.set(p.awningA);
    if (matByName.mat_cart_awning_b) matByName.mat_cart_awning_b.color.set(p.awningB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.85);
    }
  });

  // ---- 1. Undercarriage, Axle & Rear Support Legs ----
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.082 * S, L.bedD * 0.94, 0.014 * S, 2, 2.5));
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.deckY - L.axleY - 0.02 * S, 0.13 * S, 0.016 * S, 2, 2.5));
  const legH = L.deckY - 0.025 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, legH, 0.072 * S, 0.012 * S, 2, 2.5));
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.036 * S, 0.105 * S, 0.010 * S, 1, 2.6));
  const legZ = -L.bedD * 0.40;
  const railX = L.bedW * 0.36;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = makeMesh(`cart_chassis_rail_${tag}`, railGeo, matDarkWood);
    rail.position.set(sgn * railX, L.deckY - L.deckThick - 0.032 * S, 0);
    animGroup.add(rail);

    const bolster = makeMesh(`cart_axle_bolster_${tag}`, bolsterGeo, matIron);
    bolster.position.set(sgn * railX, (L.axleY + L.deckY - 0.05 * S) * 0.5, L.wheelZ);
    animGroup.add(bolster);

    const leg = makeMesh(`cart_rear_leg_${tag}`, legGeo, matDarkWood);
    leg.position.set(sgn * railX, legH * 0.5 + 0.016 * S, legZ);
    animGroup.add(leg);

    const pad = makeMesh(`cart_leg_pad_${tag}`, footPadGeo, matIron);
    pad.position.set(sgn * railX, 0.018 * S, legZ);
    animGroup.add(pad);

    makeStrutBetween(
      `cart_leg_brace_${tag}`,
      [sgn * railX, legH * 0.42, legZ],
      [sgn * railX, L.deckY - L.deckThick - 0.02 * S, legZ + 0.24 * S],
      0.022 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
    );

    // Curved rear push-handles extending toward -Z
    const handlePts = [
      [sgn * railX, L.deckY - L.deckThick - 0.02 * S, -L.bedD * 0.42],
      [sgn * (railX + 0.015 * S), L.deckY - 0.01 * S, -L.bedD * 0.5 - 0.18 * S],
      [sgn * (railX + 0.03 * S), L.deckY + 0.11 * S, -L.bedD * 0.5 - 0.42 * S],
      [sgn * (railX + 0.035 * S), L.deckY + 0.15 * S, -L.bedD * 0.5 - 0.58 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.034 * S, 0.031 * S, 0.028 * S, 0.026 * S], 14, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`cart_push_handle_${tag}`, handleGeo, matWood));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [sgn * (railX + 0.028 * S), L.deckY + 0.105 * S, -L.bedD * 0.5 - 0.40 * S],
      [sgn * (railX + 0.035 * S), L.deckY + 0.152 * S, -L.bedD * 0.5 - 0.585 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.033 * S, 0.032 * S], 6, 10, { capEnds: true });
    animGroup.add(makeMesh(`cart_handle_grip_${tag}`, gripGeo, matLeather));
    gripGeo.dispose();
  }
  railGeo.dispose(); bolsterGeo.dispose(); legGeo.dispose(); footPadGeo.dispose();

  // Solid iron axle bridging left & right wheel hubs
  markNamedPart(makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX, L.axleY, L.wheelZ],
    [L.wheelX, L.axleY, L.wheelZ],
    0.032 * S, matIron, { parent: animGroup, embed: 0.035 * S }
  ));

  // ---- 2. Articulated Spoked Carriage Wheels (wheel_l_pivot / wheel_r_pivot) ----
  const rRimWood = L.rWheel - 0.038 * S;
  const rRimIron = L.rWheel - 0.012 * S;
  const woodRimGeo = new THREE.TorusGeometry(rRimWood, 0.032 * S, 10, 24);
  woodRimGeo.rotateY(Math.PI * 0.5);
  const ironRimGeo = new THREE.TorusGeometry(rRimIron, 0.012 * S, 8, 24);
  ironRimGeo.rotateY(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.068 * S],
    [0.056 * S, -0.066 * S],
    [0.072 * S, -0.042 * S],
    [0.076 * S, 0],
    [0.072 * S, 0.042 * S],
    [0.056 * S, 0.066 * S],
    [0, 0.068 * S]
  ], 16);
  hubGeo.rotateZ(-Math.PI * 0.5);
  const hubCapGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0.002 * S],
    [0.042 * S, 0.022 * S],
    [0.024 * S, 0.034 * S],
    [0, 0.036 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.axleY, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    wPivot.add(makeMesh(`wheel_rim_wood_${tag}`, woodRimGeo, matWheelWood));
    wPivot.add(makeMesh(`wheel_rim_iron_${tag}`, ironRimGeo, matWheelIron));
    wPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matWheelWood));

    const cap = makeMesh(`wheel_hubcap_${tag}`, hubCapGeo, matBrass);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * 0.062 * S, 0, 0);
    wPivot.add(cap);

    const spokeCount = 8;
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2;
      const py = Math.cos(ang) * (rRimWood - 0.005 * S);
      const pz = Math.sin(ang) * (rRimWood - 0.005 * S);
      makeStrutBetween(`wheel_spoke_${tag}_${k}`, [0, 0, 0], [0, py, pz], [0.021 * S, 0.017 * S], matWheelWood, {
        parent: wPivot, embed: 0.018 * S, radialSeg: 8
      });
    }
  }
  woodRimGeo.dispose(); ironRimGeo.dispose(); hubGeo.dispose(); hubCapGeo.dispose();

  // ---- 3. Cart Deck, Slatted Walls, Corner Hardware & Front Fascia ----
  const deckMesh = markNamedPart(makeMesh(
    'cart_deck_floor',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckThick, L.bedD, 0.018 * S, 2, 2.45)),
    matWood
  ));
  deckMesh.position.set(0, L.deckY - L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);

  const wallT = 0.048 * S;
  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallT, L.wallH, L.bedD - 0.02 * S, 0.012 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const sw = makeMesh(`cart_side_wall_${sgn > 0 ? 'l' : 'r'}`, sideWallGeo, matWood);
    sw.position.set(sgn * (L.bedW * 0.5 - wallT * 0.5), L.deckY + L.wallH * 0.5 - 0.006 * S, 0);
    animGroup.add(sw);
  }
  sideWallGeo.dispose();

  const rearWall = markNamedPart(makeMesh(
    'cart_rear_backboard',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.016 * S, L.wallH + 0.04 * S, wallT, 0.012 * S, 2, 2.5)),
    matWood
  ));
  rearWall.position.set(0, L.deckY + (L.wallH + 0.04 * S) * 0.5 - 0.006 * S, -(L.bedD * 0.5 - wallT * 0.5));
  animGroup.add(rearWall);

  // Rear diagonal cross-bracing for back_34 visual richness
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cart_rear_xbrace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.bedW * 0.34), L.deckY + 0.04 * S, -L.bedD * 0.5 - 0.006 * S],
      [0, L.deckY + L.wallH - 0.02 * S, -L.bedD * 0.5 - 0.006 * S],
      0.018 * S, matDarkWood, { parent: animGroup, embed: 0.015 * S }
    );
  }

  const frontWall = markNamedPart(makeMesh(
    'cart_front_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.016 * S, L.frontWallH, wallT, 0.012 * S, 2, 2.5)),
    matWood
  ));
  frontWall.position.set(0, L.deckY + L.frontWallH * 0.5 - 0.006 * S, L.bedD * 0.5 - wallT * 0.5);
  animGroup.add(frontWall);

  // Corner iron brackets & chunky 1.5x brass rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.frontWallH + 0.02 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`cart_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      br.position.set(sx * (L.bedW * 0.5 - 0.016 * S), L.deckY + L.frontWallH * 0.5, sz * (L.bedD * 0.5 - 0.016 * S));
      animGroup.add(br);

      const rv = makeMesh(`cart_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.deckY + L.frontWallH * 0.72, sz * (L.bedD * 0.5 + 0.014 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // Front fascia medallion plaque + 512px medieval heraldry decal
  const plaqueMesh = markNamedPart(makeMesh(
    'cart_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.026 * S, 0.008 * S, 1, 2.6)),
    matDarkWood
  ));
  plaqueMesh.position.set(0, L.deckY + L.frontWallH * 0.5, L.bedD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);

  const matFasciaDecal = makeCanvasDecal('mat_cart_fascia_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#4E2F18', primaryColor: '#E8B84B', accentColor: pal.awningA
    });
    ctx2d.fillStyle = 'rgba(42, 24, 12, 0.82)';
    ctx2d.fillRect(28, h * 0.34, w - 56, h * 0.32);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(28, h * 0.34, w - 56, h * 0.32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARKET', w * 0.5, h * 0.51, w - 92);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('cart_fascia_banner', plaqueMesh, matFasciaDecal, [0.40 * S, 0.13 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 4. Striped Flared Canopy, Hanging Lantern & Chalkboard Sign (Structure Knob) ----
  if (L.hasAwningCanopy) {
    const postH = L.eaveY - L.deckY + 0.05 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.014 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`cart_canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkWood);
        post.position.set(sx * L.postX, L.deckY + postH * 0.5 - 0.02 * S, sz * L.postZ);
        animGroup.add(post);

        // Diagonal corner knee braces along X
        makeStrutBetween(
          `cart_eave_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * L.postX, L.eaveY - 0.24 * S, sz * L.postZ],
          [sx * (L.postX - 0.22 * S), L.eaveY - 0.02 * S, sz * L.postZ],
          0.020 * S, matDarkWood, { parent: animGroup, embed: 0.018 * S }
        );
      }
    }
    postGeo.dispose();

    // Top perimeter eave frame beams
    const fbBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.6));
    const lrBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, L.bedD - 0.04 * S, 0.012 * S, 1, 2.6));
    for (const sz of [-1, 1]) {
      const fb = makeMesh(`cart_eave_beam_${sz > 0 ? 'f' : 'b'}`, fbBeamGeo, matWood);
      fb.position.set(0, L.eaveY - 0.02 * S, sz * L.postZ);
      animGroup.add(fb);
    }
    for (const sx of [-1, 1]) {
      const lr = makeMesh(`cart_eave_side_${sx > 0 ? 'l' : 'r'}`, lrBeamGeo, matWood);
      lr.position.set(sx * L.postX, L.eaveY - 0.024 * S, 0);
      animGroup.add(lr);
    }
    fbBeamGeo.dispose(); lrBeamGeo.dispose();

    // Cream flared awning base + proud alternating colored cloth stripes
    const roofBaseMesh = markNamedPart(makeMesh(
      'cart_awning_canopy',
      makeFlaredRoof(L.awningW, L.awningPitchH, L.awningD, 0.060 * S, L.awningSag, { ridgeAxis: 'x' }),
      matAwningB
    ));
    roofBaseMesh.position.set(0, L.eaveY - 0.01 * S, 0);
    animGroup.add(roofBaseMesh);

    const stripeCount = 5;
    const stripeW = (L.awningW / (stripeCount * 2 - 1)) * 0.96;
    const stripeGeo = makeFlaredRoof(stripeW, L.awningPitchH, L.awningD + 0.016 * S, 0.066 * S, L.awningSag, { ridgeAxis: 'x' });
    for (let i = 0; i < stripeCount; i++) {
      const u = (i / (stripeCount - 1)) - 0.5;
      const sx = u * (L.awningW - stripeW * 1.04);
      const stripe = makeMesh(`cart_awning_stripe_${i + 1}`, stripeGeo, matAwningA);
      stripe.position.set(sx, L.eaveY - 0.002 * S, 0);
      animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Ridge pole + turned brass finials
    const ridgePole = makeMesh(
      'cart_awning_ridge',
      bakeConvexEdgeHighlight(makeRoundedBox(L.awningW + 0.08 * S, 0.072 * S, 0.076 * S, 0.018 * S, 2, 2.4)),
      matDarkWood
    );
    ridgePole.position.set(0, L.eaveY + L.awningPitchH + 0.025 * S, 0);
    animGroup.add(ridgePole);

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.004 * S],
      [0.048 * S, 0.028 * S],
      [0.028 * S, 0.056 * S],
      [0.014 * S, 0.078 * S],
      [0, 0.086 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
      const fin = makeMesh(`cart_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      fin.position.set(sgn * (L.awningW * 0.5 + 0.036 * S), L.eaveY + L.awningPitchH + 0.025 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    // Scalloped fabric valances along front (+Z) and rear (-Z) eaves
    const tabCount = 9;
    const tabW = (L.awningW - 0.06 * S) / tabCount;
    const tabGeo = makeRoundedBox(tabW * 0.90, 0.13 * S, 0.030 * S, 0.014 * S, 2, 2.0);
    for (const sz of [-1, 1]) {
      for (let t = 0; t < tabCount; t++) {
        const tx = ((t + 0.5) / tabCount - 0.5) * (L.awningW - 0.06 * S);
        const tabMat = t % 2 === 0 ? matAwningA : matAwningB;
        const tab = makeMesh(`cart_valance_${sz > 0 ? 'f' : 'b'}_${t + 1}`, tabGeo, tabMat);
        tab.position.set(tx, L.eaveY - 0.055 * S, sz * (L.awningD * 0.5 - 0.012 * S));
        tab.rotation.x = -sz * 0.12;
        animGroup.add(tab);
      }
    }
    tabGeo.dispose();

    // Hero Asymmetric Accent 1: Hanging Brass Lantern on Front-Left Post (+X, +Z)
    const hookX = L.postX + 0.16 * S;
    const hookY = L.eaveY - 0.16 * S;
    const hookZ = L.postZ + 0.18 * S;
    const bracketPts = [
      [L.postX, hookY - 0.06 * S, L.postZ],
      [L.postX + 0.08 * S, hookY + 0.04 * S, L.postZ + 0.09 * S],
      [hookX, hookY + 0.02 * S, hookZ],
      [hookX, hookY - 0.02 * S, hookZ]
    ];
    const lBracketGeo = makeTaperedTube(bracketPts, 0.015 * S, 10, 8, { capEnds: true });
    animGroup.add(makeMesh('cart_lantern_bracket', lBracketGeo, matIron));
    lBracketGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookX, hookY - 0.015 * S, hookZ], {
      role: 'pendulum_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    makeStrutBetween('lantern_chain_link', [0, 0.01 * S, 0], [0, -0.055 * S, 0], 0.008 * S, matIron, { parent: lanternPivot, embed: 0.008 * S });

    const lCapGeo = makeLatheProfile([
      [0, -0.02 * S],
      [0.088 * S, -0.018 * S],
      [0.072 * S, 0.018 * S],
      [0.028 * S, 0.048 * S],
      [0, 0.055 * S]
    ], 12);
    const lCap = makeMesh('lantern_cap', lCapGeo, matBrass);
    lCap.position.set(0, -0.095 * S, 0);
    lanternPivot.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, -0.034 * S],
      [0.056 * S, -0.026 * S],
      [0.078 * S, 0.008 * S],
      [0, 0.010 * S]
    ], 12);
    const lBase = makeMesh('lantern_base', lBaseGeo, matBrass);
    lBase.position.set(0, -0.255 * S, 0);
    lanternPivot.add(lBase);
    lBaseGeo.dispose();

    const lGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(0.062 * S, 0.054 * S, 0.145 * S, 12), matGlass, false);
    lGlass.position.set(0, -0.180 * S, 0);
    lanternPivot.add(lGlass);

    const lFlame = makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false);
    lFlame.scale.set(0.82, 1.35, 0.82);
    lFlame.position.set(0, -0.182 * S, 0);
    lanternPivot.add(lFlame);

    for (let r = 0; r < 4; r++) {
      const a = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_rib_${r + 1}`,
        [Math.cos(a) * 0.068 * S, -0.105 * S, Math.sin(a) * 0.068 * S],
        [Math.cos(a) * 0.062 * S, -0.250 * S, Math.sin(a) * 0.062 * S],
        0.007 * S, matIron, { parent: lanternPivot, embed: 0.01 * S }
      );
    }

    // Hero Asymmetric Accent 2: Hanging Chalkboard Price Sign on Front-Right Post (-X, +Z)
    const signX = -L.postX - 0.18 * S;
    const signTopY = L.eaveY - 0.16 * S;
    makeStrutBetween(
      'cart_sign_arm',
      [-L.postX, signTopY, L.postZ],
      [signX - 0.14 * S, signTopY, L.postZ],
      0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );
    const signBoard = markNamedPart(makeMesh(
      'cart_price_sign',
      bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.036 * S, 0.010 * S, 1, 2.6)),
      matDarkWood
    ));
    signBoard.position.set(signX, signTopY - 0.20 * S, L.postZ);
    animGroup.add(signBoard);
    for (const dx of [-0.10 * S, 0.10 * S]) {
      makeStrutBetween(
        `cart_sign_chain_${dx > 0 ? 'l' : 'r'}`,
        [signX + dx, signTopY, L.postZ],
        [signX + dx, signTopY - 0.085 * S, L.postZ],
        0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S }
      );
    }
    const matChalkDecal = makeCanvasDecal('mat_cart_price_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252B31';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FRESH', w * 0.5, h * 0.34, w - 36);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('2G / 3G', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('cart_price_chalk_front', signBoard, matChalkDecal, [0.26 * S, 0.19 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // ---- 5. Tilted Produce Crates, Vinyl Apples, Pumpkins, Bread & Rear Basket (Structure Knob) ----
  if (L.hasProduceCargo) {
    const crateSpan = (L.bedW - 0.28 * S) / 3;
    const crateW = Math.min(0.48 * S, crateSpan - 0.04 * S);
    const crateH = 0.20 * S;
    const crateD = 0.58 * S;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.032 * S, crateH * 0.72, 0.010 * S, { upAxis: '+y' });

    // Sloped display wedge under the rear of the crates so tilted crates stay grounded
    const wedge = makeMesh(
      'cart_display_wedge',
      makeRoundedBox(L.bedW - 0.22 * S, 0.08 * S, 0.18 * S, 0.012 * S, 1, 2.5),
      matDarkWood
    );
    wedge.position.set(0, L.deckY + 0.04 * S, -0.18 * S);
    animGroup.add(wedge);

    const crateTiltX = 0.14;
    const crateY = L.deckY + crateH * 0.5 + 0.038 * S;
    const crateZ = 0.03 * S;
    const crateXs = [-crateSpan, 0, crateSpan];

    for (let ci = 0; ci < 3; ci++) {
      const cx = crateXs[ci];
      const crateMesh = markNamedPart(makeMesh(`cart_produce_crate_${ci + 1}`, crateGeo, matCrateWood));
      crateMesh.position.set(cx, crateY, crateZ);
      crateMesh.rotation.set(crateTiltX, (rand() - 0.5) * 0.05, 0);
      animGroup.add(crateMesh);

      if (ci === 0) {
        // Left Crate: Glossy Red Apples Pyramid
        const rApple = 0.052 * S;
        const appleGeo = makeSmoothBlob(rApple, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 11 });
        const leafGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.0);
        const offsets = [
          [-0.08, 0.02, -0.11], [0.04, 0.02, -0.10],
          [-0.07, 0.02, 0.02],  [0.06, 0.02, 0.03],
          [-0.02, 0.02, 0.14],  [0.0, 0.095, -0.02]
        ];
        for (let ai = 0; ai < offsets.length; ai++) {
          const [ox, oy, oz] = offsets[ai];
          const ap = makeMesh(`produce_apple_${ai + 1}`, appleGeo, matApple);
          ap.position.set(ox * S, oy * S, oz * S);
          crateMesh.add(ap);
          if (ai % 2 === 0) {
            const lf = makeMesh(`produce_apple_leaf_${ai + 1}`, leafGeo, matLeaf);
            lf.position.set(ox * S + 0.018 * S, oy * S + rApple * 0.92, oz * S);
            lf.rotation.set(0.2, ai * 0.8, -0.35);
            crateMesh.add(lf);
          }
        }
        appleGeo.dispose(); leafGeo.dispose();
      } else if (ci === 1) {
        // Center Crate: Plump Harvest Pumpkins
        const rPumpkin = 0.088 * S;
        const pumpGeo = makeSmoothBlob(rPumpkin, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 4.0, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.08, seed: 23 });
        const stemGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.032 * S, -0.006 * S], [0.022 * S, 0.048 * S, -0.014 * S]], [0.016 * S, 0.011 * S, 0.007 * S], 6, 6, { capEnds: true });
        for (const [pi, px, py, pz, sc] of [[1, -0.06, 0.03, -0.10, 1.0], [2, 0.06, 0.03, 0.08, 0.94], [3, -0.01, 0.11, -0.01, 0.84]]) {
          const pm = makeMesh(`produce_pumpkin_${pi}`, pumpGeo, matPumpkin);
          pm.position.set(px * S, py * S, pz * S);
          pm.scale.setScalar(sc);
          crateMesh.add(pm);
          const st = makeMesh(`produce_pumpkin_stem_${pi}`, stemGeo, matLeaf);
          st.position.set(px * S, py * S + rPumpkin * 0.68 * sc, pz * S);
          crateMesh.add(st);
        }
        pumpGeo.dispose(); stemGeo.dispose();
      } else {
        // Right Crate: Artisan Bread Loaves
        const loafGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.24 * S, 0.036 * S, 2, 2.1);
        for (const [bi, bx, by, bz, ry] of [[1, -0.075, 0.025, -0.06, 0.08], [2, 0.075, 0.025, 0.04, -0.10], [3, 0.0, 0.095, -0.01, 0.22]]) {
          const lf = makeMesh(`produce_bread_${bi}`, loafGeo, matBread);
          lf.position.set(bx * S, by * S, bz * S);
          lf.rotation.y = ry;
          crateMesh.add(lf);
        }
        loafGeo.dispose();
      }
    }
    crateGeo.dispose();

    // Rear Woven Wicker Basket resting on a small shelf between rear push-handles (back_34 detail)
    const rearShelf = makeMesh(
      'cart_rear_basket_shelf',
      makeRoundedBox(0.44 * S, 0.036 * S, 0.28 * S, 0.008 * S, 1, 2.5),
      matDarkWood
    );
    rearShelf.position.set(0, L.deckY - 0.03 * S, -L.bedD * 0.5 - 0.13 * S);
    animGroup.add(rearShelf);

    const basketGeo = makeLatheProfile([
      [0, 0],
      [0.11 * S, 0.004 * S],
      [0.145 * S, 0.11 * S],
      [0.155 * S, 0.22 * S],
      [0.135 * S, 0.23 * S],
      [0.125 * S, 0.21 * S],
      [0, 0.19 * S]
    ], 16);
    const basket = markNamedPart(makeMesh('cart_rear_wicker_basket', basketGeo, matWicker));
    basket.position.set(0, L.deckY - 0.016 * S, -L.bedD * 0.5 - 0.13 * S);
    animGroup.add(basket);
    basketGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.bedD * 0.5 + 0.36 * S], [0, 0, 0], {
    accepts: ['character_npc']
  });
  addSocket('roof_mount', animGroup, [0, L.hasAwningCanopy ? L.eaveY + L.awningPitchH + 0.09 * S : L.bedTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('cargo_slot_1', animGroup, [-L.bedW * 0.28, L.deckY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cargo_slot_2', animGroup, [L.bedW * 0.28, L.deckY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_market_cart_main',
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