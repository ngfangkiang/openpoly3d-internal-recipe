// Asset: coiled_razorwire | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m modular concertina razorwire barricade with X-frame stakes, hazard signage, and perimeter strobe.

export const meta = {
  id: 'coiled_razorwire',
  name: 'Coiled Razorwire Barricade',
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
  sceneTags: ['razorwire', 'barbed_wire', 'concertina', 'barricade', 'fence', 'perimeter', 'tactical', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular mating face for chaining adjacent razorwire barricades',
    snap_right: 'Right 2.0m modular mating face for chaining adjacent razorwire barricades',
    top_stack: 'Upper center point for attaching status signifiers or perimeter VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'rusted_outpost', 'hazard_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    coilLayers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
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
      label: 'Triple Concertina Barricade',
      values: { colorway: 'galvanized_steel', accentColor: '', coilRadius: 0.36, coilLayers: 3, hasWarningSign: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Single-Coil Wire',
      values: { colorway: 'galvanized_steel', accentColor: '', coilRadius: 0.28, coilLayers: 1, hasWarningSign: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Tactical Checkpoint',
      values: { colorway: 'hazard_tactical', accentColor: '', coilRadius: 0.44, coilLayers: 3, hasWarningSign: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Alert Perimeter',
      values: { colorway: 'hazard_tactical', accentColor: '#FF3B30', coilRadius: 0.34, coilLayers: 2, hasWarningSign: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Rusted Twin-Coil Outpost',
      values: { colorway: 'rusted_outpost', accentColor: '#FF9E2C', coilRadius: 0.40, coilLayers: 2, hasWarningSign: false, nightMode: false }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'chainlink_security_fence',
    'sandbag_bunker_wall',
    'perimeter_watch_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'rusted_outpost', 'hazard_tactical'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.28, 0.44, 0.36);
  const coilLayers = clampInt(options.coilLayers, 1, 3, 3);
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, coilRadius, coilLayers, hasWarningSign, nightMode });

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
      concrete: '#7A828E',
      stake: '#3E4652',
      wire: '#AEB8C4',
      blade: '#C8D3DF',
      sandbag: '#9B8968',
      trim: '#525964',
      beacon: '#FF9E2C'
    },
    rusted_outpost: {
      concrete: '#6F6A64',
      stake: '#5C3C2B',
      wire: '#846555',
      blade: '#9E7D6B',
      sandbag: '#827156',
      trim: '#4A362A',
      beacon: '#FF9E2C'
    },
    hazard_tactical: {
      concrete: '#5E6570',
      stake: '#2D333B',
      wire: '#B8C4D0',
      blade: '#D4DEE8',
      sandbag: '#757B62',
      trim: '#D4A24C',
      beacon: '#FF3B30'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rCoil = coilRadius;
  const sillH = 0.18;
  const sillD = coilLayers === 1 ? Math.max(0.68, rCoil * 2.15) : Math.max(0.86, rCoil * 2.75);
  const baseCy = sillH + rCoil - 0.018;
  const topCy = coilLayers === 3 ? baseCy + rCoil * 0.96 : baseCy;
  const barrierH = topCy + rCoil + 0.06;
  const frameTopY = Math.max(baseCy + rCoil * 0.88, topCy + rCoil * 0.42);
  const frameHalfZ = sillD * 0.36;
  const frameTopZ = sillD * 0.32;
  const crossY = sillH + (frameTopY - sillH) * 0.50;

  const L = strictLayout({
    wallW: 2.0,
    sillH,
    sillD,
    rCoil,
    baseCy,
    topCy,
    barrierH,
    frameTopY,
    frameHalfZ,
    frameTopZ,
    crossY,
    coilHalfX: 0.92,
    wireRadius: 0.0155
  });

  const matConcrete = makeMat('mat_razor_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.barrierH]
  });
  const matStake = makeMat('mat_razor_stake', 'primary_surface', {
    color: pal.stake,
    roughness: 0.48,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    aoYRange: [0, L.barrierH]
  });
  const matWire = makeMat('mat_razor_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBlade = makeMat('mat_razor_blade', 'metal_hardware', {
    color: pal.blade,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_razor_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matSandbag = makeMat('mat_razor_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_razor_beacon_glass', 'glass_clear', {
    color: '#DDEEFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_razor_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.08,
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
    if (matByName.mat_razor_concrete) matByName.mat_razor_concrete.color.set(p.concrete);
    if (matByName.mat_razor_stake) matByName.mat_razor_stake.color.set(p.stake);
    if (matByName.mat_razor_wire) matByName.mat_razor_wire.color.set(p.wire);
    if (matByName.mat_razor_blade) matByName.mat_razor_blade.color.set(p.blade);
    if (matByName.mat_razor_trim) matByName.mat_razor_trim.color.set(p.trim);
    if (matByName.mat_razor_sandbag) matByName.mat_razor_sandbag.color.set(p.sandbag);
    if (matByName.mat_razor_beacon_core) {
      matByName.mat_razor_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_razor_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_razor_beacon_core, bHex, 1.55);
    }
  });

  // 1. Modular 2.000m Concrete Curb Plinth (flat x = ±1.000 mating ends)
  const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.sillD, 0.022, {
    segments: 2,
    smoothness: roleProfile.smoothness || 2.5,
    taper: 0.86,
    flatAxes: ['x']
  });
  const sillMesh = markNamedPart(makeMesh('barricade_base_sill', sillGeo, matConcrete));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.028, 0.044, 0.006, 1, 2.8));
  for (const [rIdx, rz] of [[1, -L.sillD * 0.34], [2, L.sillD * 0.34]]) {
    const rail = makeMesh(`sill_tie_rail_${rIdx}`, railGeo, matTrim);
    rail.position.set(0, L.sillH + 0.006, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.sillH * 0.62, L.sillD * 0.72, 0.006, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const plate = makeMesh(`sill_coupler_${tag}`, endPlateGeo, matStake);
    plate.position.set(sgn * 0.974, L.sillH * 0.44, 0);
    animGroup.add(plate);
  }
  endPlateGeo.dispose();

  // 2. Heavy Steel X-Frame Stakes (3 angled cheval-de-frise supports)
  const frameXs = [-0.78, 0.0, 0.78];
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.038, L.sillD * 0.78, 0.008, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, 8);
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.032, 0.056, 0.008, 1, 2.8));

  for (let fi = 0; fi < frameXs.length; fi++) {
    const fx = frameXs[fi];
    const shoe = makeMesh(`xframe_shoe_${fi + 1}`, shoeGeo, matStake);
    shoe.position.set(fx, L.sillH + 0.008, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`xframe_rivet_${fi + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(fx, L.sillH + 0.026, sz * L.sillD * 0.34);
      animGroup.add(rv);
    }

    makeStrutBetween(
      `xframe_arm_a_${fi + 1}`,
      [fx - 0.018, L.sillH - 0.014, -L.frameHalfZ],
      [fx - 0.018, L.frameTopY, L.frameTopZ],
      0.022,
      matStake,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `xframe_arm_b_${fi + 1}`,
      [fx + 0.018, L.sillH - 0.014, L.frameHalfZ],
      [fx + 0.018, L.frameTopY, -L.frameTopZ],
      0.022,
      matStake,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );

    const bolt = makeMesh(`xframe_cross_bolt_${fi + 1}`, boltGeo, matTrim);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.position.set(fx, L.crossY, 0);
    animGroup.add(bolt);

    const capF = makeMesh(`xframe_cap_f_${fi + 1}`, capGeo, matTrim);
    capF.position.set(fx - 0.018, L.frameTopY + 0.008, L.frameTopZ);
    const capB = makeMesh(`xframe_cap_b_${fi + 1}`, capGeo, matTrim);
    capB.position.set(fx + 0.018, L.frameTopY + 0.008, -L.frameTopZ);
    animGroup.add(capF, capB);
  }
  shoeGeo.dispose();
  boltGeo.dispose();
  rivetGeo.dispose();
  capGeo.dispose();

  const spineBar = markNamedPart(makeStrutBetween(
    'xframe_spine',
    [-0.84, L.crossY, 0],
    [0.84, L.crossY, 0],
    0.024,
    matStake,
    { embed: 0.01, radialSeg: 8, parent: animGroup }
  ));

  for (const [twIdx, tz] of [[1, L.frameTopZ * 0.78], [2, -L.frameTopZ * 0.78]]) {
    makeStrutBetween(
      `tension_wire_${twIdx}`,
      [-0.82, L.frameTopY - 0.08, tz],
      [0.82, L.frameTopY - 0.08, tz],
      0.009,
      matWire,
      { embed: 0.01, radialSeg: 6, parent: animGroup }
    );
  }

  // 3. Concertina Razorwire Coils + Stamped Razor Blades
  const coilSpecs = [];
  if (coilLayers === 1) {
    coilSpecs.push({ id: 1, cy: L.baseCy, cz: 0, phase: 0.0, turns: 7 });
  } else if (coilLayers === 2) {
    coilSpecs.push({ id: 1, cy: L.baseCy, cz: L.rCoil * 0.54, phase: 0.0, turns: 7 });
    coilSpecs.push({ id: 2, cy: L.baseCy, cz: -L.rCoil * 0.54, phase: Math.PI * 0.65, turns: 7 });
  } else {
    coilSpecs.push({ id: 1, cy: L.baseCy, cz: L.rCoil * 0.54, phase: 0.0, turns: 7 });
    coilSpecs.push({ id: 2, cy: L.baseCy, cz: -L.rCoil * 0.54, phase: Math.PI * 0.65, turns: 7 });
    coilSpecs.push({ id: 3, cy: L.topCy, cz: 0, phase: Math.PI * 0.32, turns: 6.5 });
  }

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.036, 0.012],
      [-0.012, 0.015],
      [0.012, 0.015],
      [0.036, 0.012],
      [0.026, 0.0],
      [0.036, -0.012],
      [0.012, -0.015],
      [-0.012, -0.015],
      [-0.036, -0.012],
      [-0.026, 0.0]
    ],
    0.008,
    0.002,
    { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }
  ));

  const clipGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 10);

  for (let ci = 0; ci < coilSpecs.length; ci++) {
    const spec = coilSpecs[ci];
    const samples = 56;
    const pts = [];
    for (let s = 0; s <= samples; s++) {
      const t = s / samples;
      const ang = t * spec.turns * Math.PI * 2 + spec.phase;
      const px = -L.coilHalfX + t * (L.coilHalfX * 2);
      const py = spec.cy + Math.sin(ang) * L.rCoil;
      const pz = spec.cz + Math.cos(ang) * L.rCoil;
      pts.push([px, py, pz]);
    }
    const coilGeo = makeTaperedTube(pts, L.wireRadius, {
      tubularSeg: 64,
      radialSeg: 6,
      capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh(`razor_coil_${spec.id}`, coilGeo, matWire));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const bladeCount = 14;
    for (let bi = 0; bi < bladeCount; bi++) {
      const t = (bi + 0.5) / bladeCount;
      const ang = t * spec.turns * Math.PI * 2 + spec.phase;
      const bx = -L.coilHalfX + t * (L.coilHalfX * 2);
      const by = spec.cy + Math.sin(ang) * (L.rCoil + 0.004);
      const bz = spec.cz + Math.cos(ang) * (L.rCoil + 0.004);
      const blade = makeMesh(`razor_blade_${spec.id}_${bi + 1}`, bladeGeo, matBlade);
      blade.position.set(bx, by, bz);
      blade.rotation.set(-ang, (bi % 2 === 0 ? 0.22 : -0.22), 0.14);
      animGroup.add(blade);
    }

    for (const fx of [-0.78, 0.78]) {
      const clip = makeMesh(`coil_cinch_${spec.id}_${fx > 0 ? 'r' : 'l'}`, clipGeo, matTrim);
      clip.position.set(fx, spec.cy - L.rCoil * 0.72, spec.cz);
      clip.rotation.y = Math.PI * 0.5;
      animGroup.add(clip);
    }
  }
  bladeGeo.dispose();
  clipGeo.dispose();

  // 4. Perimeter Warning Strobe Beacon (Right X-frame top)
  const beaconX = 0.78;
  const beaconY = L.frameTopY + 0.032;
  makeStrutBetween(
    'beacon_bridge_f',
    [beaconX - 0.018, L.frameTopY, L.frameTopZ],
    [beaconX, beaconY, 0],
    0.016,
    matStake,
    { embed: 0.012, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'beacon_bridge_b',
    [beaconX + 0.018, L.frameTopY, -L.frameTopZ],
    [beaconX, beaconY, 0],
    0.016,
    matStake,
    { embed: 0.012, radialSeg: 6, parent: animGroup }
  );

  const beaconBaseGeo = makeLatheProfile(
    [[0, 0], [0.062, 0], [0.066, 0.018], [0.056, 0.048], [0.048, 0.056], [0, 0.056]],
    14
  );
  const beaconBase = markNamedPart(makeMesh('perimeter_beacon_base', beaconBaseGeo, matStake));
  beaconBase.position.set(beaconX, beaconY - 0.012, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034, 0)));
  const beaconCore = markNamedPart(makeMesh('perimeter_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconY + 0.072, 0);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile(
    [[0, 0], [0.048, 0], [0.049, 0.052], [0.042, 0.082], [0.024, 0.098], [0, 0.102]],
    14
  );
  const beaconDome = markNamedPart(makeMesh('perimeter_beacon_dome', beaconDomeGeo, matGlass, false));
  beaconDome.position.set(beaconX, beaconY + 0.040, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(0.052, 0.0055, 6, 14);
  for (const [gi, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const cage = makeMesh(`beacon_cage_${gi}`, cageGeo, matTrim);
    cage.position.set(beaconX, beaconY + 0.078, 0);
    cage.rotation.y = rotY;
    animGroup.add(cage);
  }
  cageGeo.dispose();

  // 5. Optional Hazard Warning Sign & Rear Sandbag Counterweights
  if (hasWarningSign) {
    const signX = -0.38;
    const signY = Math.max(L.crossY + 0.04, L.sillH + 0.28);
    const signZ = L.sillD * 0.48 + 0.06;

    makeStrutBetween(
      'sign_mount_l',
      [signX - 0.12, signY, signZ - 0.01],
      [-0.76, L.crossY, 0.02],
      0.013,
      matStake,
      { embed: 0.014, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'sign_mount_r',
      [signX + 0.12, signY, signZ - 0.01],
      [0.0, L.crossY, 0.02],
      0.013,
      matStake,
      { embed: 0.014, radialSeg: 6, parent: animGroup }
    );

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.24, 0.024, 0.008, 1, 2.8));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signGeo, matStake));
    signPlate.position.set(signX, signY, signZ);
    animGroup.add(signPlate);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_razor_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E232A';
      for (let sx = -h; sx < w + h; sx += 28) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 14, 0);
        ctx2d.lineTo(sx - 6, 18);
        ctx2d.lineTo(sx - 20, 18);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 18);
        ctx2d.lineTo(sx + 14, h - 18);
        ctx2d.lineTo(sx - 6, h);
        ctx2d.lineTo(sx - 20, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 20, w - 12, h - 40);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DANGER', w * 0.5, h * 0.43, w - 34);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('RAZOR WIRE', w * 0.5, h * 0.68, w - 34);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

    mountSurfaceDecal('hazard_sign_decal', signPlate, matSignDecal, [0.40, 0.20], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const bagGeo = makeSmoothBlob(0.18, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.55, scaleY: 0.54, scaleZ: 0.84, seed: 19
    });
    for (const [bi, bx, ry] of [[1, -0.44, 0.08], [2, 0.42, -0.07]]) {
      const bag = markNamedPart(makeMesh(`rear_sandbag_${bi}`, bagGeo, matSandbag));
      bag.position.set(bx, 0.088, -L.sillD * 0.5 - 0.085);
      bag.rotation.y = ry;
      animGroup.add(bag);
    }
    bagGeo.dispose();
  }

  // 6. Ground Anchor Stakes (Back-3/4 visual anchor)
  for (const [pi, px] of [[1, -0.78], [2, 0.78]]) {
    makeStrutBetween(
      `rear_anchor_peg_${pi}`,
      [px, 0.0, -L.sillD * 0.5 - 0.12],
      [px, L.sillH + 0.04, -L.sillD * 0.40],
      0.015,
      matTrim,
      { embed: 0.015, radialSeg: 6, parent: animGroup }
    );
  }

  // 7. Standard 2.0m Modular Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.barrierH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_razorwire_barrier',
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