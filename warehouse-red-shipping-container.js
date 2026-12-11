// Asset: warehouse_red_shipping_container | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m X-Locked

export const meta = {
  id: 'warehouse_red_shipping_container',
  name: 'Warehouse Red Shipping Container',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.8,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'shipping_container', 'cargo', 'industrial', 'modular', 'red'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular grid snap face (-X) for side-by-side container yards',
    snap_right: 'Right 2m modular grid snap face (+X) for side-by-side container yards',
    top_stack: 'Top roof center for stacking upper shipping containers or rooftop equipment',
    interior_socket: 'Interior floor center for loading cargo pallets, crates, or warehouse pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_freight',
      options: ['crimson_freight', 'harbor_rust', 'industrial_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.2,
      max: 2.6,
      step: 0.1
    },
    containerDepth: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    hasCargoPallets: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Freight Container',
      values: { colorway: 'crimson_freight', accentColor: '', containerHeight: 2.4, containerDepth: 3.6, hasCargoPallets: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty 10ft Box',
      values: { colorway: 'crimson_freight', accentColor: '', containerHeight: 2.2, containerDepth: 2.8, hasCargoPallets: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'High-Cube Open Cargo Bay',
      values: { colorway: 'harbor_rust', accentColor: '', containerHeight: 2.6, containerDepth: 4.2, hasCargoPallets: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Yard Loading Dock',
      values: { colorway: 'crimson_freight', accentColor: '#FF9E2C', containerHeight: 2.4, containerDepth: 3.8, hasCargoPallets: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Navy Empty Wide-Open',
      values: { colorway: 'industrial_navy', accentColor: '#00E5FF', containerHeight: 2.5, containerDepth: 3.4, hasCargoPallets: false, openAmount: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack_2m',
    'warehouse_wooden_euro_pallet',
    'warehouse_loading_dock_door',
    'warehouse_safety_bollard_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_freight', 'harbor_rust', 'industrial_navy'], 'crimson_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerHeight = clamp(options.containerHeight, 2.2, 2.6, 2.4);
  const containerDepth = clamp(options.containerDepth, 2.8, 4.2, 3.6);
  const hasCargoPallets = options.hasCargoPallets !== undefined ? Boolean(options.hasCargoPallets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, containerHeight, containerDepth, hasCargoPallets, openAmount, nightMode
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
    crimson_freight: { body: '#C43235', frame: '#8E2024', hardware: '#BAC6D2', dark: '#303640', wood: '#9C6B3F', crate: '#C89E68', beacon: '#FF9E2C' },
    harbor_rust:     { body: '#A83B28', frame: '#75271B', hardware: '#A9B2BC', dark: '#2E323A', wood: '#8B5E38', crate: '#B88D5A', beacon: '#FF9E2C' },
    industrial_navy: { body: '#2B5382', frame: '#1D395C', hardware: '#C0CCD8', dark: '#2B313B', wood: '#9C6B3F', crate: '#C49A64', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallH = containerHeight;
  const wallD = containerDepth;
  const halfW = wallW * 0.5;
  const halfD = wallD * 0.5;
  const postW = 0.14;
  const postD = 0.14;
  const castingH = 0.16;
  const bottomRailH = 0.16;
  const topRailH = 0.14;
  const floorTopY = bottomRailH;
  const innerW = wallW - postW * 2;
  const innerH = wallH - bottomRailH - topRailH;
  const doorHalfW = innerW * 0.5;
  const doorH = innerH - 0.02;
  const doorZ = halfD - 0.055;
  const sideWallX = halfW - 0.055;
  const sideWallThick = 0.06;
  const roofY = wallH - topRailH * 0.5;

  const L = strictLayout({
    wallW, wallH, wallD, halfW, halfD,
    postW, postD, castingH, bottomRailH, topRailH, floorTopY,
    innerW, innerH, doorHalfW, doorH, doorZ,
    sideWallX, sideWallThick, roofY
  });

  const matBody = makeMat('mat_container_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.24,
    hdrMetalness: 0.36,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matFrame = makeMat('mat_container_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.42,
    metalness: 0.32,
    hdrMetalness: 0.48,
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matHardware = makeMat('mat_container_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_container_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.54,
    metalness: 0.44,
    hdrMetalness: 0.72
  });
  const matWood = makeMat('mat_container_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCrate = makeMat('mat_container_crate', 'cloth_accent', {
    color: pal.crate,
    roughness: 0.86,
    metalness: 0.02
  });
  const matBeacon = makeMat('mat_container_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_container_led', 'emissive_core', {
    color: '#FFF4D6',
    roughness: 0.16,
    metalness: 0.05,
    emissive: '#FFF4D6',
    emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: '#FFF4D6',
    dayEmissiveIntensity: 0.15,
    nightEmissive: '#FFF4D6',
    nightEmissiveIntensity: 1.35
  });
  const matGlass = makeMat('mat_container_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_container_body) matByName.mat_container_body.color.set(p.body);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_container_hardware) matByName.mat_container_hardware.color.set(p.hardware);
    if (matByName.mat_container_dark) matByName.mat_container_dark.color.set(p.dark);
    if (matByName.mat_container_wood) matByName.mat_container_wood.color.set(p.wood);
    if (matByName.mat_container_crate) matByName.mat_container_crate.color.set(p.crate);
    if (matByName.mat_container_beacon) {
      matByName.mat_container_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_container_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_container_beacon, bHex, 1.55);
    }
    if (matByName.mat_container_led) {
      setDayEmissive(matByName.mat_container_led, '#FFF4D6', 0.15);
      setNightEmissive(matByName.mat_container_led, '#FFF4D6', 1.35);
    }
  });

  const bodyGroup = makeGroup('container_body_group');
  animGroup.add(bodyGroup);

  // 1. Structural Steel Frame (Strictly locked to x in [-1.000, +1.000] with flat X faces)
  const postH = L.wallH - L.castingH * 2;
  const cornerPostGeo = makeRoundedBox(L.postW, postH, L.postD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const castingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.castingH, L.postD, 0.010, { segments: 1, smoothness: 2.8, flatAxes: ['x'] }));
  const castSlotGeo = makeRoundedBox(0.056, 0.044, 0.014, 0.004, 1, 2.6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.halfW - L.postW * 0.5);
      const cz = sz * (L.halfD - L.postD * 0.5);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const post = markNamedPart(makeMesh(`corner_post_${tag}`, cornerPostGeo, matFrame));
      post.position.set(cx, L.wallH * 0.5, cz);
      bodyGroup.add(post);

      const castBot = makeMesh(`corner_casting_bot_${tag}`, castingGeo, matHardware);
      castBot.position.set(cx, L.castingH * 0.5, cz);
      bodyGroup.add(castBot);

      const castTop = makeMesh(`corner_casting_top_${tag}`, castingGeo, matHardware);
      castTop.position.set(cx, L.wallH - L.castingH * 0.5, cz);
      bodyGroup.add(castTop);

      const slotTop = makeMesh(`twistlock_slot_top_${tag}`, castSlotGeo, matDark);
      slotTop.position.set(cx, L.wallH - L.castingH * 0.5, sz * (L.halfD + 0.002));
      bodyGroup.add(slotTop);

      const slotBot = makeMesh(`twistlock_slot_bot_${tag}`, castSlotGeo, matDark);
      slotBot.position.set(cx, L.castingH * 0.5, sz * (L.halfD + 0.002));
      bodyGroup.add(slotBot);
    }
  }
  cornerPostGeo.dispose();
  castingGeo.dispose();
  castSlotGeo.dispose();

  const sideRailLen = L.wallD - L.postD * 2;
  const botRailGeo = makeRoundedBox(L.postW, L.bottomRailH, sideRailLen, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const topRailGeo = makeRoundedBox(L.postW, L.topRailH, sideRailLen, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bRail = markNamedPart(makeMesh(`bottom_side_rail_${sideTag}`, botRailGeo, matFrame));
    bRail.position.set(sx * (L.halfW - L.postW * 0.5), L.bottomRailH * 0.5, 0);
    bodyGroup.add(bRail);

    const tRail = markNamedPart(makeMesh(`top_side_rail_${sideTag}`, topRailGeo, matFrame));
    tRail.position.set(sx * (L.halfW - L.postW * 0.5), L.wallH - L.topRailH * 0.5, 0);
    bodyGroup.add(tRail);
  }
  botRailGeo.dispose();
  topRailGeo.dispose();

  // Front & rear horizontal header/sill beams
  const endBotGeo = makeRoundedBox(L.innerW, L.bottomRailH, L.postD, 0.010, 1, 2.6);
  const endTopGeo = makeRoundedBox(L.innerW, L.topRailH, L.postD, 0.010, 1, 2.6);
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'front' : 'rear';
    const eBot = markNamedPart(makeMesh(`end_sill_${zTag}`, endBotGeo, matFrame));
    eBot.position.set(0, L.bottomRailH * 0.5, sz * (L.halfD - L.postD * 0.5));
    bodyGroup.add(eBot);

    const eTop = markNamedPart(makeMesh(`end_header_${zTag}`, endTopGeo, matFrame));
    eTop.position.set(0, L.wallH - L.topRailH * 0.5, sz * (L.halfD - L.postD * 0.5));
    bodyGroup.add(eTop);
  }
  endBotGeo.dispose();
  endTopGeo.dispose();

  // 2. Floor Deck, Underbody Crossmembers & Forklift Pockets
  const floorMesh = markNamedPart(makeMesh('container_floor_deck', makeRoundedBox(L.innerW + 0.04, 0.052, L.wallD - L.postD * 1.4, 0.008, 1, 2.5), matWood));
  floorMesh.position.set(0, L.floorTopY - 0.026, 0);
  floorMesh.userData.aoOccluder = false;
  bodyGroup.add(floorMesh);

  const subFloorMesh = makeMesh('container_underbody_plate', makeRoundedBox(L.innerW + 0.02, 0.056, L.wallD - L.postD * 1.6, 0.006, 1, 2.6), matDark);
  subFloorMesh.position.set(0, 0.068, 0);
  bodyGroup.add(subFloorMesh);

  const pocketGeo = makeRecessedPanel(0.052, 0.088, 0.28, 0.014, 0.036, 0.005, { upAxis: '+x' });
  const pocketGeoR = makeRecessedPanel(0.052, 0.088, 0.28, 0.014, 0.036, 0.005, { upAxis: '-x' });
  for (const pz of [-0.62, 0.62]) {
    const pL = makeMesh(`forklift_pocket_l_${pz > 0 ? 'f' : 'b'}`, pocketGeo, matDark);
    pL.position.set(L.halfW - 0.028, L.bottomRailH * 0.48, pz);
    bodyGroup.add(pL);

    const pR = makeMesh(`forklift_pocket_r_${pz > 0 ? 'f' : 'b'}`, pocketGeoR, matDark);
    pR.position.set(-(L.halfW - 0.028), L.bottomRailH * 0.48, pz);
    bodyGroup.add(pR);
  }
  pocketGeo.dispose();
  pocketGeoR.dispose();

  // 3. Hollow Corrugated Side Walls, Rear Wall & Roof Deck (all side ribs strictly inside |x| <= 0.996)
  const sidePanelGeo = makeRoundedBox(L.sideWallThick, L.innerH + 0.02, sideRailLen + 0.02, 0.008, 1, 2.6);
  const sideRibCount = Math.max(8, Math.round(sideRailLen * 3.0));
  const sideRibSpan = sideRailLen - 0.14;
  const sideRibGeo = makeRoundedBox(0.034, L.innerH - 0.02, 0.095, 0.010, 1, 2.4);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`side_wall_${sideTag}`, sidePanelGeo, matBody));
    wall.position.set(sx * L.sideWallX, L.floorTopY + L.innerH * 0.5, 0);
    wall.userData.aoOccluder = false;
    bodyGroup.add(wall);

    for (let i = 0; i < sideRibCount; i++) {
      const t = sideRibCount > 1 ? i / (sideRibCount - 1) : 0.5;
      const rz = -sideRibSpan * 0.5 + t * sideRibSpan;
      const rib = makeMesh(`side_rib_${sideTag}_${i + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.sideWallX + 0.024), L.floorTopY + L.innerH * 0.5, rz);
      bodyGroup.add(rib);
    }

    // Air vent louvered box near front upper side wall (flush inside |x| <= 0.996)
    const vent = makeMesh(`side_vent_${sideTag}`, makeRoundedBox(0.024, 0.16, 0.18, 0.006, 1, 2.6), matDark);
    vent.position.set(sx * (L.halfW - 0.016), L.wallH - L.topRailH - 0.20, L.halfD - L.postD - 0.24);
    bodyGroup.add(vent);
  }
  sidePanelGeo.dispose();
  sideRibGeo.dispose();

  // Rear Corrugated End Wall (-Z)
  const rearWall = markNamedPart(makeMesh('rear_wall_panel', makeRoundedBox(L.innerW + 0.04, L.innerH + 0.02, 0.06, 0.008, 1, 2.6), matBody));
  rearWall.position.set(0, L.floorTopY + L.innerH * 0.5, -(L.halfD - 0.065));
  rearWall.userData.aoOccluder = false;
  bodyGroup.add(rearWall);

  const rearRibGeo = makeRoundedBox(0.105, L.innerH - 0.03, 0.036, 0.010, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const rx = -0.65 + i * 0.26;
    const rRib = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matBody);
    rRib.position.set(rx, L.floorTopY + L.innerH * 0.5, -(L.halfD - 0.035));
    bodyGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Corrugated Roof Deck (+Y)
  const roofDeck = markNamedPart(makeMesh('roof_deck_panel', makeRoundedBox(L.innerW + 0.04, 0.064, L.wallD - L.postD * 1.4, 0.008, 1, 2.6), matBody));
  roofDeck.position.set(0, L.wallH - 0.072, 0);
  roofDeck.userData.aoOccluder = false;
  bodyGroup.add(roofDeck);

  const roofRibCount = Math.max(6, Math.round(sideRailLen * 2.2));
  const roofRibGeo = makeRoundedBox(L.innerW - 0.06, 0.032, 0.11, 0.008, 1, 2.4);
  for (let i = 0; i < roofRibCount; i++) {
    const t = roofRibCount > 1 ? i / (roofRibCount - 1) : 0.5;
    const rz = -(sideRailLen - 0.22) * 0.5 + t * (sideRailLen - 0.22);
    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matBody);
    rRib.position.set(0, L.wallH - 0.036, rz);
    bodyGroup.add(rRib);
  }
  roofRibGeo.dispose();

  // Asymmetric Top-Right Corner Hazard Beacon + Cage (Hero Asymmetry & Night Focal Point)
  const beaconBase = markNamedPart(makeMesh('roof_beacon_base', makeRoundedBox(0.16, 0.042, 0.16, 0.010, 1, 2.6), matDark));
  beaconBase.position.set(-0.62, L.wallH + 0.014, L.halfD - 0.34);
  bodyGroup.add(beaconBase);

  const rBeacon = 0.052;
  const beaconCore = markNamedPart(makeMesh('roof_beacon_core', new THREE.CylinderGeometry(rBeacon * 0.62, rBeacon * 0.72, 0.095, 10), matBeacon, false));
  beaconCore.position.set(-0.62, L.wallH + 0.078, L.halfD - 0.34);
  bodyGroup.add(beaconCore);

  const beaconDome = makeMesh('roof_beacon_dome', new THREE.CylinderGeometry(rBeacon, rBeacon * 1.04, 0.12, 12), matGlass, false);
  beaconDome.position.set(-0.62, L.wallH + 0.088, L.halfD - 0.34);
  bodyGroup.add(beaconDome);

  const beaconCap = makeMesh('roof_beacon_cap', new THREE.CylinderGeometry(rBeacon * 0.92, rBeacon * 1.02, 0.024, 12), matDark);
  beaconCap.position.set(-0.62, L.wallH + 0.152, L.halfD - 0.34);
  bodyGroup.add(beaconCap);

  // Interior Ceiling LED Work Light Strip
  const ledHousing = makeMesh('interior_led_housing', makeRoundedBox(0.86, 0.036, 0.095, 0.008, 1, 2.6), matDark);
  ledHousing.position.set(0, L.wallH - L.topRailH - 0.012, L.halfD - 0.42);
  bodyGroup.add(ledHousing);
  const ledStrip = makeMesh('interior_led_strip', makeRoundedBox(0.76, 0.018, 0.056, 0.004, 1, 2.4), matLed, false);
  ledStrip.position.set(0, L.wallH - L.topRailH - 0.028, L.halfD - 0.42);
  bodyGroup.add(ledStrip);

  // 4. Side Placards & Multi-View Stencil Decals (Front, Sides, Rear, Roof)
  const matSideDecal = makeCanvasDecal('mat_container_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(22, 22, 120, h - 44);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RED', 82, h * 0.38, 108);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('LINE', 82, h * 0.68, 108);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('OP3D 408219', 164, h * 0.42, w - 188);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillStyle = '#D0D8E2';
    ctx2d.fillText('22G1  ·  MAX 30,480 KG', 164, h * 0.74, w - 188);
  }, { width: 512, height: 192, roughness: 0.44, metalness: 0.12 });

  const matRearDecal = makeCanvasDecal('mat_container_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C14E';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(14, 18, w - 28, h - 36);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · HEAVY CARGO', w * 0.5, h * 0.5, w - 48);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.10 });

  const matDoorDecal = makeCanvasDecal('mat_container_door_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#232830';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C43235';
    ctx2d.fillRect(16, 16, w - 32, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D 408219', w * 0.5, 44, w - 44);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TARE  2,240 KG', w * 0.5, 108, w - 44);
    ctx2d.fillText('NET  28,240 KG', w * 0.5, 144, w - 44);
    ctx2d.fillText('CU.CAP 33.2 M3', w * 0.5, 180, w - 44);
  }, { width: 256, height: 224, roughness: 0.42, metalness: 0.08 });

  const placardGeo = makeRoundedBox(0.036, 0.42, 1.08, 0.006, 1, 2.6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const placard = makeMesh(`side_placard_${sideTag}`, placardGeo, matFrame);
    placard.position.set(sx * (L.halfW - 0.025), L.floorTopY + L.innerH * 0.62, -0.18);
    bodyGroup.add(placard);
    mountSurfaceDecal(`side_decal_${sideTag}`, placard, matSideDecal, [1.02, 0.38], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.003,
      parent: bodyGroup
    });
  }
  placardGeo.dispose();

  const rearPlacard = makeMesh('rear_placard', makeRoundedBox(1.16, 0.28, 0.036, 0.006, 1, 2.6), matFrame);
  rearPlacard.position.set(0, L.floorTopY + L.innerH * 0.58, -(L.halfD - 0.024));
  bodyGroup.add(rearPlacard);
  mountSurfaceDecal('rear_decal_sign', rearPlacard, matRearDecal, [1.10, 0.24], {
    face: '-z',
    surfaceOffset: 0.004,
    parent: bodyGroup
  });

  const roofPlacard = makeMesh('roof_placard', makeRoundedBox(1.12, 0.024, 0.42, 0.006, 1, 2.6), matFrame);
  roofPlacard.position.set(0.08, L.wallH - 0.026, -0.22);
  bodyGroup.add(roofPlacard);
  mountSurfaceDecal('roof_decal_id', roofPlacard, matSideDecal, [1.04, 0.38], {
    face: '+y',
    surfaceOffset: 0.004,
    parent: bodyGroup
  });

  // 5. Articulated Double Cargo Doors (door_l_pivot & door_r_pivot, Zeroed Rest Pose)
  const leafW = L.doorHalfW - 0.012;
  const leafThick = 0.068;
  const maxOpenRad = 1.48;
  const rRod = 0.015;
  const rHinge = 0.020;

  function buildDoorLeaf(side) {
    const isLeft = side === 'l';
    const xSign = isLeft ? -1 : 1;
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const hingeX = xSign * L.doorHalfW;
    const openRotY = isLeft ? -openAmount * maxOpenRad : openAmount * maxOpenRad;

    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.floorTopY, L.doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [-95, 0] } : { y: [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const off = makeOffsetGroup(pivot, `${side}_door_open_offset`, { rot: [0, openRotY, 0] });
    const dirX = isLeft ? 1 : -1;

    const leafPanel = markNamedPart(makeMesh(`cargo_door_leaf_${side}`, makeRoundedBox(leafW, L.doorH, leafThick, 0.010, 2, 2.6), matBody));
    leafPanel.position.set(dirX * leafW * 0.5, L.doorH * 0.5, 0);
    off.add(leafPanel);

    // Horizontal recessed/embossed door stiffening ribs
    const ribGeo = makeRoundedBox(leafW - 0.12, 0.14, 0.022, 0.006, 1, 2.5);
    for (let i = 0; i < 3; i++) {
      const ry = L.doorH * (0.24 + i * 0.26);
      const rib = makeMesh(`door_rib_${side}_${i + 1}`, ribGeo, matFrame);
      rib.position.set(dirX * leafW * 0.5, ry, leafThick * 0.5 + 0.006);
      off.add(rib);
    }
    ribGeo.dispose();

    // Dark rubber seal along meeting edge
    const gasket = makeMesh(`door_gasket_${side}`, makeRoundedBox(0.020, L.doorH - 0.02, leafThick + 0.010, 0.004, 1, 2.6), matDark);
    gasket.position.set(dirX * (leafW - 0.008), L.doorH * 0.5, 0);
    off.add(gasket);

    // 2 vertical galvanized steel cam-locking bars + handles
    const rodGeo = new THREE.CylinderGeometry(rRod, rRod, L.doorH - 0.06, 8);
    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.072, 0.044, 0.006, 1, 2.8));
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.032, 0.024, 0.006, 1, 2.8));

    for (const [ri, frac] of [[1, 0.34], [2, 0.72]]) {
      const rx = dirX * leafW * frac;
      const rod = makeMesh(`door_lock_rod_${side}_${ri}`, rodGeo, matHardware);
      rod.position.set(rx, L.doorH * 0.5, leafThick * 0.5 + 0.032);
      off.add(rod);

      for (const ky of [0.06, L.doorH - 0.06]) {
        const keeper = makeMesh(`door_cam_keeper_${side}_${ri}_${ky > 0.5 ? 't' : 'b'}`, keeperGeo, matHardware);
        keeper.position.set(rx, ky, leafThick * 0.5 + 0.022);
        off.add(keeper);
      }

      const handle = makeMesh(`door_lock_handle_${side}_${ri}`, handleGeo, matHardware);
      handle.position.set(rx - dirX * 0.075, L.doorH * 0.34, leafThick * 0.5 + 0.046);
      off.add(handle);
    }
    rodGeo.dispose();
    keeperGeo.dispose();
    handleGeo.dispose();

    // 3 heavy hinge knuckles along outer pivot edge
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.095, 8);
    for (let hi = 0; hi < 3; hi++) {
      const hy = L.doorH * (0.16 + hi * 0.34);
      const hinge = makeMesh(`door_hinge_${side}_${hi + 1}`, hingeGeo, matHardware);
      hinge.position.set(0, hy, leafThick * 0.5 + 0.006);
      off.add(hinge);
    }
    hingeGeo.dispose();

    // Door placard decal on upper outer bay
    if (!isLeft) {
      mountSurfaceDecal('door_r_manifest_decal', leafPanel, matDoorDecal, [0.42, 0.36], {
        face: '+z',
        offsetUV: [0.02, L.doorH * 0.24],
        surfaceOffset: 0.018,
        parent: off
      });
    }

    return off;
  }

  const doorLOff = buildDoorLeaf('l');
  const doorROff = buildDoorLeaf('r');

  // 6. Optional Interior Cargo Pallets & Stacked Crates (hasCargoPallets structure knob)
  if (hasCargoPallets) {
    const cargoGroup = makeGroup('interior_cargo_group');
    animGroup.add(cargoGroup);

    const palletW = 1.16;
    const palletD = 0.96;
    const palletH = 0.13;
    const zSlots = L.wallD >= 3.4 ? [-0.68, 0.52] : [-0.12];

    const stringerGeo = makeRoundedBox(0.095, 0.095, palletD, 0.006, 1, 2.5);
    const deckGeo = makeRoundedBox(palletW, 0.036, 0.15, 0.005, 1, 2.5);
    const crateLargeGeo = makeRoundedBox(0.54, 0.52, 0.54, 0.014, 1, 2.6);
    const crateSmallGeo = makeRoundedBox(0.44, 0.38, 0.42, 0.012, 1, 2.6);
    const strapGeo = makeRoundedBox(0.556, 0.032, 0.556, 0.004, 1, 2.8);

    for (let pi = 0; pi < zSlots.length; pi++) {
      const pz = zSlots[pi];
      const px = pi === 0 ? -0.06 : 0.05;
      const pBaseY = L.floorTopY - 0.008;

      for (const sx of [-0.48, 0, 0.48]) {
        const st = makeMesh(`pallet_${pi + 1}_stringer_${sx === 0 ? 'c' : sx > 0 ? 'l' : 'r'}`, stringerGeo, matWood);
        st.position.set(px + sx, pBaseY + 0.048, pz);
        cargoGroup.add(st);
      }
      for (let di = 0; di < 4; di++) {
        const dz = -0.36 + di * 0.24;
        const deck = makeMesh(`pallet_${pi + 1}_deck_${di + 1}`, deckGeo, matWood);
        deck.position.set(px, pBaseY + palletH - 0.018, pz + dz);
        cargoGroup.add(deck);
      }

      const crateY = pBaseY + palletH - 0.008;
      const c1 = markNamedPart(makeMesh(`cargo_crate_${pi + 1}_a`, crateLargeGeo, matCrate));
      c1.position.set(px - 0.26, crateY + 0.26, pz - 0.04);
      c1.rotation.y = (rand() - 0.5) * 0.08;
      cargoGroup.add(c1);

      const strap1 = makeMesh(`cargo_strap_${pi + 1}_a`, strapGeo, matDark);
      strap1.position.set(c1.position.x, crateY + 0.26, c1.position.z);
      strap1.rotation.y = c1.rotation.y;
      cargoGroup.add(strap1);

      const c2 = makeMesh(`cargo_crate_${pi + 1}_b`, crateSmallGeo, matWood);
      c2.position.set(px + 0.28, crateY + 0.19, pz + 0.08);
      c2.rotation.y = (rand() - 0.5) * 0.10;
      cargoGroup.add(c2);

      if (pi === 0) {
        const cTop = makeMesh('cargo_crate_top_1', crateSmallGeo, matCrate);
        cTop.position.set(px - 0.24, crateY + 0.52 + 0.182, pz - 0.02);
        cTop.rotation.y = 0.09;
        cargoGroup.add(cTop);
      }
    }

    stringerGeo.dispose();
    deckGeo.dispose();
    crateLargeGeo.dispose();
    crateSmallGeo.dispose();
    strapGeo.dispose();
  }

  // 7. Standard 2m Modular Snap & Container Sockets
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [0, L.floorTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

  // 8. Analytical Colliders (Body + Articulated Doors)
  addAutoCollider(bodyGroup, { name: 'col_container_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'mechanism' });
  addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}