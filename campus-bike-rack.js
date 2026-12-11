// Asset: campus_bike_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi campus bike rack with stepped concrete plinth, inverted-U steel hoops, rubber frame bumpers, wheel chocks & optional solar signage bollard.

export const meta = {
  id: 'campus_bike_rack',
  name: 'Campus Bike Rack',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bike_parking', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['bike_rack', 'bicycle', 'campus', 'school', 'outdoor', 'urban', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Bicycle parking bay 1 between steel hoops',
    top_stack: 'Top mount on signage bollard or rack rail for small props or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_cobalt',
      options: ['campus_cobalt', 'galvanized_steel', 'park_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.40,
      max: 2.80,
      step: 0.20
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSignagePost: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Campus Cobalt Bike Rack',
      values: { colorway: 'campus_cobalt', accentColor: '', rackLength: 2.10, hoopCount: 4, hasSignagePost: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Bay Steel Rack',
      values: { colorway: 'galvanized_steel', accentColor: '', rackLength: 1.40, hoopCount: 3, hasSignagePost: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 6-Bay Park Station',
      values: { colorway: 'park_emerald', accentColor: '', rackLength: 2.80, hoopCount: 6, hasSignagePost: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Solar Bike Dock',
      values: { colorway: 'campus_cobalt', accentColor: '#00E5FF', rackLength: 2.20, hoopCount: 5, hasSignagePost: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open 4-Bay Minimal Rack',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', rackLength: 1.80, hoopCount: 4, hasSignagePost: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'campus_commuter_bicycle',
    'campus_wooden_bench',
    'campus_recycling_bin',
    'campus_wayfinding_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_cobalt', 'galvanized_steel', 'park_emerald'], 'campus_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackLength = clamp(options.rackLength, 1.40, 2.80, 2.10);
  const hoopCount = clampInt(options.hoopCount, 3, 6, 4);
  const hasSignagePost = options.hasSignagePost !== undefined ? Boolean(options.hasSignagePost) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackLength, hoopCount, hasSignagePost, nightMode, scale: scaleVal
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
    campus_cobalt: {
      plinth: '#7C848E',
      frame: '#2F6FD6',
      rail: '#3A414A',
      steel: '#B8C4D0',
      rubber: '#2B3038',
      signBg: '#1F56B0',
      glow: '#00E5FF'
    },
    galvanized_steel: {
      plinth: '#848B94',
      frame: '#A6B3C0',
      rail: '#3D444E',
      steel: '#CDD6E0',
      rubber: '#292E36',
      signBg: '#2D3A4B',
      glow: '#FF9E2C'
    },
    park_emerald: {
      plinth: '#878176',
      frame: '#2F855A',
      rail: '#343D38',
      steel: '#C9B382',
      rubber: '#2A2F2C',
      signBg: '#226946',
      glow: '#FFE066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = rackLength * S;
  const plinthD = 0.84 * S;
  const plinthH = 0.064 * S;
  const capH = 0.018 * S;
  const deckY = plinthH + capH;
  const railH = 0.036 * S;
  const railD = 0.068 * S;
  const railZ = 0.24 * S;
  const signZoneW = hasSignagePost ? 0.34 * S : 0;
  const railSpanW = plinthW - 0.16 * S - signZoneW;
  const railCenterX = hasSignagePost ? -signZoneW * 0.5 : 0;
  const hoopH = 0.78 * S;
  const rTube = 0.025 * S;
  const rFlange = 0.048 * S;
  const rBolt = 0.008 * S;
  const rLed = 0.011 * S;
  const signX = plinthW * 0.5 - 0.20 * S;
  const signPostH = 1.24 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, capH, deckY,
    railH, railD, railZ, signZoneW, railSpanW, railCenterX,
    hoopH, rTube, rFlange, rBolt, rLed, signX, signPostH, smoothness
  });

  const matPlinth = makeMat('mat_rack_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.68
  });
  const matRail = makeMat('mat_rack_rail', 'secondary_trim', {
    color: pal.rail, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSolar = makeMat('mat_rack_solar', 'glass_clear', {
    color: '#1C2E4A', roughness: 0.14, metalness: 0.38, hdrMetalness: 0.72
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_plinth) matByName.mat_rack_plinth.color.set(p.plinth);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_rail) matByName.mat_rack_rail.color.set(p.rail);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
    if (matByName.mat_rack_sign_decal) {
      setDayEmissive(matByName.mat_rack_sign_decal, '#FFFFFF', 0.04);
      setNightEmissive(matByName.mat_rack_sign_decal, gHex, 0.42);
    }
  });

  // 1. Stepped concrete plinth & rubber corner curb stops
  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness);
  const plinthBase = markNamedPart(makeMesh('rack_plinth_base', plinthBaseGeo, matPlinth));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = makeRoundedBox(L.plinthW - 0.048 * S, L.capH, L.plinthD - 0.048 * S, 0.012 * S, 2, L.smoothness);
  const plinthCap = markNamedPart(makeMesh('rack_plinth_cap', plinthCapGeo, matPlinth));
  plinthCap.position.set(0, L.plinthH + L.capH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const curbStopGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.052 * S, 0.010 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stop = makeMesh(`rack_curb_stop_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curbStopGeo, matRubber);
      stop.position.set(
        sx * (L.plinthW * 0.5 - 0.12 * S),
        L.deckY + 0.010 * S,
        sz * (L.plinthD * 0.5 - 0.068 * S)
      );
      animGroup.add(stop);
    }
  }
  curbStopGeo.dispose();

  // 2. Longitudinal steel base rails, end anchor plates & rear conduit
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, L.railH, L.railD, 0.010 * S, 2, 2.5));
  const railEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH + 0.010 * S, L.railD + 0.014 * S, 0.008 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'front' : 'rear';
    const rail = markNamedPart(makeMesh(`rack_base_rail_${zTag}`, railGeo, matRail));
    rail.position.set(L.railCenterX, L.deckY + L.railH * 0.5 - 0.004 * S, sz * L.railZ);
    animGroup.add(rail);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`rack_rail_cap_${zTag}_${sx > 0 ? 'l' : 'r'}`, railEndGeo, matSteel);
      cap.position.set(
        L.railCenterX + sx * (L.railSpanW * 0.5 - 0.010 * S),
        L.deckY + L.railH * 0.5 - 0.002 * S,
        sz * L.railZ
      );
      animGroup.add(cap);
    }
  }
  railGeo.dispose();
  railEndGeo.dispose();

  const rearConduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW - 0.08 * S, 0.024 * S, 0.030 * S, 0.007 * S, 1, 2.4));
  const rearConduit = markNamedPart(makeMesh('rack_rear_conduit', rearConduitGeo, matSteel));
  rearConduit.position.set(L.railCenterX, L.deckY + 0.009 * S, -L.railZ - 0.062 * S);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  // 3. Inverted-U steel hoops, flanges, cross-lock bars, rubber frame bumpers, wheel chocks & LEDs
  const hoopPts = [
    [0, L.deckY + L.railH * 0.45, -L.railZ],
    [0, L.deckY + L.hoopH * 0.58, -L.railZ],
    [0, L.deckY + L.hoopH * 0.86, -L.railZ * 0.94],
    [0, L.deckY + L.hoopH * 0.98, -L.railZ * 0.62],
    [0, L.deckY + L.hoopH, 0],
    [0, L.deckY + L.hoopH * 0.98, L.railZ * 0.62],
    [0, L.deckY + L.hoopH * 0.86, L.railZ * 0.94],
    [0, L.deckY + L.hoopH * 0.58, L.railZ],
    [0, L.deckY + L.railH * 0.45, L.railZ]
  ];
  const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, L.rTube, 22, 10, {
    profile: 'round', capEnds: true
  }));

  const bumperPts = [
    [0, L.deckY + L.hoopH * 0.985, -L.railZ * 0.56],
    [0, L.deckY + L.hoopH + 0.002 * S, 0],
    [0, L.deckY + L.hoopH * 0.985, L.railZ * 0.56]
  ];
  const bumperGeo = makeTaperedTube(bumperPts, L.rTube + 0.009 * S, 12, 10, {
    profile: 'round', capEnds: true
  });

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.012 * S],
    [L.rTube * 1.42, 0.022 * S],
    [L.rTube * 1.32, 0.040 * S],
    [0, 0.040 * S]
  ], 10);

  const chockRailGeo = makeRoundedBox(0.022 * S, 0.046 * S, L.railZ * 1.56, 0.006 * S, 1, 2.4);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  const usableSpan = L.railSpanW - 0.22 * S;
  const hoopStartX = L.railCenterX - usableSpan * 0.5;
  const hoopStep = hoopCount > 1 ? usableSpan / (hoopCount - 1) : 0;

  for (let i = 0; i < hoopCount; i++) {
    const idx = i + 1;
    const hx = hoopStartX + i * hoopStep;

    const hoop = markNamedPart(makeMesh(`rack_hoop_${idx}`, hoopGeo, matFrame));
    hoop.position.set(hx, 0, 0);
    animGroup.add(hoop);

    const bumper = makeMesh(`rack_bumper_${idx}`, bumperGeo, matRubber);
    bumper.position.set(hx, 0, 0);
    animGroup.add(bumper);

    makeStrutBetween(
      `rack_crossbar_${idx}`,
      [hx, L.deckY + L.hoopH * 0.52, -L.railZ],
      [hx, L.deckY + L.hoopH * 0.52, L.railZ],
      L.rTube * 0.70,
      matSteel,
      { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );

    for (const sz of [-1, 1]) {
      const flg = makeMesh(`rack_flange_${idx}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matSteel);
      flg.position.set(hx, L.deckY + L.railH - 0.006 * S, sz * L.railZ);
      animGroup.add(flg);
    }

    // Tire-guide chock channels flanking each hoop base
    const chockOffset = 0.072 * S;
    for (const cs of [-1, 1]) {
      const chock = makeMesh(`rack_chock_${idx}_${cs > 0 ? 'l' : 'r'}`, chockRailGeo, matRail);
      chock.position.set(hx + cs * chockOffset, L.deckY + 0.019 * S, 0);
      animGroup.add(chock);
    }

    const led = makeMesh(`rack_led_${idx}`, ledGeo, matGlow, false);
    led.position.set(hx, L.deckY + L.railH * 0.5, L.railZ + L.railD * 0.5 + 0.002 * S);
    animGroup.add(led);

    addSocket(`slot_${idx}`, animGroup, [hx, L.deckY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  hoopGeo.dispose();
  bumperGeo.dispose();
  flangeGeo.dispose();
  chockRailGeo.dispose();
  ledGeo.dispose();

  // 4. Optional asymmetric solar bike-parking signage bollard (+X end)
  if (hasSignagePost) {
    const postCollarGeo = makeLatheProfile([
      [0, 0],
      [0.092 * S, 0],
      [0.092 * S, 0.022 * S],
      [0.072 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const postCollar = markNamedPart(makeMesh('sign_post_collar', postCollarGeo, matSteel));
    postCollar.position.set(L.signX, L.deckY - 0.004 * S, 0);
    animGroup.add(postCollar);
    postCollarGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.4, 0], [L.rBolt * 1.4, 0.014 * S], [0, 0.014 * S]], 6);
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) / 2 + Math.PI / 4;
      const bolt = makeMesh(`sign_base_bolt_${bi + 1}`, boltGeo, matRail);
      bolt.position.set(L.signX + Math.cos(ang) * 0.072 * S, L.deckY + 0.016 * S, Math.sin(ang) * 0.072 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, L.signPostH, 0.094 * S, 0.018 * S, 2, 2.5));
    const postMesh = markNamedPart(makeMesh('sign_post_column', postGeo, matRail));
    postMesh.position.set(L.signX, L.deckY + L.signPostH * 0.5 - 0.006 * S, 0);
    animGroup.add(postMesh);
    postGeo.dispose();

    // Recessed rear service hatch on -Z for 4-view back_34 polish
    const rearHatchGeo = makeRecessedPanel(0.068 * S, 0.24 * S, 0.022 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' });
    const rearHatch = makeMesh('sign_rear_service_hatch', rearHatchGeo, matSteel);
    rearHatch.position.set(L.signX, L.deckY + L.signPostH * 0.42, -0.047 * S - 0.004 * S);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    // Recessed front sign frame & 256px bike-parking decal plate
    const signCenterY = L.deckY + L.signPostH - 0.24 * S;
    const signFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.30 * S, 0.30 * S, 0.048 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }));
    const signFrame = markNamedPart(makeMesh('sign_board_frame', signFrameGeo, matSteel));
    signFrame.position.set(L.signX, signCenterY, 0.046 * S);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const signPlateGeo = makeRoundedBox(0.246 * S, 0.246 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const signPlate = markNamedPart(makeMesh('sign_board_plate', signPlateGeo, matFrame));
    signPlate.position.set(L.signX, signCenterY, 0.056 * S);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_rack_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);

      // Stylized bicycle icon
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 9;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.30, h * 0.52, w * 0.13, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.70, h * 0.52, w * 0.13, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.30, h * 0.52);
      ctx2d.lineTo(w * 0.46, h * 0.34);
      ctx2d.lineTo(w * 0.64, h * 0.34);
      ctx2d.lineTo(w * 0.70, h * 0.52);
      ctx2d.moveTo(w * 0.46, h * 0.34);
      ctx2d.lineTo(w * 0.51, h * 0.52);
      ctx2d.lineTo(w * 0.30, h * 0.52);
      ctx2d.moveTo(w * 0.62, h * 0.26);
      ctx2d.lineTo(w * 0.68, h * 0.26);
      ctx2d.lineTo(w * 0.64, h * 0.34);
      ctx2d.moveTo(w * 0.42, h * 0.29);
      ctx2d.lineTo(w * 0.50, h * 0.29);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BIKE PARK', w * 0.5, h * 0.80, w - 48);
    }, {
      width: 256,
      height: 256,
      roughness: 0.30,
      metalness: 0.08,
      transparent: false,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 0.42 : 0.04,
      dayEmissive: '#FFFFFF',
      dayEmissiveIntensity: 0.04,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.42,
      nightUseAccent: true
    });

    mountSurfaceDecal('sign_board_decal', signPlate, matSignDecal, [0.228 * S, 0.228 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Night-glow beacon ring & top solar cap
    const beaconRingGeo = makeRoundedBox(0.118 * S, 0.024 * S, 0.118 * S, 0.010 * S, 2, 2.4);
    const beaconRing = markNamedPart(makeMesh('sign_beacon_ring', beaconRingGeo, matGlow, false));
    beaconRing.position.set(L.signX, L.deckY + L.signPostH - 0.002 * S, 0);
    animGroup.add(beaconRing);
    beaconRingGeo.dispose();

    const capHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.16 * S, 0.014 * S, 2, 2.5));
    const capHead = markNamedPart(makeMesh('sign_solar_cap', capHeadGeo, matSteel));
    capHead.position.set(L.signX, L.deckY + L.signPostH + 0.028 * S, 0);
    animGroup.add(capHead);
    capHeadGeo.dispose();

    const solarPanelGeo = makeRoundedBox(0.12 * S, 0.010 * S, 0.12 * S, 0.004 * S, 1, 2.4);
    const solarPanel = makeMesh('sign_solar_cell', solarPanelGeo, matSolar);
    solarPanel.position.set(L.signX, L.deckY + L.signPostH + 0.051 * S, 0);
    animGroup.add(solarPanel);
    solarPanelGeo.dispose();

    addSocket('top_stack', animGroup, [L.signX, L.deckY + L.signPostH + 0.056 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.deckY + L.hoopH, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_bike_rack_main',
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