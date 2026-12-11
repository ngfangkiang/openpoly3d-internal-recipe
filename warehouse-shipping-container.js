// Asset: warehouse_shipping_container | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m-wide ISO shipping container with hollow interior, articulated double cargo doors, and seated cargo pallets.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Grid Lock: 2.000m X-width | Zeroed Rest Pose

export const meta = {
  id: 'warehouse_shipping_container',
  name: 'Warehouse Shipping Container',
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
  affordances: ['modular_2m_snap', 'openable_container', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'shipping_container', 'cargo', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular bay mating face for side-by-side container rows',
    snap_right: 'Right 2.0m modular bay mating face for side-by-side container rows',
    top_stack: 'Top center of container roof for stacking upper containers or rooftop gear',
    interior_socket: 'Interior floor center for placing extra cargo crates or loot props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'freight_crimson',
      options: ['freight_crimson', 'port_cobalt', 'industrial_ochre', 'cargo_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.2,
      max: 2.8,
      step: 0.2
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 4.0,
      min: 3.2,
      max: 4.8,
      step: 0.4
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Freight Crimson 20ft',
      values: {
        colorway: 'freight_crimson',
        accentColor: '',
        containerHeight: 2.6,
        containerLength: 4.0,
        hasCargoPallets: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Cobalt',
      values: {
        colorway: 'port_cobalt',
        accentColor: '',
        containerHeight: 2.2,
        containerLength: 3.2,
        hasCargoPallets: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'High-Cube Ochre Loaded',
      values: {
        colorway: 'industrial_ochre',
        accentColor: '',
        containerHeight: 2.8,
        containerLength: 4.8,
        hasCargoPallets: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Dock Cobalt Open',
      values: {
        colorway: 'port_cobalt',
        accentColor: '#FF9E2C',
        containerHeight: 2.6,
        containerLength: 4.4,
        hasCargoPallets: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Forest Depot Utility',
      values: {
        colorway: 'cargo_forest',
        accentColor: '#00E5FF',
        containerHeight: 2.4,
        containerLength: 4.0,
        hasCargoPallets: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'wooden_cargo_pallet',
    'warehouse_loading_dock',
    'forklift_safety_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['freight_crimson', 'port_cobalt', 'industrial_ochre', 'cargo_forest'], 'freight_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerHeight = clamp(options.containerHeight, 2.2, 2.8, 2.6);
  const containerLength = clamp(options.containerLength, 3.2, 4.8, 4.0);
  const hasCargoPallets = options.hasCargoPallets !== undefined ? Boolean(options.hasCargoPallets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, containerHeight, containerLength, hasCargoPallets, openAmount, nightMode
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
    freight_crimson: { body: '#A83834', frame: '#7A2724', hardware: '#B8C4D0', rubber: '#262B32', wood: '#9C6B3F', crate: '#C99B62', beacon: '#FF9E2C', code: 'OP3D 408219' },
    port_cobalt:     { body: '#2C5C9A', frame: '#1F4270', hardware: '#C0CCD8', rubber: '#242930', wood: '#96663B', crate: '#CFA26A', beacon: '#00E5FF', code: 'OP3D 219044' },
    industrial_ochre:{ body: '#C4842D', frame: '#8F5E1E', hardware: '#B4C0CC', rubber: '#282D34', wood: '#8E5F36', crate: '#B88952', beacon: '#FF9E2C', code: 'OP3D 774102' },
    cargo_forest:    { body: '#366E4C', frame: '#254E35', hardware: '#B8C4D0', rubber: '#252A31', wood: '#9C6B3F', crate: '#C4965E', beacon: '#3FB950', code: 'OP3D 551830' }
  };
  const pal = PALETTES[colorway] || PALETTES.freight_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smoothVal = roleProfile.smoothness || 2.5;

  const wallW = 2.0;
  const halfW = 1.0;
  const halfL = containerLength * 0.5;
  const castS = 0.18;
  const railH = 0.16;
  const postW = 0.16;
  const floorTopY = 0.165;
  const portalW = wallW - castS * 2.0;
  const portalH = containerHeight - railH * 2.0;
  const doorLeafW = portalW * 0.5 - 0.014;
  const doorLeafH = portalH - 0.024;
  const doorThick = 0.056;
  const doorHingeX = portalW * 0.5;
  const doorHingeZ = halfL - 0.042;
  const rRod = 0.015;
  const rHinge = 0.018;
  const rBeacon = 0.042;

  const L = strictLayout({
    wallW, halfW, containerH: containerHeight, containerL: containerLength, halfL,
    castS, railH, postW, floorTopY,
    portalW, portalH, doorLeafW, doorLeafH, doorThick, doorHingeX, doorHingeZ,
    rRod, rHinge, rBeacon, hasCargoPallets
  });

  const matBody = makeMat('mat_cont_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.56,
    metalness: 0.28,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.containerH]
  });
  const matFrame = makeMat('mat_cont_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.44,
    metalness: 0.44,
    hdrMetalness: 0.72,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.containerH]
  });
  const matHardware = makeMat('mat_cont_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cont_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_cont_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCrate = makeMat('mat_cont_crate', 'wood_natural', {
    color: pal.crate,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matGlass = makeMat('mat_cont_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_cont_beacon', 'emissive_core', {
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
  const matWorkLight = makeMat('mat_cont_worklight', 'emissive_core', {
    color: '#FFF4D6',
    roughness: 0.16,
    metalness: 0.06,
    emissive: '#FFF0C2',
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: '#FFF0C2',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFF0C2',
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.freight_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cont_body) matByName.mat_cont_body.color.set(p.body);
    if (matByName.mat_cont_frame) matByName.mat_cont_frame.color.set(p.frame);
    if (matByName.mat_cont_hardware) matByName.mat_cont_hardware.color.set(p.hardware);
    if (matByName.mat_cont_wood) matByName.mat_cont_wood.color.set(p.wood);
    if (matByName.mat_cont_crate) matByName.mat_cont_crate.color.set(p.crate);
    if (matByName.mat_cont_beacon) {
      matByName.mat_cont_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cont_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cont_beacon, bHex, 1.55);
    }
    if (matByName.mat_cont_worklight) {
      setDayEmissive(matByName.mat_cont_worklight, '#FFF0C2', 0.12);
      setNightEmissive(matByName.mat_cont_worklight, '#FFF0C2', 1.25);
    }
  });

  // 1. ISO Corner Castings (Exact 2.000m X-bounds, flat X mating faces)
  const castGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.castS, L.castS, L.castS, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
  const castHoleGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.018, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`;
        const cast = makeMesh(`iso_casting_${tag}`, castGeo, matFrame);
        cast.position.set(
          sx * (L.halfW - L.castS * 0.5),
          sy ? (L.containerH - L.castS * 0.5) : (L.castS * 0.5),
          sz * (L.halfL - L.castS * 0.5)
        );
        animGroup.add(cast);

        const hole = makeMesh(`iso_lock_bore_${tag}`, castHoleGeo, matRubber, false);
        hole.rotation.x = Math.PI * 0.5;
        hole.position.set(
          sx * (L.halfW - L.castS * 0.5),
          sy ? (L.containerH - L.castS * 0.5) : (L.castS * 0.5),
          sz * (L.halfL - 0.004)
        );
        animGroup.add(hole);
      }
    }
  }
  castGeo.dispose();
  castHoleGeo.dispose();

  // 2. Corner Posts, Side Rails & End Headers (Zero overlap with castings, flush at x = +-1.000m)
  const postH = L.containerH - L.castS * 2.0;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = markNamedPart(makeMesh(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, postGeo, matFrame));
      post.position.set(sx * (L.halfW - L.postW * 0.5), L.containerH * 0.5, sz * (L.halfL - L.postW * 0.5));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const sideRailLen = L.containerL - L.castS * 2.0;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH, sideRailLen, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }));
  for (const sx of [-1, 1]) {
    const botRail = markNamedPart(makeMesh(`bottom_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame));
    botRail.position.set(sx * (L.halfW - L.postW * 0.5), L.railH * 0.5, 0);
    animGroup.add(botRail);

    const topRail = markNamedPart(makeMesh(`top_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame));
    topRail.position.set(sx * (L.halfW - L.postW * 0.5), L.containerH - L.railH * 0.5, 0);
    animGroup.add(topRail);
  }
  sideRailGeo.dispose();

  const endBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW, L.railH, L.postW, 0.012, 1, smoothVal));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const sill = makeMesh(`${tag}_bottom_sill`, endBeamGeo, matFrame);
    sill.position.set(0, L.railH * 0.5, sz * (L.halfL - L.postW * 0.5));
    animGroup.add(sill);

    const header = markNamedPart(makeMesh(`${tag}_top_header`, endBeamGeo, matFrame));
    header.position.set(0, L.containerH - L.railH * 0.5, sz * (L.halfL - L.postW * 0.5));
    animGroup.add(header);
  }
  endBeamGeo.dispose();

  // Forklift pockets recessed into bottom side rails (inset inside |x| <= 0.992)
  const pocketGeo = makeRecessedPanel(0.06, 0.105, 0.34, 0.016, 0.044, 0.006, { upAxis: '+x' });
  const pocketGeoR = makeRecessedPanel(0.06, 0.105, 0.34, 0.016, 0.044, 0.006, { upAxis: '-x' });
  for (const pz of [-0.58, 0.58]) {
    const pL = makeMesh(`forklift_pocket_l_${pz > 0 ? 'f' : 'r'}`, pocketGeo, matRubber);
    pL.position.set(L.halfW - 0.036, 0.072, pz);
    animGroup.add(pL);

    const pR = makeMesh(`forklift_pocket_r_${pz > 0 ? 'f' : 'r'}`, pocketGeoR, matRubber);
    pR.position.set(-(L.halfW - 0.036), 0.072, pz);
    animGroup.add(pR);
  }
  pocketGeo.dispose();
  pocketGeoR.dispose();

  // 3. Hollow Interior Shell: Corrugated Side Walls, Rear Bulkhead, Roof & Wood Floor
  const sideWallH = L.containerH - L.railH * 2.0 + 0.016;
  const sideWallLen = L.containerL - L.postW * 2.0 + 0.016;
  const sideWallGeo = makeRoundedBox(0.048, sideWallH, sideWallLen, 0.006, 1, smoothVal);
  const ribCount = Math.max(8, Math.round(sideWallLen / 0.34));
  const ribStep = (sideWallLen - 0.24) / Math.max(1, ribCount - 1);
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, sideWallH - 0.04, 0.13, 0.010, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`side_wall_${tag}`, sideWallGeo, matBody));
    wall.position.set(sx * (L.halfW - 0.095), L.containerH * 0.5, 0);
    wall.userData.aoOccluder = false;
    animGroup.add(wall);

    for (let i = 0; i < ribCount; i++) {
      const rz = -(sideWallLen - 0.24) * 0.5 + i * ribStep;
      const rib = makeMesh(`side_rib_${tag}_${i + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.halfW - 0.048), L.containerH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideWallGeo.dispose();
  sideRibGeo.dispose();

  // Flat side logo plaques (mounted proud of ribs, strictly inside |x| <= 0.986 for 2.000m lock)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.56, 1.32, 0.005, 1, 2.6));
  const plaqueL = markNamedPart(makeMesh('side_decal_plaque_l', plaqueGeo, matFrame));
  plaqueL.position.set(L.halfW - 0.022, L.containerH * 0.58, 0.24);
  animGroup.add(plaqueL);

  const plaqueR = markNamedPart(makeMesh('side_decal_plaque_r', plaqueGeo, matFrame));
  plaqueR.position.set(-(L.halfW - 0.022), L.containerH * 0.58, 0.24);
  animGroup.add(plaqueR);
  plaqueGeo.dispose();

  // Rear Corrugated Bulkhead (-Z, back_34 polish)
  const rearWallGeo = makeRoundedBox(L.portalW + 0.02, sideWallH, 0.052, 0.006, 1, smoothVal);
  const rearWall = markNamedPart(makeMesh('rear_bulkhead_wall', rearWallGeo, matBody));
  rearWall.position.set(0, L.containerH * 0.5, -(L.halfL - 0.088));
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, sideWallH - 0.04, 0.046, 0.010, 1, 2.4));
  for (let i = 0; i < 5; i++) {
    const rx = -0.62 + i * 0.31;
    const rRib = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matBody);
    rRib.position.set(rx, L.containerH * 0.5, -(L.halfL - 0.042));
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const rearPlaque = makeMesh('rear_id_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.38, 0.018, 0.005, 1, 2.6)), matFrame);
  rearPlaque.position.set(0, L.containerH * 0.62, -(L.halfL - 0.018));
  animGroup.add(rearPlaque);

  // Roof Deck & Stamped Transverse Ribs (+Y, top_down polish, recessed below casting top for stacking)
  const roofDeckGeo = makeRoundedBox(L.portalW + 0.04, 0.046, sideWallLen, 0.006, 1, smoothVal);
  const roofDeck = markNamedPart(makeMesh('roof_deck_panel', roofDeckGeo, matBody));
  roofDeck.position.set(0, L.containerH - 0.095, 0);
  roofDeck.userData.aoOccluder = false;
  animGroup.add(roofDeck);
  roofDeckGeo.dispose();

  const roofRibCount = Math.max(6, Math.round(sideWallLen / 0.44));
  const roofRibStep = (sideWallLen - 0.34) / Math.max(1, roofRibCount - 1);
  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW - 0.06, 0.036, 0.14, 0.008, 1, 2.4));
  for (let i = 0; i < roofRibCount; i++) {
    const rz = -(sideWallLen - 0.34) * 0.5 + i * roofRibStep;
    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matBody);
    rRib.position.set(0, L.containerH - 0.056, rz);
    animGroup.add(rRib);
  }
  roofRibGeo.dispose();

  // Asymmetric rooftop vent louver & front-right safety strobe beacon (within casting height envelope)
  const roofVent = markNamedPart(makeMesh('roof_louver_vent', bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.054, 0.46, 0.010, 1, 2.6)), matHardware));
  roofVent.position.set(-0.46, L.containerH - 0.046, -L.halfL + 0.68);
  animGroup.add(roofVent);

  const beaconBase = makeMesh('header_beacon_base', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.042, 0.11, 0.010, 1, 2.6)), matRubber);
  beaconBase.position.set(0.68, L.containerH - 0.055, L.halfL - 0.24);
  animGroup.add(beaconBase);

  const beaconCore = makeMesh('header_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.65, L.rBeacon * 0.72, 0.055, 10), matBeacon, false);
  beaconCore.position.set(0.68, L.containerH - 0.012, L.halfL - 0.24);
  animGroup.add(beaconCore);

  const beaconDome = makeMesh('header_beacon_glass', new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.05, 0.072, 12), matGlass, false);
  beaconDome.position.set(0.68, L.containerH - 0.008, L.halfL - 0.24);
  animGroup.add(beaconDome);

  // Interior Wooden Plank Floor & Overhead LED Work Light
  const floorGeo = makeRoundedBox(L.portalW + 0.08, 0.055, L.containerL - 0.22, 0.006, 1, 2.4);
  const floorMesh = markNamedPart(makeMesh('interior_wood_floor', floorGeo, matWood));
  floorMesh.position.set(0, L.floorTopY - 0.0275, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const ledHousing = makeMesh('interior_led_housing', makeRoundedBox(0.12, 0.036, L.containerL * 0.55, 0.008, 1, 2.5), matHardware);
  ledHousing.position.set(0, L.containerH - 0.132, 0);
  animGroup.add(ledHousing);

  const ledStrip = makeMesh('interior_led_strip', makeRoundedBox(0.072, 0.018, L.containerL * 0.50, 0.004, 1, 2.2), matWorkLight, false);
  ledStrip.position.set(0, L.containerH - 0.152, 0);
  animGroup.add(ledStrip);

  // 4. Articulated Double Cargo Doors (hinge_mechanism, Zeroed Rest Pose, outward +Z swing)
  const doorPivotL = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorHingeX, L.railH, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffL = makeOffsetGroup(doorPivotL, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorPivotR = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorHingeX, L.railH, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorOffR = makeOffsetGroup(doorPivotR, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.010, 1, smoothVal));
  const gasketGeo = makeRoundedBox(0.022, L.doorLeafH + 0.008, L.doorThick + 0.010, 0.005, 1, 2.4);
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW - 0.14, 0.14, 0.024, 0.006, 1, 2.4));
  const lockRodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.doorLeafH - 0.06, 8);
  const camGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.068, 0.044, 0.008, 1, 2.6));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.032, 0.026, 0.006, 1, 2.6));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.075, 8);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, 0.024, 0.006, 1, 2.6));

  let doorLeafR = null;
  for (const cfg of [
    { tag: 'l', dir: 1, host: doorOffL },
    { tag: 'r', dir: -1, host: doorOffR }
  ]) {
    const cx = cfg.dir * (L.doorLeafW * 0.5);
    const cy = L.doorLeafH * 0.5 + 0.012;

    const leaf = markNamedPart(makeMesh(`cargo_door_leaf_${cfg.tag}`, leafGeo, matBody));
    leaf.position.set(cx, cy, 0);
    cfg.host.add(leaf);
    if (cfg.tag === 'r') doorLeafR = leaf;

    const gasket = makeMesh(`door_gasket_${cfg.tag}`, gasketGeo, matRubber);
    gasket.position.set(cfg.dir * (L.doorLeafW + 0.002), cy, 0);
    cfg.host.add(gasket);

    for (let r = 0; r < 4; r++) {
      const ry = 0.28 + r * ((L.doorLeafH - 0.56) / 3.0);
      const dRib = makeMesh(`door_rib_${cfg.tag}_${r + 1}`, doorRibGeo, matBody);
      dRib.position.set(cx, ry, L.doorThick * 0.5 + 0.006);
      cfg.host.add(dRib);
    }

    for (const [bi, frac] of [[1, 0.34], [2, 0.72]]) {
      const rx = cfg.dir * (L.doorLeafW * frac);
      const rod = makeMesh(`door_lock_rod_${cfg.tag}_${bi}`, lockRodGeo, matHardware);
      rod.position.set(rx, cy, L.doorThick * 0.5 + 0.028);
      cfg.host.add(rod);

      for (const [ci, camY] of [[1, 0.09], [2, L.doorLeafH - 0.07]]) {
        const cam = makeMesh(`door_cam_${cfg.tag}_${bi}_${ci}`, camGeo, matHardware);
        cam.position.set(rx, camY, L.doorThick * 0.5 + 0.022);
        cfg.host.add(cam);
      }

      const handle = makeMesh(`door_handle_${cfg.tag}_${bi}`, handleGeo, matHardware);
      handle.position.set(rx - cfg.dir * 0.07, 0.92, L.doorThick * 0.5 + 0.044);
      cfg.host.add(handle);
    }

    for (const [hi, hyFrac] of [[1, 0.14], [2, 0.50], [3, 0.86]]) {
      const hy = 0.04 + hyFrac * (L.doorLeafH - 0.08);
      const knuckle = makeMesh(`door_hinge_knuckle_${cfg.tag}_${hi}`, hingeKnuckleGeo, matHardware);
      knuckle.position.set(0, hy, L.doorThick * 0.5 + 0.006);
      cfg.host.add(knuckle);

      const strap = makeMesh(`door_hinge_strap_${cfg.tag}_${hi}`, hingeStrapGeo, matHardware);
      strap.position.set(cfg.dir * 0.055, hy, L.doorThick * 0.5 + 0.008);
      cfg.host.add(strap);
    }
  }
  leafGeo.dispose();
  gasketGeo.dispose();
  doorRibGeo.dispose();
  lockRodGeo.dispose();
  camGeo.dispose();
  handleGeo.dispose();
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  // 5. High-Contrast Canvas Decals (Side Brand Plaques, Rear ID, Right Door Spec Sheet)
  const matSideDecal = makeCanvasDecal('mat_cont_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93C';
    ctx2d.fillRect(14, 14, w - 28, 26);
    ctx2d.fillStyle = '#1D232A';
    for (let x = 22; x < w - 36; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 14);
      ctx2d.lineTo(x + 18, 14);
      ctx2d.lineTo(x + 6, 40);
      ctx2d.lineTo(x - 12, 40);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPENPOLY', 26, 118, w - 52);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText(`${pal.code}  [22G1]`, 26, 170, w - 52);
    ctx2d.strokeStyle = '#E5A93C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('side_logo_decal_l', plaqueL, matSideDecal, [1.24, 0.50], {
    face: '+x',
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('side_logo_decal_r', plaqueR, matSideDecal, [1.24, 0.50], {
    face: '-x',
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('rear_id_decal', rearPlaque, matSideDecal, [0.78, 0.33], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matDoorDecal = makeCanvasDecal('mat_cont_door_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A93C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(pal.code, 26, 62, w - 52);
    ctx2d.fillStyle = '#E5A93C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX GROSS 30,480 KG', 26, 114, w - 52);
    ctx2d.fillStyle = '#C8D2DC';
    ctx2d.fillText('TARE       2,280 KG', 26, 154, w - 52);
    ctx2d.fillText('NET       28,200 KG', 26, 194, w - 52);
    ctx2d.fillStyle = '#E5A93C';
    ctx2d.fillRect(24, 214, w - 48, 22);
  }, { width: 384, height: 256, roughness: 0.42, metalness: 0.14 });

  if (doorLeafR) {
    mountSurfaceDecal('door_spec_decal', doorLeafR, matDoorDecal, [0.46, 0.30], {
      face: '+z',
      offsetUV: [-0.04, 0.44],
      surfaceOffset: 0.0055,
      parent: doorOffR
    });
  }

  // 6. Optional Interior Seated Cargo Pallets & Crates (hasCargoPallets structure knob)
  if (L.hasCargoPallets) {
    const palletW = 1.18;
    const palletD = 0.96;
    const palletH = 0.13;
    const stringerGeo = makeRoundedBox(0.08, 0.095, palletD, 0.006, 1, 2.4);
    const deckGeo = makeRoundedBox(palletW, 0.038, palletD, 0.006, 1, 2.4);
    const crateMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.72, 0.80, 0.016, 1, 2.5));
    const crateTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.44, 0.56, 0.014, 1, 2.5));
    const strapGeo = makeRoundedBox(0.98, 0.74, 0.042, 0.004, 1, 2.4);

    const palletSlots = L.containerL >= 4.0 ? [-0.82, 0.56] : [-0.18];
    for (let pi = 0; pi < palletSlots.length; pi++) {
      const pz = palletSlots[pi];
      const baseY = L.floorTopY - 0.008;

      for (const [si, sx] of [[1, -0.48], [2, 0], [3, 0.48]]) {
        const str = makeMesh(`cargo_pallet_${pi + 1}_str_${si}`, stringerGeo, matWood);
        str.position.set(sx, baseY + 0.0475, pz);
        animGroup.add(str);
      }

      const deck = markNamedPart(makeMesh(`cargo_pallet_${pi + 1}_deck`, deckGeo, matWood));
      deck.position.set(0, baseY + 0.095 + 0.016, pz);
      animGroup.add(deck);

      const deckTopY = baseY + palletH;
      const crateA = markNamedPart(makeMesh(`cargo_crate_${pi + 1}_main`, crateMainGeo, matCrate));
      crateA.position.set(pi === 0 ? -0.06 : 0.05, deckTopY + 0.36 - 0.008, pz);
      animGroup.add(crateA);

      const strap = makeMesh(`cargo_crate_${pi + 1}_strap`, strapGeo, matRubber);
      strap.position.set(pi === 0 ? -0.06 : 0.05, deckTopY + 0.36 - 0.008, pz);
      animGroup.add(strap);

      if (pi === 0) {
        const crateB = makeMesh('cargo_crate_top_box', crateTopGeo, matWood);
        crateB.position.set(0.08, deckTopY + 0.72 + 0.22 - 0.016, pz - 0.04);
        crateB.rotation.y = 0.08;
        animGroup.add(crateB);
      }
    }
    stringerGeo.dispose();
    deckGeo.dispose();
    crateMainGeo.dispose();
    crateTopGeo.dispose();
    strapGeo.dispose();
  }

  // 7. Modular Snap Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.containerH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

  addAutoCollider(animGroup, {
    name: 'col_container_hull',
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