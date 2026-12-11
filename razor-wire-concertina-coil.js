// Asset: razor_wire_concertina_coil | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Perimeter Barrier
// Features: Interleaved helical razor wire coils, beveled barb clusters, steel A-frame stakes, hazard sign & strobe beacon

export const meta = {
  id: 'razor_wire_concertina_coil',
  name: 'Razor Wire Concertina Coil',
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
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['fence', 'barrier', 'security', 'military', 'prison', 'razor_wire', 'concertina', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular perimeter snap anchor (-X mating face)',
    snap_right: 'Right 2.0m modular perimeter snap anchor (+X mating face)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'tactical_olive', 'rusted_quarantine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 1
    },
    stackMode: {
      type: 'select',
      group: 'structure',
      default: 'triple_pyramid',
      options: ['single_roll', 'triple_pyramid']
    },
    hasWarningSign: {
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
      label: 'Triple Galvanized Barrier',
      values: { colorway: 'galvanized_steel', accentColor: '', coilDiameter: 0.72, coilTurns: 8, stackMode: 'triple_pyramid', hasWarningSign: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Roll',
      values: { colorway: 'tactical_olive', accentColor: '', coilDiameter: 0.58, coilTurns: 6, stackMode: 'single_roll', hasWarningSign: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Fortress Stack',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', coilDiameter: 0.86, coilTurns: 10, stackMode: 'triple_pyramid', hasWarningSign: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Security Alert',
      values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', coilDiameter: 0.76, coilTurns: 8, stackMode: 'triple_pyramid', hasWarningSign: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Quarantine Single Line',
      values: { colorway: 'rusted_quarantine', accentColor: '#FF9E2C', coilDiameter: 0.80, coilTurns: 9, stackMode: 'single_roll', hasWarningSign: true, nightMode: false }
    }
  },
  relatedAssets: [
    'chainlink_security_fence',
    'concrete_jersey_barrier',
    'perimeter_watch_post',
    'security_floodlight_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'tactical_olive', 'rusted_quarantine'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilDiameter = clamp(options.coilDiameter, 0.58, 0.86, 0.72);
  const coilTurns = clampInt(options.coilTurns, 6, 10, 8);
  const stackMode = pick(options.stackMode, ['single_roll', 'triple_pyramid'], 'triple_pyramid');
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coilDiameter, coilTurns, stackMode, hasWarningSign, nightMode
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
    galvanized_steel:  { curb: '#7A828E', post: '#46505C', wire: '#C4CFD9', iron: '#343B44', hazard: '#F2B83B', beacon: '#FF3B30' },
    tactical_olive:    { curb: '#6B7268', post: '#495843', wire: '#ABB6C0', iron: '#2F3630', hazard: '#E5A93B', beacon: '#FF3B6B' },
    rusted_quarantine: { curb: '#786D63', post: '#5C4334', wire: '#8C6E58', iron: '#3A312C', hazard: '#D9822B', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const isTriple = stackMode === 'triple_pyramid';
  const rCoil = coilDiameter * 0.5;
  const baseH = 0.11;
  const lowerCoilZ = isTriple ? rCoil * 0.58 : 0.0;
  const baseD = isTriple ? Math.max(0.76, coilDiameter * 1.48) : Math.max(0.56, coilDiameter * 0.92);
  const lowerCenterY = baseH + rCoil - 0.018;
  const upperCenterY = baseH + rCoil * 1.84;
  const postX = 0.88;
  const postH = isTriple ? (upperCenterY + rCoil * 0.94) : (lowerCenterY + rCoil * 0.96);
  const totalH = postH + (hasWarningSign ? 0.24 : 0.06);

  const L = strictLayout({
    spanW: 2.0,
    coilHalfSpan: 0.935,
    baseH,
    baseD,
    rCoil,
    rWire: 0.013,
    lowerCoilZ,
    lowerCenterY,
    upperCenterY,
    postX,
    postH,
    totalH,
    signY: isTriple ? (baseH + rCoil * 1.18) : (baseH + rCoil * 0.72),
    signZ: baseD * 0.5 + 0.045
  });

  const matCurb = makeMat('mat_coil_curb', 'stone_mineral', {
    color: pal.curb,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.totalH]
  });
  const matPost = makeMat('mat_coil_post', 'primary_surface', {
    color: pal.post,
    roughness: 0.56,
    metalness: 0.28,
    hdrMetalness: 0.55,
    microKind: 'panel_lines',
    weathering: 'subtle',
    aoYRange: [0, L.totalH]
  });
  const matWire = makeMat('mat_coil_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_coil_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal',
    aoYRange: [0, L.totalH]
  });
  const matBeacon = makeMat('mat_coil_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_coil_curb) matByName.mat_coil_curb.color.set(p.curb);
    if (matByName.mat_coil_post) matByName.mat_coil_post.color.set(p.post);
    if (matByName.mat_coil_wire) matByName.mat_coil_wire.color.set(p.wire);
    if (matByName.mat_coil_iron) matByName.mat_coil_iron.color.set(p.iron);
    if (matByName.mat_coil_beacon) {
      matByName.mat_coil_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_coil_beacon, bHex, 0.20);
      setNightEmissive(matByName.mat_coil_beacon, bHex, 1.55);
    }
  });

  // 1. Primary 2.000m Grid-Locked Concrete Ground Sill (flat X mating faces)
  const curbGeo = makeRoundedBox(L.spanW, L.baseH, L.baseD, 0.016, {
    segments: 2, smoothness: 2.5, flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('barrier_base_curb', curbGeo, matCurb));
  curbMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Inboard steel edge trim channels along front/back of curb
  const curbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - 0.012, 0.032, 0.026, 0.006, 1, 2.8));
  for (const [ri, sz] of [[1, 1], [2, -1]]) {
    const rail = makeMesh(`curb_edge_rail_${ri}`, curbRailGeo, matIron);
    rail.position.set(0, L.baseH - 0.014, sz * (L.baseD * 0.5 - 0.008));
    animGroup.add(rail);
  }
  curbRailGeo.dispose();

  // 2. Twin Steel Stanchion Frames, Baseplates, Braces & Rear Anchor Junction
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.024, L.baseD * 0.84, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.032, 0.082, 0.008, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(0.036, 0.009, 6, 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const basePlate = markNamedPart(makeMesh(`stanchion_plate_${tag}`, plateGeo, matIron));
    basePlate.position.set(px, L.baseH + 0.008, 0);
    animGroup.add(basePlate);

    for (const [bi, bz] of [[1, L.baseD * 0.34], [2, -L.baseD * 0.34]]) {
      const bolt = makeMesh(`stanchion_bolt_${tag}_${bi}`, boltGeo, matWire);
      bolt.position.set(px, L.baseH + 0.024, bz);
      animGroup.add(bolt);
    }

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.postH - L.baseH, 0.062, 0.010, 1, 2.6));
    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.baseH + (L.postH - L.baseH) * 0.5, 0);
    animGroup.add(post);
    postGeo.dispose();

    const cap = makeMesh(`stanchion_cap_${tag}`, postCapGeo, matIron);
    cap.position.set(px, L.postH + 0.008, 0);
    animGroup.add(cap);

    // Front and rear diagonal A-frame stabilizer struts
    makeStrutBetween(
      `stanchion_brace_f_${tag}`,
      [px, L.baseH + 0.012, L.baseD * 0.38],
      [px, L.baseH + (L.postH - L.baseH) * 0.58, 0.012],
      0.018, matPost, { embed: 0.018, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `stanchion_brace_b_${tag}`,
      [px, L.baseH + 0.012, -L.baseD * 0.38],
      [px, L.baseH + (L.postH - L.baseH) * 0.64, -0.012],
      0.018, matPost, { embed: 0.018, radialSeg: 6, parent: animGroup }
    );

    if (isTriple) {
      // Y-frame upper cradle arms supporting the top concertina tier
      makeStrutBetween(
        `stanchion_cradle_f_${tag}`,
        [px, L.lowerCenterY + L.rCoil * 0.32, 0.01],
        [px, L.upperCenterY + L.rCoil * 0.25, L.lowerCoilZ * 0.72],
        0.016, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `stanchion_cradle_b_${tag}`,
        [px, L.lowerCenterY + L.rCoil * 0.32, -0.01],
        [px, L.upperCenterY + L.rCoil * 0.25, -L.lowerCoilZ * 0.72],
        0.016, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup }
      );
    }

    // Rear anchor tie-down ring for back-3/4 silhouette detail
    const tieRing = makeMesh(`rear_tie_ring_${tag}`, ringGeo, matIron);
    tieRing.position.set(px, L.baseH + 0.048, -L.baseD * 0.5 - 0.012);
    animGroup.add(tieRing);
  }
  plateGeo.dispose(); boltGeo.dispose(); postCapGeo.dispose(); ringGeo.dispose();

  // Rear center tensioner ratchet box (back-3/4 focal anchor)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, 0.085, 0.012, 1, 2.6));
  const rearBox = markNamedPart(makeMesh('rear_tensioner_box', rearBoxGeo, matPost));
  rearBox.position.set(0, L.baseH + 0.068, -L.baseD * 0.5 + 0.015);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const rearHandle = makeMesh('rear_tensioner_lever', makeRoundedBox(0.032, 0.12, 0.026, 0.006, 1, 2.8), matIron);
  rearHandle.position.set(0.06, L.baseH + 0.11, -L.baseD * 0.5 - 0.026);
  rearHandle.rotation.z = -0.35;
  animGroup.add(rearHandle);

  // Horizontal tensioner cables spanning between stanchions (strictly within ±0.992m)
  const cableConfigs = isTriple
    ? [
        ['tension_wire_low_f', L.lowerCenterY, L.lowerCoilZ],
        ['tension_wire_low_b', L.lowerCenterY, -L.lowerCoilZ],
        ['tension_wire_top', L.upperCenterY + L.rCoil * 0.58, 0]
      ]
    : [
        ['tension_wire_mid', L.lowerCenterY, 0],
        ['tension_wire_top', L.lowerCenterY + L.rCoil * 0.82, 0]
      ];
  for (const [cName, cy, cz] of cableConfigs) {
    makeStrutBetween(
      cName,
      [-L.postX, cy, cz],
      [L.postX, cy, cz],
      0.011, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup }
    );
  }

  // 3. Helical Razor Wire Concertina Coils + Chunky Beveled Barb Clusters
  const bladePts = [
    [-0.030, 0.010], [-0.011, 0.024], [0, 0.013], [0.011, 0.024], [0.030, 0.010],
    [0.020, 0],
    [0.030, -0.010], [0.011, -0.024], [0, -0.013], [-0.011, -0.024], [-0.030, -0.010],
    [-0.020, 0]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.010, 0.003, {
    axis: 'z', cornerRadius: 0.002, cornerSegments: 1, bevelSegments: 1
  }));
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.032, 0.032, 0.006, 1, 2.6));

  const coilSpecs = isTriple
    ? [
        { name: 'coil_helix_front', yC: L.lowerCenterY, zC: L.lowerCoilZ, rad: L.rCoil, phase: 0, barbs: coilTurns + 4 },
        { name: 'coil_helix_rear', yC: L.lowerCenterY, zC: -L.lowerCoilZ, rad: L.rCoil, phase: Math.PI * 0.5, barbs: coilTurns + 4 },
        { name: 'coil_helix_crest', yC: L.upperCenterY, zC: 0, rad: L.rCoil * 0.96, phase: Math.PI, barbs: coilTurns + 6 }
      ]
    : [
        { name: 'coil_helix_outer', yC: L.lowerCenterY, zC: 0, rad: L.rCoil, phase: 0, barbs: coilTurns + 6 },
        { name: 'coil_helix_inner', yC: L.lowerCenterY, zC: 0, rad: L.rCoil * 0.84, phase: Math.PI, barbs: coilTurns + 2 }
      ];

  const samplesPerTurn = lodSeg(10, 7);
  const wireRadialSeg = lodSeg(6, 5);
  let bladeCounter = 0;
  let clipCounter = 0;

  for (const spec of coilSpecs) {
    const totalSamples = coilTurns * samplesPerTurn;
    const pts = [];
    for (let i = 0; i <= totalSamples; i++) {
      const u = i / totalSamples;
      const x = -L.coilHalfSpan + (L.coilHalfSpan * 2) * u;
      const ang = u * coilTurns * Math.PI * 2 + spec.phase;
      const y = spec.yC + Math.sin(ang) * spec.rad;
      const z = spec.zC + Math.cos(ang) * spec.rad;
      pts.push([x, y, z]);
    }
    const coilGeo = makeTaperedTube(pts, L.rWire, totalSamples, wireRadialSeg, {
      profile: 'round', capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh(spec.name, coilGeo, matWire));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Place chunky double-winged razor barbs along the upper/outer visible arc of the helix
    for (let b = 0; b < spec.barbs; b++) {
      const u = (b + 0.5) / spec.barbs;
      const x = -L.coilHalfSpan + (L.coilHalfSpan * 2) * u;
      const ang = u * coilTurns * Math.PI * 2 + spec.phase;
      const y = spec.yC + Math.sin(ang) * spec.rad;
      const z = spec.zC + Math.cos(ang) * spec.rad;
      if (y < L.baseH + 0.03) continue;
      bladeCounter += 1;
      const barb = makeMesh(`razor_barb_${bladeCounter}`, bladeGeo, matWire);
      barb.position.set(x, y, z);
      barb.rotation.set(Math.PI * 0.5 - ang, 0.28 * ((b % 2) * 2 - 1), 0);
      animGroup.add(barb);
    }

    // Steel hog-ring clips anchoring coil loops to the crest tension wire
    for (let c = 0; c < 3; c++) {
      const cu = (c + 1) / 4;
      const cx = -L.coilHalfSpan + (L.coilHalfSpan * 2) * cu;
      clipCounter += 1;
      const clip = makeMesh(`coil_clip_${clipCounter}`, clipGeo, matIron);
      clip.position.set(cx, spec.yC + spec.rad, spec.zC);
      animGroup.add(clip);
    }
  }
  bladeGeo.dispose();
  clipGeo.dispose();

  // 4. Optional Front Hazard Warning Sign & Perimeter Strobe Beacon
  if (hasWarningSign) {
    const signW = 0.44;
    const signH = 0.24;
    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.024, 0.008, 1, 2.6));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signPlateGeo, matIron));
    signPlate.position.set(0, L.signY, L.signZ);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    // Twin rigid mounting arms bridging sign plate back into the barrier frame
    for (const sx of [-0.14, 0.14]) {
      makeStrutBetween(
        `sign_arm_${sx < 0 ? 'l' : 'r'}`,
        [sx, L.signY, L.signZ - 0.008],
        [sx, L.baseH + 0.02, L.baseD * 0.42],
        0.012, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_hazard_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(0, 0, w, h);

      // Top & bottom yellow/black diagonal hazard stripes
      const stripeH = 22;
      ctx2d.fillStyle = pal.hazard;
      ctx2d.fillRect(0, 0, w, stripeH);
      ctx2d.fillRect(0, h - stripeH, w, stripeH);
      ctx2d.fillStyle = '#1B1E23';
      for (let x = -h; x < w + h; x += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0);
        ctx2d.lineTo(x + 4, stripeH); ctx2d.lineTo(x - 10, stripeH);
        ctx2d.closePath(); ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(x, h - stripeH); ctx2d.lineTo(x + 14, h - stripeH);
        ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 10, h);
        ctx2d.closePath(); ctx2d.fill();
      }

      ctx2d.strokeStyle = pal.hazard;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);

      ctx2d.fillStyle = pal.hazard;
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DANGER', w * 0.5, h * 0.42, w - 32);

      ctx2d.fillStyle = '#EEF4FA';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('RAZOR WIRE', w * 0.5, h * 0.68, w - 32);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

    mountSurfaceDecal('hazard_sign_decal', signPlate, matSignDecal, [signW - 0.032, signH - 0.032], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Guarded perimeter strobe beacon on the left stanchion mast
    const bx = -L.postX;
    const by = L.postH + 0.022;
    const beaconBase = markNamedPart(makeMesh('beacon_housing', new THREE.CylinderGeometry(0.052, 0.058, 0.048, 10), matIron));
    beaconBase.position.set(bx, by + 0.020, 0);
    animGroup.add(beaconBase);

    const beaconDome = markNamedPart(makeMesh('beacon_dome', makeFaceted(new THREE.OctahedronGeometry(0.048, 1)), matBeacon, false));
    beaconDome.position.set(bx, by + 0.072, 0);
    beaconDome.scale.set(1.0, 1.18, 1.0);
    animGroup.add(beaconDome);

    const cageRing = makeMesh('beacon_guard_ring', new THREE.TorusGeometry(0.058, 0.007, 6, 12), matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(bx, by + 0.082, 0);
    animGroup.add(cageRing);

    const cageTop = makeMesh('beacon_guard_cap', new THREE.CylinderGeometry(0.046, 0.054, 0.016, 10), matIron);
    cageTop.position.set(bx, by + 0.132, 0);
    animGroup.add(cageTop);
  }

  // 5. Modular 2.0m Snap Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addAutoCollider(animGroup, {
    name: 'col_concertina_barrier',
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