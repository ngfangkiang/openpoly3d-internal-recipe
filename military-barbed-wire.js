// Asset: military_barbed_wire | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular military concertina barbed-wire barricade on half-lapped X-frame trestles,
// concrete anchor curb, optional sculpted sandbag revetment, hazard plaque decal, and perimeter strobe.

export const meta = {
  id: 'military_barbed_wire',
  name: 'Military Barbed Wire Barricade',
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
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'tactical_cover', 'customizable_colorway'],
  sceneTags: ['military', 'barbed_wire', 'concertina', 'barricade', 'fence', 'tactical', 'perimeter', 'defense'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating socket (-X) for seamless perimeter chaining',
    snap_right: 'Right 2.0m modular grid mating socket (+X) for seamless perimeter chaining'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'urban_tactical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.65,
      step: 0.15
    },
    coilRows: {
      type: 'select',
      group: 'structure',
      default: 'double',
      options: ['single', 'double', 'triple']
    },
    hasSandbags: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Field Perimeter Barricade',
      values: {
        colorway: 'olive_drab',
        accentColor: '',
        barrierHeight: 1.35,
        coilRows: 'double',
        hasSandbags: true,
        hasWarningSign: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Light Wire Trap',
      values: {
        colorway: 'urban_tactical',
        accentColor: '',
        barrierHeight: 1.05,
        coilRows: 'single',
        hasSandbags: false,
        hasWarningSign: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Fortified Triple Concertina',
      values: {
        colorway: 'desert_sand',
        accentColor: '',
        barrierHeight: 1.65,
        coilRows: 'triple',
        hasSandbags: true,
        hasWarningSign: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Checkpoint Barrier',
      values: {
        colorway: 'urban_tactical',
        accentColor: '#FF9E2C',
        barrierHeight: 1.35,
        coilRows: 'double',
        hasSandbags: true,
        hasWarningSign: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Desert Razor Wall',
      values: {
        colorway: 'desert_sand',
        accentColor: '#FF3B6B',
        barrierHeight: 1.50,
        coilRows: 'triple',
        hasSandbags: false,
        hasWarningSign: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'sandbag_bunker_wall',
    'czech_hedgehog_barrier',
    'military_checkpoint_gate',
    'tactical_watchtower_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_tactical'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 1.05, 1.65, 1.35);
  const coilRows = pick(options.coilRows, ['single', 'double', 'triple'], 'double');
  const hasSandbags = options.hasSandbags !== undefined ? Boolean(options.hasSandbags) : true;
  const hasWarningSign = options.hasWarningSign !== undefined ? Boolean(options.hasWarningSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, coilRows, hasSandbags, hasWarningSign, nightMode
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
    olive_drab: {
      concrete: '#777D84',
      timber: '#5A6147',
      sandbag: '#B8A682',
      iron: '#363C44',
      steel: '#B4BFC9',
      signPlate: '#E0B43B',
      beacon: '#FF9E2C'
    },
    desert_sand: {
      concrete: '#A79985',
      timber: '#8A6D4B',
      sandbag: '#D4BE92',
      iron: '#453F3A',
      steel: '#BCC2C7',
      signPlate: '#E6B23A',
      beacon: '#FF3B6B'
    },
    urban_tactical: {
      concrete: '#636A73',
      timber: '#464E59',
      sandbag: '#8E8B82',
      iron: '#2C323B',
      steel: '#C0CAD4',
      signPlate: '#E5BC3E',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const L = strictLayout({
    wallW: 2.0,
    barrierH: barrierHeight,
    curbH: 0.11,
    curbD: 0.90,
    legFootZ: 0.34,
    legTopZ: 0.27,
    legThick: 0.068,
    legHalfLapX: 0.036,
    trestleTopY: barrierHeight - 0.14,
    crossY: 0.11 + (barrierHeight - 0.25) * 0.54,
    rCoil: clamp(barrierHeight * 0.185, 0.20, 0.28, 0.24),
    rCoilWire: 0.011,
    rStrandWire: 0.0085,
    rBarb: 0.022,
    rBolt: 0.016,
    rBeacon: 0.056,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
  });

  const matConcrete = makeMat('mat_wire_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.90,
    metalness: 0.02,
    aoYRange: [0, L.barrierH]
  });
  const matTimber = makeMat('mat_wire_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.76,
    metalness: 0.03,
    aoYRange: [0, L.barrierH]
  });
  const matSandbag = makeMat('mat_wire_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.85,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_wire_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_wire_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSignPlate = makeMat('mat_wire_sign_plate', 'secondary_trim', {
    color: pal.signPlate,
    roughness: 0.42,
    metalness: 0.22
  });
  const matBeaconGlass = makeMat('mat_wire_beacon_glass', 'glass_clear', {
    color: '#D8ECFA',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_wire_beacon_core', 'emissive_core', {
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
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_wire_concrete) matByName.mat_wire_concrete.color.set(p.concrete);
    if (matByName.mat_wire_timber) matByName.mat_wire_timber.color.set(p.timber);
    if (matByName.mat_wire_sandbag) matByName.mat_wire_sandbag.color.set(p.sandbag);
    if (matByName.mat_wire_iron) matByName.mat_wire_iron.color.set(p.iron);
    if (matByName.mat_wire_steel) matByName.mat_wire_steel.color.set(p.steel);
    if (matByName.mat_wire_sign_plate) matByName.mat_wire_sign_plate.color.set(p.signPlate);
    if (matByName.mat_wire_beacon_core) {
      matByName.mat_wire_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_wire_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_wire_beacon_core, bHex, 1.55);
    }
  });

  // 1. Seamless 2.000m Concrete Anchor Curb (flat X mating faces for zero-seam tiling)
  const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, {
    segments: 2,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('barricade_base_curb', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.034, 0.036, 0.008, 1, 2.5));
  for (const sz of [-1, 1]) {
    const bumper = makeMesh(`curb_edge_rail_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron);
    bumper.position.set(0, L.curbH - 0.022, sz * (L.curbD * 0.5 + 0.008));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Three Half-Lapped X-Frame Sawhorse Trestles (strictly inside x in [-0.995, +0.995])
  const legDy = L.trestleTopY - (L.curbH + 0.015);
  const legDz = L.legFootZ + L.legTopZ;
  const legLen = Math.hypot(legDy, legDz);
  const legTiltX = Math.atan2(legDz, legDy);
  const legMidY = (L.curbH + 0.015 + L.trestleTopY) * 0.5;
  const legMidZ = (L.legFootZ - L.legTopZ) * 0.5;

  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick, legLen, L.legThick, 0.010, 1, L.smoothness));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.068, 0.14, 0.010, 1, 2.6));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThick * 2.15, 0.13, 0.14, 0.010, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.034, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  const trestleXs = [-0.82, 0.0, 0.82];
  for (let ti = 0; ti < trestleXs.length; ti++) {
    const tx = trestleXs[ti];
    const tag = ti === 0 ? 'l' : ti === 1 ? 'c' : 'r';

    const legFwd = markNamedPart(makeMesh(`trestle_leg_fwd_${tag}`, legGeo, matTimber));
    legFwd.position.set(tx - L.legHalfLapX, legMidY, legMidZ);
    legFwd.rotation.x = -legTiltX;
    animGroup.add(legFwd);

    const legAft = markNamedPart(makeMesh(`trestle_leg_aft_${tag}`, legGeo, matTimber));
    legAft.position.set(tx + L.legHalfLapX, legMidY, -legMidZ);
    legAft.rotation.x = legTiltX;
    animGroup.add(legAft);

    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`trestle_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
      shoe.position.set(tx, L.curbH + 0.022, sz * L.legFootZ);
      animGroup.add(shoe);
    }

    const gusset = makeMesh(`trestle_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(tx, L.crossY, 0);
    animGroup.add(gusset);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`trestle_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(tx, L.crossY, sz * 0.072);
      animGroup.add(bolt);
    }
  }
  legGeo.dispose();
  shoeGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();

  // 3. Seamless 2.000m Horizontal Spine & Tie Beams
  const spineGeo = makeRoundedBox(L.wallW, 0.072, 0.076, 0.010, {
    segments: 1,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const spineBeam = markNamedPart(makeMesh('barricade_spine_beam', spineGeo, matTimber));
  spineBeam.position.set(0, L.crossY, 0);
  animGroup.add(spineBeam);
  spineGeo.dispose();

  const tieGeo = makeRoundedBox(L.wallW, 0.044, 0.044, 0.008, {
    segments: 1,
    smoothness: L.smoothness,
    flatAxes: ['x']
  });
  const tieBeam = markNamedPart(makeMesh('barricade_rear_tie', tieGeo, matIron));
  tieBeam.position.set(0, L.curbH + 0.24, -0.22);
  animGroup.add(tieBeam);
  tieGeo.dispose();

  // Rear stencil decal on the spine beam for back_34 polish
  const matRearStencil = makeCanvasDecal('mat_wire_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3036';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // 2.0M', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.62, metalness: 0.08 });
  mountSurfaceDecal('barricade_rear_stencil', spineBeam, matRearStencil, [0.34, 0.056], {
    face: '-z',
    offsetUV: [0.38, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Taut Horizontal Barbed Wire Strands + Barbs + U-Staple Collars
  const barbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBarb, 0)));
  barbGeo.scale(0.65, 1.45, 0.65);

  const strandDefs = [
    { tag: 'top_f', y: L.trestleTopY - 0.06, z: L.legTopZ - 0.02 },
    { tag: 'top_b', y: L.trestleTopY - 0.06, z: -(L.legTopZ - 0.02) },
    { tag: 'mid_f', y: L.crossY + (L.trestleTopY - L.crossY) * 0.42, z: L.legTopZ * 0.46 }
  ];
  const collarGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 10);

  for (let si = 0; si < strandDefs.length; si++) {
    const sd = strandDefs[si];
    const strandPts = [
      [-0.996, sd.y, sd.z],
      [-0.50, sd.y - 0.012, sd.z],
      [0.0, sd.y, sd.z],
      [0.50, sd.y - 0.012, sd.z],
      [0.996, sd.y, sd.z]
    ];
    const strandGeo = makeTaperedTube(strandPts, L.rStrandWire, 24, 6, { profile: 'round', capEnds: true });
    const strandMesh = markNamedPart(makeMesh(`barbed_strand_${sd.tag}`, strandGeo, matSteel));
    animGroup.add(strandMesh);
    strandGeo.dispose();

    for (let bi = 0; bi < 6; bi++) {
      const bx = -0.78 + bi * 0.312 + (si % 2 === 0 ? 0.04 : -0.04);
      const sag = Math.sin(((bx + 1.0) * 0.5) * Math.PI * 2) * 0.006;
      const barb = makeMesh(`strand_barb_${sd.tag}_${bi + 1}`, barbGeo, matSteel);
      barb.position.set(bx, sd.y - 0.004 + sag, sd.z);
      barb.rotation.set(0.45 * (bi + 1), 0.7 * si, (bi % 2 === 0 ? 0.65 : -0.65));
      animGroup.add(barb);
    }

    for (let ci = 0; ci < 2; ci++) {
      const cx = ci === 0 ? -0.82 : 0.82;
      const collar = makeMesh(`strand_collar_${sd.tag}_${ci + 1}`, collarGeo, matIron);
      collar.position.set(cx, sd.y, sd.z);
      collar.rotation.y = Math.PI * 0.5;
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  // 5. Helical Concertina Razor-Wire Coils (Structure Knob: single | double | triple)
  const coilSpecs = [];
  if (coilRows === 'single') {
    coilSpecs.push({ tag: 'main', cy: L.crossY + L.rCoil * 0.62, cz: 0.02, r: L.rCoil * 1.06, turns: 6.5, phase: 0.0 });
  } else if (coilRows === 'double') {
    coilSpecs.push({ tag: 'front', cy: L.crossY + L.rCoil * 0.22, cz: 0.16, r: L.rCoil * 0.94, turns: 6.5, phase: 0.0 });
    coilSpecs.push({ tag: 'top', cy: L.crossY + L.rCoil * 1.18, cz: -0.04, r: L.rCoil * 0.92, turns: 6.0, phase: 1.4 });
  } else {
    coilSpecs.push({ tag: 'front', cy: L.crossY + L.rCoil * 0.12, cz: 0.21, r: L.rCoil * 0.88, turns: 6.5, phase: 0.0 });
    coilSpecs.push({ tag: 'rear', cy: L.crossY + L.rCoil * 0.16, cz: -0.20, r: L.rCoil * 0.88, turns: 6.5, phase: 2.1 });
    coilSpecs.push({ tag: 'crown', cy: L.crossY + L.rCoil * 1.28, cz: 0.0, r: L.rCoil * 0.92, turns: 6.0, phase: 0.9 });
  }

  for (let ci = 0; ci < coilSpecs.length; ci++) {
    const cs = coilSpecs[ci];
    const segCount = 54;
    const pts = [];
    for (let s = 0; s <= segCount; s++) {
      const u = s / segCount;
      const x = -0.965 + u * 1.93;
      const ang = cs.phase + u * cs.turns * Math.PI * 2;
      const wobble = 1.0 + Math.sin(u * Math.PI * 5 + ci) * 0.05;
      const y = cs.cy + Math.sin(ang) * cs.r * wobble;
      const z = cs.cz + Math.cos(ang) * cs.r * wobble;
      pts.push([x, Math.max(L.curbH + 0.04, y), z]);
    }
    const coilGeo = makeTaperedTube(pts, L.rCoilWire, 54, 6, { profile: 'round', capEnds: true });
    const coilMesh = markNamedPart(makeMesh(`concertina_coil_${cs.tag}`, coilGeo, matSteel));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const barbCount = 10;
    for (let bi = 0; bi < barbCount; bi++) {
      const idx = Math.floor(((bi + 0.5) / barbCount) * segCount);
      const p = pts[idx];
      const barb = makeMesh(`coil_barb_${cs.tag}_${bi + 1}`, barbGeo, matSteel);
      barb.position.set(p[0], p[1], p[2]);
      barb.rotation.set((bi + ci) * 0.85, bi * 0.65, (bi % 2 === 0 ? 0.8 : -0.8));
      animGroup.add(barb);
    }
  }
  barbGeo.dispose();

  // 6. Optional Sculpted Sandbag Revetment (Structure Knob: hasSandbags)
  if (hasSandbags) {
    const bagGeo = makeSmoothBlob(0.145, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.06,
      freq: 2.6,
      scaleX: 1.48,
      scaleY: 0.54,
      scaleZ: 0.86,
      seed: 19
    });
    const bagRow1Xs = [-0.62, -0.21, 0.21, 0.62];
    for (let i = 0; i < bagRow1Xs.length; i++) {
      const bag = markNamedPart(makeMesh(`sandbag_bot_${i + 1}`, bagGeo, matSandbag));
      bag.position.set(bagRow1Xs[i], L.curbH + 0.066, 0.23 + (i % 2 === 0 ? 0.015 : -0.015));
      bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
      animGroup.add(bag);
    }
    const bagRow2Xs = [-0.41, 0.0, 0.41];
    for (let i = 0; i < bagRow2Xs.length; i++) {
      const bag = makeMesh(`sandbag_top_${i + 1}`, bagGeo, matSandbag);
      bag.position.set(bagRow2Xs[i], L.curbH + 0.195, 0.21);
      bag.rotation.set((rand() - 0.5) * 0.07, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.07);
      animGroup.add(bag);
    }
    bagGeo.dispose();
  }

  // 7. Optional Front Military Hazard Sign Plaque + Decal (Structure Knob: hasWarningSign)
  if (hasWarningSign) {
    const signW = 0.42;
    const signH = 0.28;
    const signY = L.crossY + 0.03;
    const signZ = L.legFootZ * 0.58 + 0.14;

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.022, 0.008, 1, 2.6));
    const signMesh = markNamedPart(makeMesh('hazard_sign_plate', signGeo, matSignPlate));
    signMesh.position.set(-0.22, signY, signZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    for (const sx of [-0.14, 0.14]) {
      makeStrutBetween(
        `hazard_sign_bracket_${sx > 0 ? 'l' : 'r'}`,
        [-0.22 + sx, signY, 0.0],
        [-0.22 + sx, signY, signZ - 0.006],
        0.012,
        matIron,
        { embed: 0.016, radialSeg: 6, parent: animGroup }
      );
    }

    const matWarningDecal = makeCanvasDecal('mat_wire_warning_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C12E';
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.fillStyle = '#1D2126';
      ctx2d.fillRect(0, 0, w, 24);
      ctx2d.fillRect(0, h - 24, w, 24);
      ctx2d.fillStyle = '#F2C12E';
      for (let sx = -24; sx < w + 24; sx += 32) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 14, 0);
        ctx2d.lineTo(sx + 4, 24);
        ctx2d.lineTo(sx - 10, 24);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 24);
        ctx2d.lineTo(sx + 14, h - 24);
        ctx2d.lineTo(sx + 4, h);
        ctx2d.lineTo(sx - 10, h);
        ctx2d.closePath();
        ctx2d.fill();
      }

      ctx2d.strokeStyle = '#1D2126';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 28, w - 20, h - 56);

      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(16, 34, w - 32, 42);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DANGER', w * 0.5, 56, w - 48);

      ctx2d.fillStyle = '#1D2126';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('BARBED WIRE', w * 0.5, 108, w - 44);
      ctx2d.font = 'bold 17px monospace';
      ctx2d.fillText('RESTRICTED ZONE', w * 0.5, 140, w - 44);
    }, { width: 256, height: 192, roughness: 0.44, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_decal', signMesh, matWarningDecal, [signW - 0.036, signH - 0.036], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 8. Asymmetric Tactical Perimeter Beacon (upper-right trestle peak, day/night decoupled)
  const beaconX = 0.82 - L.legHalfLapX;
  const beaconY = L.trestleTopY + 0.025;
  const beaconZ = -L.legTopZ;

  const beaconMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.048, 0.11, 0.010, 1, 2.5));
  const beaconMount = markNamedPart(makeMesh('perimeter_beacon_base', beaconMountGeo, matIron));
  beaconMount.position.set(beaconX, beaconY, beaconZ);
  animGroup.add(beaconMount);
  beaconMountGeo.dispose();

  const beaconCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.62, 1));
  const beaconCore = markNamedPart(makeMesh('perimeter_beacon_core', beaconCoreGeo, matBeaconCore, false));
  beaconCore.position.set(beaconX, beaconY + 0.068, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconGlassGeo = new THREE.CylinderGeometry(L.rBeacon, L.rBeacon * 1.06, 0.095, 12);
  const beaconGlass = makeMesh('perimeter_beacon_lens', beaconGlassGeo, matBeaconGlass, false);
  beaconGlass.position.set(beaconX, beaconY + 0.072, beaconZ);
  animGroup.add(beaconGlass);
  beaconGlassGeo.dispose();

  const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.026, 0.105, 0.008, 1, 2.5));
  const beaconCap = makeMesh('perimeter_beacon_cap', beaconCapGeo, matIron);
  beaconCap.position.set(beaconX, beaconY + 0.128, beaconZ);
  animGroup.add(beaconCap);
  beaconCapGeo.dispose();

  // 9. Standard 2.0m Modular Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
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