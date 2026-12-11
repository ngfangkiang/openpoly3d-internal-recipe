// Asset: warehouse_blue_shipping_container | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'warehouse_blue_shipping_container',
  name: 'Warehouse Blue Shipping Container',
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
  sceneTags: ['warehouse', 'logistics', 'shipping_container', 'cargo', 'industrial', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular alignment face at x = -1.0m for side-by-side container rows',
    snap_right: 'Right 2m modular alignment face at x = +1.0m for side-by-side container rows',
    top_stack: 'Roof center anchor for stacking upper containers, beacons, or rooftop cargo',
    interior_socket: 'Interior timber deck anchor for pallets, crates, or warehouse pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ocean_blue',
      options: ['ocean_blue', 'cobalt_freight', 'slate_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    containerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.5,
      min: 2.2,
      max: 2.8,
      step: 0.15
    },
    containerLength: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.8,
      max: 4.4,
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
      label: 'Standard Blue Cargo Unit',
      values: {
        colorway: 'ocean_blue',
        accentColor: '',
        containerHeight: 2.5,
        containerLength: 3.6,
        hasInteriorCargo: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Empty Storage Unit',
      values: {
        colorway: 'slate_navy',
        accentColor: '',
        containerHeight: 2.2,
        containerLength: 2.8,
        hasInteriorCargo: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'High-Cube Open Freight Unit',
      values: {
        colorway: 'cobalt_freight',
        accentColor: '',
        containerHeight: 2.8,
        containerLength: 4.4,
        hasInteriorCargo: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Yard Loading Bay',
      values: {
        colorway: 'ocean_blue',
        accentColor: '#FF9E2C',
        containerHeight: 2.5,
        containerLength: 4.0,
        hasInteriorCargo: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid-Length Empty Cobalt Unit',
      values: {
        colorway: 'cobalt_freight',
        accentColor: '#00E5FF',
        containerHeight: 2.65,
        containerLength: 3.2,
        hasInteriorCargo: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'warehouse_electric_forklift',
    'warehouse_wooden_pallet_stack',
    'warehouse_loading_dock_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ocean_blue', 'cobalt_freight', 'slate_navy'], 'ocean_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const containerHeight = clamp(options.containerHeight, 2.2, 2.8, 2.5);
  const containerLength = clamp(options.containerLength, 2.8, 4.4, 3.6);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, containerHeight, containerLength, hasInteriorCargo, openAmount, nightMode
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
      body: '#2563A8',
      frame: '#1A487C',
      iron: '#353C47',
      steel: '#B8C4D0',
      rubber: '#262B33',
      wood: '#9C6B3F',
      cargo: '#C89D66',
      drum: '#D97B29',
      beacon: '#FF9E2C'
    },
    cobalt_freight: {
      body: '#1F5296',
      frame: '#15396B',
      iron: '#303640',
      steel: '#C4CFD9',
      rubber: '#232830',
      wood: '#8F6138',
      cargo: '#BFA072',
      drum: '#2E8A57',
      beacon: '#00E5FF'
    },
    slate_navy: {
      body: '#2F4D6E',
      frame: '#213750',
      iron: '#3A414A',
      steel: '#B2BEC9',
      rubber: '#272C34',
      wood: '#94673E',
      cargo: '#C49A64',
      drum: '#C94A38',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ocean_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const contW = 2.0;
  const contH = containerHeight;
  const contL = containerLength;
  const halfW = contW * 0.5;
  const halfL = contL * 0.5;
  const postW = 0.14;
  const postD = 0.14;
  const sillH = 0.16;
  const headerH = 0.16;
  const floorTopY = sillH;
  const roofBotY = contH - headerH;
  const wallThick = 0.055;
  const sideCoreX = halfW - 0.068;
  const innerClearW = contW - postW * 2;
  const innerClearH = contH - sillH - headerH;
  const doorGap = 0.014;
  const doorLeafW = (innerClearW - doorGap * 3) * 0.5;
  const doorLeafH = innerClearH - 0.024;
  const doorThick = 0.056;
  const doorZ = halfL - postD * 0.42;
  const rRod = 0.015;
  const rHinge = 0.020;
  const rBeacon = 0.048;
  const rDrum = 0.21;

  const L = strictLayout({
    contW, contH, contL, halfW, halfL, postW, postD, sillH, headerH,
    floorTopY, roofBotY, wallThick, sideCoreX, innerClearW, innerClearH,
    doorGap, doorLeafW, doorLeafH, doorThick, doorZ,
    rRod, rHinge, rBeacon, rDrum,
    hasInteriorCargo
  });

  const matBody = makeMat('mat_cont_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.46,
    metalness: 0.18,
    hdrMetalness: 0.36,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.contH]
  });
  const matFrame = makeMat('mat_cont_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.54,
    metalness: 0.24,
    hdrMetalness: 0.44,
    weathering: 'subtle',
    aoYRange: [0, L.contH]
  });
  const matIron = makeMat('mat_cont_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    aoYRange: [0, L.contH]
  });
  const matSteel = makeMat('mat_cont_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cont_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_cont_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02
  });
  const matCargo = makeMat('mat_cont_cargo', 'cloth_accent', {
    color: pal.cargo,
    roughness: 0.84,
    metalness: 0.02
  });
  const matDrum = makeMat('mat_cont_drum', 'primary_surface', {
    color: pal.drum,
    roughness: 0.42,
    metalness: 0.28,
    hdrMetalness: 0.55
  });
  const matBeacon = makeMat('mat_cont_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ocean_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cont_body) matByName.mat_cont_body.color.set(p.body);
    if (matByName.mat_cont_frame) matByName.mat_cont_frame.color.set(p.frame);
    if (matByName.mat_cont_iron) matByName.mat_cont_iron.color.set(p.iron);
    if (matByName.mat_cont_steel) matByName.mat_cont_steel.color.set(p.steel);
    if (matByName.mat_cont_wood) matByName.mat_cont_wood.color.set(p.wood);
    if (matByName.mat_cont_cargo) matByName.mat_cont_cargo.color.set(p.cargo);
    if (matByName.mat_cont_drum) matByName.mat_cont_drum.color.set(p.drum);
    if (matByName.mat_cont_beacon) {
      matByName.mat_cont_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cont_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cont_beacon, bHex, 1.45);
    }
  });

  const colliderShellMeshes = [];

  const postGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW, L.contH - 0.26, L.postD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })
  );
  const castingGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.postW, 0.145, L.postD + 0.008, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] })
  );
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const post = markNamedPart(makeMesh(`corner_post_${sideTag}_${endTag}`, postGeo, matFrame));
      post.position.set(sx * (L.halfW - L.postW * 0.5), L.contH * 0.5, sz * (L.halfL - L.postD * 0.5));
      animGroup.add(post);
      colliderShellMeshes.push(post);

      const botCast = makeMesh(`iso_cast_bot_${sideTag}_${endTag}`, castingGeo, matIron);
      botCast.position.set(sx * (L.halfW - L.postW * 0.5), 0.0725, sz * (L.halfL - L.postD * 0.5));
      animGroup.add(botCast);

      const topCast = makeMesh(`iso_cast_top_${sideTag}_${endTag}`, castingGeo, matIron);
      topCast.position.set(sx * (L.halfW - L.postW * 0.5), L.contH - 0.0725, sz * (L.halfL - L.postD * 0.5));
      animGroup.add(topCast);
    }
  }
  postGeo.dispose();
  castingGeo.dispose();

  const sideRailLen = L.contL - L.postD * 2 + 0.02;
  const sideRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11, L.sillH, sideRailLen, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })
  );
  const topRailGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11, L.headerH, sideRailLen, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })
  );
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const botRail = markNamedPart(makeMesh(`side_sill_${sideTag}`, sideRailGeo, matFrame));
    botRail.position.set(sx * (L.halfW - 0.055), L.sillH * 0.5, 0);
    animGroup.add(botRail);

    const topRail = markNamedPart(makeMesh(`side_header_${sideTag}`, topRailGeo, matFrame));
    topRail.position.set(sx * (L.halfW - 0.055), L.contH - L.headerH * 0.5, 0);
    animGroup.add(topRail);

    const pocketGeo = makeRecessedPanel(0.06, 0.095, 0.30, 0.018, 0.042, 0.006, { upAxis: sx > 0 ? '+x' : '-x' });
    for (const [pi, pz] of [[1, -0.58], [2, 0.58]]) {
      const pocket = makeMesh(`forklift_pocket_${sideTag}_${pi}`, pocketGeo, matIron);
      pocket.position.set(sx * (L.halfW - 0.032), L.sillH * 0.48, pz);
      animGroup.add(pocket);
    }
    pocketGeo.dispose();
  }
  sideRailGeo.dispose();
  topRailGeo.dispose();

  const endBeamW = L.contW - L.postW * 2 + 0.02;
  const endBeamGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(endBeamW, L.sillH, L.postD * 0.92, 0.010, 1, 2.5)
  );
  for (const sz of [-1, 1]) {
    const endTag = sz > 0 ? 'f' : 'b';
    const botBeam = makeMesh(`end_sill_${endTag}`, endBeamGeo, matFrame);
    botBeam.position.set(0, L.sillH * 0.5, sz * (L.halfL - L.postD * 0.5));
    animGroup.add(botBeam);

    const topBeam = makeMesh(`end_header_${endTag}`, endBeamGeo, matFrame);
    topBeam.position.set(0, L.contH - L.headerH * 0.5, sz * (L.halfL - L.postD * 0.5));
    animGroup.add(topBeam);
  }
  endBeamGeo.dispose();

  const floorSlabGeo = makeRoundedBox(L.contW - 0.16, L.sillH - 0.025, L.contL - 0.16, 0.008, 1, 2.5);
  const floorSlab = markNamedPart(makeMesh('container_floor_deck', floorSlabGeo, matIron));
  floorSlab.position.set(0, (L.sillH - 0.025) * 0.5 + 0.01, 0);
  floorSlab.userData.aoOccluder = false;
  animGroup.add(floorSlab);
  colliderShellMeshes.push(floorSlab);
  floorSlabGeo.dispose();

  const plankCount = 6;
  const plankW = (L.innerClearW - 0.06) / plankCount - 0.012;
  const plankGeo = makeRoundedBox(plankW, 0.024, L.contL - L.postD * 2 - 0.02, 0.004, 1, 2.4);
  for (let i = 0; i < plankCount; i++) {
    const px = -((plankCount - 1) * 0.5) * (plankW + 0.012) + i * (plankW + 0.012);
    const plank = makeMesh(`interior_floor_plank_${i + 1}`, plankGeo, matWood);
    plank.position.set(px, L.floorTopY - 0.006, 0);
    plank.userData.aoOccluder = false;
    animGroup.add(plank);
  }
  plankGeo.dispose();

  const roofSlabGeo = makeRoundedBox(L.contW - 0.16, 0.065, L.contL - 0.14, 0.010, 1, 2.5);
  const roofSlab = markNamedPart(makeMesh('container_roof_deck', roofSlabGeo, matBody));
  roofSlab.position.set(0, L.contH - 0.068, 0);
  roofSlab.userData.aoOccluder = false;
  animGroup.add(roofSlab);
  colliderShellMeshes.push(roofSlab);
  roofSlabGeo.dispose();

  const roofRibCount = Math.max(7, Math.floor((L.contL - 0.44) / 0.34));
  const roofRibSpanZ = L.contL - 0.56;
  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.contW - 0.24, 0.032, 0.11, 0.008, 1, 2.5));
  for (let i = 0; i < roofRibCount; i++) {
    const rz = -roofRibSpanZ * 0.5 + (roofRibSpanZ * i) / Math.max(1, roofRibCount - 1);
    const rRib = makeMesh(`roof_corrugation_rib_${i + 1}`, roofRibGeo, matBody);
    rRib.position.set(0, L.contH - 0.026, rz);
    animGroup.add(rRib);
  }
  roofRibGeo.dispose();

  const sideWallH = L.innerClearH + 0.02;
  const sideWallLen = L.contL - L.postD * 2 + 0.03;
  const sideWallGeo = makeRoundedBox(L.wallThick, sideWallH, sideWallLen, 0.006, 1, 2.5);
  const sideWallMeshes = {};
  const sideRibCount = Math.max(8, Math.floor((sideWallLen - 0.24) / 0.28));
  const sideRibSpan = sideWallLen - 0.34;
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, sideWallH - 0.04, 0.105, 0.008, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'r' : 'l';
    const sWall = markNamedPart(makeMesh(`side_wall_${sideTag}`, sideWallGeo, matBody));
    sWall.position.set(sx * L.sideCoreX, L.floorTopY + L.innerClearH * 0.5, 0);
    sWall.userData.aoOccluder = false;
    animGroup.add(sWall);
    sideWallMeshes[sideTag] = sWall;
    colliderShellMeshes.push(sWall);

    for (let i = 0; i < sideRibCount; i++) {
      const rz = -sideRibSpan * 0.5 + (sideRibSpan * i) / Math.max(1, sideRibCount - 1);
      const rib = makeMesh(`side_rib_${sideTag}_${i + 1}`, sideRibGeo, matBody);
      rib.position.set(sx * (L.halfW - 0.022), L.floorTopY + L.innerClearH * 0.5, rz);
      animGroup.add(rib);
    }
  }
  sideWallGeo.dispose();
  sideRibGeo.dispose();

  const rearWallGeo = makeRoundedBox(L.innerClearW + 0.04, sideWallH, L.wallThick, 0.006, 1, 2.5);
  const rearWall = markNamedPart(makeMesh('rear_end_wall', rearWallGeo, matBody));
  rearWall.position.set(0, L.floorTopY + L.innerClearH * 0.5, -(L.halfL - L.postD * 0.55));
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  colliderShellMeshes.push(rearWall);
  rearWallGeo.dispose();

  const rearRibCount = 6;
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, sideWallH - 0.06, 0.034, 0.008, 1, 2.5));
  for (let i = 0; i < rearRibCount; i++) {
    const rx = -0.68 + (1.36 * i) / (rearRibCount - 1);
    const rRib = makeMesh(`rear_wall_rib_${i + 1}`, rearRibGeo, matBody);
    rRib.position.set(rx, L.floorTopY + L.innerClearH * 0.5, -(L.halfL - 0.048));
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.32, 0.16, 0.055, 0.028, 0.032, 0.006, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_vent_louver', rearVentGeo, matIron));
  rearVent.position.set(-0.48, L.contH - 0.34, -(L.halfL - 0.036));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const roofVentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22, 0], [0.22, 0], [0.17, 0.085], [-0.17, 0.085]],
    0.34, 0.010, { axis: 'z', cornerRadius: 0.012, bevelSegments: 1 }
  ));
  const roofVent = markNamedPart(makeMesh('roof_vent_hood', roofVentGeo, matSteel));
  roofVent.position.set(-0.36, L.contH - 0.01, -L.halfL * 0.32);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.045, 0.14, 0.010, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('roof_beacon_base', beaconBaseGeo, matIron));
  beaconBase.position.set(0.58, L.contH + 0.015, L.halfL - 0.38);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile(
    [[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.055], [L.rBeacon * 0.65, 0.085], [0, 0.092]],
    14
  );
  const beaconLens = markNamedPart(makeMesh('roof_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(0.58, L.contH + 0.036, L.halfL - 0.38);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const lampHousingGeo = makeRoundedBox(0.68, 0.042, 0.11, 0.008, 1, 2.4);
  const lampHousing = markNamedPart(makeMesh('interior_lamp_housing', lampHousingGeo, matIron));
  lampHousing.position.set(0, L.roofBotY + 0.04, 0.25);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampStripGeo = makeRoundedBox(0.60, 0.022, 0.068, 0.005, 1, 2.2);
  const lampStrip = makeMesh('interior_lamp_strip', lampStripGeo, matBeacon, false);
  lampStrip.position.set(0, L.roofBotY + 0.018, 0.25);
  animGroup.add(lampStrip);
  lampStripGeo.dispose();

  const matLogoDecal = makeCanvasDecal('mat_cont_logo_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx2d.fillRect(14, 18, w - 28, 10);
    ctx2d.fillRect(14, h - 28, w - 28, 10);
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MYD LOGISTICS', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ISO 20-BLUE · UNIT 4082', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('side_banner_l', sideWallMeshes.l, matLogoDecal, [1.55, 0.56], {
    face: '-x',
    offsetUV: [0, 0.14],
    surfaceOffset: 0.032,
    parent: animGroup
  });
  mountSurfaceDecal('side_banner_r', sideWallMeshes.r, matLogoDecal, [1.55, 0.56], {
    face: '+x',
    offsetUV: [0, 0.14],
    surfaceOffset: 0.032,
    parent: animGroup
  });

  const matRearSerialDecal = makeCanvasDecal('mat_cont_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18375E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MYD-4082', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX GROSS 24,000 KG', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('rear_id_placard', rearWall, matRearSerialDecal, [0.48, 0.24], {
    face: '-z',
    offsetUV: [0.34, 0.42],
    surfaceOffset: 0.032,
    parent: animGroup
  });

  const matDoorCodeDecal = makeCanvasDecal('mat_cont_door_code', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(20, 48, 84, 0.92)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MYDU 408219', 18, h * 0.32, w - 36);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TARE  2,240 KG', 18, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.06 });

  const matHazardDecal = makeCanvasDecal('mat_cont_hazard_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262E';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 22, h);
      ctx2d.lineTo(sx + 22 + h * 0.6, 0);
      ctx2d.lineTo(sx + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#22262E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.04 });

  const doorOpenRad = openAmount * 1.38;
  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorThick, 0.010, 1, 2.5));
  const doorRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW - 0.14, 0.11, 0.022, 0.006, 1, 2.4));
  const gasketGeo = makeRoundedBox(0.022, L.doorLeafH + 0.012, L.doorThick + 0.014, 0.004, 1, 2.2);
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.doorLeafH - 0.14, 10);
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, 0.048, 0.008, 1, 2.6));
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.036, 0.030, 0.008, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095, 10);

  for (const sgn of [-1, 1]) {
    const isLeft = sgn < 0;
    const tag = isLeft ? 'l' : 'r';
    const hingeX = sgn * (L.innerClearW * 0.5 - L.doorGap * 0.5);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.floorTopY + 0.012, L.doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: isLeft ? { y: [-115, 0] } : { y: [0, 115] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, isLeft ? -doorOpenRad : doorOpenRad, 0]
    });

    const leafCenterX = isLeft ? (L.doorLeafW * 0.5 + L.doorGap * 0.5) : -(L.doorLeafW * 0.5 + L.doorGap * 0.5);
    const leafMesh = markNamedPart(makeMesh(`cargo_door_leaf_${tag}`, doorLeafGeo, matBody));
    leafMesh.position.set(leafCenterX, L.doorLeafH * 0.5, 0);
    doorOff.add(leafMesh);

    const gasket = makeMesh(`door_gasket_${tag}`, gasketGeo, matRubber);
    gasket.position.set(isLeft ? (L.doorLeafW + L.doorGap * 0.5) : -(L.doorLeafW + L.doorGap * 0.5), L.doorLeafH * 0.5, 0);
    doorOff.add(gasket);

    for (let ri = 0; ri < 4; ri++) {
      const ry = 0.34 + ri * ((L.doorLeafH - 0.68) / 3);
      const dRib = makeMesh(`door_rib_${tag}_${ri + 1}`, doorRibGeo, matFrame);
      dRib.position.set(leafCenterX, ry, L.doorThick * 0.5 + 0.008);
      doorOff.add(dRib);
    }

    for (const [bi, frac] of [[1, 0.30], [2, 0.72]]) {
      const rodX = isLeft ? (L.doorLeafW * frac) : -(L.doorLeafW * frac);
      const rod = makeMesh(`door_lock_rod_${tag}_${bi}`, rodGeo, matSteel);
      rod.position.set(rodX, L.doorLeafH * 0.5, L.doorThick * 0.5 + 0.032);
      doorOff.add(rod);

      for (const [ki, ky] of [[1, 0.22], [2, L.doorLeafH * 0.5], [3, L.doorLeafH - 0.22]]) {
        const keeper = makeMesh(`door_keeper_${tag}_${bi}_${ki}`, keeperGeo, matIron);
        keeper.position.set(rodX, ky, L.doorThick * 0.5 + 0.022);
        doorOff.add(keeper);
      }

      const handle = makeMesh(`door_handle_${tag}_${bi}`, handleGeo, matRubber);
      handle.position.set(rodX + (isLeft ? 0.055 : -0.055), L.doorLeafH * 0.42, L.doorThick * 0.5 + 0.048);
      doorOff.add(handle);
    }

    for (const [hi, hy] of [[1, 0.26], [2, L.doorLeafH * 0.5], [3, L.doorLeafH - 0.26]]) {
      const barrel = makeMesh(`door_hinge_barrel_${tag}_${hi}`, hingeBarrelGeo, matIron);
      barrel.position.set(0, hy, L.doorThick * 0.5 + 0.012);
      doorOff.add(barrel);

      makeStrutBetween(
        `door_hinge_strap_${tag}_${hi}`,
        [0, hy, L.doorThick * 0.5 + 0.010],
        [isLeft ? 0.12 : -0.12, hy, L.doorThick * 0.5 + 0.010],
        0.014,
        matIron,
        { embed: 0.012, parent: doorOff }
      );
    }

    if (isLeft) {
      mountSurfaceDecal('door_hazard_l', leafMesh, matHazardDecal, [0.46, 0.11], {
        face: '+z',
        offsetUV: [0, -L.doorLeafH * 0.36],
        surfaceOffset: 0.022,
        parent: doorOff
      });
    } else {
      mountSurfaceDecal('door_code_r', leafMesh, matDoorCodeDecal, [0.42, 0.21], {
        face: '+z',
        offsetUV: [0, L.doorLeafH * 0.28],
        surfaceOffset: 0.022,
        parent: doorOff
      });
    }
  }
  doorLeafGeo.dispose();
  doorRibGeo.dispose();
  gasketGeo.dispose();
  rodGeo.dispose();
  keeperGeo.dispose();
  handleGeo.dispose();
  hingeBarrelGeo.dispose();

  if (L.hasInteriorCargo) {
    const palletW = 0.76;
    const palletD = 0.88;
    const stringerH = 0.075;
    const deckH = 0.026;
    const stringerGeo = makeRoundedBox(0.068, stringerH, palletD, 0.006, 1, 2.4);
    const palletDeckGeo = makeRoundedBox(palletW, deckH, palletD, 0.006, 1, 2.4);
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.52, 0.68, 0.016, 1, 2.6));
    const strapGeo = makeRoundedBox(0.635, 0.045, 0.70, 0.006, 1, 2.4);

    const palletSlots = [
      { id: '1', x: -0.44, z: -0.52, crateCount: 2 },
      { id: '2', x: 0.44, z: -0.48, crateCount: 1 }
    ];

    for (const slot of palletSlots) {
      for (const [si, sxOff] of [[1, -0.32], [2, 0], [3, 0.32]]) {
        const str = makeMesh(`pallet_${slot.id}_stringer_${si}`, stringerGeo, matWood);
        str.position.set(slot.x + sxOff, L.floorTopY + stringerH * 0.5 - 0.010, slot.z);
        animGroup.add(str);
      }
      const pDeck = markNamedPart(makeMesh(`cargo_pallet_${slot.id}`, palletDeckGeo, matWood));
      pDeck.position.set(slot.x, L.floorTopY + stringerH + deckH * 0.5 - 0.012, slot.z);
      animGroup.add(pDeck);

      const deckTopY = L.floorTopY + stringerH + deckH - 0.014;
      for (let ci = 0; ci < slot.crateCount; ci++) {
        const cy = deckTopY + 0.26 + ci * 0.51;
        const crate = markNamedPart(makeMesh(`cargo_crate_${slot.id}_${ci + 1}`, crateGeo, matCargo));
        crate.position.set(slot.x, cy, slot.z);
        animGroup.add(crate);

        const strap = makeMesh(`cargo_crate_strap_${slot.id}_${ci + 1}`, strapGeo, matRubber);
        strap.position.set(slot.x, cy, slot.z);
        animGroup.add(strap);
      }
    }
    stringerGeo.dispose();
    palletDeckGeo.dispose();
    crateGeo.dispose();
    strapGeo.dispose();

    const drumGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rDrum, 0],
        [L.rDrum, 0.24],
        [L.rDrum * 1.06, 0.27],
        [L.rDrum, 0.30],
        [L.rDrum, 0.52],
        [L.rDrum * 1.06, 0.55],
        [L.rDrum, 0.58],
        [L.rDrum, 0.78],
        [L.rDrum * 0.94, 0.80],
        [0, 0.80]
      ],
      16
    );
    const drum = markNamedPart(makeMesh('cargo_steel_drum', drumGeo, matDrum));
    drum.position.set(0.42, L.floorTopY - 0.008, 0.42);
    animGroup.add(drum);
    drumGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.contH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addSocket('interior_socket', animGroup, [-0.36, L.floorTopY + 0.02, 0.56], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(colliderShellMeshes, {
    name: 'col_container_shell',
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