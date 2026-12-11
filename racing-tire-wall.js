// Asset: racing_tire_wall | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m Modular Motorsport Tire Safety Barrier with Bolted Conveyor Fascia & Marshall LED Beacon

export const meta = {
  id: 'racing_tire_wall',
  name: 'Racing Tire Wall',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'impact_barrier', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'tire', 'barrier', 'wall', 'modular', 'fence', 'trackside'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular barrier mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular barrier mating anchor at x = +1.0m',
    top_stack: 'Top center rail mount for distance boards, flags, or trackside beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gp_red_white',
      options: ['gp_red_white', 'endurance_blue_yellow', 'street_stealth_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierRows: {
      type: 'integer',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasConveyorFascia: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarshallBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'GP Tire Barrier',
      values: { colorway: 'gp_red_white', accentColor: '', tierRows: 3, hasConveyorFascia: true, hasMarshallBeacon: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Karting Stack',
      values: { colorway: 'street_stealth_amber', accentColor: '', tierRows: 2, hasConveyorFascia: false, hasMarshallBeacon: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Endurance Wall',
      values: { colorway: 'endurance_blue_yellow', accentColor: '', tierRows: 4, hasConveyorFascia: true, hasMarshallBeacon: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Pit-Lane Stack',
      values: { colorway: 'gp_red_white', accentColor: '#FF9E2C', tierRows: 3, hasConveyorFascia: false, hasMarshallBeacon: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Clean Fascia Wall',
      values: { colorway: 'endurance_blue_yellow', accentColor: '#00E5FF', tierRows: 4, hasConveyorFascia: true, hasMarshallBeacon: false, nightMode: false }
    }
  },
  relatedAssets: [
    'trackside_apex_kerb',
    'pit_lane_gantry_arch',
    'motorsport_catch_fence',
    'circuit_marshall_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gp_red_white', 'endurance_blue_yellow', 'street_stealth_amber'], 'gp_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierRows = clampInt(options.tierRows, 2, 4, 3);
  const hasConveyorFascia = options.hasConveyorFascia !== undefined ? Boolean(options.hasConveyorFascia) : true;
  const hasMarshallBeacon = options.hasMarshallBeacon !== undefined ? Boolean(options.hasMarshallBeacon) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, tierRows, hasConveyorFascia, hasMarshallBeacon, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    gp_red_white: {
      tireA: '#C93B4B',
      tireB: '#E9EEF4',
      rubber: '#2B3038',
      plinth: '#767E8A',
      steel: '#9AA6B4',
      hardware: '#3A414A',
      beacon: '#FF9E2C',
      stripeA: '#C93B4B',
      stripeB: '#F4F7FA'
    },
    endurance_blue_yellow: {
      tireA: '#2F6FD6',
      tireB: '#E8B838',
      rubber: '#282E36',
      plinth: '#6E7784',
      steel: '#A2AEBC',
      hardware: '#343B44',
      beacon: '#00E5FF',
      stripeA: '#2F6FD6',
      stripeB: '#F2C94C'
    },
    street_stealth_amber: {
      tireA: '#3B424C',
      tireB: '#555E6B',
      rubber: '#242930',
      plinth: '#636B76',
      steel: '#8A95A3',
      hardware: '#2E343C',
      beacon: '#FF9E2C',
      stripeA: '#E89B2D',
      stripeB: '#2B3038'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gp_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const tireH = 0.28;
  const plinthH = 0.11;
  const stackH = tierRows * tireH;
  const wallH = plinthH + stackH;
  const L = strictLayout({
    wallW: 2.0,
    plinthH,
    baseD: 0.96,
    tireH,
    rTire: 0.325,
    rInner: 0.155,
    colSpacing: 0.66,
    tireZ: 0.06,
    stackH,
    wallH,
    rearRailZ: -0.34,
    fasciaZ: 0.415,
    fasciaD: 0.056,
    fasciaH: Math.max(0.42, stackH - 0.08),
    beaconX: 0.58,
    beaconMastH: 0.44
  });

  const matPlinth = makeMat('mat_barrier_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matTireA = makeMat('mat_tire_primary', 'primary_surface', {
    color: pal.tireA,
    roughness: 0.72,
    metalness: 0.03,
    microKind: 'rubber',
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matTireB = makeMat('mat_tire_secondary', 'secondary_trim', {
    color: pal.tireB,
    roughness: 0.70,
    metalness: 0.03,
    microKind: 'rubber',
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matRubber = makeMat('mat_conveyor_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matSteel = makeMat('mat_frame_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    aoYRange: [0, L.wallH]
  });
  const matHardware = makeMat('mat_dark_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gp_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_plinth) matByName.mat_barrier_plinth.color.set(p.plinth);
    if (matByName.mat_tire_primary) matByName.mat_tire_primary.color.set(p.tireA);
    if (matByName.mat_tire_secondary) matByName.mat_tire_secondary.color.set(p.tireB);
    if (matByName.mat_conveyor_rubber) matByName.mat_conveyor_rubber.color.set(p.rubber);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.steel);
    if (matByName.mat_dark_hardware) matByName.mat_dark_hardware.color.set(p.hardware);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Seamless 2.000m Concrete Anchor Plinth + Front Curb Bumper
  const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.baseD, 0.014, {
    segments: 1,
    smoothness: 2.5,
    flatAxes: ['x']
  });
  const plinthMesh = markNamedPart(makeMesh('barrier_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbLipGeo = makeRoundedBox(L.wallW, 0.048, 0.09, 0.010, {
    segments: 1,
    smoothness: 2.6,
    flatAxes: ['x']
  });
  const curbLip = markNamedPart(makeMesh('barrier_curb_lip', curbLipGeo, matRubber));
  curbLip.position.set(0, 0.024, L.baseD * 0.5 - 0.02);
  animGroup.add(curbLip);
  curbLipGeo.dispose();

  // 2. Sculpted Racing Slick Tire Stacks (3 Columns x tierRows)
  const halfTH = L.tireH * 0.5;
  const tireProfile = [
    [L.rInner, -halfTH + 0.024],
    [L.rInner + 0.032, -halfTH],
    [L.rTire - 0.048, -halfTH],
    [L.rTire - 0.010, -halfTH + 0.030],
    [L.rTire, -halfTH * 0.42],
    [L.rTire, halfTH * 0.42],
    [L.rTire - 0.010, halfTH - 0.030],
    [L.rTire - 0.048, halfTH],
    [L.rInner + 0.032, halfTH],
    [L.rInner, halfTH - 0.024],
    [L.rInner, -halfTH + 0.024]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 14, null, 38);

  const colXs = [-L.colSpacing, 0, L.colSpacing];
  const rodGeo = new THREE.CylinderGeometry(0.034, 0.034, L.stackH + 0.06, 8);
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018],
    [L.rInner + 0.036, -0.018],
    [L.rInner + 0.036, 0.012],
    [L.rInner * 0.62, 0.028],
    [0, 0.028]
  ], 10, null, 35));

  for (let ci = 0; ci < colXs.length; ci++) {
    const cx = colXs[ci];
    const colMat = ci % 2 === 0 ? matTireA : matTireB;
    for (let ri = 0; ri < tierRows; ri++) {
      const ty = L.plinthH + ri * L.tireH + halfTH - 0.004 * ri;
      const jitterZ = (rand() - 0.5) * 0.010;
      const jitterYaw = (rand() - 0.5) * 0.14;
      const tireMesh = markNamedPart(makeMesh(`tire_stack_c${ci + 1}_r${ri + 1}`, tireGeo, colMat));
      tireMesh.position.set(cx, ty, L.tireZ + jitterZ);
      tireMesh.rotation.y = jitterYaw;
      animGroup.add(tireMesh);
    }

    // Center tie-rod & bolted top compression cap (details top-down view)
    const rod = makeMesh(`stack_tie_rod_${ci + 1}`, rodGeo, matHardware);
    rod.position.set(cx, L.plinthH + L.stackH * 0.5 - 0.01, L.tireZ);
    animGroup.add(rod);

    const cap = markNamedPart(makeMesh(`stack_top_cap_${ci + 1}`, capGeo, matSteel));
    cap.position.set(cx, L.plinthH + L.stackH - 0.004 * (tierRows - 1) - 0.012, L.tireZ);
    animGroup.add(cap);

    // Steel binding strap hugging each column back to rear rail
    const strapY = L.plinthH + L.stackH * 0.52;
    const strapPts = [
      [cx - 0.14, strapY, L.rearRailZ],
      [cx - L.rTire - 0.008, strapY, L.tireZ],
      [cx, strapY, L.tireZ + L.rTire + 0.008],
      [cx + L.rTire + 0.008, strapY, L.tireZ],
      [cx + 0.14, strapY, L.rearRailZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016, 16, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
    const strapMesh = makeMesh(`binding_strap_${ci + 1}`, strapGeo, matHardware);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }
  tireGeo.dispose();
  rodGeo.dispose();
  capGeo.dispose();

  // 3. Rear Galvanized Steel Backing Frame & Diagonal Gussets (back_34 detail)
  const postH = L.stackH + 0.04;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, postH, 0.088, 0.010, 1, 2.8));
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.032, 0.22, 0.008, 1, 2.8));
  const postXs = [-0.66, 0.66];

  for (let pi = 0; pi < postXs.length; pi++) {
    const px = postXs[pi];
    const tag = pi === 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rear_steel_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.plinthH + postH * 0.5 - 0.015, L.rearRailZ);
    animGroup.add(post);

    const anchorPlate = makeMesh(`rear_anchor_plate_${tag}`, anchorPlateGeo, matHardware);
    anchorPlate.position.set(px, L.plinthH + 0.010, L.rearRailZ - 0.04);
    animGroup.add(anchorPlate);

    makeStrutBetween(
      `rear_gusset_strut_${tag}`,
      [px, L.plinthH + postH * 0.78, L.rearRailZ - 0.02],
      [px, L.plinthH + 0.012, -L.baseD * 0.5 + 0.07],
      0.024,
      matSteel,
      { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  anchorPlateGeo.dispose();

  const rearRailGeo = makeRoundedBox(L.wallW, 0.072, 0.052, 0.008, {
    segments: 1,
    smoothness: 2.6,
    flatAxes: ['x']
  });
  const railBot = markNamedPart(makeMesh('rear_rail_bot', rearRailGeo, matSteel));
  railBot.position.set(0, L.plinthH + L.stackH * 0.26, L.rearRailZ + 0.032);
  const railTop = markNamedPart(makeMesh('rear_rail_top', rearRailGeo, matSteel));
  railTop.position.set(0, L.plinthH + L.stackH * 0.80, L.rearRailZ + 0.032);
  animGroup.add(railBot, railTop);
  rearRailGeo.dispose();

  // Retro-reflective safety corner markers on rear top rail (night visibility)
  const reflGeo = makeRoundedBox(0.18, 0.036, 0.018, 0.005, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const refl = makeMesh(`rear_reflector_${tag}`, reflGeo, matBeaconCore, false);
    refl.position.set(sgn * 0.74, L.plinthH + L.stackH * 0.80, L.rearRailZ - 0.044);
    animGroup.add(refl);
  }
  reflGeo.dispose();

  // 4. Optional Front Bolted Conveyor Impact Fascia + 512px Motorsport Decal
  if (hasConveyorFascia) {
    const fasciaGeo = makeRoundedBox(L.wallW, L.fasciaH, L.fasciaD, 0.010, {
      segments: 1,
      smoothness: 2.5,
      flatAxes: ['x']
    });
    const fasciaMesh = markNamedPart(makeMesh('barrier_conveyor_fascia', fasciaGeo, matRubber));
    fasciaMesh.position.set(0, L.plinthH + L.stackH * 0.5, L.fasciaZ);
    animGroup.add(fasciaMesh);
    fasciaGeo.dispose();

    // Steel clamp vertical battens & hex bolts along fascia
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, L.fasciaH - 0.04, 0.022, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let bi = 0; bi < colXs.length; bi++) {
      const bx = colXs[bi];
      const batten = makeMesh(`fascia_clamp_batten_${bi + 1}`, battenGeo, matSteel);
      batten.position.set(bx, L.plinthH + L.stackH * 0.5, L.fasciaZ + L.fasciaD * 0.5 + 0.006);
      animGroup.add(batten);

      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`fascia_bolt_${bi + 1}_${sy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(bx, L.plinthH + L.stackH * 0.5 + sy * (L.fasciaH * 0.34), L.fasciaZ + L.fasciaD * 0.5 + 0.018);
        animGroup.add(bolt);
      }
    }
    battenGeo.dispose();
    boltGeo.dispose();

    const matFasciaDecal = makeCanvasDecal('mat_fascia_chevron_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#20252C';
      ctx2d.fillRect(0, 0, w, h);

      // Top & bottom diagonal motorsport chevron bands
      const bandH = Math.round(h * 0.24);
      const stripeW = 44;
      ctx2d.save();
      ctx2d.beginPath();
      ctx2d.rect(0, 0, w, bandH);
      ctx2d.rect(0, h - bandH, w, bandH);
      ctx2d.clip();
      for (let x = -h; x < w + h; x += stripeW * 2) {
        ctx2d.fillStyle = pal.stripeA;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + stripeW, 0);
        ctx2d.lineTo(x + stripeW - h * 0.45, h);
        ctx2d.lineTo(x - h * 0.45, h);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.stripeB;
        ctx2d.beginPath();
        ctx2d.moveTo(x + stripeW, 0);
        ctx2d.lineTo(x + stripeW * 2, 0);
        ctx2d.lineTo(x + stripeW * 2 - h * 0.45, h);
        ctx2d.lineTo(x + stripeW - h * 0.45, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.restore();

      // Center racing banner typography
      ctx2d.fillStyle = '#F4F7FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APEX CIRCUIT  //  T4', w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.08, transparent: false });

    mountSurfaceDecal('fascia_front_banner', fasciaMesh, matFasciaDecal, [1.14, L.fasciaH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Optional Asymmetric Marshall Warning LED Beacon Assembly
  if (hasMarshallBeacon) {
    const baseY = L.plinthH + L.stackH * 0.80;
    const mastGeo = new THREE.CylinderGeometry(0.024, 0.028, L.beaconMastH, 8);
    const mast = markNamedPart(makeMesh('marshall_beacon_mast', mastGeo, matSteel));
    mast.position.set(L.beaconX, baseY + L.beaconMastH * 0.5, L.rearRailZ + 0.01);
    animGroup.add(mast);
    mastGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, 0.11, 0.012, 1, 2.6));
    const collar = makeMesh('marshall_beacon_collar', collarGeo, matHardware);
    collar.position.set(L.beaconX, baseY + L.beaconMastH + 0.018, L.rearRailZ + 0.01);
    animGroup.add(collar);
    collarGeo.dispose();

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 1));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(L.beaconX, baseY + L.beaconMastH + 0.092, L.rearRailZ + 0.01);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [0.068, 0],
      [0.068, 0.075],
      [0.054, 0.118],
      [0.026, 0.138],
      [0, 0.142]
    ], 12, null, 35);
    const beaconDome = makeMesh('marshall_beacon_dome', domeGeo, matBeaconGlass, false);
    beaconDome.position.set(L.beaconX, baseY + L.beaconMastH + 0.042, L.rearRailZ + 0.01);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const cagePts = [
      [L.beaconX - 0.072, baseY + L.beaconMastH + 0.03, L.rearRailZ + 0.01],
      [L.beaconX - 0.088, baseY + L.beaconMastH + 0.14, L.rearRailZ + 0.01],
      [L.beaconX, baseY + L.beaconMastH + 0.215, L.rearRailZ + 0.01],
      [L.beaconX + 0.088, baseY + L.beaconMastH + 0.14, L.rearRailZ + 0.01],
      [L.beaconX + 0.072, baseY + L.beaconMastH + 0.03, L.rearRailZ + 0.01]
    ];
    const cageGeo = makeTaperedTube(cagePts, 0.010, 14, 6);
    const cage = makeMesh('marshall_beacon_cage', cageGeo, matHardware);
    animGroup.add(cage);
    cageGeo.dispose();
  }

  // 6. Standard Modular 2.0m Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.wallH, L.tireZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tire_wall_main',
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