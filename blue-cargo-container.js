// Asset: blue_cargo_container | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2m-grid modular blue ISO shipping cargo container with articulated double cam-lock doors,
// corrugated Corten steel shell, hollow plywood-decked interior, and optional stacked cargo pallets.

export const meta = {
  id: 'blue_cargo_container',
  name: 'Blue Cargo Container',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_container', 'stackable_freight', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'cargo', 'container', 'shipping', 'industrial', 'port', 'blue'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular snap point for side-by-side container yard rows',
    snap_right: 'Right 2m modular snap point for side-by-side container yard rows',
    interior_socket: 'Center of hollow plywood cargo floor for pallets, crates, or loot props',
    top_stack: 'Top center of container roof for stacking upper containers or roof beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_blue',
      options: ['ocean_blue', 'cobalt_freight', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 4.0,
      min: 3.0,
      max: 5.0,
      step: 0.5
    },
    containerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.2,
      max: 2.6,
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
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Ocean Blue Freight Container',
      values: {
        colorway: 'ocean_blue',
        accentColor: '',
        containerLength: 4.0,
        containerHeight: 2.4,
        hasCargoPallets: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Arctic Unit',
      values: {
        colorway: 'arctic_slate',
        accentColor: '',
        containerLength: 3.0,
        containerHeight: 2.2,
        hasCargoPallets: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Long High-Cube Open Freight',
      values: {
        colorway: 'cobalt_freight',
        accentColor: '',
        containerLength: 5.0,
        containerHeight: 2.6,
        hasCargoPallets: true,
        openAmount: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Dockyard Loading Bay',
      values: {
        colorway: 'ocean_blue',
        accentColor: '#FF9E2C',
        containerLength: 4.5,
        containerHeight: 2.4,
        hasCargoPallets: true,
        openAmount: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid-Length Empty High-Cube',
      values: {
        colorway: 'cobalt_freight',
        accentColor: '#00E5FF',
        containerLength: 3.5,
        containerHeight: 2.6,
        hasCargoPallets: false,
        openAmount: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'heavy_pallet_rack_2m',
    'wooden_cargo_pallet_stack',
    'industrial_forklift_truck',
    'port_gantry_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_blue', 'cobalt_freight', 'arctic_slate'], 'ocean_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 3.0, 5.0, 4.0);
  const containerHeight = clamp(options.containerHeight, 2.2, 2.6, 2.4);
  const hasCargoPallets = options.hasCargoPallets !== undefined ? Boolean(options.hasCargoPallets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    containerLength,
    containerHeight,
    hasCargoPallets,
    openAmount,
    nightMode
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
    ocean_blue: {
      primary: '#235FA8',
      frame: '#18427A',
      metal: '#B8C4D0',
      rubber: '#2A2F38',
      wood: '#9C6B3F',
      crate: '#C89B62',
      beacon: '#FF9E2C'
    },
    cobalt_freight: {
      primary: '#1B4B96',
      frame: '#12336B',
      metal: '#C2CDD8',
      rubber: '#252A33',
      wood: '#8F6037',
      crate: '#B88952',
      beacon: '#FF9E2C'
    },
    arctic_slate: {
      primary: '#3B729E',
      frame: '#295173',
      metal: '#B4C0CC',
      rubber: '#2E343D',
      wood: '#A67A4C',
      crate: '#D1A972',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallH = containerHeight;
  const wallD = containerLength;
  const cornerW = 0.18;
  const cornerH = 0.16;
  const cornerD = 0.18;
  const postW = 0.13;
  const floorTopY = 0.16;
  const roofBotY = wallH - 0.14;
  const doorClearW = wallW - postW * 2 - 0.06;
  const doorClearH = roofBotY - floorTopY - 0.02;
  const doorHalfW = doorClearW * 0.5;
  const doorZ = wallD * 0.5 - 0.055;
  const rLockBar = 0.015;
  const rHingePin = 0.014;

  const L = strictLayout({
    wallW,
    wallH,
    wallD,
    cornerW,
    cornerH,
    cornerD,
    postW,
    floorTopY,
    roofBotY,
    doorClearW,
    doorClearH,
    doorHalfW,
    doorZ,
    rLockBar,
    rHingePin,
    hasCargoPallets
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const weatherMode = roleProfile.weatheringPreset || 'subtle';

  const matPrimary = makeMat('mat_cargo_steel', 'primary_surface', {
    color: pal.primary,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: weatherMode,
    aoYRange: [0, L.wallH]
  });
  const matFrame = makeMat('mat_cargo_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.62,
    metalness: 0.18,
    weathering: weatherMode,
    aoYRange: [0, L.wallH]
  });
  const matMetal = makeMat('mat_cargo_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cargo_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_cargo_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCrate = makeMat('mat_cargo_crate', 'cloth_accent', {
    color: pal.crate,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBeacon = makeMat('mat_cargo_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cargo_steel) matByName.mat_cargo_steel.color.set(p.primary);
    if (matByName.mat_cargo_frame) matByName.mat_cargo_frame.color.set(p.frame);
    if (matByName.mat_cargo_metal) matByName.mat_cargo_metal.color.set(p.metal);
    if (matByName.mat_cargo_rubber) matByName.mat_cargo_rubber.color.set(p.rubber);
    if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
    if (matByName.mat_cargo_crate) matByName.mat_cargo_crate.color.set(p.crate);
    if (matByName.mat_cargo_beacon) {
      matByName.mat_cargo_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cargo_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cargo_beacon, bHex, 1.55);
    }
  });

  // 1. ISO Corner Castings (8 corners, flush at x = ±1.000m for seamless 2m grid snap)
  const castingGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cornerW, L.cornerH, L.cornerD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })
  );
  const lockHoleGeo = makeRoundedBox(0.085, 0.012, 0.055, 0.004, 1, 2.4);
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cx = sx * (L.wallW * 0.5 - L.cornerW * 0.5);
      const cz = sz * (L.wallD * 0.5 - L.cornerD * 0.5);

      const botCast = makeMesh(`corner_casting_bot_${xTag}_${zTag}`, castingGeo, matMetal);
      botCast.position.set(cx, L.cornerH * 0.5, cz);
      animGroup.add(botCast);

      const topCast = makeMesh(`corner_casting_top_${xTag}_${zTag}`, castingGeo, matMetal);
      topCast.position.set(cx, L.wallH - L.cornerH * 0.5, cz);
      animGroup.add(topCast);

      const topLock = makeMesh(`corner_twistlock_${xTag}_${zTag}`, lockHoleGeo, matRubber);
      topLock.position.set(cx, L.wallH - 0.003, cz);
      animGroup.add(topLock);
    }
  }
  castingGeo.dispose();
  lockHoleGeo.dispose();

  // 2. Primary Structural Frame (4 corner posts, side rails, end headers & sills)
  const postH = L.wallH - L.cornerH * 2 + 0.02;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`frame_post_${xTag}_${zTag}`, postGeo, matFrame));
      post.position.set(
        sx * (L.wallW * 0.5 - L.postW * 0.5 - 0.008),
        L.wallH * 0.5,
        sz * (L.wallD * 0.5 - L.postW * 0.5 - 0.008)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const railLenZ = L.wallD - L.cornerD * 2 + 0.02;
  const botSideRailGeo = makeRoundedBox(0.13, L.cornerH - 0.012, railLenZ, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const topSideRailGeo = makeRoundedBox(0.12, L.cornerH - 0.02, railLenZ, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const bRail = markNamedPart(makeMesh(`frame_bot_rail_${xTag}`, botSideRailGeo, matFrame));
    bRail.position.set(sx * (L.wallW * 0.5 - 0.065), L.cornerH * 0.5, 0);
    animGroup.add(bRail);

    const tRail = markNamedPart(makeMesh(`frame_top_rail_${xTag}`, topSideRailGeo, matFrame));
    tRail.position.set(sx * (L.wallW * 0.5 - 0.064), L.wallH - (L.cornerH - 0.02) * 0.5 - 0.006, 0);
    animGroup.add(tRail);
  }
  botSideRailGeo.dispose();
  topSideRailGeo.dispose();

  const endSpanX = L.wallW - L.cornerW * 2 + 0.02;
  const endHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(endSpanX, L.cornerH - 0.016, 0.14, 0.010, 1, smoothVal));
  const endSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(endSpanX, L.cornerH - 0.012, 0.14, 0.010, 1, smoothVal));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'front' : 'rear';
    const hdr = markNamedPart(makeMesh(`frame_header_${zTag}`, endHeaderGeo, matFrame));
    hdr.position.set(0, L.wallH - (L.cornerH - 0.016) * 0.5 - 0.004, sz * (L.wallD * 0.5 - 0.08));
    animGroup.add(hdr);

    const sill = markNamedPart(makeMesh(`frame_sill_${zTag}`, endSillGeo, matFrame));
    sill.position.set(0, (L.cornerH - 0.012) * 0.5, sz * (L.wallD * 0.5 - 0.08));
    animGroup.add(sill);
  }
  endHeaderGeo.dispose();
  endSillGeo.dispose();

  // Forklift pockets along bottom side rails (inset inside |x| <= 0.997m)
  const pocketGeo = makeRoundedBox(0.024, 0.088, 0.28, 0.006, 1, 2.4);
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const [pi, pz] of [[1, -0.58], [2, 0.58]]) {
      const pocket = makeMesh(`forklift_pocket_${xTag}_${pi}`, pocketGeo, matRubber);
      pocket.position.set(sx * 0.985, 0.068, pz);
      animGroup.add(pocket);
    }
  }
  pocketGeo.dispose();

  // 3. Hollow Interior Floor Deck, Side Walls, Rear Bulkhead & Corrugated Roof (aoOccluder = false)
  const floorDeckGeo = makeRoundedBox(L.wallW - 0.24, 0.055, L.wallD - 0.22, 0.006, 1, 2.4);
  const floorDeck = markNamedPart(makeMesh('interior_plywood_floor', floorDeckGeo, matWood));
  floorDeck.position.set(0, L.floorTopY - 0.0275, 0);
  floorDeck.userData.aoOccluder = false;
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  const sidePanelH = L.wallH - L.cornerH * 2 + 0.04;
  const sidePanelD = L.wallD - L.postW * 2 + 0.02;
  const sidePanelGeo = makeRoundedBox(0.045, sidePanelH, sidePanelD, 0.006, 1, smoothVal);
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const sWall = markNamedPart(makeMesh(`side_wall_${xTag}`, sidePanelGeo, matPrimary));
    sWall.position.set(sx * (L.wallW * 0.5 - 0.068), L.wallH * 0.5, 0);
    sWall.userData.aoOccluder = false;
    animGroup.add(sWall);
  }
  sidePanelGeo.dispose();

  // Corrugated steel vertical ribs along both outer side walls (strictly within |x| <= 0.992m)
  const sideRibCount = Math.max(9, Math.round(sidePanelD * 3.4));
  const ribPitchZ = (sidePanelD - 0.22) / (sideRibCount - 1);
  const ribW = Math.min(0.11, ribPitchZ * 0.54);
  const sideRibGeo = makeBeveledExtrude(
    [[-ribW * 0.5, 0], [ribW * 0.5, 0], [ribW * 0.34, 0.036], [-ribW * 0.34, 0.036]],
    sidePanelH - 0.05,
    0.004,
    { axis: 'y', cornerRadius: 0.004, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < sideRibCount; i++) {
      const rz = -(sidePanelD - 0.22) * 0.5 + i * ribPitchZ;
      const rib = makeMesh(`side_rib_${xTag}_${i + 1}`, sideRibGeo, matPrimary);
      rib.position.set(sx * (L.wallW * 0.5 - 0.046), L.wallH * 0.5, rz);
      rib.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Side steel stencil nameplates (proud of ribs at |x| = 0.992m, hosting clean unobstructed decals)
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.42, 1.32, 0.004, 1, 2.4));
  const matSideDecal = makeCanvasDecal('mat_cargo_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#143866';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, 96, h - 48);
    ctx2d.fillStyle = '#143866';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP', 72, h * 0.5, 84);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OCEANLINE', 142, h * 0.39, w - 166);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ISO 22G1 · FREIGHT 4028', 144, h * 0.72, w - 168);
  }, { width: 512, height: 160, roughness: 0.44, metalness: 0.08 });

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`side_stencil_plate_${xTag}`, sidePlateGeo, matFrame);
    plate.position.set(sx * 0.985, L.wallH * 0.62, -L.wallD * 0.12);
    animGroup.add(plate);
    mountSurfaceDecal(`side_logo_decal_${xTag}`, plate, matSideDecal, [1.24, 0.36], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.003,
      parent: animGroup
    });

    // Side upper air vent louver near front right/left
    const vent = makeMesh(`side_vent_${xTag}`, makeRoundedBox(0.020, 0.16, 0.22, 0.005, 1, 2.4), matRubber);
    vent.position.set(sx * 0.982, L.wallH - 0.34, L.wallD * 0.5 - 0.38);
    animGroup.add(vent);
  }
  sidePlateGeo.dispose();

  // Rear Bulkhead Wall (-Z) with vertical corrugations and rear ID plate
  const rearWallGeo = makeRoundedBox(L.wallW - L.postW * 2 + 0.02, sidePanelH, 0.048, 0.006, 1, smoothVal);
  const rearWall = markNamedPart(makeMesh('rear_bulkhead_wall', rearWallGeo, matPrimary));
  rearWall.position.set(0, L.wallH * 0.5, -L.wallD * 0.5 + 0.068);
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearRibCount = 7;
  const rearRibGeo = makeRoundedBox(0.11, sidePanelH - 0.06, 0.036, 0.006, 1, 2.5);
  for (let i = 0; i < rearRibCount; i++) {
    const rx = -0.72 + (i * 1.44) / (rearRibCount - 1);
    const rRib = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matPrimary);
    rRib.position.set(rx, L.wallH * 0.5, -L.wallD * 0.5 + 0.036);
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const rearPlate = makeMesh('rear_id_plate', makeRoundedBox(0.68, 0.26, 0.016, 0.004, 1, 2.4), matFrame);
  rearPlate.position.set(0, L.wallH * 0.68, -L.wallD * 0.5 + 0.016);
  animGroup.add(rearPlate);

  const matRearDecal = makeCanvasDecal('mat_cargo_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18427A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D 402819', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('TARE 2,280 KG · 22G1', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.08 });
  mountSurfaceDecal('rear_id_decal', rearPlate, matRearDecal, [0.62, 0.22], {
    face: '-z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // Corrugated Roof Panel (+Y top-down polish)
  const roofPanelGeo = makeRoundedBox(L.wallW - 0.22, 0.045, L.wallD - 0.22, 0.006, 1, smoothVal);
  const roofPanel = markNamedPart(makeMesh('cargo_roof_panel', roofPanelGeo, matPrimary));
  roofPanel.position.set(0, L.wallH - 0.068, 0);
  roofPanel.userData.aoOccluder = false;
  animGroup.add(roofPanel);
  roofPanelGeo.dispose();

  const roofRibCount = Math.max(8, Math.round(L.wallD * 2.8));
  const roofRibGeo = makeRoundedBox(L.wallW - 0.28, 0.028, 0.11, 0.005, 1, 2.5);
  for (let i = 0; i < roofRibCount; i++) {
    const rz = -(L.wallD - 0.48) * 0.5 + (i * (L.wallD - 0.48)) / (roofRibCount - 1);
    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matPrimary);
    rRib.position.set(0, L.wallH - 0.036, rz);
    animGroup.add(rRib);
  }
  roofRibGeo.dispose();

  // 4. Front Door Gasket Surround & Header Status Beacon (Night Mode + Focal Affordance)
  const gasketSideGeo = makeRoundedBox(0.032, L.doorClearH + 0.04, 0.05, 0.004, 1, 2.4);
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`door_gasket_${sx > 0 ? 'l' : 'r'}`, gasketSideGeo, matRubber);
    gSide.position.set(sx * (L.doorHalfW + 0.016), L.floorTopY + L.doorClearH * 0.5, L.doorZ - 0.02);
    animGroup.add(gSide);
  }
  gasketSideGeo.dispose();

  const beaconMount = makeMesh('header_beacon_mount', makeRoundedBox(0.24, 0.075, 0.06, 0.008, 1, 2.5), matRubber);
  beaconMount.position.set(0, L.wallH - 0.08, L.wallD * 0.5 + 0.015);
  animGroup.add(beaconMount);

  const beaconLens = markNamedPart(makeMesh('header_status_beacon', makeRoundedBox(0.18, 0.042, 0.034, 0.008, 1, 2.6), matBeacon, false));
  beaconLens.position.set(0, L.wallH - 0.08, L.wallD * 0.5 + 0.044);
  animGroup.add(beaconLens);

  const interiorLedBar = makeMesh('interior_ceiling_led', makeRoundedBox(0.12, 0.024, L.wallD * 0.52, 0.005, 1, 2.4), matBeacon, false);
  interiorLedBar.position.set(0, L.roofBotY + 0.022, 0.15);
  animGroup.add(interiorLedBar);

  // 5. Articulated Double Cargo Doors (door_l_pivot at -X, door_r_pivot at +X)
  const leafW = L.doorHalfW - 0.012;
  const leafH = L.doorClearH - 0.016;
  const leafD = 0.056;
  const openRad = openAmount * 1.92;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHalfW, L.floorTopY + 0.01, L.doorZ], {
    role: 'door_hinge_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-130, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openRad, 0] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorHalfW, L.floorTopY + 0.01, L.doorZ], {
    role: 'door_hinge_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 130] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openRad, 0] });

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, leafD, 0.010, 2, smoothVal));
  const doorPanelRibGeo = makeRoundedBox(leafW - 0.14, 0.12, 0.024, 0.005, 1, 2.5);
  const gasketLipGeo = makeRoundedBox(0.026, leafH + 0.012, leafD + 0.014, 0.004, 1, 2.4);
  const lockRodGeo = new THREE.CylinderGeometry(L.rLockBar, L.rLockBar, leafH + 0.06, 8);
  const camKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.072, 0.048, 0.006, 1, 2.5));
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.024, 0.005, 1, 2.5));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.095, 8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.056, 0.022, 0.005, 1, 2.5));

  const doorConfigs = [
    { tag: 'l', dirX: 1, host: doorLOff },
    { tag: 'r', dirX: -1, host: doorROff }
  ];
  let rightDoorLeafMesh = null;

  for (const cfg of doorConfigs) {
    const cx = cfg.dirX * (leafW * 0.5 + 0.004);
    const cy = leafH * 0.5;

    const leafMesh = markNamedPart(makeMesh(`cargo_door_leaf_${cfg.tag}`, leafGeo, matPrimary));
    leafMesh.position.set(cx, cy, 0);
    cfg.host.add(leafMesh);
    if (cfg.tag === 'r') rightDoorLeafMesh = leafMesh;

    // Center meeting rubber seal
    const seal = makeMesh(`door_center_seal_${cfg.tag}`, gasketLipGeo, matRubber);
    seal.position.set(cfg.dirX * (leafW + 0.002), cy, 0);
    cfg.host.add(seal);

    // Horizontal corrugated recesses on lower & mid door panel
    for (const [ri, ryFrac] of [[1, 0.18], [2, 0.34], [3, 0.50]]) {
      const dRib = makeMesh(`door_rib_${cfg.tag}_${ri}`, doorPanelRibGeo, matFrame);
      dRib.position.set(cx, leafH * ryFrac, leafD * 0.5 + 0.004);
      cfg.host.add(dRib);
    }

    // 3 heavy external hinge knuckles + straps on hinge side
    for (const [hi, hyFrac] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
      const knuckle = makeMesh(`door_hinge_pin_${cfg.tag}_${hi}`, hingeKnuckleGeo, matMetal);
      knuckle.position.set(0, leafH * hyFrac, leafD * 0.5 + 0.012);
      cfg.host.add(knuckle);

      const strap = makeMesh(`door_hinge_strap_${cfg.tag}_${hi}`, hingeStrapGeo, matMetal);
      strap.position.set(cfg.dirX * 0.075, leafH * hyFrac, leafD * 0.5 + 0.010);
      cfg.host.add(strap);
    }

    // Dual vertical galvanized steel cam-lock bars + keepers + lever handles
    for (const [bi, bxFrac] of [[1, 0.34], [2, 0.78]]) {
      const bx = cfg.dirX * (leafW * bxFrac);
      const rod = makeMesh(`door_lock_rod_${cfg.tag}_${bi}`, lockRodGeo, matMetal);
      rod.position.set(bx, cy, leafD * 0.5 + 0.030);
      cfg.host.add(rod);

      const topKeep = makeMesh(`door_cam_top_${cfg.tag}_${bi}`, camKeeperGeo, matMetal);
      topKeep.position.set(bx, leafH - 0.02, leafD * 0.5 + 0.022);
      cfg.host.add(topKeep);

      const botKeep = makeMesh(`door_cam_bot_${cfg.tag}_${bi}`, camKeeperGeo, matMetal);
      botKeep.position.set(bx, 0.02, leafD * 0.5 + 0.022);
      cfg.host.add(botKeep);

      const handle = makeMesh(`door_lock_handle_${cfg.tag}_${bi}`, handleBarGeo, matMetal);
      handle.position.set(bx - cfg.dirX * 0.075, leafH * 0.42, leafD * 0.5 + 0.044);
      cfg.host.add(handle);
    }
  }

  leafGeo.dispose();
  doorPanelRibGeo.dispose();
  gasketLipGeo.dispose();
  lockRodGeo.dispose();
  camKeeperGeo.dispose();
  handleBarGeo.dispose();
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  // Front right door manifest & ISO data plate decal (positioned cleanly in upper bay)
  if (rightDoorLeafMesh) {
    const matDoorDecal = makeCanvasDecal('mat_cargo_door_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4F7FA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#18427A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.fillRect(16, 16, w - 32, 46);
      ctx2d.fillStyle = '#111822';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ISO CARGO 22G1', w * 0.5, 39, w - 44);
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('OP3D 402819-0', w * 0.5, 96, w - 44);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillStyle = '#2A3340';
      ctx2d.fillText('MAX GROSS 30,480 KG', w * 0.5, 140, w - 44);
      ctx2d.fillText('NET PAYLOAD 28,200 KG', w * 0.5, 174, w - 44);
    }, { width: 256, height: 210, roughness: 0.42, metalness: 0.06 });

    mountSurfaceDecal('door_manifest_decal', rightDoorLeafMesh, matDoorDecal, [0.30, 0.25], {
      face: '+z',
      offsetUV: [-0.04, leafH * 0.24],
      surfaceOffset: 0.0045,
      parent: doorROff
    });
  }

  // 6. Optional Interior Stacked Cargo Pallets & Strapped Freight Crates (structure knob)
  if (L.hasCargoPallets) {
    const palletCount = L.wallD >= 4.5 ? 3 : 2;
    const palletW = 1.18;
    const palletD = 0.96;
    const palletH = 0.13;
    const stringerGeo = makeRoundedBox(0.085, 0.095, palletD, 0.005, 1, 2.4);
    const slatGeo = makeRoundedBox(palletW, 0.035, 0.14, 0.004, 1, 2.4);
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.56, 0.44, 0.012, 1, 2.6));
    const strapGeo = makeRoundedBox(0.54, 0.58, 0.035, 0.004, 1, 2.4);

    for (let pi = 0; pi < palletCount; pi++) {
      const pz = -L.wallD * 0.5 + 0.78 + pi * 1.18;
      if (pz + palletD * 0.5 > L.wallD * 0.5 - 0.26) continue;
      const py = L.floorTopY - 0.008;

      for (const [si, sx] of [[1, -0.48], [2, 0], [3, 0.48]]) {
        const str = makeMesh(`pallet_${pi + 1}_stringer_${si}`, stringerGeo, matWood);
        str.position.set(sx, py + 0.0475, pz);
        animGroup.add(str);
      }
      for (const [di, dz] of [[1, -0.36], [2, 0], [3, 0.36]]) {
        const slat = makeMesh(`pallet_${pi + 1}_slat_${di}`, slatGeo, matWood);
        slat.position.set(0, py + 0.095 + 0.0175, pz + dz);
        animGroup.add(slat);
      }

      // Seated freight crates on pallet deck (embed 0.008m onto slats)
      const crateY = py + palletH + 0.28 - 0.008;
      const crateOffsets = pi % 2 === 0 ? [-0.28, 0.28] : [-0.24, 0.30];
      for (let ci = 0; ci < crateOffsets.length; ci++) {
        const cx = crateOffsets[ci];
        const crate = markNamedPart(makeMesh(`cargo_crate_${pi + 1}_${ci + 1}`, crateGeo, matCrate));
        crate.position.set(cx, crateY, pz + (ci === 0 ? -0.06 : 0.08));
        animGroup.add(crate);

        const strap = makeMesh(`cargo_crate_strap_${pi + 1}_${ci + 1}`, strapGeo, matRubber);
        strap.position.set(cx, crateY, pz + (ci === 0 ? -0.06 : 0.08));
        animGroup.add(strap);
      }
    }

    stringerGeo.dispose();
    slatGeo.dispose();
    crateGeo.dispose();
    strapGeo.dispose();
  }

  // 7. Standard 2m Modular & Container Sockets + Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.02, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cargo_container',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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