// Asset: dish_drying_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Two-tier countertop dish drying rack with sliding drip tray, swivel drain spout, utensil caddy, and ceramic dishware.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dish_drying_rack',
  name: 'Dish Drying Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'sliding_drip_tray', 'kitchen_storage', 'customizable_colorway'],
  sceneTags: ['kitchen', 'dish_rack', 'interior', 'countertop', 'ceramic', 'stainless_steel', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary drying deck center for placing bowls, mugs, or small kitchen props',
    interior_socket: 'Pull-out drip tray basin for sponges or sink accessories',
    slot_1: 'Side utensil caddy pocket for cutlery, spatulas, or kitchen tools',
    slot_2: 'Upper or secondary deck slot for inverted mugs and bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'nordic_bamboo', 'matte_obsidian']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasDishesLoaded: {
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
      step: 0.2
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Two-Tier Brushed Steel',
      values: { colorway: 'brushed_steel', rackWidth: 0.54, tierCount: 2, hasDishesLoaded: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Bamboo',
      values: { colorway: 'nordic_bamboo', rackWidth: 0.44, tierCount: 1, hasDishesLoaded: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Open Tray',
      values: { colorway: 'matte_obsidian', rackWidth: 0.68, tierCount: 2, hasDishesLoaded: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dry-Sensor Active',
      values: { colorway: 'matte_obsidian', rackWidth: 0.56, tierCount: 2, hasDishesLoaded: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single Loaded Rack',
      values: { colorway: 'nordic_bamboo', rackWidth: 0.58, tierCount: 1, hasDishesLoaded: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_cutting_board_set',
    'ceramic_espresso_machine',
    'countertop_knife_block',
    'kitchen_sink_faucet_basin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'nordic_bamboo', 'matte_obsidian'], 'brushed_steel');
  const rackWidth = clamp(options.rackWidth, 0.44, 0.68, 0.54);
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const hasDishesLoaded = options.hasDishesLoaded !== undefined ? Boolean(options.hasDishesLoaded) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, rackWidth, tierCount, hasDishesLoaded, openAmount, nightMode, scale: S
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
    brushed_steel: {
      frame: '#C2CDD8',
      tray: '#DFE6EE',
      rubber: '#3C434E',
      wood: '#A97848',
      ceramicA: '#F7F4EC',
      ceramicB: '#5B9EA6',
      glass: '#A4DCF4',
      led: '#00E5FF'
    },
    nordic_bamboo: {
      frame: '#49525E',
      tray: '#EFEAE0',
      rubber: '#4B453E',
      wood: '#C89B63',
      ceramicA: '#FFF8EC',
      ceramicB: '#D47B5B',
      glass: '#BCE4F2',
      led: '#FF9E2C'
    },
    matte_obsidian: {
      frame: '#323842',
      tray: '#262B34',
      rubber: '#1C2026',
      wood: '#855733',
      ceramicA: '#ECEAE4',
      ceramicB: '#C94B5A',
      glass: '#8FD3F4',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;

  const rackW = rackWidth * S;
  const rackD = 0.36 * S;
  const footH = 0.022 * S;
  const baseH = 0.036 * S;
  const trayH = 0.024 * S;
  const trayW = rackW - 0.036 * S;
  const trayD = rackD - 0.036 * S;
  const trayStroke = 0.14 * S;
  const deckY = footH + baseH + 0.018 * S;
  const basketH = 0.115 * S;
  const tier2Y = deckY + 0.215 * S;
  const tier2W = rackW - 0.052 * S;
  const tier2D = rackD * 0.56;
  const tier2Z = -rackD * 0.16;
  const caddyW = 0.095 * S;
  const caddyH = 0.125 * S;
  const caddyD = 0.19 * S;
  const plateSlots = Math.max(4, Math.min(7, Math.floor((rackW * 0.54) / (0.046 * S))));
  const smooth = roleProfile ? roleProfile.smoothness : 2.4;

  const L = strictLayout({
    S, rackW, rackD, footH, baseH, trayH, trayW, trayD, trayStroke,
    deckY, basketH, tier2Y, tier2W, tier2D, tier2Z,
    caddyW, caddyH, caddyD, plateSlots, smooth
  });

  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_rack_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.46, metalness: 0.04, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matCeramicA = makeMat('mat_dish_ceramic_a', 'primary_surface', {
    color: pal.ceramicA, roughness: 0.14, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matCeramicB = makeMat('mat_dish_ceramic_b', 'cloth_accent', {
    color: pal.ceramicB, roughness: 0.18, metalness: 0.04, surfaceFinish: 'glossy'
  });
  const matGlass = makeMat('mat_dish_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.50, depthWrite: false
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_tray) matByName.mat_rack_tray.color.set(p.tray);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_dish_ceramic_a) matByName.mat_dish_ceramic_a.color.set(p.ceramicA);
    if (matByName.mat_dish_ceramic_b) matByName.mat_dish_ceramic_b.color.set(p.ceramicB);
    if (matByName.mat_dish_glass) matByName.mat_dish_glass.color.set(p.glass);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(p.led);
      setDayEmissive(matByName.mat_rack_led, p.led, 0.18);
      setNightEmissive(matByName.mat_rack_led, p.led, 1.45);
    }
  });

  // 1. Non-slip silicone feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S],
    [0.017 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.045 * S), 0, sz * (L.rackD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Molded outer chassis cradle + rear backsplash detail
  const chassisGeo = makeRecessedPanel(L.rackW, L.baseH, L.rackD, 0.018 * S, L.baseH * 0.68, 0.008 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('rack_base_chassis', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const rearBacksplash = markNamedPart(makeMesh(
    'rack_rear_backsplash',
    makeRecessedPanel(L.rackW - 0.04 * S, 0.048 * S, 0.022 * S, 0.009 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
    matTray
  ));
  rearBacksplash.position.set(0, L.footH + L.baseH + 0.018 * S, -L.rackD * 0.5 + 0.014 * S);
  animGroup.add(rearBacksplash);

  const rearVentGeo = makeRoundedBox(0.055 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const vx of [-0.12 * S, 0, 0.12 * S]) {
    const vent = makeMesh(`rack_rear_vent_${vx > 0 ? 'l' : vx < 0 ? 'r' : 'c'}`, rearVentGeo, matRubber);
    vent.position.set(vx, L.footH + L.baseH + 0.018 * S, -L.rackD * 0.5 + 0.002 * S);
    animGroup.add(vent);
  }
  rearVentGeo.dispose();

  // Front status badge + canvas decal + localized night LED indicator
  const badgeHost = markNamedPart(makeMesh(
    'rack_front_badge',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
    matRubber
  ));
  badgeHost.position.set(L.rackW * 0.24, L.footH + L.baseH * 0.5, L.rackD * 0.5 + 0.005 * S);
  animGroup.add(badgeHost);

  const matBadgeDecal = makeCanvasDecal('mat_rack_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EB2C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR-DRY', w * 0.5, h * 0.52, w - 26);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.20, transparent: false });

  mountSurfaceDecal('rack_badge_label', badgeHost, matBadgeDecal, [0.088 * S, 0.018 * S], {
    face: '+z',
    offsetUV: [-0.008 * S, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledStrip = makeMesh(
    'rack_dry_led_strip',
    makeRoundedBox(0.014 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4),
    matLed,
    false
  );
  ledStrip.position.set(L.rackW * 0.24 + 0.044 * S, L.footH + L.baseH * 0.5, L.rackD * 0.5 + 0.011 * S);
  animGroup.add(ledStrip);

  // 3. Pull-out sliding drip tray (prismatic_slide) + swiveling drain spout
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_drip_tray_pivot', animGroup, [0, L.footH + L.baseH * 0.58, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_drip_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.65, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_drip_tray', trayGeo, matTray));
  trayMesh.position.set(0, 0, 0);
  trayOffset.add(trayMesh);
  trayGeo.dispose();

  const ribCount = 6;
  const ribGeo = makeRoundedBox(0.008 * S, 0.006 * S, L.trayD - 0.044 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < ribCount; i++) {
    const rx = -L.trayW * 0.38 + (i / (ribCount - 1)) * L.trayW * 0.76;
    const rib = makeMesh(`tray_drain_rib_${i + 1}`, ribGeo, matTray);
    rib.position.set(rx, -L.trayH * 0.14, 0);
    trayOffset.add(rib);
  }
  ribGeo.dispose();

  const trayPull = makeMesh(
    'tray_front_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5)),
    matWood
  );
  trayPull.position.set(0, 0.002 * S, L.trayD * 0.5 + 0.008 * S);
  trayOffset.add(trayPull);

  // Swiveling drain spout on front-left corner of sliding tray
  const spoutPivot = markNamedPart(mountPivotAtLocal('spout_pivot', trayOffset, [-L.trayW * 0.30, -0.004 * S, L.trayD * 0.5 - 0.006 * S], {
    role: 'drain_spout_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] },
    defaultOpenRatio: openAmount
  }));
  const spoutOffset = makeOffsetGroup(spoutPivot, 'spout_swivel_offset', { rot: [0, openAmount * 0.65, 0] });

  const spoutCollarGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const spoutCollar = makeMesh('spout_gasket_collar', spoutCollarGeo, matRubber);
  spoutCollar.position.set(0, -0.007 * S, 0);
  spoutOffset.add(spoutCollar);
  spoutCollarGeo.dispose();

  const spoutPts = [
    [-0.018 * S, 0.010 * S], [-0.012 * S, 0.010 * S], [-0.010 * S, -0.002 * S],
    [0.010 * S, -0.002 * S], [0.012 * S, 0.010 * S], [0.018 * S, 0.010 * S],
    [0.015 * S, -0.008 * S], [-0.015 * S, -0.008 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutPts, 0.068 * S, 0.0025 * S, { axis: 'z', bevelSegments: 1 });
  const spoutChannel = markNamedPart(makeMesh('drain_spout_channel', spoutGeo, matTray));
  spoutChannel.position.set(0, 0.0, 0.036 * S);
  spoutChannel.rotation.x = 0.08;
  spoutOffset.add(spoutChannel);
  spoutGeo.dispose();

  // 4. Lower wire basket frame, corner risers, and side wood carry handles
  const rWire = 0.0052 * S;
  const rFrameBar = 0.0082 * S;
  const xRim = L.rackW * 0.5 - 0.022 * S;
  const zRim = L.rackD * 0.5 - 0.022 * S;
  const yRimTop = L.deckY + L.basketH;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      makeStrutBetween(
        `rack_corner_post_${tag}`,
        [sx * xRim, L.footH + L.baseH * 0.65, sz * zRim],
        [sx * xRim, yRimTop, sz * zRim],
        rFrameBar,
        matFrame,
        { parent: animGroup, embed: 0.008 * S }
      );
    }
    const sTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`rack_side_low_${sTag}`, [sx * xRim, L.deckY, -zRim], [sx * xRim, L.deckY, zRim], rFrameBar, matFrame, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween(`rack_side_top_${sTag}`, [sx * xRim, yRimTop, -zRim], [sx * xRim, yRimTop, zRim], rFrameBar, matFrame, { parent: animGroup, embed: 0.006 * S });

    // Sculpted wooden carry handle on each side rim
    const handleBar = markNamedPart(makeMesh(
      `rack_wood_handle_${sTag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.135 * S, 0.007 * S, 2, L.smooth)),
      matWood
    ));
    handleBar.position.set(sx * (xRim + 0.018 * S), yRimTop, 0);
    animGroup.add(handleBar);
    for (const hz of [-0.048 * S, 0.048 * S]) {
      makeStrutBetween(`handle_peg_${sTag}_${hz > 0 ? 'f' : 'b'}`, [sx * xRim, yRimTop, hz], [sx * (xRim + 0.016 * S), yRimTop, hz], 0.005 * S, matFrame, { parent: animGroup, embed: 0.005 * S });
    }
  }

  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`rack_rail_low_${zTag}`, [-xRim, L.deckY, sz * zRim], [xRim, L.deckY, sz * zRim], rFrameBar, matFrame, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween(`rack_rail_top_${zTag}`, [-xRim, yRimTop, sz * zRim], [xRim, yRimTop, sz * zRim], rFrameBar, matFrame, { parent: animGroup, embed: 0.006 * S });
  }

  // Lower wire floor grating (longitudinal bars offset cleanly above transverse bars to prevent coplanar overlap)
  const floorBarCount = 7;
  for (let i = 0; i < floorBarCount; i++) {
    const gz = -zRim + 0.032 * S + (i / (floorBarCount - 1)) * (2 * zRim - 0.064 * S);
    makeStrutBetween(`rack_floor_wire_${i + 1}`, [-xRim, L.deckY, gz], [xRim, L.deckY, gz], rWire, matFrame, { parent: animGroup, embed: 0.006 * S });
  }
  for (const cx of [-xRim * 0.48, 0, xRim * 0.48]) {
    makeStrutBetween(`rack_floor_cross_${cx > 0 ? 'l' : cx < 0 ? 'r' : 'c'}`, [cx, L.deckY - 0.007 * S, -zRim], [cx, L.deckY - 0.007 * S, zRim], rWire, matFrame, { parent: animGroup, embed: 0.006 * S });
  }

  // Upright plate-divider hoops in right-to-center bay (+X side)
  const plateBayStartX = -L.rackW * 0.08;
  const plateBayEndX = xRim - 0.036 * S;
  const plateSlotStep = (plateBayEndX - plateBayStartX) / L.plateSlots;
  const hoopZHalf = zRim - 0.042 * S;
  const hoopTopY = L.deckY + 0.088 * S;

  for (let i = 0; i <= L.plateSlots; i++) {
    const px = plateBayStartX + i * plateSlotStep;
    const hoopPts = [
      [px, L.deckY - 0.004 * S, -hoopZHalf],
      [px, hoopTopY - 0.015 * S, -hoopZHalf * 0.92],
      [px, hoopTopY, -hoopZHalf * 0.42],
      [px, hoopTopY, hoopZHalf * 0.42],
      [px, hoopTopY - 0.015 * S, hoopZHalf * 0.92],
      [px, L.deckY - 0.004 * S, hoopZHalf]
    ];
    const hoopGeo = makeTaperedTube(hoopPts, rWire * 0.92, { tubularSeg: 14, radialSeg: 6 });
    const hoop = makeMesh(`plate_divider_hoop_${i + 1}`, hoopGeo, matFrame);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  // 5. Clip-on side utensil caddy (+X) & cup prongs (-X)
  const caddyX = xRim + L.caddyW * 0.5 + 0.012 * S;
  const caddyY = L.deckY + L.caddyH * 0.46;
  const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.010 * S, L.caddyH * 0.84, 0.005 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('rack_utensil_caddy', caddyGeo, matTray));
  caddyMesh.position.set(caddyX, caddyY, 0);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const caddyDivider = makeMesh('utensil_caddy_divider', makeRoundedBox(L.caddyW - 0.022 * S, L.caddyH * 0.78, 0.008 * S, 0.002 * S, 1, 2.4), matWood);
  caddyDivider.position.set(caddyX, caddyY + 0.004 * S, 0);
  animGroup.add(caddyDivider);

  for (const hz of [-L.caddyD * 0.30, L.caddyD * 0.30]) {
    makeStrutBetween(`caddy_hook_${hz > 0 ? 'f' : 'b'}`, [xRim, yRimTop - 0.008 * S, hz], [caddyX - L.caddyW * 0.40, yRimTop - 0.008 * S, hz], 0.006 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
  }

  const tipCapGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const prongZList = [-0.095 * S, 0, 0.095 * S];
  for (const [idx, pz] of prongZList.entries()) {
    const pStart = [-xRim, yRimTop - 0.032 * S, pz];
    const pEnd = [-xRim - 0.058 * S, yRimTop + 0.052 * S, pz];
    makeStrutBetween(`cup_prong_${idx + 1}`, pStart, pEnd, 0.0046 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
    const tipCap = makeMesh(`cup_prong_tip_${idx + 1}`, tipCapGeo, matRubber);
    tipCap.position.set(pEnd[0], pEnd[1], pEnd[2]);
    animGroup.add(tipCap);
  }
  tipCapGeo.dispose();

  // 6. Optional Second Tier (structure knob: tierCount === 2)
  if (tierCount >= 2) {
    const xT2 = L.tier2W * 0.5;
    const zT2Back = L.tier2Z - L.tier2D * 0.5;
    const zT2Front = L.tier2Z + L.tier2D * 0.5;

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const archPts = [
        [sx * xRim, yRimTop - 0.012 * S, zT2Front + 0.035 * S],
        [sx * (xRim + 0.010 * S), (yRimTop + L.tier2Y) * 0.52, zT2Front + 0.010 * S],
        [sx * xT2, L.tier2Y + 0.045 * S, zT2Front],
        [sx * xT2, L.tier2Y + 0.045 * S, zT2Back],
        [sx * (xRim + 0.010 * S), (yRimTop + L.tier2Y) * 0.52, -zRim],
        [sx * xRim, yRimTop - 0.012 * S, -zRim]
      ];
      const archGeo = makeTaperedTube(archPts, rFrameBar * 1.05, { tubularSeg: 20, radialSeg: 8 });
      const archMesh = markNamedPart(makeMesh(`tier2_side_arch_${sTag}`, archGeo, matFrame));
      animGroup.add(archMesh);
      archGeo.dispose();

      makeStrutBetween(`tier2_deck_side_${sTag}`, [sx * xT2, L.tier2Y, zT2Back], [sx * xT2, L.tier2Y, zT2Front], rFrameBar, matFrame, { parent: animGroup, embed: 0.008 * S });
      makeStrutBetween(`tier2_post_f_${sTag}`, [sx * xT2, L.tier2Y, zT2Front], [sx * xT2, L.tier2Y + 0.045 * S, zT2Front], rFrameBar * 0.9, matFrame, { parent: animGroup, embed: 0.006 * S });
      makeStrutBetween(`tier2_post_b_${sTag}`, [sx * xT2, L.tier2Y, zT2Back], [sx * xT2, L.tier2Y + 0.045 * S, zT2Back], rFrameBar * 0.9, matFrame, { parent: animGroup, embed: 0.006 * S });
    }

    makeStrutBetween('tier2_rail_front', [-xT2, L.tier2Y, zT2Front], [xT2, L.tier2Y, zT2Front], rFrameBar, matFrame, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('tier2_rail_back', [-xT2, L.tier2Y, zT2Back], [xT2, L.tier2Y, zT2Back], rFrameBar, matFrame, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('tier2_guard_back', [-xT2, L.tier2Y + 0.045 * S, zT2Back], [xT2, L.tier2Y + 0.045 * S, zT2Back], rWire * 1.1, matFrame, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('tier2_rear_crossbrace', [-xRim, yRimTop + 0.04 * S, -zRim], [xRim, yRimTop + 0.04 * S, -zRim], rWire * 1.15, matFrame, { parent: animGroup, embed: 0.008 * S });

    const t2WireCount = 5;
    for (let i = 0; i < t2WireCount; i++) {
      const wz = zT2Back + 0.022 * S + (i / (t2WireCount - 1)) * (L.tier2D - 0.044 * S);
      makeStrutBetween(`tier2_wire_${i + 1}`, [-xT2, L.tier2Y - 0.004 * S, wz], [xT2, L.tier2Y - 0.004 * S, wz], rWire * 0.9, matFrame, { parent: animGroup, embed: 0.006 * S });
    }
  }

  // 7. Optional Loaded Ceramic Dishware, Bowls, Mugs, Glasses & Wooden Utensils
  if (hasDishesLoaded) {
    const rPlate = 0.095 * S;
    const plateGeo = makeLatheProfile([
      [0, -0.009 * S], [rPlate * 0.56, -0.009 * S], [rPlate * 0.68, -0.005 * S],
      [rPlate, 0.010 * S], [rPlate * 0.96, 0.014 * S], [rPlate * 0.62, 0.001 * S],
      [0, 0.001 * S]
    ], 18);

    const visiblePlates = Math.min(L.plateSlots, 5);
    for (let i = 0; i < visiblePlates; i++) {
      const px = plateBayStartX + (i + 0.5) * plateSlotStep;
      const pMat = i % 2 === 0 ? matCeramicA : matCeramicB;
      const plate = markNamedPart(makeMesh(`ceramic_plate_${i + 1}`, plateGeo, pMat));
      plate.position.set(px, L.deckY + rPlate + 0.002 * S, 0.008 * S);
      plate.rotation.set(0, 0, Math.PI * 0.5 - 0.07);
      animGroup.add(plate);
    }
    plateGeo.dispose();

    // Sculpted ceramic bowls
    const rBowl = 0.064 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.48, 0], [rBowl * 0.86, 0.022 * S],
      [rBowl, 0.056 * S], [rBowl * 0.92, 0.058 * S], [rBowl * 0.78, 0.026 * S],
      [rBowl * 0.42, 0.008 * S], [0, 0.008 * S]
    ], 16);

    const bowlDeckY = tierCount >= 2 ? L.tier2Y + 0.004 * S : L.deckY + 0.004 * S;
    const bowlZ = tierCount >= 2 ? L.tier2Z : -0.045 * S;
    const bowl1X = tierCount >= 2 ? -L.tier2W * 0.24 : -xRim + 0.088 * S;
    const bowl2X = tierCount >= 2 ? L.tier2W * 0.02 : -xRim + 0.088 * S;
    const bowl2Z = tierCount >= 2 ? L.tier2Z + 0.006 * S : 0.075 * S;

    const bowl1 = markNamedPart(makeMesh('ceramic_bowl_1', bowlGeo, matCeramicB));
    bowl1.position.set(bowl1X, bowlDeckY, bowlZ);
    bowl1.rotation.set(0.04, rand() * 0.4, 0.03);
    animGroup.add(bowl1);

    const bowl2 = makeMesh('ceramic_bowl_2', bowlGeo, matCeramicA);
    bowl2.position.set(bowl2X, bowlDeckY, bowl2Z);
    bowl2.rotation.set(-0.03, rand() * 0.4, -0.04);
    animGroup.add(bowl2);
    bowlGeo.dispose();

    // Ceramic mug (on upper tier if 2-tier, or lower left front if 1-tier)
    const rMug = 0.036 * S;
    const mugH = 0.078 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.88, 0], [rMug, 0.012 * S], [rMug, mugH],
      [rMug * 0.86, mugH], [rMug * 0.84, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const mugHandleGeo = makeTaperedTube([
      [rMug * 0.88, mugH * 0.76, 0],
      [rMug * 1.48, mugH * 0.70, 0],
      [rMug * 1.50, mugH * 0.32, 0],
      [rMug * 0.88, mugH * 0.24, 0]
    ], 0.0055 * S, { tubularSeg: 10, radialSeg: 6 });

    const mugX = tierCount >= 2 ? L.tier2W * 0.28 : -L.rackW * 0.20;
    const mugZ = tierCount >= 2 ? L.tier2Z : 0.075 * S;
    const mugBaseY = tierCount >= 2 ? L.tier2Y + 0.003 * S : L.deckY + 0.003 * S;
    const mugMesh = markNamedPart(makeMesh('ceramic_mug_1', mugGeo, matCeramicA));
    mugMesh.position.set(mugX, mugBaseY, mugZ);
    mugMesh.rotation.y = 0.55;
    const mugHandle = makeMesh('ceramic_mug_handle_1', mugHandleGeo, matCeramicA);
    mugHandle.position.set(mugX, mugBaseY, mugZ);
    mugHandle.rotation.y = 0.55;
    animGroup.add(mugMesh, mugHandle);
    mugGeo.dispose();
    mugHandleGeo.dispose();

    // Inverted drinking tumblers on the -X side prongs
    const glassGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.034 * S, 0.088 * S],
      [0.030 * S, 0.088 * S], [0.024 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    for (const [gi, gz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const tumbler = makeMesh(`drinking_glass_${gi}`, glassGeo, matGlass, false);
      tumbler.position.set(-xRim - 0.062 * S, yRimTop + 0.056 * S, gz);
      tumbler.rotation.z = Math.PI + 0.60;
      animGroup.add(tumbler);
    }
    glassGeo.dispose();

    // Wooden spoon & spatula standing in the +X utensil caddy
    const spoonStem = makeStrutBetween(
      'utensil_spoon_handle',
      [caddyX - 0.008 * S, caddyY - L.caddyH * 0.34, -0.042 * S],
      [caddyX + 0.012 * S, caddyY + L.caddyH * 0.92, -0.052 * S],
      0.0065 * S,
      matWood,
      { parent: animGroup, embed: 0.004 * S }
    );
    const spoonHeadGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.018 * S], [0.016 * S, 0.046 * S], [0, 0.054 * S]
    ], 10, [1.0, 1.0, 0.42]);
    const spoonHead = makeMesh('utensil_spoon_head', spoonHeadGeo, matWood);
    spoonHead.position.set(caddyX + 0.013 * S, caddyY + L.caddyH * 0.88, -0.052 * S);
    spoonHead.rotation.z = -0.14;
    animGroup.add(spoonHead);
    spoonHeadGeo.dispose();
    if (spoonStem) markNamedPart(spoonStem);

    makeStrutBetween(
      'utensil_spatula_handle',
      [caddyX + 0.008 * S, caddyY - L.caddyH * 0.34, 0.046 * S],
      [caddyX - 0.010 * S, caddyY + L.caddyH * 0.86, 0.054 * S],
      0.006 * S,
      matWood,
      { parent: animGroup, embed: 0.004 * S }
    );
    const spatulaBlade = makeMesh(
      'utensil_spatula_blade',
      makeRoundedBox(0.036 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5),
      matWood
    );
    spatulaBlade.position.set(caddyX - 0.012 * S, caddyY + L.caddyH * 1.04, 0.055 * S);
    spatulaBlade.rotation.set(0.06, 0.18, 0.10);
    animGroup.add(spatulaBlade);
  }

  // 8. Sockets & Analytical Physics Collider
  const topSocketY = tierCount >= 2 ? L.tier2Y + 0.006 * S : L.deckY + 0.006 * S;
  const topSocketZ = tierCount >= 2 ? L.tier2Z : 0;
  addSocket('tabletop_center', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', trayOffset, [0, 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [caddyX, caddyY + L.caddyH * 0.25, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [-xRim * 0.45, L.deckY + 0.006 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_dish_rack_main',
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