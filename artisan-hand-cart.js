// Asset: artisan_hand_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Two-wheeled wooden & forged-steel utility hand cart with spoked wheels,
// sliding under-bed tool drawer, parking brake lever, side lantern & optional cargo load.

export const meta = {
  id: 'artisan_hand_cart',
  name: 'Artisan Utility Hand Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'cargo_carrier', 'customizable_colorway'],
  sceneTags: ['cart', 'hand_cart', 'workshop', 'cargo', 'crafting', 'market', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of slatted cargo bed for crates, sacks, or resource bundles',
    top_stack: 'Upper cargo stack anchor above the bed load',
    slot_1: 'Front cargo bay slot inside the cart bed',
    slot_2: 'Rear cargo bay slot inside the cart bed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'workshop_oak',
      options: ['workshop_oak', 'harbor_blue', 'factory_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.62,
      max: 0.92,
      step: 0.05
    },
    hasCargoLoad: {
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
      label: 'Workshop Oak Cart',
      values: { colorway: 'workshop_oak', accentColor: '', cartWidth: 0.74, hasCargoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cart',
      values: { colorway: 'harbor_blue', accentColor: '', cartWidth: 0.62, hasCargoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Harbor Freight Cart',
      values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', cartWidth: 0.92, hasCargoLoad: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Shift Dock Cart',
      values: { colorway: 'factory_hazard', accentColor: '#FF9E2C', cartWidth: 0.78, hasCargoLoad: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Flatbed',
      values: { colorway: 'factory_hazard', accentColor: '#C93B4B', cartWidth: 0.86, hasCargoLoad: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'burlap_grain_sack',
    'workshop_tool_rack',
    'brass_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['workshop_oak', 'harbor_blue', 'factory_hazard'], 'workshop_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.62, 0.92, 0.74);
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasCargoLoad, openAmount, nightMode, scale: scaleVal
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
    workshop_oak:   { wood: '#9C6B3F', woodDark: '#6E4726', frame: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', sack: '#C9B28B', accent: '#C93B4B', glow: '#FF9E2C' },
    harbor_blue:    { wood: '#8B6544', woodDark: '#5C4028', frame: '#2E547A', brass: '#D8AD56', rubber: '#262B32', sack: '#D4C3A1', accent: '#E07A38', glow: '#FFAE42' },
    factory_hazard: { wood: '#7E5E3E', woodDark: '#543C26', frame: '#434A54', brass: '#E2A832', rubber: '#252930', sack: '#BFA982', accent: '#D9433B', glow: '#FFB02E' }
  };
  const pal = PALETTES[colorway] || PALETTES.workshop_oak;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bedW = cartWidth * S;
  const bedL = 1.06 * S;
  const rWheel = 0.21 * S;
  const tireW = 0.072 * S;
  const wheelCenterY = rWheel;
  const axleZ = -0.10 * S;
  const wheelX = bedW * 0.5 + tireW * 0.5 + 0.044 * S;
  const bedBottomY = rWheel + 0.056 * S;
  const frameH = 0.052 * S;
  const deckTopY = bedBottomY + frameH;
  const railH = 0.24 * S;
  const footPadH = 0.024 * S;
  const frontLegZ = bedL * 0.5 - 0.11 * S;
  const frontLegX = bedW * 0.5 - 0.068 * S;
  const handleTopY = 0.88 * S;
  const handleRearZ = -bedL * 0.5 - 0.34 * S;
  const drawerW = Math.min(0.36 * S, bedW * 0.56);
  const drawerH = 0.11 * S;
  const drawerD = 0.34 * S;
  const drawerZ = axleZ + 0.07 * S + drawerD * 0.5;
  const drawerCenterY = bedBottomY - drawerH * 0.5 - 0.012 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, bedW, bedL, rWheel, tireW, wheelCenterY, axleZ, wheelX,
    bedBottomY, frameH, deckTopY, railH, footPadH, frontLegZ, frontLegX,
    handleTopY, handleRearZ, drawerW, drawerH, drawerD, drawerZ, drawerCenterY, sm
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_cart_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matSack = makeMat('mat_cart_sack', 'cloth_accent', {
    color: pal.sack, roughness: 0.84, metalness: 0.01, microKind: 'woven_basket'
  });
  const matAccent = makeMat('mat_cart_accent', 'primary_surface', {
    color: accentHex, roughness: 0.42, metalness: 0.08
  });
  const matGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.workshop_oak;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_sack) matByName.mat_cart_sack.color.set(p.sack);
    if (matByName.mat_cart_accent) matByName.mat_cart_accent.color.set(aHex);
    if (matByName.mat_cart_lantern_glow) {
      matByName.mat_cart_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_cart_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Primary Chassis Beams & Slatted Deck
  const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.frameH, L.bedL, 0.010 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    const beam = markNamedPart(makeMesh(`chassis_beam_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matFrame));
    beam.position.set(sx * (L.bedW * 0.5 - 0.028 * S), L.bedBottomY + L.frameH * 0.5, 0);
    animGroup.add(beam);
  }
  sideBeamGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.098 * S, L.frameH * 0.84, 0.046 * S, 0.008 * S, 2, L.sm));
  for (const [tag, bz] of [['front', L.bedL * 0.5 - 0.030 * S], ['rear', -L.bedL * 0.5 + 0.030 * S]]) {
    const cb = makeMesh(`chassis_cross_${tag}`, crossBeamGeo, matFrame);
    cb.position.set(0, L.bedBottomY + L.frameH * 0.46, bz);
    animGroup.add(cb);
  }
  crossBeamGeo.dispose();

  const plankCount = 5;
  const plankSpanW = L.bedW - 0.072 * S;
  const plankGap = 0.008 * S;
  const plankW = (plankSpanW - plankGap * (plankCount - 1)) / plankCount;
  const plankH = 0.024 * S;
  const plankGeo = makeRoundedBox(plankW, plankH, L.bedL - 0.036 * S, 0.006 * S, 2, L.sm);
  for (let i = 0; i < plankCount; i++) {
    const px = -plankSpanW * 0.5 + plankW * 0.5 + i * (plankW + plankGap);
    const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.deckTopY - plankH * 0.35, 0);
    plank.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  // 2. Corner Posts, Stanchions, Crib Slats & Rivets
  const postW = 0.042 * S;
  const postH = L.railH + L.frameH * 0.6;
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, postH, postW, 0.009 * S, 2, L.sm));
  const midPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.railH + 0.02 * S, 0.034 * S, 0.007 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.bedW * 0.5 - postW * 0.45);
      const pz = sz * (L.bedL * 0.5 - postW * 0.45);
      const post = makeMesh(`cart_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matFrame);
      post.position.set(px, L.deckTopY + L.railH * 0.5 - L.frameH * 0.15, pz);
      animGroup.add(post);

      for (const ry of [L.deckTopY + L.railH * 0.28, L.deckTopY + L.railH * 0.78]) {
        const riv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > L.deckTopY + L.railH * 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px + sx * (postW * 0.52), ry, pz);
        animGroup.add(riv);
      }
    }

    const midPost = makeMesh(`cart_mid_post_${sx > 0 ? 'l' : 'r'}`, midPostGeo, matFrame);
    midPost.position.set(sx * (L.bedW * 0.5 - 0.022 * S), L.deckTopY + L.railH * 0.5, 0);
    animGroup.add(midPost);
  }
  cornerPostGeo.dispose();
  midPostGeo.dispose();
  rivetGeo.dispose();

  const sideSlatGeo = makeRoundedBox(0.022 * S, 0.072 * S, L.bedL - 0.078 * S, 0.006 * S, 2, L.sm);
  const endSlatGeo = makeRoundedBox(L.bedW - 0.088 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, L.sm);
  let frontUpperSlat = null;

  for (const [rowIdx, rowY] of [[1, L.deckTopY + L.railH * 0.30], [2, L.deckTopY + L.railH * 0.78]]) {
    for (const sx of [-1, 1]) {
      const slat = makeMesh(`side_slat_${sx > 0 ? 'l' : 'r'}_${rowIdx}`, sideSlatGeo, matWood);
      slat.position.set(sx * (L.bedW * 0.5 - 0.018 * S), rowY, 0);
      animGroup.add(slat);
    }
    for (const sz of [-1, 1]) {
      const endSlat = makeMesh(`end_slat_${sz > 0 ? 'f' : 'b'}_${rowIdx}`, endSlatGeo, matWood);
      endSlat.position.set(0, rowY, sz * (L.bedL * 0.5 - 0.018 * S));
      animGroup.add(endSlat);
      if (sz > 0 && rowIdx === 2) frontUpperSlat = endSlat;
    }
  }
  sideSlatGeo.dispose();
  endSlatGeo.dispose();

  // Front Stencil Nameplate Decal
  const matStencilDecal = makeCanvasDecal('mat_cart_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CART-04 · 250KG', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });
  if (frontUpperSlat) {
    mountSurfaceDecal('cart_front_stencil', frontUpperSlat, matStencilDecal, [0.28 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 3. Front Support Legs, Rubber Foot Pads & Diagonal Gussets (Flush at y = 0)
  const footPadGeo = makeRoundedBox(0.064 * S, L.footPadH, 0.068 * S, 0.008 * S, 2, L.sm);
  const legHangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const lx = sx * L.frontLegX;
    const pad = makeMesh(`front_foot_pad_${sx > 0 ? 'l' : 'r'}`, footPadGeo, matRubber);
    pad.position.set(lx, L.footPadH * 0.5, L.frontLegZ);
    animGroup.add(pad);

    makeStrutBetween(
      `front_leg_${sx > 0 ? 'l' : 'r'}`,
      [lx, L.footPadH * 0.65, L.frontLegZ],
      [lx, L.bedBottomY + 0.018 * S, L.frontLegZ - 0.018 * S],
      [0.020 * S, 0.022 * S],
      matFrame,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const hanger = makeMesh(`axle_hanger_${sx > 0 ? 'l' : 'r'}`, legHangerGeo, matFrame);
    hanger.position.set(sx * (L.bedW * 0.5 - 0.036 * S), L.wheelCenterY + 0.036 * S, L.axleZ);
    animGroup.add(hanger);

    makeStrutBetween(
      `chassis_gusset_${sx > 0 ? 'l' : 'r'}`,
      [lx, L.footPadH + 0.095 * S, L.frontLegZ - 0.006 * S],
      [sx * (L.bedW * 0.5 - 0.036 * S), L.bedBottomY + 0.006 * S, L.axleZ + 0.10 * S],
      0.014 * S,
      matFrame,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footPadGeo.dispose();
  legHangerGeo.dispose();

  makeStrutBetween(
    'front_leg_crossbar',
    [-L.frontLegX, L.footPadH + 0.092 * S, L.frontLegZ - 0.004 * S],
    [L.frontLegX, L.footPadH + 0.092 * S, L.frontLegZ - 0.004 * S],
    0.015 * S,
    matFrame,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Solid Steel Axle & Twin Spoked Wheels (Zeroed wheel_*_pivot)
  makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX, L.wheelCenterY, L.axleZ],
    [L.wheelX, L.wheelCenterY, L.axleZ],
    0.019 * S,
    matFrame,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  const rTube = L.tireW * 0.46;
  const rTireMajor = L.rWheel - rTube;
  const rHub = 0.044 * S;
  const tireGeo = new THREE.TorusGeometry(rTireMajor, rTube, lodSeg(10, 8), lodSeg(22, 14));
  const rimGeo = new THREE.TorusGeometry(rTireMajor - rTube * 0.68, rTube * 0.36, lodSeg(8, 6), lodSeg(20, 12));
  const hubGeo = makeLatheProfile([
    [0, -L.tireW * 0.48],
    [rHub, -L.tireW * 0.48],
    [rHub * 1.12, -L.tireW * 0.24],
    [rHub * 1.12, L.tireW * 0.24],
    [rHub, L.tireW * 0.48],
    [0, L.tireW * 0.48]
  ], lodSeg(14, 10));
  const capGeo = makeLatheProfile([
    [0, 0],
    [rHub * 0.68, 0],
    [rHub * 0.62, 0.018 * S],
    [rHub * 0.34, 0.026 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.wheelCenterY, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`wheel_tire_${tag}`, tireGeo, matRubber);
    tire.rotation.y = Math.PI * 0.5;
    wheelPivot.add(tire);

    const rim = makeMesh(`wheel_rim_${tag}`, rimGeo, matFrame);
    rim.rotation.y = Math.PI * 0.5;
    wheelPivot.add(rim);

    const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matFrame);
    hub.rotation.z = Math.PI * 0.5;
    wheelPivot.add(hub);

    const cap = makeMesh(`wheel_hubcap_${tag}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.tireW * 0.46), 0, 0);
    wheelPivot.add(cap);

    const spokeCount = 6;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sy = Math.cos(ang) * (rTireMajor - rTube * 0.72);
      const sz = Math.sin(ang) * (rTireMajor - rTube * 0.72);
      makeStrutBetween(
        `wheel_spoke_${tag}_${si + 1}`,
        [0, Math.cos(ang) * rHub * 0.75, Math.sin(ang) * rHub * 0.75],
        [0, sy, sz],
        [0.011 * S, 0.009 * S],
        matWoodDark,
        { embed: 0.010 * S, radialSeg: 6, parent: wheelPivot }
      );
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();
  capGeo.dispose();

  // 5. Swept Ergonomic Push Handles, Crossbar & Articulated Brake Lever
  const handleX = L.bedW * 0.5 - 0.036 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * handleX;
    const handlePts = [
      [hx, L.bedBottomY + L.frameH * 0.5, -L.bedL * 0.5 + 0.07 * S],
      [hx, L.deckTopY + 0.08 * S, -L.bedL * 0.5 - 0.08 * S],
      [hx, L.handleTopY - 0.14 * S, L.handleRearZ + 0.14 * S],
      [hx, L.handleTopY, L.handleRearZ + 0.04 * S],
      [hx, L.handleTopY + 0.01 * S, L.handleRearZ - 0.10 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.018 * S, lodSeg(16, 10), lodSeg(10, 8));
    const handleMesh = markNamedPart(makeMesh(`push_handle_${tag}`, handleGeo, matFrame));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripPts = [
      [hx, L.handleTopY - 0.002 * S, L.handleRearZ + 0.04 * S],
      [hx, L.handleTopY + 0.010 * S, L.handleRearZ - 0.11 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.024 * S, 0.026 * S], 8, lodSeg(10, 8));
    const gripMesh = makeMesh(`handle_grip_${tag}`, gripGeo, matRubber);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  const crossbarY = L.handleTopY - 0.15 * S;
  const crossbarZ = L.handleRearZ + 0.14 * S;
  makeStrutBetween(
    'handle_crossbar',
    [-handleX, crossbarY, crossbarZ],
    [handleX, crossbarY, crossbarZ],
    0.015 * S,
    matFrame,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-handleX + 0.085 * S, crossbarY, crossbarZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.58, 0, 0] });

  const leverBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const leverBracket = makeMesh('brake_lever_bracket', leverBracketGeo, matBrass);
  leverPivot.add(leverBracket);
  leverBracketGeo.dispose();

  makeStrutBetween(
    'brake_lever_arm',
    [0, 0.006 * S, 0],
    [0, 0.135 * S, -0.028 * S],
    [0.010 * S, 0.009 * S],
    matFrame,
    { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );
  const leverKnobGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const leverKnob = makeMesh('brake_lever_knob', leverKnobGeo, matAccent);
  leverKnob.position.set(0, 0.142 * S, -0.030 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 6. Articulated Under-Bed Tool Drawer (prismatic_slide)
  const drawerHousingGeo = makeRecessedPanel(
    L.drawerW + 0.044 * S,
    L.drawerH + 0.036 * S,
    L.drawerD + 0.030 * S,
    0.020 * S,
    L.drawerD,
    0.008 * S,
    { face: '+z' }
  );
  const drawerHousing = markNamedPart(makeMesh('tool_drawer_housing', drawerHousingGeo, matFrame));
  drawerHousing.position.set(0, L.drawerCenterY, L.drawerZ);
  animGroup.add(drawerHousing);
  drawerHousingGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', animGroup, [0, L.drawerCenterY, L.drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.20 * S] });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.008 * S, L.drawerD - 0.010 * S, 0.018 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' });
  const drawerTray = makeMesh('tool_drawer_tray', drawerTrayGeo, matWoodDark);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const drawerPull = makeMesh('tool_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  const wrenchGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.8);
  const wrench = makeMesh('drawer_wrench_tool', wrenchGeo, matBrass);
  wrench.position.set(-0.02 * S, -L.drawerH * 0.16, 0.02 * S);
  wrench.rotation.y = 0.22;
  drawerOffset.add(wrench);
  wrenchGeo.dispose();

  // 7. Asymmetric Side Utility Lantern (Front-Left Corner Post, Day/Night Emissive)
  const lanternPostX = L.bedW * 0.5 - postW * 0.45;
  const lanternPostZ = L.bedL * 0.5 - postW * 0.45;
  const hookPts = [
    [lanternPostX, L.deckTopY + L.railH * 0.68, lanternPostZ],
    [lanternPostX + 0.075 * S, L.deckTopY + L.railH + 0.10 * S, lanternPostZ + 0.02 * S],
    [lanternPostX + 0.135 * S, L.deckTopY + L.railH + 0.09 * S, lanternPostZ + 0.02 * S],
    [lanternPostX + 0.135 * S, L.deckTopY + L.railH + 0.04 * S, lanternPostZ + 0.02 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.010 * S, 12, 8);
  const hookMesh = markNamedPart(makeMesh('lantern_hook_arm', hookGeo, matFrame));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const lanternX = lanternPostX + 0.135 * S;
  const lanternTopY = L.deckTopY + L.railH + 0.036 * S;
  const lanternZ = lanternPostZ + 0.02 * S;
  const rLantern = 0.046 * S;
  const lanternBodyH = 0.095 * S;

  const lanternCapGeo = makeLatheProfile([
    [0, 0],
    [rLantern * 1.15, 0],
    [rLantern * 0.85, 0.026 * S],
    [rLantern * 0.35, 0.042 * S],
    [0, 0.044 * S]
  ], 12);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.036 * S, lanternZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0],
    [rLantern * 1.05, 0],
    [rLantern * 1.12, 0.022 * S],
    [rLantern * 0.88, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.036 * S - lanternBodyH - 0.024 * S, lanternZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(rLantern * 0.82, rLantern * 0.78, lanternBodyH, 12);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.036 * S - lanternBodyH * 0.5, lanternZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = new THREE.SphereGeometry(rLantern * 0.42, 10, 8);
  const lanternCore = makeMesh('lantern_filament_core', lanternCoreGeo, matGlow, false);
  lanternCore.position.set(lanternX, lanternTopY - 0.036 * S - lanternBodyH * 0.52, lanternZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // 8. Optional Cargo Load (Sum-of-Radii Spaced Inside Bed)
  if (hasCargoLoad) {
    const innerW = L.bedW - 0.13 * S;
    const crateW = Math.min(0.32 * S, innerW * 0.50);
    const crateH = 0.27 * S;
    const crateD = 0.34 * S;
    const crateX = innerW * 0.21;
    const crateZ = -0.18 * S;

    const crateGeo = makeRoundedBox(crateW, crateH, crateD, 0.012 * S, 2, L.sm);
    const crateMesh = markNamedPart(makeMesh('cargo_supply_crate', crateGeo, matWood));
    crateMesh.position.set(crateX, L.deckTopY + crateH * 0.5 - 0.004 * S, crateZ);
    crateMesh.rotation.y = 0.06;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const crateBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.014 * S, 0.032 * S, crateD + 0.014 * S, 0.006 * S, 1, 2.8));
    for (const [bTag, by] of [['bot', L.deckTopY + 0.045 * S], ['top', L.deckTopY + crateH - 0.052 * S]]) {
      const band = makeMesh(`cargo_crate_band_${bTag}`, crateBandGeo, matFrame);
      band.position.set(crateX, by, crateZ);
      band.rotation.y = 0.06;
      animGroup.add(band);
    }
    crateBandGeo.dispose();

    const rSack = Math.min(0.14 * S, innerW * 0.23);
    const sackX = -innerW * 0.18;
    const sackZ = 0.19 * S;
    const sackGeo = makeSmoothBlob(rSack, {
      wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.05, scaleY: 1.32, scaleZ: 1.08, seed: 19
    });
    const sackMesh = markNamedPart(makeMesh('cargo_grain_sack', sackGeo, matSack));
    sackMesh.position.set(sackX, L.deckTopY + rSack * 1.12, sackZ);
    sackMesh.rotation.set(0.08, -0.35, -0.06);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(rSack * 0.42, 0.014 * S, 8, 12);
    const tieMesh = makeMesh('cargo_sack_tie', tieGeo, matAccent);
    tieMesh.rotation.x = Math.PI * 0.5;
    tieMesh.position.set(sackX, L.deckTopY + rSack * 2.15, sackZ);
    animGroup.add(tieMesh);
    tieGeo.dispose();

    const rRope = Math.min(0.085 * S, innerW * 0.15);
    const ropeGeo = new THREE.TorusGeometry(rRope, 0.022 * S, 8, 16);
    for (let ri = 0; ri < 2; ri++) {
      const rope = makeMesh(`cargo_rope_coil_${ri + 1}`, ropeGeo, matWoodDark);
      rope.rotation.x = Math.PI * 0.5;
      rope.position.set(-innerW * 0.24, L.deckTopY + 0.020 * S + ri * 0.036 * S, -0.22 * S);
      animGroup.add(rope);
    }
    ropeGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY + (hasCargoLoad ? 0.28 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.02 * S, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.deckTopY + 0.02 * S, -0.22 * S], [0, 0, 0], {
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