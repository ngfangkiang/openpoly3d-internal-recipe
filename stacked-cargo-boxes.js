// Asset: stacked_cargo_boxes | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stacked_cargo_boxes',
  name: 'Stacked Cargo Boxes',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['cargo', 'crate', 'boxes', 'pallet', 'industrial', 'warehouse', 'supply', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper hero cargo crate cavity for supply pickups or loot drops',
    top_stack: 'Top surface of closed hero crate lid for stacking small props or beacons',
    slot_1: 'Top of right-side cargo stack for placing a lantern, scanner, or clipboard'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_oak',
      options: ['industrial_oak', 'military_olive', 'port_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    stackTier: {
      type: 'select',
      group: 'structure',
      default: 'three_tier',
      options: ['two_tier', 'three_tier']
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
      label: 'Industrial Oak Pallet',
      values: { colorway: 'industrial_oak', accentColor: '', palletWidth: 1.28, stackTier: 'three_tier', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Military Stack',
      values: { colorway: 'military_olive', accentColor: '', palletWidth: 1.05, stackTier: 'two_tier', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Port Freight',
      values: { colorway: 'port_hazard', accentColor: '', palletWidth: 1.55, stackTier: 'three_tier', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Inspection',
      values: { colorway: 'port_hazard', accentColor: '#00E5FF', palletWidth: 1.35, stackTier: 'three_tier', openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Field Supply Pallet',
      values: { colorway: 'military_olive', accentColor: '#FF9E2C', palletWidth: 1.45, stackTier: 'two_tier', openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'industrial_hazard_barrel',
    'warehouse_hand_truck',
    'metal_supply_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_oak', 'military_olive', 'port_hazard'], 'industrial_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 1.05, 1.55, 1.28);
  const stackTier = pick(options.stackTier, ['two_tier', 'three_tier'], 'three_tier');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, stackTier, openAmount, nightMode, scale: scaleVal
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
    industrial_oak: {
      pallet: '#8C6239',
      primary: '#A87645',
      secondary: '#C49A6C',
      steel: '#3A414A',
      brass: '#D4A24C',
      hazard: '#E59F24',
      canister: '#2F6FD6',
      led: '#FF9E2C'
    },
    military_olive: {
      pallet: '#6F583B',
      primary: '#4E5D42',
      secondary: '#7B7356',
      steel: '#2F353B',
      brass: '#C49A48',
      hazard: '#D88C28',
      canister: '#C93B4B',
      led: '#3FB950'
    },
    port_hazard: {
      pallet: '#7D5A3C',
      primary: '#355B7D',
      secondary: '#B88B58',
      steel: '#343B44',
      brass: '#E0AC44',
      hazard: '#F2B830',
      canister: '#E05A3A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_oak;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const isThreeTier = stackTier === 'three_tier';
  const palletW = palletWidth * S;
  const palletD = 0.96 * S;
  const stringerH = 0.078 * S;
  const deckThick = 0.024 * S;
  const palletH = stringerH + deckThick;
  const tier1Y = palletH - 0.006 * S;

  const c1W = palletW * 0.52;
  const c1H = 0.44 * S;
  const c1D = palletD * 0.78;
  const c1X = -palletW * 0.19;
  const c1Z = -0.02 * S;

  const c2W = palletW * 0.34;
  const c2H = 0.35 * S;
  const c2D = palletD * 0.56;
  const c2X = c1X + c1W * 0.5 + 0.022 * S + c2W * 0.5 + 0.026 * S;
  const c2Z = 0.07 * S;

  const tier2Y = tier1Y + c1H - 0.008 * S;
  const hW = c1W * 0.84;
  const hBaseH = 0.27 * S;
  const hLidH = 0.064 * S;
  const hD = c1D * 0.82;
  const hX = c1X + 0.015 * S;
  const hZ = c1Z + 0.015 * S;
  const lidHingeY = tier2Y + hBaseH;
  const lidHingeZ = hZ - hD * 0.5;

  const c3W = c2W * 0.88;
  const c3H = 0.26 * S;
  const c3D = c2D * 0.86;
  const tier3Y = tier1Y + c2H - 0.008 * S;

  const c4W = c3W * 0.74;
  const c4H = 0.14 * S;
  const c4D = c3D * 0.74;
  const tier4Y = tier3Y + c3H - 0.006 * S;

  const L = strictLayout({
    S, isThreeTier, palletW, palletD, stringerH, deckThick, palletH, tier1Y,
    c1W, c1H, c1D, c1X, c1Z,
    c2W, c2H, c2D, c2X, c2Z,
    tier2Y, hW, hBaseH, hLidH, hD, hX, hZ, lidHingeY, lidHingeZ,
    c3W, c3H, c3D, tier3Y,
    c4W, c4H, c4D, tier4Y
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matPrimary = makeMat('mat_crate_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSecondary = makeMat('mat_crate_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_hazard_accent', 'cloth_accent', {
    color: pal.hazard, roughness: 0.44, metalness: 0.06
  });
  const matCanister = makeMat('mat_supply_canister', 'metal_hardware', {
    color: pal.canister, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82
  });
  const matFoam = makeMat('mat_interior_foam', 'stone_mineral', {
    color: '#2E333B', roughness: 0.90, metalness: 0.0
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_oak;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_crate_primary) matByName.mat_crate_primary.color.set(p.primary);
    if (matByName.mat_crate_secondary) matByName.mat_crate_secondary.color.set(p.secondary);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(p.hazard);
    if (matByName.mat_supply_canister) matByName.mat_supply_canister.color.set(p.canister);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(gHex);
      setDayEmissive(matByName.mat_status_led, gHex, 0.22);
      setNightEmissive(matByName.mat_status_led, gHex, 1.45);
    }
  });

  // 1. Euro-Pallet Base
  const stringerGeo = makeRoundedBox(0.078 * S, L.stringerH, L.palletD - 0.04 * S, 0.008 * S, { segments: 1, smoothness: smooth });
  for (const [si, sx] of [[-1, -L.palletW * 0.43], [0, 0], [1, L.palletW * 0.43]]) {
    const tag = si < 0 ? 'r' : si > 0 ? 'l' : 'c';
    const st = makeMesh(`pallet_stringer_${tag}`, stringerGeo, matPallet);
    st.position.set(sx, L.stringerH * 0.5, 0);
    animGroup.add(st);
  }
  stringerGeo.dispose();

  const crossBoardGeo = makeRoundedBox(L.palletW - 0.06 * S, 0.018 * S, 0.095 * S, 0.005 * S, { segments: 1, smoothness: smooth });
  for (const [ci, cz] of [[1, -L.palletD * 0.34], [2, L.palletD * 0.34]]) {
    const cb = makeMesh(`pallet_crossboard_${ci}`, crossBoardGeo, matPallet);
    cb.position.set(0, 0.009 * S, cz);
    animGroup.add(cb);
  }
  crossBoardGeo.dispose();

  const slatGeo = makeRoundedBox(L.palletW, L.deckThick, 0.135 * S, 0.006 * S, { segments: 1, smoothness: smooth });
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const sz = -L.palletD * 0.42 + t * (L.palletD * 0.84);
    const slat = makeMesh(`pallet_deck_slat_${i + 1}`, slatGeo, matPallet);
    slat.position.set(0, L.stringerH + L.deckThick * 0.5 - 0.004 * S, sz);
    if (i === 2) markNamedPart(slat);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const palletCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deckThick + 0.016 * S, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pc = makeMesh(`pallet_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, palletCornerGeo, matHazard);
      pc.position.set(sx * (L.palletW * 0.5 - 0.024 * S), L.stringerH + L.deckThick * 0.5, sz * (L.palletD * 0.5 - 0.024 * S));
      animGroup.add(pc);
    }
  }
  palletCornerGeo.dispose();

  // 2. Tier 1 — Crate A (Large Framed Cargo Crate)
  const c1BodyGeo = makeRoundedBox(L.c1W, L.c1H, L.c1D, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.985 });
  const c1Body = markNamedPart(makeMesh('crate_a_body', c1BodyGeo, matPrimary));
  c1Body.position.set(L.c1X, L.tier1Y + L.c1H * 0.5, L.c1Z);
  animGroup.add(c1Body);
  c1BodyGeo.dispose();

  const c1CornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.c1H + 0.008 * S, 0.044 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`crate_a_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, c1CornerGeo, matSteel);
      post.position.set(L.c1X + sx * (L.c1W * 0.5 - 0.012 * S), L.tier1Y + L.c1H * 0.5, L.c1Z + sz * (L.c1D * 0.5 - 0.012 * S));
      animGroup.add(post);
    }
  }
  c1CornerGeo.dispose();

  const c1RailXGeo = makeRoundedBox(L.c1W - 0.05 * S, 0.042 * S, 0.022 * S, 0.005 * S, { segments: 1, smoothness: smooth });
  for (const sz of [-1, 1]) {
    for (const [ryi, ry] of [[1, L.tier1Y + 0.036 * S], [2, L.tier1Y + L.c1H - 0.036 * S]]) {
      const rail = makeMesh(`crate_a_rail_${sz > 0 ? 'f' : 'b'}_${ryi}`, c1RailXGeo, matPallet);
      rail.position.set(L.c1X, ry, L.c1Z + sz * (L.c1D * 0.5 + 0.004 * S));
      animGroup.add(rail);
    }
  }
  c1RailXGeo.dispose();

  const c1RailZGeo = makeRoundedBox(0.022 * S, 0.042 * S, L.c1D - 0.05 * S, 0.005 * S, { segments: 1, smoothness: smooth });
  for (const sx of [-1, 1]) {
    for (const [ryi, ry] of [[1, L.tier1Y + 0.036 * S], [2, L.tier1Y + L.c1H - 0.036 * S]]) {
      const rail = makeMesh(`crate_a_side_rail_${sx > 0 ? 'l' : 'r'}_${ryi}`, c1RailZGeo, matPallet);
      rail.position.set(L.c1X + sx * (L.c1W * 0.5 + 0.004 * S), ry, L.c1Z);
      animGroup.add(rail);
    }
  }
  c1RailZGeo.dispose();

  // Diagonal timber braces on front (+Z) and back (-Z) faces
  for (const sz of [-1, 1]) {
    const fz = L.c1Z + sz * (L.c1D * 0.5 + 0.006 * S);
    const pA = [L.c1X - L.c1W * 0.40, L.tier1Y + 0.052 * S, fz];
    const pB = [L.c1X + L.c1W * 0.40, L.tier1Y + L.c1H - 0.052 * S, fz];
    makeStrutBetween(`crate_a_brace_${sz > 0 ? 'f' : 'b'}`, pA, pB, 0.015 * S, matPallet, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
  }

  // Steel tension straps wrapping Crate A
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.c1H + 0.014 * S, L.c1D + 0.024 * S, 0.004 * S, { segments: 1, smoothness: 3.0 }));
  for (const [bi, bx] of [[1, -L.c1W * 0.27], [2, L.c1W * 0.27]]) {
    const strap = makeMesh(`crate_a_strap_${bi}`, strapGeo, matSteel);
    strap.position.set(L.c1X + bx, L.tier1Y + L.c1H * 0.5, L.c1Z);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // Decals for Crate A (front + back)
  const matFrontStencil = makeCanvasDecal('mat_cargo_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 36, w - 20, h - 68);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO-04', 28, h * 0.44, w * 0.62);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillText('SECTOR B // 450 KG', 28, h * 0.72, w * 0.62);
    // Barcode block
    ctx2d.fillStyle = '#F4F7FA';
    const bars = [4, 2, 6, 2, 3, 5, 2, 4, 6, 2, 3, 4];
    let bx = w - 118;
    for (const bw of bars) {
      ctx2d.fillRect(bx, h * 0.28, bw * 1.4, h * 0.44);
      bx += bw * 1.4 + 3.2;
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('crate_a_front_stencil', c1Body, matFrontStencil, [L.c1W * 0.50, L.c1H * 0.38], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.014 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_cargo_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX STACK: 3 TIERS', w * 0.5, h * 0.72, w - 48);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06 });

  mountSurfaceDecal('crate_a_back_stencil', c1Body, matBackStencil, [L.c1W * 0.46, L.c1H * 0.34], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.014 * S,
    parent: animGroup
  });

  // 3. Tier 1 — Crate B (Medium Ribbed Utility Crate on Right)
  const c2Group = makeOffsetGroup(animGroup, 'crate_b_cluster', { rot: [0, 0.035, 0], pos: [L.c2X, L.tier1Y, L.c2Z] });
  const c2BodyGeo = makeRoundedBox(L.c2W, L.c2H, L.c2D, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.97 });
  const c2Body = markNamedPart(makeMesh('crate_b_body', c2BodyGeo, matSecondary));
  c2Body.position.set(0, L.c2H * 0.5, 0);
  c2Group.add(c2Body);
  c2BodyGeo.dispose();

  const c2RibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.c2W + 0.020 * S, 0.032 * S, L.c2D + 0.020 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  for (const [ri, ry] of [[1, L.c2H * 0.24], [2, L.c2H * 0.76]]) {
    const rib = makeMesh(`crate_b_rib_${ri}`, c2RibGeo, matSteel);
    rib.position.set(0, ry, 0);
    c2Group.add(rib);
  }
  c2RibGeo.dispose();

  const c2HandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.12 * S, 0.007 * S, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    const hdl = makeMesh(`crate_b_handle_${sx > 0 ? 'l' : 'r'}`, c2HandleGeo, matBrass);
    hdl.position.set(sx * (L.c2W * 0.5 + 0.008 * S), L.c2H * 0.52, 0);
    c2Group.add(hdl);
  }
  c2HandleGeo.dispose();

  // RFID Status Beacon on front-right of Crate B
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.032 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const beaconBase = markNamedPart(makeMesh('rfid_beacon_housing', beaconBaseGeo, matSteel));
  beaconBase.position.set(0, L.c2H * 0.50, L.c2D * 0.5 + 0.010 * S);
  c2Group.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const beaconLens = makeMesh('rfid_beacon_led', beaconLensGeo, matLed, false);
  beaconLens.position.set(0, L.c2H * 0.50, L.c2D * 0.5 + 0.026 * S);
  c2Group.add(beaconLens);
  beaconLensGeo.dispose();

  // 4. Tier 2 — Hero Openable Supply Crate (Seated on Crate A)
  const hBaseGeo = makeRecessedPanel(L.hW, L.hBaseH, L.hD, 0.038 * S, L.hBaseH * 0.74, 0.012 * S, { upAxis: '+y' });
  const hBase = markNamedPart(makeMesh('hero_crate_base', hBaseGeo, matPrimary));
  hBase.position.set(L.hX, L.tier2Y + L.hBaseH * 0.5, L.hZ);
  animGroup.add(hBase);
  hBaseGeo.dispose();

  const hCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.hBaseH + 0.006 * S, 0.042 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const hc = makeMesh(`hero_crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hCornerGeo, matSteel);
      hc.position.set(L.hX + sx * (L.hW * 0.5 - 0.010 * S), L.tier2Y + L.hBaseH * 0.5, L.hZ + sz * (L.hD * 0.5 - 0.010 * S));
      animGroup.add(hc);

      const rv = makeMesh(`hero_crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(L.hX + sx * (L.hW * 0.5 - 0.010 * S), L.tier2Y + L.hBaseH * 0.80, L.hZ + sz * (L.hD * 0.5 + 0.010 * S));
      animGroup.add(rv);
    }
  }
  hCornerGeo.dispose();
  rivetGeo.dispose();

  // Front Lock Plate + Indicator LED
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.042 * S], [0.056 * S, 0.042 * S], [0.044 * S, -0.048 * S], [0, -0.068 * S], [-0.044 * S, -0.048 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('hero_crate_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.hX, L.lidHingeY - 0.036 * S, L.hZ + L.hD * 0.5 + 0.006 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const lockLed = makeMesh('hero_crate_lock_led', lockLedGeo, matLed, false);
  lockLed.position.set(L.hX, L.lidHingeY - 0.036 * S, L.hZ + L.hD * 0.5 + 0.020 * S);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  // Interior Foam Tray + 3 Pressurized Supply Canisters (Visible when opened)
  const foamGeo = makeRoundedBox(L.hW - 0.095 * S, 0.045 * S, L.hD - 0.095 * S, 0.006 * S, { segments: 1, smoothness: 2.5 });
  const foamTray = makeMesh('hero_interior_foam', foamGeo, matFoam);
  foamTray.position.set(L.hX, L.tier2Y + 0.088 * S, L.hZ);
  animGroup.add(foamTray);
  foamGeo.dispose();

  const rCanister = 0.046 * S;
  const canH = 0.135 * S;
  const canGeo = makeLatheProfile([
    [0, 0],
    [rCanister * 0.85, 0],
    [rCanister, 0.015 * S],
    [rCanister, canH - 0.025 * S],
    [rCanister * 0.72, canH - 0.008 * S],
    [rCanister * 0.55, canH],
    [0, canH]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0],
    [rCanister * 0.60, 0],
    [rCanister * 0.60, 0.022 * S],
    [rCanister * 0.42, 0.028 * S],
    [0, 0.028 * S]
  ], 10);

  for (const [ci, cx] of [[1, -0.115 * S], [2, 0], [3, 0.115 * S]]) {
    const can = makeMesh(`supply_canister_${ci}`, canGeo, matCanister);
    can.position.set(L.hX + cx, L.tier2Y + 0.104 * S, L.hZ);
    animGroup.add(can);

    const cap = makeMesh(`supply_canister_cap_${ci}`, capGeo, matBrass);
    cap.position.set(L.hX + cx, L.tier2Y + 0.104 * S + canH - 0.004 * S, L.hZ);
    animGroup.add(cap);
  }
  canGeo.dispose();
  capGeo.dispose();

  // Hinged Lid Pivot (Zeroed Rest Pose; preview openAmount sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRoundedBox(L.hW + 0.018 * S, L.hLidH, L.hD + 0.018 * S, 0.012 * S, { segments: 2, smoothness: smooth });
  const lidMesh = markNamedPart(makeMesh('hero_crate_lid', lidGeo, matPrimary));
  lidMesh.position.set(0, L.hLidH * 0.5, L.hD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, L.hD + 0.024 * S, 0.005 * S, { segments: 1, smoothness: 2.8 }));
  const rHinge = 0.014 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.068 * S, 8);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [ri, rx] of [[1, -L.hW * 0.30], [2, L.hW * 0.30]]) {
    const rib = makeMesh(`hero_lid_rib_${ri}`, lidRibGeo, matSteel);
    rib.position.set(rx, L.hLidH + 0.006 * S, L.hD * 0.5);
    lidOffset.add(rib);

    const hinge = makeMesh(`hero_lid_hinge_${ri}`, hingeGeo, matBrass);
    hinge.position.set(rx, 0, -0.004 * S);
    lidOffset.add(hinge);
  }
  lidRibGeo.dispose();
  hingeGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.020 * S, 0.006 * S, { segments: 1, smoothness: 2.8 }));
  const hasp = makeMesh('hero_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.008 * S, L.hD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY KIT', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('INSPECT BEFORE TRANSIT', w * 0.5, h * 0.72, w - 44);
  }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

  mountSurfaceDecal('hero_lid_top_stencil', lidMesh, matTopStencil, [L.hW * 0.44, L.hD * 0.40], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Tier 3 — Conditional Offset Parcels on Crate B (Zero interference with lid_pivot arc)
  if (L.isThreeTier) {
    const c3Group = makeOffsetGroup(animGroup, 'tier3_parcel_group', { rot: [0, -0.08, 0], pos: [L.c2X, L.tier3Y, L.c2Z] });
    const c3BodyGeo = makeRoundedBox(L.c3W, L.c3H, L.c3D, 0.014 * S, { segments: 2, smoothness: smooth, taper: 0.98 });
    const c3Body = markNamedPart(makeMesh('parcel_c_body', c3BodyGeo, matPrimary));
    c3Body.position.set(0, L.c3H * 0.5, 0);
    c3Group.add(c3Body);
    c3BodyGeo.dispose();

    const c3CornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.c3H + 0.006 * S, 0.036 * S, 0.007 * S, { segments: 1, smoothness: 2.8 }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cg = makeMesh(`parcel_c_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, c3CornerGeo, matHazard);
        cg.position.set(sx * (L.c3W * 0.5 - 0.008 * S), L.c3H * 0.5, sz * (L.c3D * 0.5 - 0.008 * S));
        c3Group.add(cg);
      }
    }
    c3CornerGeo.dispose();

    const c3StrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.c3H + 0.012 * S, L.c3D + 0.016 * S, 0.004 * S, { segments: 1, smoothness: 3.0 }));
    for (const [si, sx] of [[1, -L.c3W * 0.24], [2, L.c3W * 0.24]]) {
      const st = makeMesh(`parcel_c_strap_${si}`, c3StrapGeo, matSteel);
      st.position.set(sx, L.c3H * 0.5, 0);
      c3Group.add(st);
    }
    c3StrapGeo.dispose();

    // Top Express Box D seated on Parcel C
    const c4Group = makeOffsetGroup(animGroup, 'tier4_express_box', { rot: [0, 0.11, 0], pos: [L.c2X, L.tier4Y, L.c2Z] });
    const c4BodyGeo = makeRoundedBox(L.c4W, L.c4H, L.c4D, 0.010 * S, { segments: 1, smoothness: smooth });
    const c4Body = markNamedPart(makeMesh('express_box_d_body', c4BodyGeo, matSecondary));
    c4Body.position.set(0, L.c4H * 0.5, 0);
    c4Group.add(c4Body);
    c4BodyGeo.dispose();

    const tapeXGeo = makeRoundedBox(L.c4W + 0.008 * S, L.c4H + 0.008 * S, 0.028 * S, 0.003 * S, { segments: 1, smoothness: 3.0 });
    const tapeZGeo = makeRoundedBox(0.028 * S, L.c4H + 0.010 * S, L.c4D + 0.008 * S, 0.003 * S, { segments: 1, smoothness: 3.0 });
    const tapeX = makeMesh('express_box_tape_x', tapeXGeo, matHazard);
    tapeX.position.set(0, L.c4H * 0.5, 0);
    c4Group.add(tapeX);
    const tapeZ = makeMesh('express_box_tape_z', tapeZGeo, matHazard);
    tapeZ.position.set(0, L.c4H * 0.5, 0);
    c4Group.add(tapeZ);
    tapeXGeo.dispose();
    tapeZGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.hX, L.tier2Y + L.hBaseH * 0.55, L.hZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hLidH + 0.014 * S, L.hD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const slot1Y = L.isThreeTier ? (L.tier4Y + L.c4H) : (L.tier1Y + L.c2H);
  addSocket('slot_1', animGroup, [L.c2X, slot1Y, L.c2Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stacked_cargo_boxes',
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