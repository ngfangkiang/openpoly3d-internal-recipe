// Asset: steel_sheet_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Layered industrial steel sheet stack on timber dunnage with optional tensioned steel straps, safety corner guards, mill stencils, and RFID beacon.

export const meta = {
  id: 'steel_sheet_stack',
  name: 'Steel Sheet Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['industrial', 'steel', 'metal', 'sheet', 'stack', 'material', 'warehouse', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the steel sheet stack for stacking additional bundles, tools, or clipboards',
    slot_1: 'Left crane lifting sling or chain hook attachment point on upper bundle edge',
    slot_2: 'Right crane lifting sling or chain hook attachment point on upper bundle edge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mill_steel',
      options: ['mill_steel', 'galvanized_zinc', 'weathered_corten']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheetCount: {
      type: 'number',
      group: 'proportion',
      default: 10,
      min: 5,
      max: 16,
      step: 1
    },
    sheetWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.85,
      step: 0.05
    },
    hasStrappingAndGuards: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mill Steel Bundle',
      values: { colorway: 'mill_steel', accentColor: '', sheetCount: 10, sheetWidth: 1.45, hasStrappingAndGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unstrapped Stack',
      values: { colorway: 'galvanized_zinc', accentColor: '', sheetCount: 5, sheetWidth: 1.05, hasStrappingAndGuards: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Double-Tier Bundle',
      values: { colorway: 'mill_steel', accentColor: '#FF9E2C', sheetCount: 16, sheetWidth: 1.85, hasStrappingAndGuards: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift RFID Bundle',
      values: { colorway: 'galvanized_zinc', accentColor: '#00E5FF', sheetCount: 12, sheetWidth: 1.50, hasStrappingAndGuards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Corten Plate Stack',
      values: { colorway: 'weathered_corten', accentColor: '#E05A2B', sheetCount: 8, sheetWidth: 1.70, hasStrappingAndGuards: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steel_i_beam_bundle',
    'industrial_wooden_pallet',
    'heavy_forklift_crate',
    'welded_pipe_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mill_steel', 'galvanized_zinc', 'weathered_corten'], 'mill_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheetCount = clampInt(options.sheetCount, 5, 16, 10);
  const sheetWidth = clamp(options.sheetWidth, 1.05, 1.85, 1.45);
  const hasStrappingAndGuards = options.hasStrappingAndGuards !== undefined ? Boolean(options.hasStrappingAndGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheetCount, sheetWidth, hasStrappingAndGuards, nightMode, scale: scaleVal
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
    mill_steel:       { steel: '#A8B5C2', steelAlt: '#8E9CA9', wood: '#9C6B3F', iron: '#3A414A', guard: '#E69F24', beacon: '#00E5FF' },
    galvanized_zinc:  { steel: '#C2CDD6', steelAlt: '#AAB7C2', wood: '#8B6239', iron: '#454D57', guard: '#F2B83B', beacon: '#00E5FF' },
    weathered_corten: { steel: '#8B5A42', steelAlt: '#754935', wood: '#6E4726', iron: '#383C42', guard: '#D96B27', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mill_steel;
  const guardHex = resolveHex(accentColor, pal.guard);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const sheetW = sheetWidth * S;
  const sheetD = 0.88 * S;
  const sheetH = 0.028 * S;
  const sheetPitch = 0.026 * S;
  const runnerW = 0.095 * S;
  const runnerH = 0.088 * S;
  const runnerD = sheetD * 0.94;
  const bearerW = sheetW * 0.92;
  const bearerH = 0.042 * S;
  const bearerD = 0.082 * S;
  const stackBaseY = runnerH + bearerH - 0.008 * S;
  const hasMidSpacers = sheetCount >= 10;
  const lowerBundleCount = hasMidSpacers ? Math.floor(sheetCount * 0.5) : sheetCount;
  const midSpacerH = hasMidSpacers ? 0.036 * S : 0;
  const stackBodyH = (sheetCount - 1) * sheetPitch + sheetH + (hasMidSpacers ? (midSpacerH - 0.006 * S) : 0);
  const stackTopY = stackBaseY + stackBodyH;
  const strapX = sheetW * 0.30;
  const rRivet = 0.009 * S;
  const rLed = 0.014 * S;

  const L = strictLayout({
    S, sheetW, sheetD, sheetH, sheetPitch,
    runnerW, runnerH, runnerD, bearerW, bearerH, bearerD,
    stackBaseY, hasMidSpacers, lowerBundleCount, midSpacerH,
    stackBodyH, stackTopY, strapX, rRivet, rLed
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

  const matSteel = makeMat('mat_steel_primary', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.45
  });
  const matSteelAlt = makeMat('mat_steel_alt', 'secondary_trim', {
    color: pal.steelAlt, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.55
  });
  const matIron = makeMat('mat_strap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGuard = makeMat('mat_edge_guard', 'secondary_trim', {
    color: guardHex, roughness: 0.44, metalness: 0.08
  });
  const matBeacon = makeMat('mat_rfid_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mill_steel;
    const gHex = rHex(applied.accentColor, p.guard);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_steel_primary) matByName.mat_steel_primary.color.set(p.steel);
    if (matByName.mat_steel_alt) matByName.mat_steel_alt.color.set(p.steelAlt);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_strap_iron) matByName.mat_strap_iron.color.set(p.iron);
    if (matByName.mat_edge_guard) matByName.mat_edge_guard.color.set(gHex);
    if (matByName.mat_rfid_beacon) {
      matByName.mat_rfid_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rfid_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_rfid_beacon, bHex, 1.45);
    }
  });

  // 1. Heavy Timber Dunnage Skid Base
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.runnerD, 0.011 * S, { segments: 1, smoothness: smoothVal });
  const runnerXs = [-L.sheetW * 0.39, 0, L.sheetW * 0.39];
  const runnerTags = ['l', 'c', 'r'];
  for (let i = 0; i < runnerXs.length; i++) {
    const runner = markNamedPart(makeMesh(`dunnage_runner_${runnerTags[i]}`, runnerGeo, matWood));
    runner.position.set(runnerXs[i], L.runnerH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const bearerGeo = makeRoundedBox(L.bearerW, L.bearerH, L.bearerD, 0.008 * S, { segments: 1, smoothness: smoothVal });
  const bearerZs = [-L.sheetD * 0.36, -L.sheetD * 0.12, L.sheetD * 0.12, L.sheetD * 0.36];
  for (let i = 0; i < bearerZs.length; i++) {
    const bearer = makeMesh(`dunnage_bearer_${i + 1}`, bearerGeo, matWood);
    bearer.position.set(0, L.runnerH + L.bearerH * 0.5 - 0.006 * S, bearerZs[i]);
    animGroup.add(bearer);
  }
  bearerGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW + 0.022 * S, L.runnerH * 0.72, 0.068 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * L.sheetW * 0.39;
      const bz = sz * (L.runnerD * 0.5 - 0.026 * S);
      const bracket = makeMesh(`skid_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matIron);
      bracket.position.set(bx, L.runnerH * 0.52, bz);
      animGroup.add(bracket);

      for (const rzOff of [-0.016 * S, 0.016 * S]) {
        const rivet = makeMesh(`skid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rzOff > 0 ? 'u' : 'd'}`, rivetGeo, matIron);
        rivet.position.set(bx + sx * (L.runnerW * 0.5 + 0.011 * S), L.runnerH * 0.52 + rzOff, bz);
        animGroup.add(rivet);
      }
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const forkGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.42, 0.026 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  for (const sz of [-1, 1]) {
    const guard = makeMesh(`forklift_guard_${sz > 0 ? 'f' : 'b'}`, forkGuardGeo, matIron);
    guard.position.set(0, L.runnerH - 0.012 * S, sz * (L.runnerD * 0.5 - 0.004 * S));
    animGroup.add(guard);
  }
  forkGuardGeo.dispose();

  // 2. Layered Steel Sheet Stack + Mid-Tier Timber Spacers
  const sheetGeoPrimary = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW, L.sheetH, L.sheetD, 0.006 * S, { segments: 1, smoothness: smoothVal }));
  const sheetGeoAlt = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW - 0.010 * S, L.sheetH, L.sheetD - 0.010 * S, 0.006 * S, { segments: 1, smoothness: smoothVal }));
  let topSheetMesh = null;
  let midSpacerY = 0;

  for (let i = 0; i < sheetCount; i++) {
    const isUpper = L.hasMidSpacers && i >= L.lowerBundleCount;
    const spacerLift = isUpper ? (L.midSpacerH - 0.006 * S) : 0;
    const cy = L.stackBaseY + i * L.sheetPitch + L.sheetH * 0.5 + spacerLift;
    if (L.hasMidSpacers && i === L.lowerBundleCount - 1) {
      midSpacerY = cy + L.sheetH * 0.5 + L.midSpacerH * 0.5 - 0.004 * S;
    }

    const isTop = i === sheetCount - 1;
    const useAlt = !isTop && (i % 2 === 1);
    const jitterScale = hasStrappingAndGuards ? 0.004 * S : 0.011 * S;
    const ox = isTop ? (hasStrappingAndGuards ? 0 : 0.024 * S) : (rand() - 0.5) * 2 * jitterScale;
    const oz = isTop ? (hasStrappingAndGuards ? 0 : 0.018 * S) : (rand() - 0.5) * 2 * jitterScale;
    const yaw = isTop ? (hasStrappingAndGuards ? 0 : 0.022) : (rand() - 0.5) * (hasStrappingAndGuards ? 0.006 : 0.018);

    const meshName = isTop ? 'steel_sheet_top' : `steel_sheet_${i + 1}`;
    const sheetMesh = makeMesh(meshName, useAlt ? sheetGeoAlt : sheetGeoPrimary, useAlt ? matSteelAlt : matSteel);
    if (isTop || i === 0) markNamedPart(sheetMesh);
    sheetMesh.position.set(ox, cy, oz);
    sheetMesh.rotation.y = yaw;
    animGroup.add(sheetMesh);
    if (isTop) topSheetMesh = sheetMesh;
  }
  sheetGeoPrimary.dispose();
  sheetGeoAlt.dispose();

  if (L.hasMidSpacers) {
    const spacerGeo = makeRoundedBox(0.068 * S, L.midSpacerH, L.sheetD * 0.90, 0.007 * S, { segments: 1, smoothness: smoothVal });
    for (let i = 0; i < runnerXs.length; i++) {
      const sp = makeMesh(`mid_spacer_${runnerTags[i]}`, spacerGeo, matWood);
      sp.position.set(runnerXs[i], midSpacerY, 0);
      animGroup.add(sp);
    }
    spacerGeo.dispose();
  }

  // 3. Optional Tensioned Steel Straps, Corner Edge Guards, Crimp Seals & Lifting Cleats
  if (hasStrappingAndGuards) {
    const strapBotY = L.runnerH + 0.004 * S;
    const strapTopY = L.stackTopY + 0.006 * S;
    const strapZ = L.sheetD * 0.5 + 0.008 * S;
    const cOff = 0.014 * S;
    const strapLoop = [
      [0, strapBotY, strapZ - cOff],
      [0, strapBotY + cOff, strapZ],
      [0, strapTopY - cOff, strapZ],
      [0, strapTopY, strapZ - cOff],
      [0, strapTopY, -strapZ + cOff],
      [0, strapTopY - cOff, -strapZ],
      [0, strapBotY + cOff, -strapZ],
      [0, strapBotY, -strapZ + cOff]
    ];
    const strapGeo = makeTaperedTube(strapLoop, 0.006 * S, 36, 6, {
      closed: true,
      profile: 'strap',
      aspect: 3.1,
      normalHint: [1, 0, 0]
    });

    const legH = Math.min(0.085 * S, L.stackBodyH * 0.42);
    const legD = 0.085 * S;
    const gThick = 0.016 * S;
    const guardPts = [
      [0, 0],
      [0, -legH],
      [gThick, -legH],
      [gThick, gThick],
      [-legD, gThick],
      [-legD, 0]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.084 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));

    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.072 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.034 * S, 0.007 * S, { segments: 1, smoothness: 2.4 }));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const band = markNamedPart(makeMesh(`strap_band_${sideTag}`, strapGeo, matIron));
      band.position.set(sx * L.strapX, 0, 0);
      animGroup.add(band);

      const seal = makeMesh(`strap_seal_${sideTag}`, sealGeo, matIron);
      seal.position.set(sx * L.strapX, strapTopY + 0.006 * S, 0);
      animGroup.add(seal);

      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const eg = makeMesh(`edge_guard_${sideTag}_${zTag}`, guardGeo, matGuard);
        eg.position.set(sx * L.strapX, L.stackTopY + 0.002 * S, sz * (L.sheetD * 0.5 + 0.002 * S));
        if (sz < 0) eg.rotation.y = Math.PI;
        animGroup.add(eg);

        const cleat = makeMesh(`lift_cleat_${sideTag}_${zTag}`, cleatGeo, matIron);
        cleat.position.set(sx * L.strapX, L.runnerH * 0.56, sz * (L.runnerD * 0.5 + 0.006 * S));
        animGroup.add(cleat);
      }
    }
    strapGeo.dispose();
    guardGeo.dispose();
    sealGeo.dispose();
    cleatGeo.dispose();
  }

  // 4. Asymmetric Spec Placard, Rear Inspection Plate, Mill Stencils & RFID Beacon
  const placardW = 0.24 * S;
  const placardH = Math.min(0.12 * S, L.stackBodyH * 0.72);
  const placardD = 0.018 * S;
  const placardY = L.stackBaseY + L.stackBodyH * 0.52;
  const placardX = L.sheetW * 0.12;
  const placardGeo = bakeConvexEdgeHighlight(makeRoundedBox(placardW, placardH, placardD, 0.005 * S, { segments: 1, smoothness: 2.5 }));

  const frontPlacard = markNamedPart(makeMesh('spec_placard_front', placardGeo, matIron));
  frontPlacard.position.set(placardX, placardY, L.sheetD * 0.5 + placardD * 0.5 - 0.003 * S);
  animGroup.add(frontPlacard);

  const rearPlacard = makeMesh('spec_placard_rear', placardGeo, matIron);
  rearPlacard.position.set(-placardX * 0.8, placardY, -L.sheetD * 0.5 - placardD * 0.5 + 0.003 * S);
  animGroup.add(rearPlacard);
  placardGeo.dispose();

  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const beaconHousing = makeMesh('rfid_beacon_housing', beaconHousingGeo, matIron);
  beaconHousing.position.set(placardX + placardW * 0.5 + 0.022 * S, placardY + placardH * 0.14, L.sheetD * 0.5 + 0.008 * S);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const frontLed = markNamedPart(makeMesh('rfid_beacon_led_front', ledGeo, matBeacon, false));
  frontLed.position.set(placardX + placardW * 0.5 + 0.022 * S, placardY + placardH * 0.14, L.sheetD * 0.5 + 0.019 * S);
  animGroup.add(frontLed);

  const rearLed = makeMesh('rfid_beacon_led_rear', ledGeo, matBeacon, false);
  rearLed.position.set(-placardX * 0.8 - placardW * 0.36, placardY, -L.sheetD * 0.5 - placardD - 0.002 * S);
  animGroup.add(rearLed);
  ledGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_spec_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F4F7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69F24';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ASTM A36 STEEL', w * 0.5, h * 0.18, w - 16);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('6.0MM PLATE', w * 0.5, h * 0.56, w - 20);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LOT #04-B  |  QC OK', w * 0.5, h * 0.84, w - 20);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.08 });

  mountSurfaceDecal('spec_front_decal', frontPlacard, matFrontDecal, [placardW * 0.88, placardH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_rear_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69F24';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(w * 0.18, h * 0.24, w * 0.64, h * 0.52);
    ctx2d.fillStyle = '#F2F4F7';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HEAVY LOAD', w * 0.5, h * 0.58, w * 0.58);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('spec_rear_decal', rearPlacard, matRearDecal, [placardW * 0.88, placardH * 0.82], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopStencil = makeCanvasDecal('mat_top_mill_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(28, 34, 42, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = 'rgba(28, 34, 42, 0.84)';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CR-STEEL  A36', w * 0.5, h * 0.44, w - 56);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('2,400 KG  •  SLING HERE', w * 0.5, h * 0.76, w - 56);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.12 });

  if (topSheetMesh) {
    mountSurfaceDecal('top_mill_stencil', topSheetMesh, matTopStencil, [L.sheetW * 0.44, L.sheetD * 0.46], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.strapX, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.strapX, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_steel_stack_body',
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