// Asset: portable_site_toilet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Molded HDPE construction-site portable toilet on forklift skids with hollow interior,
// articulated outward-swinging door, translucent domed roof, vent stack, occupancy indicator, and crane frame.

export const meta = {
  id: 'portable_site_toilet',
  name: 'Portable Site Toilet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['construction', 'site', 'toilet', 'portable', 'cabin', 'industrial', 'utility'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Interior floor center inside the cabin for props or status markers',
    top_stack: 'Top center of translucent roof dome for crane hook, beacon, or rooftop props',
    wall_mount: 'Exterior right side panel mount for site signage or dispenser attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_blue',
      options: ['site_blue', 'safety_yellow', 'forest_green', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.98,
      max: 1.32,
      step: 0.02
    },
    hasCraneFrame: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Site Blue Standard',
      values: { colorway: 'site_blue', accentColor: '', cabinWidth: 1.12, hasCraneFrame: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Event Booth',
      values: { colorway: 'forest_green', accentColor: '', cabinWidth: 0.98, hasCraneFrame: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Crane-Lift Cabin',
      values: { colorway: 'safety_yellow', accentColor: '', cabinWidth: 1.32, hasCraneFrame: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Beacon',
      values: { colorway: 'hazard_orange', accentColor: '#00E5FF', cabinWidth: 1.16, hasCraneFrame: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Accessible Unit',
      values: { colorway: 'site_blue', accentColor: '#FF9E2C', cabinWidth: 1.28, hasCraneFrame: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'construction_safety_barrier',
    'portable_site_generator',
    'steel_site_dumpster',
    'hazard_traffic_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_blue', 'safety_yellow', 'forest_green', 'hazard_orange'], 'site_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinWidth = clamp(options.cabinWidth, 0.98, 1.32, 1.12);
  const hasCraneFrame = options.hasCraneFrame !== undefined ? Boolean(options.hasCraneFrame) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinWidth, hasCraneFrame, openAmount, nightMode, scale: scaleVal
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
    site_blue:     { cabin: '#2563B8', trim: '#1B4580', roof: '#EEF4FA', beacon: '#FF9E2C', occ: '#3FB950' },
    safety_yellow: { cabin: '#E0A822', trim: '#9B6F12', roof: '#F5F4EE', beacon: '#FF5722', occ: '#3FB950' },
    forest_green:  { cabin: '#2E7D4F', trim: '#1F5636', roof: '#EDF5F0', beacon: '#FF9E2C', occ: '#3FB950' },
    hazard_orange: { cabin: '#D95D24', trim: '#8F3A14', roof: '#F7F3EE', beacon: '#00E5FF', occ: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.site_blue;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);
  const skidH = 0.09 * S;
  const skidW = 0.14 * S;
  const floorThick = 0.048 * S;
  const floorTopY = skidH + floorThick - 0.008 * S;
  const cabinW = cabinWidth * S;
  const cabinD = 1.16 * S;
  const cabinH = 2.02 * S;
  const wallThick = 0.056 * S;
  const innerW = cabinW - wallThick * 2;
  const innerD = cabinD - wallThick * 2;
  const wallCenterY = floorTopY + cabinH * 0.5 - 0.008 * S;
  const roofBaseY = floorTopY + cabinH - 0.008 * S;
  const eaveH = 0.072 * S;
  const roofDomeH = 0.125 * S;
  const roofTopY = roofBaseY + eaveH + roofDomeH - 0.032 * S;
  const jambW = 0.115 * S;
  const headerH = 0.155 * S;
  const threshH = 0.056 * S;
  const doorOpeningW = cabinW - jambW * 2;
  const doorW = doorOpeningW - 0.016 * S;
  const doorH = cabinH - headerH - threshH - 0.014 * S;
  const doorThick = 0.042 * S;
  const doorCenterY = floorTopY + threshH + doorH * 0.5;
  const ventX = -cabinW * 0.30;
  const ventZ = -cabinD * 0.30;
  const L = strictLayout({
    S, smooth, skidH, skidW, floorThick, floorTopY, cabinW, cabinD, cabinH, wallThick,
    innerW, innerD, wallCenterY, roofBaseY, eaveH, roofDomeH, roofTopY,
    jambW, headerH, threshH, doorOpeningW, doorW, doorH, doorThick, doorCenterY,
    ventX, ventZ, hasCraneFrame: hasCraneFrame ? 1 : 0
  });

  const matCabin = makeMat('mat_toilet_cabin', 'primary_surface', {
    color: pal.cabin, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_toilet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.30
  });
  const matSkid = makeMat('mat_toilet_skid', 'stone_mineral', {
    color: '#2B3038', roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'rubber', normalScale: 0.55,
    weathering: 'subtle'
  });
  const matRoof = makeMat('mat_toilet_roof', 'cloth_accent', {
    color: pal.roof, roughness: 0.36, metalness: 0.02
  });
  const matSteel = makeMat('mat_toilet_steel', 'metal_hardware', {
    color: '#AEB8C4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_toilet_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
  });
  const matCeramic = makeMat('mat_toilet_ceramic', 'organic_skin', {
    color: '#F2F5F8', roughness: 0.16, metalness: 0.05
  });
  const matTank = makeMat('mat_toilet_tank', 'secondary_trim', {
    color: '#525B66', roughness: 0.68, metalness: 0.04
  });
  const matBeacon = makeMat('mat_toilet_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.15,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matInteriorLed = makeMat('mat_toilet_interior_led', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.18, metalness: 0.05,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.25
  });
  const matOccIndicator = makeMat('mat_toilet_occ', 'emissive_core', {
    color: pal.occ, roughness: 0.18, metalness: 0.08,
    emissive: pal.occ, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: pal.occ, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.occ, nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_blue;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_toilet_cabin) matByName.mat_toilet_cabin.color.set(p.cabin);
    if (matByName.mat_toilet_trim) matByName.mat_toilet_trim.color.set(p.trim);
    if (matByName.mat_toilet_roof) matByName.mat_toilet_roof.color.set(p.roof);
    if (matByName.mat_toilet_beacon) {
      matByName.mat_toilet_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_toilet_beacon, bHex, 0.15);
      setNightEmissive(matByName.mat_toilet_beacon, bHex, 1.45);
    }
    if (matByName.mat_toilet_interior_led) {
      setDayEmissive(matByName.mat_toilet_interior_led, '#FFE8B8', 0.08);
      setNightEmissive(matByName.mat_toilet_interior_led, '#FFE8B8', 1.25);
    }
    if (matByName.mat_toilet_occ) {
      matByName.mat_toilet_occ.color.set(p.occ);
      setDayEmissive(matByName.mat_toilet_occ, p.occ, 0.22);
      setNightEmissive(matByName.mat_toilet_occ, p.occ, 0.95);
    }
  });

  // 1. Heavy Forklift Skids & Non-Slip Floor Deck
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.cabinD - 0.04 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`toilet_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSkid));
    skid.position.set(sx * (L.cabinW * 0.5 - 0.15 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const tieGeo = makeRoundedBox(L.cabinW - 0.28 * S, L.skidH * 0.62, 0.075 * S, 0.010 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`toilet_skid_tie_${sz > 0 ? 'f' : 'b'}`, tieGeo, matSkid);
    tie.position.set(0, L.skidH * 0.60, sz * (L.cabinD * 0.34));
    animGroup.add(tie);
  }
  tieGeo.dispose();

  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.floorThick, L.cabinD, 0.012 * S, 2, L.smooth));
  const floorMesh = markNamedPart(makeMesh('toilet_floor_deck', floorGeo, matSkid));
  floorMesh.position.set(0, L.skidH + L.floorThick * 0.5 - 0.008 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // 2. Hollow 5-Wall Cabin Shell (Zero Coplanar Overlap, aoOccluder = false for clean interior)
  const rearWallGeo = makeRoundedBox(L.cabinW - 0.024 * S, L.cabinH, L.wallThick, 0.010 * S, 2, L.smooth);
  const rearWall = markNamedPart(makeMesh('toilet_wall_rear', rearWallGeo, matCabin));
  rearWall.position.set(0, L.wallCenterY, -L.cabinD * 0.5 + L.wallThick * 0.5);
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const sideWallGeo = makeRoundedBox(L.wallThick, L.cabinH, L.cabinD - L.wallThick * 2 - 0.012 * S, 0.010 * S, 2, L.smooth);
  const sideWallMeshes = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sw = markNamedPart(makeMesh(`toilet_wall_${tag}`, sideWallGeo, matCabin));
    sw.position.set(sx * (L.cabinW * 0.5 - L.wallThick * 0.5), L.wallCenterY, 0);
    sw.userData.aoOccluder = false;
    animGroup.add(sw);
    sideWallMeshes[tag] = sw;
  }
  sideWallGeo.dispose();

  const jambGeo = makeRoundedBox(L.jambW, L.cabinH, L.wallThick, 0.010 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const jamb = makeMesh(`toilet_front_jamb_${sx > 0 ? 'l' : 'r'}`, jambGeo, matTrim);
    jamb.position.set(sx * (L.cabinW * 0.5 - L.jambW * 0.5), L.wallCenterY, L.cabinD * 0.5 - L.wallThick * 0.5);
    jamb.userData.aoOccluder = false;
    animGroup.add(jamb);
  }
  jambGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorOpeningW + 0.008 * S, L.headerH, L.wallThick - 0.008 * S, 0.009 * S, 2, L.smooth);
  const headerMesh = makeMesh('toilet_front_header', headerGeo, matTrim);
  headerMesh.position.set(0, L.roofBaseY - L.headerH * 0.5, L.cabinD * 0.5 - L.wallThick * 0.5);
  headerMesh.userData.aoOccluder = false;
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const threshGeo = makeRoundedBox(L.doorOpeningW + 0.008 * S, L.threshH, L.wallThick - 0.008 * S, 0.008 * S, 1, 2.5);
  const threshMesh = makeMesh('toilet_front_threshold', threshGeo, matSkid);
  threshMesh.position.set(0, L.floorTopY + L.threshH * 0.5 - 0.008 * S, L.cabinD * 0.5 - L.wallThick * 0.5);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  // Molded Corner Columns, Side Reinforcement Ribs, Louvers & Rear Pump-Out Hatch
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, L.cabinH + 0.016 * S, 0.086 * S, 0.018 * S, 2, 2.35));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`toilet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matTrim);
      col.position.set(sx * (L.cabinW * 0.5 - 0.026 * S), L.wallCenterY, sz * (L.cabinD * 0.5 - 0.026 * S));
      animGroup.add(col);
    }
  }
  colGeo.dispose();

  const sideRibGeo = makeRoundedBox(0.024 * S, L.cabinH * 0.84, 0.052 * S, 0.008 * S, 1, 2.4);
  const sideLouverGeoL = makeRecessedPanel(0.026 * S, 0.24 * S, 0.44 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
  const sideLouverGeoR = makeRecessedPanel(0.026 * S, 0.24 * S, 0.44 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const slatGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.37 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ri, rz] of [[-0.28, -0.28], [0.28, 0.28]].entries()) {
      const rib = makeMesh(`toilet_side_rib_${tag}_${ri + 1}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.cabinW * 0.5 + 0.004 * S), L.wallCenterY - 0.04 * S, rz[0] * L.cabinD);
      animGroup.add(rib);
    }
    const lv = makeMesh(`toilet_side_louver_${tag}`, sx > 0 ? sideLouverGeoL : sideLouverGeoR, matTrim);
    lv.position.set(sx * (L.cabinW * 0.5 + 0.007 * S), L.roofBaseY - 0.24 * S, 0);
    animGroup.add(lv);
    for (let si = 0; si < 3; si++) {
      const slat = makeMesh(`toilet_louver_slat_${tag}_${si + 1}`, slatGeo, matDarkMetal);
      slat.position.set(sx * (L.cabinW * 0.5 + 0.012 * S), L.roofBaseY - 0.18 * S - si * 0.058 * S, 0);
      slat.rotation.z = sx * 0.22;
      animGroup.add(slat);
    }
  }
  sideRibGeo.dispose(); sideLouverGeoL.dispose(); sideLouverGeoR.dispose(); slatGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.056 * S, L.cabinH * 0.84, 0.024 * S, 0.008 * S, 1, 2.4);
  for (const [ri, rx] of [-0.26, 0.26].entries()) {
    const rrib = makeMesh(`toilet_rear_rib_${ri + 1}`, rearRibGeo, matTrim);
    rrib.position.set(rx * L.cabinW, L.wallCenterY - 0.04 * S, -L.cabinD * 0.5 - 0.004 * S);
    animGroup.add(rrib);
  }
  rearRibGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(0.36 * S, 0.28 * S, 0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('toilet_rear_service_hatch', rearHatchGeo, matDarkMetal));
  rearHatch.position.set(0, L.floorTopY + 0.34 * S, -L.cabinD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const pumpCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.032 * S], [0.044 * S, 0.040 * S], [0, 0.040 * S]], 14);
  const pumpCap = makeMesh('toilet_pumpout_cap', pumpCapGeo, matSteel);
  pumpCap.rotation.x = -Math.PI * 0.5;
  pumpCap.position.set(0, L.floorTopY + 0.34 * S, -L.cabinD * 0.5 - 0.014 * S);
  animGroup.add(pumpCap);
  pumpCapGeo.dispose();

  // 3. Translucent Domed Roof, Vent Stack Pipe & Solar Occupancy Beacon
  const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.072 * S, L.eaveH, L.cabinD + 0.072 * S, 0.018 * S, 2, 2.35));
  const eaveMesh = markNamedPart(makeMesh('toilet_roof_eave', eaveGeo, matTrim));
  eaveMesh.position.set(0, L.roofBaseY + L.eaveH * 0.5 - 0.012 * S, 0);
  animGroup.add(eaveMesh);
  eaveGeo.dispose();

  const domeGeo = makeRoundedBox(L.cabinW - 0.04 * S, L.roofDomeH, L.cabinD - 0.04 * S, 0.042 * S, 2, 2.2, 0.84);
  const domeMesh = markNamedPart(makeMesh('toilet_roof_dome', domeGeo, matRoof));
  domeMesh.position.set(0, L.roofBaseY + L.eaveH + L.roofDomeH * 0.5 - 0.024 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const ventTotalH = L.roofTopY + 0.24 * S - (L.floorTopY + 0.36 * S);
  const rVent = 0.044 * S;
  const ventGeo = makeLatheProfile([
    [0, 0], [rVent, 0], [rVent, ventTotalH - 0.02 * S],
    [rVent * 1.18, ventTotalH - 0.015 * S], [rVent * 1.18, ventTotalH], [0, ventTotalH]
  ], 14);
  const ventPipe = markNamedPart(makeMesh('toilet_vent_stack', ventGeo, matSkid));
  ventPipe.position.set(L.ventX, L.floorTopY + 0.36 * S, L.ventZ);
  animGroup.add(ventPipe);
  ventGeo.dispose();

  const flashGeo = makeLatheProfile([[0, 0], [rVent * 1.85, 0], [rVent * 1.45, 0.055 * S], [rVent * 1.05, 0.075 * S], [0, 0.075 * S]], 14);
  const flashBoot = makeMesh('toilet_vent_flashing', flashGeo, matDarkMetal);
  flashBoot.position.set(L.ventX, L.roofTopY - 0.025 * S, L.ventZ);
  animGroup.add(flashBoot);
  flashGeo.dispose();

  const cowlGeo = makeLatheProfile([[0, 0], [rVent * 1.9, 0], [rVent * 1.75, 0.035 * S], [rVent * 0.8, 0.068 * S], [0, 0.072 * S]], 14);
  const ventCowl = makeMesh('toilet_vent_cowl', cowlGeo, matDarkMetal);
  ventCowl.position.set(L.ventX, L.roofTopY + 0.235 * S, L.ventZ);
  animGroup.add(ventCowl);
  cowlGeo.dispose();

  const beaconBaseGeo = makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.4);
  const beaconBase = markNamedPart(makeMesh('toilet_beacon_base', beaconBaseGeo, matDarkMetal));
  beaconBase.position.set(L.cabinW * 0.28, L.roofTopY + 0.008 * S, L.cabinD * 0.30);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.046 * S, 0.046 * S], [0.032 * S, 0.074 * S], [0, 0.082 * S]], 14);
  const beaconLens = markNamedPart(makeMesh('toilet_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(L.cabinW * 0.28, L.roofTopY + 0.026 * S, L.cabinD * 0.30);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 4. Interior Fixtures (Holding Tank, Toilet Seat & Lid, Urinal, TP Dispenser, Ceiling LED)
  const tankDepth = 0.44 * S;
  const tankH = 0.44 * S;
  const tankGeo = makeRoundedBox(L.innerW - 0.02 * S, tankH, tankDepth, 0.024 * S, 2, 2.4);
  const tankMesh = markNamedPart(makeMesh('toilet_holding_tank', tankGeo, matTank));
  tankMesh.position.set(0, L.floorTopY + tankH * 0.5 - 0.008 * S, -L.cabinD * 0.5 + L.wallThick + tankDepth * 0.5 - 0.008 * S);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const seatZ = -L.cabinD * 0.5 + L.wallThick + tankDepth * 0.54;
  const seatY = L.floorTopY + tankH - 0.004 * S;
  const bowlGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.045 * S], [0.13 * S, 0.045 * S], [0.12 * S, 0.012 * S], [0, 0.012 * S]], 16);
  const bowlRim = makeMesh('toilet_seat_rim', bowlGeo, matCeramic);
  bowlRim.scale.set(0.92, 1.0, 1.12);
  bowlRim.position.set(0.06 * S, seatY - 0.01 * S, seatZ);
  animGroup.add(bowlRim);
  bowlGeo.dispose();

  const lidGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.36 * S, 0.012 * S, 2, 2.15);
  const seatLid = makeMesh('toilet_seat_lid', lidGeo, matCeramic);
  seatLid.position.set(0.06 * S, seatY + 0.17 * S, seatZ - 0.16 * S);
  seatLid.rotation.x = -1.32;
  animGroup.add(seatLid);
  lidGeo.dispose();

  const urinalGeo = makeRecessedPanel(0.18 * S, 0.42 * S, 0.30 * S, 0.032 * S, 0.11 * S, 0.014 * S, { upAxis: '-x' });
  const urinal = markNamedPart(makeMesh('toilet_interior_urinal', urinalGeo, matCeramic));
  urinal.position.set(L.cabinW * 0.5 - L.wallThick - 0.08 * S, L.floorTopY + 0.88 * S, 0.08 * S);
  animGroup.add(urinal);
  urinalGeo.dispose();

  const drainGeo = makeTaperedTube([
    [L.cabinW * 0.5 - L.wallThick - 0.08 * S, L.floorTopY + 0.70 * S, 0.08 * S],
    [L.cabinW * 0.5 - L.wallThick - 0.08 * S, L.floorTopY + 0.46 * S, 0.02 * S],
    [L.cabinW * 0.5 - L.wallThick - 0.10 * S, L.floorTopY + 0.34 * S, -0.14 * S]
  ], 0.022 * S, 10, 8);
  const urinalDrain = makeMesh('toilet_urinal_drain', drainGeo, matSkid);
  animGroup.add(urinalDrain);
  drainGeo.dispose();

  const tpHoodGeo = makeRoundedBox(0.13 * S, 0.16 * S, 0.28 * S, 0.020 * S, 2, 2.3);
  const tpHood = makeMesh('toilet_tp_dispenser', tpHoodGeo, matDarkMetal);
  tpHood.position.set(-L.cabinW * 0.5 + L.wallThick + 0.055 * S, L.floorTopY + 0.78 * S, 0.02 * S);
  animGroup.add(tpHood);
  tpHoodGeo.dispose();

  const rRoll = 0.050 * S;
  const tpRollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll, 0.105 * S], [0, 0.105 * S]], 12);
  for (const [ti, tz] of [-0.062, 0.062].entries()) {
    const roll = makeMesh(`toilet_tp_roll_${ti + 1}`, tpRollGeo, matCeramic);
    roll.rotation.x = Math.PI * 0.5;
    roll.position.set(-L.cabinW * 0.5 + L.wallThick + 0.060 * S, L.floorTopY + 0.75 * S, 0.02 * S + tz * S - 0.052 * S);
    animGroup.add(roll);
  }
  tpRollGeo.dispose();

  const ledGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.4);
  const interiorLed = markNamedPart(makeMesh('toilet_interior_led', ledGeo, matInteriorLed, false));
  interiorLed.position.set(0, L.roofBaseY - 0.022 * S, 0.12 * S);
  animGroup.add(interiorLed);
  ledGeo.dispose();

  // 5. Articulated Outward-Swinging Door (Zeroed Rest Pose on door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.doorOpeningW * 0.5,
    L.doorCenterY,
    L.cabinD * 0.5 - L.wallThick * 0.35
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.012 * S, 2, L.smooth));
  const doorMesh = markNamedPart(makeMesh('toilet_door_panel', doorGeo, matCabin));
  doorMesh.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorVentGeo = makeRecessedPanel(L.doorW * 0.62, 0.20 * S, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const doorVent = makeMesh('toilet_door_vent', doorVentGeo, matTrim);
  doorVent.position.set(L.doorW * 0.5, L.doorH * 0.36, L.doorThick * 0.5 + 0.006 * S);
  doorOffset.add(doorVent);
  doorVentGeo.dispose();

  const doorInsetGeo = makeRecessedPanel(L.doorW * 0.66, 0.44 * S, 0.022 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const doorInset = makeMesh('toilet_door_lower_panel', doorInsetGeo, matTrim);
  doorInset.position.set(L.doorW * 0.5, -L.doorH * 0.28, L.doorThick * 0.5 + 0.006 * S);
  doorOffset.add(doorInset);
  doorInsetGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const [hi, hy] of [-0.34, 0.0, 0.34].entries()) {
    const hg = makeMesh(`toilet_door_hinge_${hi + 1}`, hingeGeo, matSteel);
    hg.position.set(0.016 * S, hy * L.doorH, L.doorThick * 0.5 + 0.006 * S);
    doorOffset.add(hg);
  }
  hingeGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.056 * S, 0.010 * S, 1, 2.3);
  const handleOuter = markNamedPart(makeMesh('toilet_door_handle_outer', handleBarGeo, matDarkMetal));
  handleOuter.position.set(L.doorW - 0.075 * S, -0.02 * S, L.doorThick * 0.5 + 0.024 * S);
  doorOffset.add(handleOuter);
  const handleInner = makeMesh('toilet_door_handle_inner', handleBarGeo, matDarkMetal);
  handleInner.position.set(L.doorW - 0.075 * S, -0.02 * S, -L.doorThick * 0.5 - 0.024 * S);
  doorOffset.add(handleInner);
  handleBarGeo.dispose();

  const occHousingGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  const occHousing = makeMesh('toilet_occ_housing', occHousingGeo, matDarkMetal);
  occHousing.position.set(L.doorW - 0.095 * S, 0.145 * S, L.doorThick * 0.5 + 0.008 * S);
  doorOffset.add(occHousing);
  occHousingGeo.dispose();

  const occLightGeo = makeRoundedBox(0.062 * S, 0.034 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const occLight = markNamedPart(makeMesh('toilet_occ_indicator', occLightGeo, matOccIndicator, false));
  occLight.position.set(L.doorW - 0.095 * S, 0.145 * S, L.doorThick * 0.5 + 0.018 * S);
  doorOffset.add(occLight);
  occLightGeo.dispose();

  // 6. Crisp Canvas Decals (Front WC Sign + Rear Safety Stencil)
  const matDoorSign = makeCanvasDecal('mat_toilet_door_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 58);
    ctx2d.fillStyle = '#FACC15';
    for (let sx = -40; sx < w + 40; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 30);
      ctx2d.lineTo(sx + 18, h - 30);
      ctx2d.lineTo(sx + 6, h);
      ctx2d.lineTo(sx - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SITE WC', w * 0.5, 31, w - 24);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('WC', w * 0.5, h * 0.50, w - 28);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('UNIT #04', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('toilet_door_sign_decal', doorMesh, matDoorSign, [L.doorW * 0.52, 0.36 * S], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: doorOffset
  });

  const matRearStencil = makeCanvasDecal('mat_toilet_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FACC15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERVICE ACCESS', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KEEP CLEAR 1.5M', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('toilet_rear_stencil_decal', rearWall, matRearStencil, [0.46 * S, 0.20 * S], {
    face: '-z',
    offsetUV: [0, 0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Structural Toggle: Galvanized Steel Crane Lifting Frame & Side Sanitizer Station
  if (hasCraneFrame) {
    const frameX = L.cabinW * 0.5 + 0.036 * S;
    const frameZ = L.cabinD * 0.5 + 0.036 * S;
    const frameTopY = L.roofBaseY + L.eaveH + 0.025 * S;
    const rPipe = 0.022 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `crane_post_${tag}`,
          [sx * frameX, L.skidH * 0.65, sz * frameZ],
          [sx * frameX, frameTopY, sz * frameZ],
          rPipe, matSteel, { embed: 0.010 * S, parent: animGroup }
        );
        const footBracket = makeMesh(
          `crane_bracket_${tag}`,
          makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.008 * S, 1, 2.5),
          matDarkMetal
        );
        footBracket.position.set(sx * (frameX - 0.022 * S), L.skidH * 0.78, sz * (frameZ - 0.022 * S));
        animGroup.add(footBracket);

        const lugPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
          [[-0.045 * S, 0], [0.045 * S, 0], [0.032 * S, 0.095 * S], [-0.032 * S, 0.095 * S]],
          0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
        ));
        const lugPlate = makeMesh(`crane_lug_plate_${tag}`, lugPlateGeo, matSteel);
        lugPlate.position.set(sx * frameX, frameTopY - 0.008 * S, sz * frameZ);
        lugPlate.rotation.y = Math.atan2(sx, sz);
        animGroup.add(lugPlate);
        lugPlateGeo.dispose();

        const lugRing = markNamedPart(makeMesh(
          `crane_lift_eye_${tag}`,
          new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 14),
          matSteel
        ));
        lugRing.position.set(sx * frameX, frameTopY + 0.092 * S, sz * frameZ);
        lugRing.rotation.y = Math.atan2(sx, sz);
        animGroup.add(lugRing);
      }
    }

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `crane_top_rail_x_${sz > 0 ? 'f' : 'b'}`,
        [-frameX, frameTopY, sz * frameZ],
        [frameX, frameTopY, sz * frameZ],
        rPipe, matSteel, { embed: 0.014 * S, parent: animGroup }
      );
    }
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `crane_top_rail_z_${sx > 0 ? 'l' : 'r'}`,
        [sx * frameX, frameTopY, -frameZ],
        [sx * frameX, frameTopY, frameZ],
        rPipe, matSteel, { embed: 0.014 * S, parent: animGroup }
      );
    }

    const saniBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.14 * S, 0.016 * S, 2, 2.3));
    const saniBox = markNamedPart(makeMesh('toilet_sanitizer_station', saniBoxGeo, matCeramic));
    saniBox.position.set(L.cabinW * 0.5 + 0.048 * S, L.floorTopY + 1.18 * S, 0.14 * S);
    animGroup.add(saniBox);
    saniBoxGeo.dispose();

    const dripGeo = makeRoundedBox(0.13 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.4);
    const dripTray = makeMesh('toilet_sanitizer_tray', dripGeo, matDarkMetal);
    dripTray.position.set(L.cabinW * 0.5 + 0.056 * S, L.floorTopY + 0.98 * S, 0.14 * S);
    animGroup.add(dripTray);
    dripGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.02 * S, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.cabinW * 0.5 + 0.01 * S, L.floorTopY + 1.48 * S, -0.14 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([floorMesh, rearWall, sideWallMeshes.l, sideWallMeshes.r, domeMesh], {
    name: 'col_toilet_cabin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_toilet_door',
    type: 'box',
    parentNode: doorOffset,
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