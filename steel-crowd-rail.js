// Asset: steel_crowd_rail | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular interlocking steel crowd control barrier with swappable bridge/flat feet,
// clamped double-sided signage placard, and solar top-rail warning beacons.

export const meta = {
  id: 'steel_crowd_rail',
  name: 'Steel Crowd Rail',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'crowd_barrier', 'tiling_fence', 'customizable_colorway'],
  sceneTags: ['barrier', 'fence', 'crowd', 'rail', 'steel', 'event', 'street', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left interlocking hook coupler at x = -1.0m for seamless 2m barrier chaining',
    snap_right: 'Right interlocking receiver loop at x = +1.0m for seamless 2m barrier chaining',
    top_mount: 'Top center rail clamp for attaching signage, strobe beacons, or small event props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'safety_yellow', 'tactical_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.95,
      max: 1.30,
      step: 0.05
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 7,
      max: 13,
      step: 2
    },
    hasSignPanel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    footStyle: {
      type: 'select',
      group: 'structure',
      default: 'bridge_feet',
      options: ['bridge_feet', 'flat_plates']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Event Rail',
      values: { colorway: 'galvanized_steel', accentColor: '', railHeight: 1.10, picketCount: 9, hasSignPanel: true, footStyle: 'bridge_feet', nightMode: false }
    },
    compact_min: {
      label: 'Low Flat-Foot Rail',
      values: { colorway: 'galvanized_steel', accentColor: '', railHeight: 0.95, picketCount: 7, hasSignPanel: false, footStyle: 'flat_plates', nightMode: false }
    },
    grand_max: {
      label: 'Tall Safety Barricade',
      values: { colorway: 'safety_yellow', accentColor: '', railHeight: 1.30, picketCount: 13, hasSignPanel: true, footStyle: 'bridge_feet', nightMode: false }
    },
    night_or_state: {
      label: 'Night Tactical Perimeter',
      values: { colorway: 'tactical_matte', accentColor: '#FF9E2C', railHeight: 1.15, picketCount: 11, hasSignPanel: true, footStyle: 'flat_plates', nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Safety Bridge Rail',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', railHeight: 1.05, picketCount: 9, hasSignPanel: false, footStyle: 'bridge_feet', nightMode: false }
    }
  },
  relatedAssets: [
    'retractable_belt_stanchion',
    'traffic_safety_cone_set',
    'event_checkpoint_arch',
    'modular_chainlink_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'safety_yellow', 'tactical_matte'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railHeight = clamp(options.railHeight, 0.95, 1.30, 1.10);
  const picketCount = clampInt(options.picketCount, 7, 13, 9);
  const hasSignPanel = options.hasSignPanel !== undefined ? Boolean(options.hasSignPanel) : true;
  const footStyle = pick(options.footStyle, ['bridge_feet', 'flat_plates'], 'bridge_feet');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, railHeight, picketCount, hasSignPanel, footStyle, nightMode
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
    galvanized_steel: {
      steel: '#B8C4D0',
      picket: '#9CA8B6',
      hardware: '#464E5A',
      rubber: '#252930',
      signFrame: '#3A414A',
      beacon: '#FF9E2C',
      stripeBg: '#F4F6F9',
      stripeInk: '#C93B4B'
    },
    safety_yellow: {
      steel: '#E6B422',
      picket: '#D49E18',
      hardware: '#323842',
      rubber: '#22262C',
      signFrame: '#2D333B',
      beacon: '#FF9E2C',
      stripeBg: '#F2C12E',
      stripeInk: '#1F242B'
    },
    tactical_matte: {
      steel: '#444C58',
      picket: '#363D47',
      hardware: '#282E36',
      rubber: '#1B1E24',
      signFrame: '#2C323B',
      beacon: '#00E5FF',
      stripeBg: '#2B313A',
      stripeInk: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rFrame = 0.022;
  const rPicket = 0.011;
  const rHook = 0.010;
  const rLeg = 0.018;
  const frameHalfX = 0.936;
  const botRailY = 0.168;
  const topRailY = railHeight - rFrame;
  const midY = (botRailY + topRailY) * 0.5;
  const footX = 0.64;
  const footHalfZ = 0.25;
  const signW = 0.72;
  const signH = Math.min(0.40, (topRailY - botRailY) * 0.48);
  const signD = 0.030;
  const smoothVal = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    totalW: 2.0,
    railH: railHeight,
    rFrame,
    rPicket,
    rHook,
    rLeg,
    frameHalfX,
    botRailY,
    topRailY,
    midY,
    footX,
    footHalfZ,
    signW,
    signH,
    signD,
    picketCount,
    smoothVal
  });

  const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle',
    aoYRange: [0, L.railH]
  });
  const matPicket = makeMat('mat_rail_picket', 'metal_hardware', {
    color: pal.picket,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle',
    aoYRange: [0, L.railH]
  });
  const matHardware = makeMat('mat_rail_hardware', 'secondary_trim', {
    color: pal.hardware,
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.82,
    aoYRange: [0, L.railH]
  });
  const matRubber = makeMat('mat_rail_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSignFrame = makeMat('mat_rail_sign_frame', 'secondary_trim', {
    color: pal.signFrame,
    roughness: 0.48,
    metalness: 0.24,
    hdrMetalness: 0.45
  });
  const matBeacon = makeMat('mat_rail_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_rail_reflector', 'emissive_core', {
    color: beaconHex,
    roughness: 0.24,
    metalness: 0.18,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 0.92 : 0.06,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
    if (matByName.mat_rail_picket) matByName.mat_rail_picket.color.set(p.picket);
    if (matByName.mat_rail_hardware) matByName.mat_rail_hardware.color.set(p.hardware);
    if (matByName.mat_rail_rubber) matByName.mat_rail_rubber.color.set(p.rubber);
    if (matByName.mat_rail_sign_frame) matByName.mat_rail_sign_frame.color.set(p.signFrame);
    if (matByName.mat_rail_beacon) {
      matByName.mat_rail_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_rail_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_rail_beacon, bHex, 1.65);
    }
    if (matByName.mat_rail_reflector) {
      matByName.mat_rail_reflector.color.set(bHex);
      setDayEmissive(matByName.mat_rail_reflector, bHex, 0.06);
      setNightEmissive(matByName.mat_rail_reflector, bHex, 0.92);
    }
  });

  // 1. Primary Perimeter Tubular Steel Frame (rounded shoulders & bottom elbows)
  const rTopCorner = 0.088;
  const rBotCorner = 0.064;
  const framePts = [
    [-L.frameHalfX + rBotCorner, L.botRailY, 0],
    [L.frameHalfX - rBotCorner, L.botRailY, 0],
    [L.frameHalfX - rBotCorner * 0.28, L.botRailY + rBotCorner * 0.28, 0],
    [L.frameHalfX, L.botRailY + rBotCorner, 0],
    [L.frameHalfX, L.topRailY - rTopCorner, 0],
    [L.frameHalfX - rTopCorner * 0.28, L.topRailY - rTopCorner * 0.28, 0],
    [L.frameHalfX - rTopCorner, L.topRailY, 0],
    [-L.frameHalfX + rTopCorner, L.topRailY, 0],
    [-L.frameHalfX + rTopCorner * 0.28, L.topRailY - rTopCorner * 0.28, 0],
    [-L.frameHalfX, L.topRailY - rTopCorner, 0],
    [-L.frameHalfX, L.botRailY + rBotCorner, 0],
    [-L.frameHalfX + rBotCorner * 0.28, L.botRailY + rBotCorner * 0.28, 0]
  ];
  const frameGeo = makeTaperedTube(framePts, L.rFrame, 48, 12, { closed: true, normalHint: [0, 0, 1] });
  const frameMesh = markNamedPart(makeMesh('rail_perimeter_frame', frameGeo, matSteel));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Welded corner reinforcement gusset plates (4 inner corners)
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.072, 0], [0, 0.072]],
    0.016, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const gussetCoords = [
    ['bl', -L.frameHalfX + 0.014, L.botRailY + 0.014, 0],
    ['br', L.frameHalfX - 0.014, L.botRailY + 0.014, Math.PI * 0.5],
    ['tr', L.frameHalfX - 0.014, L.topRailY - 0.014, Math.PI],
    ['tl', -L.frameHalfX + 0.014, L.topRailY - 0.014, -Math.PI * 0.5]
  ];
  for (const [tag, gx, gy, gzRot] of gussetCoords) {
    const g = makeMesh(`rail_corner_gusset_${tag}`, gussetGeo, matHardware);
    g.position.set(gx, gy, 0);
    g.rotation.z = gzRot;
    animGroup.add(g);
  }
  gussetGeo.dispose();

  // 2. Vertical Steel Pickets + Welded Collar Sleeves
  const picketSpanHalfX = 0.78;
  const collarGeo = makeRoundedBox(L.rPicket * 2.75, 0.016, L.rPicket * 2.75, 0.004, 1, 2.4);
  for (let i = 0; i < L.picketCount; i++) {
    const t = L.picketCount > 1 ? i / (L.picketCount - 1) : 0.5;
    const px = -picketSpanHalfX + t * (picketSpanHalfX * 2);
    const picket = makeStrutBetween(
      `rail_picket_${i + 1}`,
      [px, L.botRailY, 0],
      [px, L.topRailY, 0],
      L.rPicket,
      matPicket,
      { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
    if (i === 0 || i === L.picketCount - 1) markNamedPart(picket);

    if (i % 2 === 0) {
      const cTop = makeMesh(`picket_collar_top_${i + 1}`, collarGeo, matHardware);
      cTop.position.set(px, L.topRailY - L.rFrame - 0.006, 0);
      const cBot = makeMesh(`picket_collar_bot_${i + 1}`, collarGeo, matHardware);
      cBot.position.set(px, L.botRailY + L.rFrame + 0.006, 0);
      animGroup.add(cTop, cBot);
    }
  }
  collarGeo.dispose();

  // 3. Interlocking Side Couplers (Exact x = -1.000m left hooks, x = +1.000m right receiver loops)
  const couplerYs = [L.botRailY + (L.topRailY - L.botRailY) * 0.26, L.botRailY + (L.topRailY - L.botRailY) * 0.74];
  const hookStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.056, 0.022, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
  const loopBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.026, 0.044, 0.005, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }));
  for (let ci = 0; ci < couplerYs.length; ci++) {
    const cy = couplerYs[ci];
    const idx = ci + 1;

    // Left (-X) interlocking hook arm + vertical drop pin flush at x = -1.000
    const hookArm = makeStrutBetween(
      `coupler_hook_arm_${idx}`,
      [-L.frameHalfX, cy, 0],
      [-0.992, cy, 0],
      L.rHook,
      matHardware,
      { embedA: 0.016, embedB: 0.006, radialSeg: 8, parent: animGroup }
    );
    const hookPin = markNamedPart(makeMesh(`coupler_hook_pin_${idx}`, hookStopGeo, matHardware));
    hookPin.position.set(-0.992, cy - 0.020, 0);
    animGroup.add(hookPin);
    if (ci === 0) markNamedPart(hookArm);

    // Right (+X) interlocking receiver loop flush at x = +1.000
    const receiver = markNamedPart(makeMesh(`coupler_receiver_${idx}`, loopBracketGeo, matHardware));
    receiver.position.set(0.973, cy, 0);
    animGroup.add(receiver);
  }
  hookStopGeo.dispose();
  loopBracketGeo.dispose();

  // 4. Support Feet Assembly (Bridge Feet vs. Flat Anti-Trip Plates — flush at y = 0.000)
  const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.016, 6);
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.072, 0.066, 0.010, 1, L.smoothVal));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.footX;

    // Bolted saddle clamp gripping the lower horizontal rail
    const sleeve = markNamedPart(makeMesh(`foot_rail_clamp_${tag}`, sleeveGeo, matHardware));
    sleeve.position.set(fx, L.botRailY, 0);
    animGroup.add(sleeve);

    for (const bz of [-1, 1]) {
      const bolt = makeMesh(`foot_clamp_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(fx, L.botRailY, bz * 0.036);
      animGroup.add(bolt);
    }

    if (footStyle === 'bridge_feet') {
      const padH = 0.018;
      const padGeo = makeRoundedBox(0.068, padH, 0.084, 0.006, 1, 2.4);
      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const pad = makeMesh(`bridge_pad_${tag}_${zTag}`, padGeo, matRubber);
        pad.position.set(fx, padH * 0.5, sz * (L.footHalfZ - 0.022));
        animGroup.add(pad);
      }
      padGeo.dispose();

      const bridgePts = [
        [fx, padH - 0.004, -L.footHalfZ + 0.022],
        [fx, 0.086, -L.footHalfZ * 0.56],
        [fx, L.botRailY - 0.010, 0],
        [fx, 0.086, L.footHalfZ * 0.56],
        [fx, padH - 0.004, L.footHalfZ - 0.022]
      ];
      const bridgeGeo = makeTaperedTube(bridgePts, L.rLeg, 20, 10, { normalHint: [1, 0, 0] });
      const bridgeMesh = markNamedPart(makeMesh(`bridge_foot_arch_${tag}`, bridgeGeo, matSteel));
      animGroup.add(bridgeMesh);
      bridgeGeo.dispose();

      // Cross-tie brace between front and rear bridge legs
      makeStrutBetween(
        `bridge_tie_bar_${tag}`,
        [fx, 0.056, -L.footHalfZ * 0.66],
        [fx, 0.056, L.footHalfZ * 0.66],
        0.009,
        matHardware,
        { embed: 0.012, radialSeg: 8, parent: animGroup }
      );
    } else {
      // Low-profile weighted flat anti-trip steel base plates
      const stripH = 0.008;
      const plateH = 0.016;
      const stripGeo = makeRoundedBox(0.116, stripH, L.footHalfZ * 1.92, 0.003, 1, 2.2);
      const strip = makeMesh(`flat_foot_rubber_${tag}`, stripGeo, matRubber);
      strip.position.set(fx, stripH * 0.5, 0);
      animGroup.add(strip);
      stripGeo.dispose();

      const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, plateH, L.footHalfZ * 2.04, 0.006, 1, 2.8));
      const plate = markNamedPart(makeMesh(`flat_foot_plate_${tag}`, plateGeo, matHardware));
      plate.position.set(fx, stripH + plateH * 0.5, 0);
      animGroup.add(plate);
      plateGeo.dispose();

      // Vertical riser post + dual angled gusset braces
      makeStrutBetween(
        `flat_foot_riser_${tag}`,
        [fx, stripH + plateH * 0.5, 0],
        [fx, L.botRailY, 0],
        L.rLeg,
        matSteel,
        { embed: 0.014, radialSeg: 10, parent: animGroup }
      );
      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
          `flat_foot_brace_${tag}_${zTag}`,
          [fx, stripH + plateH * 0.7, sz * (L.footHalfZ * 0.62)],
          [fx, L.botRailY - 0.022, 0],
          0.009,
          matHardware,
          { embed: 0.012, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }
  sleeveGeo.dispose();

  // 5. Optional Clamped Double-Sided Signage & Hazard Placard
  if (hasSignPanel) {
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.008, 2, L.smoothVal));
    const signMesh = markNamedPart(makeMesh('rail_sign_placard', signGeo, matSignFrame));
    signMesh.position.set(0, L.midY, 0);
    animGroup.add(signMesh);
    signGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, L.signD + 0.018, 0.006, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const clip = makeMesh(`sign_clamp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matHardware);
        clip.position.set(sx * (L.signW * 0.36), L.midY + sy * (L.signH * 0.5 - 0.004), 0);
        animGroup.add(clip);
      }
    }
    clipGeo.dispose();

    const matFrontDecal = makeCanvasDecal('mat_rail_sign_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.stripeBg;
      ctx2d.fillRect(0, 0, w, h);

      // Top & bottom diagonal hazard chevron strips
      const bandH = 38;
      ctx2d.fillStyle = pal.stripeInk;
      for (let x = -h; x < w + h; x += 48) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 24, 0);
        ctx2d.lineTo(x + 8, bandH);
        ctx2d.lineTo(x - 16, bandH);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(x, h - bandH);
        ctx2d.lineTo(x + 24, h - bandH);
        ctx2d.lineTo(x + 8, h);
        ctx2d.lineTo(x - 16, h);
        ctx2d.closePath();
        ctx2d.fill();
      }

      // Inner border
      ctx2d.strokeStyle = pal.stripeInk;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(16, bandH + 10, w - 32, h - bandH * 2 - 20);

      // Crisp high-contrast text (explicit maxWidth)
      ctx2d.fillStyle = colorway === 'tactical_matte' ? '#F2F5F9' : '#1E242B';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CROWD CONTROL', w * 0.5, h * 0.43, w - 64);

      ctx2d.fillStyle = pal.stripeInk;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('KEEP CLEAR · AUTHORIZED ACCESS', w * 0.5, h * 0.65, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('rail_sign_front_decal', signMesh, matFrontDecal, [L.signW - 0.04, L.signH - 0.04], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const matBackDecal = makeCanvasDecal('mat_rail_sign_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2E343D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A828E';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#D6DCE5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BARRIER UNIT · 2.0M', w * 0.5, h * 0.42, w - 64);
      ctx2d.fillStyle = '#9CA8B6';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('INTERLOCKING STEEL FRAME', w * 0.5, h * 0.64, w - 64);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('rail_sign_back_decal', signMesh, matBackDecal, [L.signW - 0.04, L.signH - 0.04], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 6. Tertiary Details: Top-Rail Solar LED Beacons & Reflective Post Collars
  const beaconBaseGeo = makeRoundedBox(0.072, 0.036, 0.056, 0.008, 1, 2.5);
  const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022, 0)));
  const reflectCollarGeo = makeRoundedBox(L.rFrame * 2.38, 0.078, L.rFrame * 2.38, 0.006, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * 0.72;

    const bBase = markNamedPart(makeMesh(`rail_beacon_housing_${tag}`, beaconBaseGeo, matRubber));
    bBase.position.set(bx, L.topRailY + L.rFrame + 0.006, 0);
    animGroup.add(bBase);

    const bLens = makeMesh(`rail_beacon_lens_${tag}`, beaconLensGeo, matBeacon, false);
    bLens.scale.set(1.15, 0.82, 0.95);
    bLens.position.set(bx, L.topRailY + L.rFrame + 0.028, 0);
    animGroup.add(bLens);

    const rBand = makeMesh(`rail_reflector_collar_${tag}`, reflectCollarGeo, matReflector, false);
    rBand.position.set(sgn * L.frameHalfX, L.topRailY - 0.18, 0);
    animGroup.add(rBand);
  }
  beaconBaseGeo.dispose();
  beaconLensGeo.dispose();
  reflectCollarGeo.dispose();
  boltGeo.dispose();

  // 7. Modular 2m Snap Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_mount', animGroup, [0, L.railH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_crowd_rail_main',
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