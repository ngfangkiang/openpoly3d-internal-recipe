// Asset: barbed_wire_coil | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m concertina barbed wire barrier with crossed steel stanchions, razor barbs, hazard sign, and perimeter beacon.

export const meta = {
  id: 'barbed_wire_coil',
  name: 'Barbed Wire Coil Barrier',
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
  sceneTags: ['barbed_wire', 'concertina', 'fence', 'barrier', 'perimeter', 'military', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating face (-X) for seamless perimeter chaining',
    snap_right: 'Right 2.0m modular grid mating face (+X) for seamless perimeter chaining'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'rusted_outpost', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    stackStyle: {
      type: 'select',
      group: 'structure',
      default: 'single_row',
      options: ['single_row', 'pyramid_triple']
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
      label: 'Galvanized Perimeter Coil',
      values: { colorway: 'galvanized_steel', accentColor: '', coilRadius: 0.34, coilTurns: 5, stackStyle: 'single_row', hasWarningSign: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Tactical Wire Roll',
      values: { colorway: 'tactical_olive', accentColor: '', coilRadius: 0.24, coilTurns: 3, stackStyle: 'single_row', hasWarningSign: false, nightMode: false }
    },
    grand_max: {
      label: 'Triple-Stack Outpost Barrier',
      values: { colorway: 'rusted_outpost', accentColor: '', coilRadius: 0.42, coilTurns: 7, stackStyle: 'pyramid_triple', hasWarningSign: true, nightMode: false }
    },
    night_or_state: {
      label: 'Active Perimeter Alert',
      values: { colorway: 'tactical_olive', accentColor: '#FF3B30', coilRadius: 0.36, coilTurns: 5, stackStyle: 'pyramid_triple', hasWarningSign: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Unmarked Rust Concertina',
      values: { colorway: 'rusted_outpost', accentColor: '#FF9E2C', coilRadius: 0.30, coilTurns: 6, stackStyle: 'pyramid_triple', hasWarningSign: false, nightMode: false }
    }
  },
  relatedAssets: [
    'chain_link_security_fence',
    'concrete_jersey_barrier',
    'razor_wire_gate_module',
    'perimeter_watch_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'rusted_outpost', 'tactical_olive'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.24, 0.44, 0.34);
  const coilTurns = clampInt(options.coilTurns, 3, 7, 5);
  const stackStyle = pick(options.stackStyle, ['single_row', 'pyramid_triple'], 'single_row');
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTurns, stackStyle, hasWarningSign, nightMode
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
      curb: '#7A828E',
      stake: '#46505C',
      wire: '#B8C4D0',
      barb: '#D2DCE6',
      trim: '#E5A924',
      beacon: '#FF9E2C'
    },
    rusted_outpost: {
      curb: '#6E665E',
      stake: '#5C3B2A',
      wire: '#8C624A',
      barb: '#A67B5B',
      trim: '#C96A28',
      beacon: '#FF6B2C'
    },
    tactical_olive: {
      curb: '#686F66',
      stake: '#3E4C3A',
      wire: '#8A969E',
      barb: '#B2BEC6',
      trim: '#D9A426',
      beacon: '#FF3B30'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const isPyramid = stackStyle === 'pyramid_triple';
  const rCoil = coilRadius;
  const curbH = 0.095;
  const curbD = isPyramid ? Math.max(0.84, rCoil * 3.15) : Math.max(0.58, rCoil * 1.95);
  const lowerCoilY = curbH + rCoil - 0.016;
  const lowerCoilZOff = isPyramid ? rCoil * 0.68 : 0.0;
  const upperCoilY = isPyramid ? lowerCoilY + rCoil * 1.18 : lowerCoilY;
  const totalH = (isPyramid ? upperCoilY + rCoil : lowerCoilY + rCoil) + 0.22;

  const L = strictLayout({
    spanW: 2.0,
    coilHalfX: 0.935,
    curbH,
    curbD,
    rCoil,
    rWire: 0.0115,
    rRod: 0.0125,
    rBeacon: 0.042,
    lowerCoilY,
    lowerCoilZOff,
    upperCoilY,
    stakeH: isPyramid ? upperCoilY + rCoil * 0.62 : lowerCoilY + rCoil * 0.68,
    stakeSpreadZ: isPyramid ? curbD * 0.38 : curbD * 0.34,
    signW: 0.34,
    signH: 0.22,
    totalH,
    coilTurns,
    isPyramid: isPyramid ? 1 : 0,
    hasWarningSign: hasWarningSign ? 1 : 0
  });

  const matCurb = makeMat('mat_bw_curb', 'stone_mineral', {
    color: pal.curb,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.totalH],
    weathering: roleProfile.weatheringPreset
  });
  const matStake = makeMat('mat_bw_stake', 'primary_surface', {
    color: pal.stake,
    roughness: 0.56,
    metalness: 0.38,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'metal',
    aoYRange: [0, L.totalH],
    weathering: roleProfile.weatheringPreset
  });
  const matWire = makeMat('mat_bw_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBarb = makeMat('mat_bw_barb', 'metal_hardware', {
    color: pal.barb,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_bw_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.14
  });
  const matBeacon = makeMat('mat_bw_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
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
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bw_curb) matByName.mat_bw_curb.color.set(p.curb);
    if (matByName.mat_bw_stake) matByName.mat_bw_stake.color.set(p.stake);
    if (matByName.mat_bw_wire) matByName.mat_bw_wire.color.set(p.wire);
    if (matByName.mat_bw_barb) matByName.mat_bw_barb.color.set(p.barb);
    if (matByName.mat_bw_trim) matByName.mat_bw_trim.color.set(p.trim);
    if (matByName.mat_bw_beacon) {
      matByName.mat_bw_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_bw_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_bw_beacon, bHex, 1.55);
    }
  });

  // 1. Primary 2.000m Flat-Mating Concrete Anchor Curb & Bumper Ribs
  const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.014, {
    segments: 2,
    smoothness: 2.55,
    flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('barrier_base_curb', curbGeo, matCurb));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.curbH + 0.012, L.curbD + 0.032, 0.012, 1, 2.6));
  for (const [ri, rx] of [-0.62, -0.22, 0.22, 0.62].entries()) {
    const rib = makeMesh(`curb_bumper_rib_${ri + 1}`, ribGeo, matCurb);
    rib.position.set(rx, (L.curbH + 0.012) * 0.5, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Crossed Steel A-Frame Stanchions, Bolted Footplates & Center Gusset Bolts
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.024, L.curbD * 0.86, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 6);
  const pinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.072, 6);
  const stakeXs = [-0.82, 0.0, 0.82];

  for (const [si, sx] of stakeXs.entries()) {
    const plate = markNamedPart(makeMesh(`stanchion_plate_${si + 1}`, plateGeo, matStake));
    plate.position.set(sx, L.curbH + 0.004, 0);
    animGroup.add(plate);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plate_bolt_${si + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matWire);
      bolt.position.set(sx, L.curbH + 0.019, sz * (L.curbD * 0.34));
      animGroup.add(bolt);
    }

    const pBotF = [sx - 0.022, L.curbH * 0.55, L.stakeSpreadZ];
    const pTopB = [sx - 0.022, L.stakeH, -L.stakeSpreadZ * 0.68];
    const pBotB = [sx + 0.022, L.curbH * 0.55, -L.stakeSpreadZ];
    const pTopF = [sx + 0.022, L.stakeH, L.stakeSpreadZ * 0.68];

    const stakeA = markNamedPart(makeStrutBetween(`stanchion_leg_a_${si + 1}`, pBotF, pTopB, 0.020, matStake, {
      embed: 0.015, radialSeg: 6, parent: animGroup
    }));
    const stakeB = markNamedPart(makeStrutBetween(`stanchion_leg_b_${si + 1}`, pBotB, pTopF, 0.020, matStake, {
      embed: 0.015, radialSeg: 6, parent: animGroup
    }));
    void stakeA;
    void stakeB;

    const crossY = L.curbH * 0.55 + (L.stakeH - L.curbH * 0.55) * (L.stakeSpreadZ / (L.stakeSpreadZ + L.stakeSpreadZ * 0.68));
    const pin = makeMesh(`stanchion_cross_bolt_${si + 1}`, pinGeo, matTrim);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx, crossY, 0);
    animGroup.add(pin);
  }
  plateGeo.dispose();
  boltGeo.dispose();
  pinGeo.dispose();

  // 3. Continuous 2.000m Horizontal Tension Tie-Rods (Exact Mating at x = ±1.000)
  const rodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, L.spanW, 8);
  const rodSpecs = isPyramid
    ? [
        { name: 'tension_rod_front', y: L.lowerCoilY, z: L.lowerCoilZOff + L.rCoil * 0.48 },
        { name: 'tension_rod_rear', y: L.lowerCoilY, z: -(L.lowerCoilZOff + L.rCoil * 0.48) },
        { name: 'tension_rod_crown', y: L.upperCoilY + L.rCoil * 0.52, z: 0 }
      ]
    : [
        { name: 'tension_rod_front', y: L.lowerCoilY - L.rCoil * 0.15, z: L.rCoil * 0.55 },
        { name: 'tension_rod_rear', y: L.lowerCoilY - L.rCoil * 0.15, z: -L.rCoil * 0.55 },
        { name: 'tension_rod_crown', y: L.lowerCoilY + L.rCoil * 0.62, z: 0 }
      ];

  for (const rs of rodSpecs) {
    const rod = markNamedPart(makeMesh(rs.name, rodGeo, matStake));
    rod.rotation.z = Math.PI * 0.5;
    rod.position.set(0, rs.y, rs.z);
    animGroup.add(rod);
  }
  rodGeo.dispose();

  // 4. Helical Concertina Wire Coils + 4-Point Faceted Razor Barbs
  const barbLen = 0.036;
  const barbMid = 0.010;
  const barbPts = [
    [0, barbLen], [barbMid, barbMid], [barbLen, 0], [barbMid, -barbMid],
    [0, -barbLen], [-barbMid, -barbMid], [-barbLen, 0], [-barbMid, barbMid]
  ];
  const barbGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(barbPts, 0.009, 0.0022, { axis: 'z', cornerRadius: 0.001, bevelSegments: 1 })
  );
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.030, 0.030, 0.005, 1, 2.6));

  const coilDefs = isPyramid
    ? [
        { name: 'wire_coil_front', cy: L.lowerCoilY, cz: L.lowerCoilZOff, phase: 0.0, dir: 1 },
        { name: 'wire_coil_rear', cy: L.lowerCoilY, cz: -L.lowerCoilZOff, phase: Math.PI * 0.65, dir: -1 },
        { name: 'wire_coil_crown', cy: L.upperCoilY, cz: 0.0, phase: Math.PI * 0.3, dir: 1 }
      ]
    : [
        { name: 'wire_coil_primary', cy: L.lowerCoilY, cz: 0.0, phase: 0.0, dir: 1 },
        { name: 'wire_coil_interlock', cy: L.lowerCoilY + 0.014, cz: 0.0, phase: Math.PI, dir: -1 }
      ];

  let barbIndex = 0;
  const barbsPerCoil = isPyramid ? 10 : 12;

  for (const [ci, cd] of coilDefs.entries()) {
    const sampleCount = L.coilTurns * 12 + 1;
    const pts = [];
    for (let i = 0; i < sampleCount; i++) {
      const t = i / (sampleCount - 1);
      const x = -L.coilHalfX + t * (L.coilHalfX * 2.0);
      const ang = cd.phase + cd.dir * t * L.coilTurns * Math.PI * 2.0;
      const wobble = 1.0 + Math.sin(t * Math.PI * 6.0 + ci * 1.7) * 0.03;
      const py = cd.cy + Math.cos(ang) * L.rCoil * wobble;
      const pz = cd.cz + Math.sin(ang) * L.rCoil * wobble;
      pts.push([x, py, pz]);
    }

    const coilGeo = makeTaperedTube(pts, L.rWire, L.coilTurns * 14, 6, {
      profile: 'round',
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh(cd.name, coilGeo, matWire));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    for (let bi = 0; bi < barbsPerCoil; bi++) {
      const t = (bi + 0.5) / barbsPerCoil;
      const x = -L.coilHalfX + t * (L.coilHalfX * 2.0);
      const ang = cd.phase + cd.dir * t * L.coilTurns * Math.PI * 2.0;
      const wobble = 1.0 + Math.sin(t * Math.PI * 6.0 + ci * 1.7) * 0.03;
      const py = cd.cy + Math.cos(ang) * L.rCoil * wobble;
      const pz = cd.cz + Math.sin(ang) * L.rCoil * wobble;

      barbIndex += 1;
      const barb = makeMesh(`wire_barb_${barbIndex}`, barbGeo, matBarb);
      barb.position.set(x, py, pz);
      barb.rotation.set(ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.5, 0.35 + (bi % 2) * 0.7);
      animGroup.add(barb);
    }

    for (let ki = 0; ki < 3; ki++) {
      const kt = (ki + 0.5) / 3.0;
      const kx = -L.coilHalfX + kt * (L.coilHalfX * 2.0);
      const clip = makeMesh(`coil_clip_${ci + 1}_${ki + 1}`, clipGeo, matTrim);
      clip.position.set(kx, cd.cy + L.rCoil * 0.96, cd.cz);
      animGroup.add(clip);
    }
  }
  barbGeo.dispose();
  clipGeo.dispose();

  // 5. Hero Asymmetry: Left Turnbuckle Tensioner (-X) & Right Perimeter Strobe Beacon (+X)
  const crownRodY = rodSpecs[2].y;
  const tbBody = markNamedPart(makeMesh(
    'tension_turnbuckle_body',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.036, 0.008, 1, 2.6)),
    matTrim
  ));
  tbBody.position.set(-0.56, crownRodY, 0);
  animGroup.add(tbBody);

  const tbNutGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.022, 6);
  for (const sgn of [-1, 1]) {
    const nut = makeMesh(`turnbuckle_nut_${sgn > 0 ? 'r' : 'l'}`, tbNutGeo, matWire);
    nut.rotation.z = Math.PI * 0.5;
    nut.position.set(-0.56 + sgn * 0.064, crownRodY, 0);
    animGroup.add(nut);
  }
  tbNutGeo.dispose();

  const beaconX = 0.82 + 0.022;
  const beaconZ = L.stakeSpreadZ * 0.68;
  const beaconBaseY = L.stakeH - 0.012;
  const beaconHousing = markNamedPart(makeMesh(
    'perimeter_beacon_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.068, 0.092, 0.014, 1, 2.6)),
    matStake
  ));
  beaconHousing.position.set(beaconX, beaconBaseY + 0.034, beaconZ);
  animGroup.add(beaconHousing);

  const beaconLensGeo = new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon, 0.082, 12);
  const beaconLens = markNamedPart(makeMesh('perimeter_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconX, beaconBaseY + 0.105, beaconZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconCap = makeMesh(
    'perimeter_beacon_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(0.098, 0.022, 0.098, 0.008, 1, 2.6)),
    matTrim
  );
  beaconCap.position.set(beaconX, beaconBaseY + 0.154, beaconZ);
  animGroup.add(beaconCap);

  const cageGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.096, 6);
  for (const [ci, cx, cz] of [[1, 0.038, 0.038], [2, -0.038, 0.038], [3, 0.038, -0.038], [4, -0.038, -0.038]]) {
    const bar = makeMesh(`beacon_cage_bar_${ci}`, cageGeo, matWire);
    bar.position.set(beaconX + cx, beaconBaseY + 0.105, beaconZ + cz);
    animGroup.add(bar);
  }
  cageGeo.dispose();

  // 6. Optional Front Hazard Warning Sign + Back Mounting Bracket & Canvas Decal
  if (hasWarningSign) {
    const signZ = (isPyramid ? L.lowerCoilZOff + L.rCoil : L.rCoil) + 0.045;
    const signY = L.lowerCoilY + 0.02;
    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.022, 0.008, 1, 2.8));
    const signPlate = markNamedPart(makeMesh('warning_sign_plate', signPlateGeo, matTrim));
    signPlate.position.set(0, signY, signZ);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    const rodFrontZ = rodSpecs[0].z;
    const bracketLen = Math.max(0.05, signZ - rodFrontZ);
    const bracketGeo = makeRoundedBox(0.046, 0.068, bracketLen + 0.024, 0.008, 1, 2.6);
    const signBracket = markNamedPart(makeMesh('warning_sign_bracket', bracketGeo, matStake));
    signBracket.position.set(0, signY, rodFrontZ + bracketLen * 0.5);
    animGroup.add(signBracket);
    bracketGeo.dispose();

    const signRivetGeo = new THREE.SphereGeometry(0.008, 6, 5);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`sign_back_rivet_${sx > 0 ? 'l' : 'r'}`, signRivetGeo, matWire);
      rv.position.set(sx * 0.11, signY, signZ - 0.013);
      animGroup.add(rv);
    }
    signRivetGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_bw_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#1E2228';
      const stripeH = 22;
      for (let sx = -h; sx < w + h; sx += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 18, 0);
        ctx2d.lineTo(sx + 4, stripeH);
        ctx2d.lineTo(sx - 14, stripeH);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - stripeH);
        ctx2d.lineTo(sx + 18, h - stripeH);
        ctx2d.lineTo(sx + 4, h);
        ctx2d.lineTo(sx - 14, h);
        ctx2d.closePath();
        ctx2d.fill();
      }

      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, stripeH + 4, w - 16, h - stripeH * 2 - 8);

      ctx2d.fillStyle = '#C92A2A';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, stripeH + 14);
      ctx2d.lineTo(w * 0.5 + 28, stripeH + 60);
      ctx2d.lineTo(w * 0.5 - 28, stripeH + 60);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('!', w * 0.5, stripeH + 44, 24);

      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('DANGER', w * 0.5, h - stripeH - 28, w - 36);
    }, { width: 256, height: 168, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('warning_sign_decal', signPlate, matSignDecal, [L.signW * 0.90, L.signH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 7. Standard 2.0m Modular Snap Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

  addAutoCollider(animGroup, {
    name: 'col_barbed_wire_barrier',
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