// Asset: red_cargo_container | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Stylized ISO Red Cargo Container with hollow timber-decked interior, twin hinged doors,
// vertical cam-lock bars, corrugated steel panels, rooftop vent/beacon, and optional cargo pallets.

export const meta = {
  id: 'red_cargo_container',
  name: 'Red Cargo Container',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.8,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['cargo', 'container', 'shipping', 'industrial', 'freight', 'red', 'warehouse', 'port'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the interior timber deck for crates, pallets, or loot drops',
    top_stack: 'Top center of the corrugated roof for stacking another container or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_freight',
      options: ['crimson_freight', 'rust_port', 'navy_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 4.8,
      min: 3.2,
      max: 6.0,
      step: 0.4
    },
    hasInteriorCargo: {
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
      min: 0.7,
      max: 1.3,
      step: 0.1
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Freight 16ft',
      values: { colorway: 'crimson_freight', accentColor: '', containerLength: 4.8, hasInteriorCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rust Unit',
      values: { colorway: 'rust_port', accentColor: '', containerLength: 3.2, hasInteriorCargo: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 20ft Open Cargo',
      values: { colorway: 'crimson_freight', accentColor: '', containerLength: 6.0, hasInteriorCargo: true, openAmount: 0.75, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Dock Beacon Open',
      values: { colorway: 'crimson_freight', accentColor: '#FF9E2C', containerLength: 5.2, hasInteriorCargo: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Navy Empty Mid Container',
      values: { colorway: 'navy_hazard', accentColor: '#00E5FF', containerLength: 4.0, hasInteriorCargo: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'industrial_hazard_drum',
    'port_gantry_bollard',
    'reinforced_cargo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_freight', 'rust_port', 'navy_hazard'], 'crimson_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerLength = clamp(options.containerLength, 3.2, 6.0, 4.8);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, containerLength, hasInteriorCargo, openAmount, nightMode, scale: scaleVal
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
    crimson_freight: {
      paint: '#B8322E',
      frame: '#7D201D',
      galv: '#B8C4D0',
      darkSteel: '#3A414A',
      wood: '#9C6B3F',
      hazard: '#E6A82E',
      drum: '#2F6FD6',
      beacon: '#FF9E2C'
    },
    rust_port: {
      paint: '#A4422A',
      frame: '#662A1B',
      galv: '#9FA9B3',
      darkSteel: '#383C42',
      wood: '#855A34',
      hazard: '#D99B26',
      drum: '#3B8C5A',
      beacon: '#FF9E2C'
    },
    navy_hazard: {
      paint: '#2B4C7E',
      frame: '#1C3254',
      galv: '#BCC8D4',
      darkSteel: '#333A45',
      wood: '#9A6C42',
      hazard: '#F0B429',
      drum: '#C93B4B',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const contW = 2.38 * S;
  const contH = 2.48 * S;
  const contL = containerLength * S;
  const cornerH = 0.18 * S;
  const postW = 0.16 * S;
  const railH = 0.14 * S;
  const wallT = 0.07 * S;
  const floorH = 0.12 * S;
  const floorTopY = floorH + 0.02 * S;
  const innerW = contW - postW * 2;
  const innerH = contH - railH * 2;
  const doorW = innerW * 0.5 - 0.012 * S;
  const doorH = innerH - 0.02 * S;
  const doorD = 0.072 * S;
  const sideRibCount = Math.max(7, Math.round(containerLength * 2.2));
  const roofRibCount = Math.max(6, Math.round(containerLength * 1.8));
  const sm = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, contW, contH, contL, cornerH, postW, railH, wallT, floorH, floorTopY,
    innerW, innerH, doorW, doorH, doorD, sideRibCount, roofRibCount, sm,
    hasInteriorCargo
  });

  const matPaint = makeMat('mat_container_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.46,
    metalness: 0.14,
    hdrMetalness: 0.32,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_container_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.38,
    metalness: 0.36,
    hdrMetalness: 0.68,
    weathering: 'subtle'
  });
  const matGalv = makeMat('mat_container_galv', 'metal_hardware', {
    color: pal.galv,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_container_dark_steel', 'metal_hardware', {
    color: pal.darkSteel,
    roughness: 0.36,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_container_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_container_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02
  });
  const matHazard = makeMat('mat_container_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.42,
    metalness: 0.08
  });
  const matDrum = makeMat('mat_container_drum', 'primary_surface', {
    color: pal.drum,
    roughness: 0.34,
    metalness: 0.44,
    hdrMetalness: 0.78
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

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_container_paint) matByName.mat_container_paint.color.set(p.paint);
    if (matByName.mat_container_frame) matByName.mat_container_frame.color.set(p.frame);
    if (matByName.mat_container_galv) matByName.mat_container_galv.color.set(p.galv);
    if (matByName.mat_container_dark_steel) matByName.mat_container_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_container_wood) matByName.mat_container_wood.color.set(p.wood);
    if (matByName.mat_container_hazard) matByName.mat_container_hazard.color.set(p.hazard);
    if (matByName.mat_container_drum) matByName.mat_container_drum.color.set(p.drum);
    if (matByName.mat_container_beacon) {
      matByName.mat_container_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_container_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_container_beacon, bHex, 1.55);
    }
  });

  // 1. Structural Perimeter Frame: 8 ISO Corner Castings + 4 Corner Posts + Rails
  const castingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, L.cornerH, L.postW + 0.024 * S, 0.016 * S, 1, L.sm));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.contH - L.cornerH * 2 + 0.02 * S, L.postW, 0.014 * S, 1, L.sm));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.contW * 0.5 - L.postW * 0.5);
      const cz = sz * (L.contL * 0.5 - L.postW * 0.5);

      const castBot = markNamedPart(makeMesh(`corner_casting_bot_${tag}`, castingGeo, matDarkSteel));
      castBot.position.set(cx, L.cornerH * 0.5, cz);
      animGroup.add(castBot);

      const castTop = makeMesh(`corner_casting_top_${tag}`, castingGeo, matDarkSteel);
      castTop.position.set(cx, L.contH - L.cornerH * 0.5, cz);
      animGroup.add(castTop);

      const post = makeMesh(`corner_post_${tag}`, postGeo, matFrame);
      post.position.set(cx, L.contH * 0.5, cz);
      animGroup.add(post);
    }
  }
  castingGeo.dispose();
  postGeo.dispose();

  const sideRailLen = L.contL - L.postW * 2 + 0.02 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.014 * S, L.railH, sideRailLen, 0.012 * S, 1, L.sm));
  const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.contW - L.postW * 2 + 0.02 * S, L.railH, L.postW - 0.014 * S, 0.012 * S, 1, L.sm));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.contW * 0.5 - L.postW * 0.5);
    const botRail = makeMesh(`side_rail_bot_${tag}`, sideRailGeo, matFrame);
    botRail.position.set(railX, L.railH * 0.5 + 0.01 * S, 0);
    const topRail = makeMesh(`side_rail_top_${tag}`, sideRailGeo, matFrame);
    topRail.position.set(railX, L.contH - L.railH * 0.5 - 0.01 * S, 0);
    animGroup.add(botRail, topRail);
  }
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const railZ = sz * (L.contL * 0.5 - L.postW * 0.5);
    const botHeader = makeMesh(`end_rail_bot_${tag}`, endRailGeo, matFrame);
    botHeader.position.set(0, L.railH * 0.5 + 0.01 * S, railZ);
    const topHeader = makeMesh(`end_rail_top_${tag}`, endRailGeo, matFrame);
    topHeader.position.set(0, L.contH - L.railH * 0.5 - 0.01 * S, railZ);
    animGroup.add(botHeader, topHeader);
  }
  sideRailGeo.dispose();
  endRailGeo.dispose();

  // Forklift Pockets along bottom side rails (recessed bays facing +/-X)
  const pocketW = 0.08 * S;
  const pocketH = 0.095 * S;
  const pocketD = 0.34 * S;
  for (const sx of [-1, 1]) {
    const face = sx > 0 ? '+x' : '-x';
    const pGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.018 * S, 0.055 * S, 0.008 * S, { upAxis: face });
    for (const [pi, pz] of [[1, -0.58 * S], [2, 0.58 * S]]) {
      const pocket = makeMesh(`forklift_pocket_${sx > 0 ? 'l' : 'r'}_${pi}`, pGeo, matDarkSteel);
      pocket.position.set(sx * (L.contW * 0.5 - 0.025 * S), L.railH * 0.48 + 0.01 * S, pz);
      animGroup.add(pocket);
    }
    pGeo.dispose();
  }

  // 2. True Hollow 5-Wall Shell (Floor + Timber Deck + Side Walls + Rear Bulkhead + Roof)
  const floorUnderGeo = makeRoundedBox(L.contW - L.postW * 1.4, L.floorH * 0.55, L.contL - L.postW * 1.4, 0.010 * S, 1, L.sm);
  const floorUnder = makeMesh('container_underfloor', floorUnderGeo, matDarkSteel);
  floorUnder.position.set(0, L.floorH * 0.35 + 0.01 * S, 0);
  floorUnder.userData.aoOccluder = false;
  animGroup.add(floorUnder);
  floorUnderGeo.dispose();

  const deckGeo = makeRoundedBox(L.contW - L.wallT * 2 - 0.06 * S, 0.048 * S, L.contL - L.postW * 1.5, 0.008 * S, 1, 2.4);
  const deckMesh = markNamedPart(makeMesh('container_timber_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.floorTopY - 0.024 * S, -0.01 * S);
  deckMesh.userData.aoOccluder = false;
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.wallT, L.innerH + 0.02 * S, L.contL - L.postW * 1.8, 0.010 * S, 1, L.sm);
  const sideWallMeshes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sw = markNamedPart(makeMesh(`side_wall_${tag}`, sideWallGeo, matPaint));
    sw.position.set(sx * (L.contW * 0.5 - L.wallT * 0.5 - 0.032 * S), L.contH * 0.5, 0);
    sw.userData.aoOccluder = false;
    animGroup.add(sw);
    sideWallMeshes.push({ sx, mesh: sw });
  }
  sideWallGeo.dispose();

  // Corrugated Vertical Ribs on +/-X Side Walls
  const sideRibSpan = L.contL - L.postW * 2.3;
  const sideRibW = 0.034 * S;
  const sideRibD = Math.min(0.14 * S, (sideRibSpan / L.sideRibCount) * 0.46);
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRibW, L.innerH - 0.04 * S, sideRibD, 0.008 * S, 1, L.sm));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < L.sideRibCount; i++) {
      const t = L.sideRibCount > 1 ? i / (L.sideRibCount - 1) - 0.5 : 0;
      const rz = t * (sideRibSpan - sideRibD);
      const rib = makeMesh(`side_rib_${tag}_${i + 1}`, sideRibGeo, matPaint);
      rib.position.set(sx * (L.contW * 0.5 - 0.024 * S), L.contH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Flat Stencil Backing Nameplates on +/-X Side Walls for crisp unobstructed decals
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.62 * S, 1.38 * S, 0.006 * S, 1, L.sm));
  const sidePlates = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`side_stencil_plate_${tag}`, plateGeo, matPaint);
    plate.position.set(sx * (L.contW * 0.5 - 0.004 * S), L.contH * 0.58, 0.16 * S);
    animGroup.add(plate);
    sidePlates.push({ sx, plate });
  }
  plateGeo.dispose();

  // Rear Corrugated Bulkhead (-Z) for Back-3/4 Polish
  const rearWallGeo = makeRoundedBox(L.innerW + 0.02 * S, L.innerH + 0.02 * S, L.wallT, 0.010 * S, 1, L.sm);
  const rearWall = markNamedPart(makeMesh('rear_bulkhead', rearWallGeo, matPaint));
  rearWall.position.set(0, L.contH * 0.5, -(L.contL * 0.5 - L.wallT * 0.5 - 0.032 * S));
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.innerH - 0.04 * S, 0.034 * S, 0.008 * S, 1, L.sm));
  const rearRibXs = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78];
  for (let i = 0; i < rearRibXs.length; i++) {
    const rRib = makeMesh(`rear_rib_${i + 1}`, rearRibGeo, matPaint);
    rRib.position.set(rearRibXs[i] * S, L.contH * 0.5, -(L.contL * 0.5 - 0.024 * S));
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  // Rear Bumper Plate & Hazard Chevron Strip
  const rearBumper = makeMesh('rear_hazard_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.08 * S, 0.085 * S, 0.032 * S, 0.008 * S, 1, L.sm)), matHazard);
  rearBumper.position.set(0, L.railH * 0.52 + 0.01 * S, -(L.contL * 0.5 - 0.004 * S));
  animGroup.add(rearBumper);

  // Roof Sheet + Transverse Corrugated Ribs for Top-Down Polish
  const roofGeo = makeRoundedBox(L.innerW + 0.04 * S, L.wallT, L.contL - L.postW * 1.8, 0.010 * S, 1, L.sm);
  const roofMesh = markNamedPart(makeMesh('container_roof', roofGeo, matPaint));
  roofMesh.position.set(0, L.contH - L.wallT * 0.5 - 0.032 * S, 0);
  roofMesh.userData.aoOccluder = false;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const roofRibSpan = L.contL - L.postW * 2.4;
  const roofRibD = Math.min(0.16 * S, (roofRibSpan / L.roofRibCount) * 0.48);
  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.06 * S, 0.032 * S, roofRibD, 0.008 * S, 1, L.sm));
  for (let i = 0; i < L.roofRibCount; i++) {
    const t = L.roofRibCount > 1 ? i / (L.roofRibCount - 1) - 0.5 : 0;
    const rz = t * (roofRibSpan - roofRibD);
    const rRib = makeMesh(`roof_rib_${i + 1}`, roofRibGeo, matPaint);
    rRib.position.set(0, L.contH - 0.024 * S, rz);
    animGroup.add(rRib);
  }
  roofRibGeo.dispose();

  // Asymmetric Rooftop Vent Housing & Status Beacon (Hero Silhouette Accent)
  const ventHousing = markNamedPart(makeMesh('roof_vent_unit', makeRecessedPanel(0.68 * S, 0.24 * S, 0.58 * S, 0.06 * S, 0.08 * S, 0.014 * S, { upAxis: '-z' }), matDarkSteel));
  ventHousing.position.set(0.46 * S, L.contH + 0.105 * S, -(L.contL * 0.5 - 0.68 * S));
  animGroup.add(ventHousing);

  const rBeacon = 0.058 * S;
  const beaconBase = makeMesh('roof_beacon_base', new THREE.CylinderGeometry(rBeacon * 1.15, rBeacon * 1.28, 0.05 * S, 10), matDarkSteel);
  beaconBase.position.set(0.72 * S, L.contH + 0.235 * S, -(L.contL * 0.5 - 0.52 * S));
  const beaconLens = markNamedPart(makeMesh('roof_beacon_lens', new THREE.CylinderGeometry(rBeacon * 0.85, rBeacon, 0.09 * S, 10), matBeacon, false));
  beaconLens.position.set(0.72 * S, L.contH + 0.295 * S, -(L.contL * 0.5 - 0.52 * S));
  animGroup.add(beaconBase, beaconLens);

  // Side Vent Louver Box (Asymmetric Detail on +X Rear)
  const sideVent = makeMesh('side_air_vent', makeRecessedPanel(0.045 * S, 0.24 * S, 0.32 * S, 0.03 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' }), matDarkSteel);
  sideVent.position.set(L.contW * 0.5 - 0.008 * S, L.contH - 0.36 * S, -(L.contL * 0.5 - 0.54 * S));
  animGroup.add(sideVent);

  // 3. Twin Articulated Front Double Doors (Zeroed Rest Pose + Cam-Lock Bars)
  const doorHingeY = L.railH + L.doorH * 0.5 + 0.01 * S;
  const doorHingeZ = L.contL * 0.5 - L.doorD * 0.5 - 0.015 * S;
  const rRod = 0.019 * S;
  const rodLen = L.doorH - 0.08 * S;
  const hingeYs = [-L.doorH * 0.36, 0, L.doorH * 0.36];

  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.012 * S, 1, L.sm));
  const gasketGeo = makeRoundedBox(L.doorW + 0.014 * S, L.doorH + 0.014 * S, L.doorD * 0.42, 0.006 * S, 1, 2.2);
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.14 * S, 0.12 * S, 0.026 * S, 0.006 * S, 1, L.sm));
  const rodGeo = new THREE.CylinderGeometry(rRod, rRod, rodLen, 8);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.058 * S, 0.006 * S, 1, L.sm));
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, L.sm));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.054 * S, 0.008 * S, 1, L.sm));

  let rightDoorLeafMesh = null;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.innerW * 0.5 - 0.01 * S);
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 145] : [-145, 0];
    const previewAngle = sgn > 0 ? openAmount * 2.05 : -openAmount * 1.85;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, doorHingeY, doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewAngle, 0] });

    const leafCenterX = -sgn * (L.doorW * 0.5 + 0.004 * S);
    const leaf = markNamedPart(makeMesh(`door_leaf_${tag}`, doorLeafGeo, matPaint));
    leaf.position.set(leafCenterX, 0, 0);
    doorOff.add(leaf);
    if (sgn < 0) rightDoorLeafMesh = leaf;

    const gasket = makeMesh(`door_gasket_${tag}`, gasketGeo, matRubber);
    gasket.position.set(leafCenterX, 0, -L.doorD * 0.34);
    doorOff.add(gasket);

    for (let ri = 0; ri < 5; ri++) {
      const ry = (ri - 2) * (L.doorH * 0.175);
      const dRib = makeMesh(`door_rib_${tag}_${ri + 1}`, doorRibGeo, matPaint);
      dRib.position.set(leafCenterX, ry, L.doorD * 0.48);
      doorOff.add(dRib);
    }

    for (let hi = 0; hi < hingeYs.length; hi++) {
      const hinge = makeMesh(`door_hinge_${tag}_${hi + 1}`, hingeGeo, matDarkSteel);
      hinge.position.set(-sgn * 0.032 * S, hingeYs[hi], L.doorD * 0.44);
      doorOff.add(hinge);
    }

    const rodOffsets = [-sgn * (L.doorW * 0.30), -sgn * (L.doorW * 0.72)];
    for (let bi = 0; bi < rodOffsets.length; bi++) {
      const rx = rodOffsets[bi];
      const rod = makeMesh(`lock_rod_${tag}_${bi + 1}`, rodGeo, matGalv);
      rod.position.set(rx, 0, L.doorD * 0.5 + 0.032 * S);
      doorOff.add(rod);

      for (const [ki, ky] of [[1, L.doorH * 0.44], [2, -L.doorH * 0.44]]) {
        const keeper = makeMesh(`lock_keeper_${tag}_${bi + 1}_${ki}`, keeperGeo, matDarkSteel);
        keeper.position.set(rx, ky, L.doorD * 0.5 + 0.022 * S);
        doorOff.add(keeper);
      }

      const handle = makeMesh(`lock_handle_${tag}_${bi + 1}`, handleBarGeo, matGalv);
      handle.position.set(rx + sgn * 0.08 * S, -L.doorH * 0.14, L.doorD * 0.5 + 0.056 * S);
      doorOff.add(handle);

      const grip = makeMesh(`lock_grip_${tag}_${bi + 1}`, makeRoundedBox(0.09 * S, 0.038 * S, 0.032 * S, 0.008 * S, 1, 2.4), matRubber);
      grip.position.set(rx + sgn * 0.14 * S, -L.doorH * 0.14, L.doorD * 0.5 + 0.058 * S);
      doorOff.add(grip);
    }
  }
  doorLeafGeo.dispose();
  gasketGeo.dispose();
  doorRibGeo.dispose();
  rodGeo.dispose();
  keeperGeo.dispose();
  handleBarGeo.dispose();
  hingeGeo.dispose();

  // 4. Crisp High-Contrast Stencil Decals (Side Walls + Front Right Door)
  const matSideDecal = makeCanvasDecal('mat_container_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY', 28, h * 0.34, w - 56);
    ctx2d.fillStyle = '#F0B429';
    ctx2d.fillRect(28, h * 0.56, w - 56, 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('OP3D 22G1 · FREIGHT', 28, h * 0.78, w - 56);
  }, { width: 512, height: 224, roughness: 0.42, metalness: 0.06 });

  for (const { sx, plate } of sidePlates) {
    mountSurfaceDecal(`container_side_decal_${sx > 0 ? 'l' : 'r'}`, plate, matSideDecal, [1.26 * S, 0.54 * S], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matDoorDecal = makeCanvasDecal('mat_container_door_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D 482091', 24, h * 0.28, w - 48);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX 30,480 KG', 24, h * 0.56, w - 48);
    ctx2d.fillStyle = '#F0B429';
    ctx2d.fillRect(24, h * 0.74, w - 48, 28);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEAVY CARGO', w * 0.5, h * 0.74 + 14, w - 60);
  }, { width: 256, height: 192, roughness: 0.40, metalness: 0.06 });

  if (rightDoorLeafMesh) {
    mountSurfaceDecal('container_door_stencil', rightDoorLeafMesh, matDoorDecal, [0.54 * S, 0.38 * S], {
      face: '+z',
      offsetUV: [0, 0.56 * S],
      surfaceOffset: 0.018 * S,
      parent: rightDoorLeafMesh.parent
    });
  }

  // 5. Optional Interior Cargo (Wooden Pallets, Stacked Crates & Steel Drums)
  if (L.hasInteriorCargo) {
    const palletW = 1.12 * S;
    const palletD = 0.96 * S;
    const palletH = 0.13 * S;
    const palletDeckGeo = makeRoundedBox(palletW, 0.036 * S, palletD, 0.006 * S, 1, 2.4);
    const stringerGeo = makeRoundedBox(0.08 * S, palletH - 0.032 * S, palletD - 0.04 * S, 0.006 * S, 1, 2.4);

    const palletZs = [-L.contL * 0.22, L.contL * 0.14];
    const palletXs = [-0.32 * S, 0.34 * S];

    for (let pi = 0; pi < palletZs.length; pi++) {
      const px = palletXs[pi];
      const pz = palletZs[pi];
      const pDeck = markNamedPart(makeMesh(`cargo_pallet_deck_${pi + 1}`, palletDeckGeo, matWood));
      pDeck.position.set(px, L.floorTopY + palletH - 0.018 * S, pz);
      animGroup.add(pDeck);

      for (const [si, sxOff] of [[1, -palletW * 0.42], [2, 0], [3, palletW * 0.42]]) {
        const str = makeMesh(`cargo_pallet_str_${pi + 1}_${si}`, stringerGeo, matWood);
        str.position.set(px + sxOff, L.floorTopY + (palletH - 0.032 * S) * 0.5 - 0.008 * S, pz);
        animGroup.add(str);
      }
    }
    palletDeckGeo.dispose();
    stringerGeo.dispose();

    // Stacked Shipping Crates on Rear Pallet
    const crate1W = 0.88 * S;
    const crate1H = 0.68 * S;
    const crate1D = 0.78 * S;
    const crate1 = markNamedPart(makeMesh('cargo_crate_large', bakeConvexEdgeHighlight(makeRoundedBox(crate1W, crate1H, crate1D, 0.016 * S, 1, 2.6)), matWood));
    crate1.position.set(palletXs[0], L.floorTopY + palletH + crate1H * 0.5 - 0.01 * S, palletZs[0]);
    animGroup.add(crate1);

    const crate2W = 0.58 * S;
    const crate2H = 0.46 * S;
    const crate2D = 0.54 * S;
    const crate2 = makeMesh('cargo_crate_top', bakeConvexEdgeHighlight(makeRoundedBox(crate2W, crate2H, crate2D, 0.014 * S, 1, 2.6)), matHazard);
    crate2.position.set(palletXs[0] + 0.06 * S, L.floorTopY + palletH + crate1H + crate2H * 0.5 - 0.02 * S, palletZs[0] - 0.04 * S);
    crate2.rotation.y = 0.14;
    animGroup.add(crate2);

    // Pair of Ribbed Steel Drums on Front Pallet (Sum-of-Radii Spaced)
    const rDrum = 0.24 * S;
    const drumH = 0.82 * S;
    const drumGeo = makeLatheProfile([
      [0, 0], [rDrum * 0.96, 0], [rDrum, 0.03 * S], [rDrum, drumH * 0.30],
      [rDrum * 1.05, drumH * 0.33], [rDrum, drumH * 0.36], [rDrum, drumH * 0.64],
      [rDrum * 1.05, drumH * 0.67], [rDrum, drumH * 0.70], [rDrum, drumH - 0.03 * S],
      [rDrum * 0.96, drumH], [0, drumH]
    ], 14);
    const drumBaseY = L.floorTopY + palletH - 0.01 * S;
    const drumOffsets = [[-0.25 * S, -0.14 * S], [0.26 * S, 0.15 * S]];
    for (let di = 0; di < drumOffsets.length; di++) {
      const drum = markNamedPart(makeMesh(`cargo_steel_drum_${di + 1}`, drumGeo, matDrum));
      drum.position.set(palletXs[1] + drumOffsets[di][0], drumBaseY, palletZs[1] + drumOffsets[di][1]);
      animGroup.add(drum);
    }
    drumGeo.dispose();

    // Interior Wall-Mounted Beacon Light near Doorway Header
    const innerLamp = makeMesh('interior_door_lamp', makeRoundedBox(0.36 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBeacon, false);
    innerLamp.position.set(0, L.contH - L.railH - 0.05 * S, L.contL * 0.5 - L.postW - 0.18 * S);
    animGroup.add(innerLamp);

    // Securing Tie-Down Strut on Interior Wall
    makeStrutBetween('cargo_tie_bar', [-L.innerW * 0.48, L.floorTopY + 0.58 * S, palletZs[0] - 0.42 * S], [-L.innerW * 0.48, L.floorTopY + 0.58 * S, palletZs[0] + 0.42 * S], 0.018 * S, matGalv, { parent: animGroup });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.contH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_container_body',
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