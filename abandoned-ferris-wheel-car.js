// Asset: abandoned_ferris_wheel_car | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Grounded Abandoned Carnival Gondola

export const meta = {
  id: 'abandoned_ferris_wheel_car',
  name: 'Abandoned Ferris Wheel Car',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'customizable_colorway'],
  sceneTags: ['abandoned', 'carnival', 'ferris_wheel', 'gondola', 'debris', 'overgrown', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center table and floor cavity inside the gondola cabin for pickups or debris',
    seat_point: 'Interior wooden passenger bench seat anchor',
    top_stack: 'Top crown of the scalloped gondola roof canopy for birds, crates, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_crimson',
      options: ['vintage_crimson', 'faded_teal', 'sunbleached_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.24,
      max: 1.76,
      step: 0.04
    },
    hasBrokenYoke: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOvergrowth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Overgrown Crimson Gondola',
      values: {
        colorway: 'vintage_crimson',
        accentColor: '',
        cabinWidth: 1.48,
        hasBrokenYoke: true,
        hasOvergrowth: true,
        openAmount: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Stripped Teal Cabin',
      values: {
        colorway: 'faded_teal',
        accentColor: '',
        cabinWidth: 1.24,
        hasBrokenYoke: false,
        hasOvergrowth: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Wide Sunbleached Gondola',
      values: {
        colorway: 'sunbleached_gold',
        accentColor: '',
        cabinWidth: 1.76,
        hasBrokenYoke: true,
        hasOvergrowth: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Flickering Fairground Night',
      values: {
        colorway: 'vintage_crimson',
        accentColor: '#FF9E2C',
        cabinWidth: 1.52,
        hasBrokenYoke: true,
        hasOvergrowth: false,
        openAmount: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open Overgrown Teal Car',
      values: {
        colorway: 'faded_teal',
        accentColor: '#00E5FF',
        cabinWidth: 1.36,
        hasBrokenYoke: false,
        hasOvergrowth: true,
        openAmount: 0.85,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'abandoned_carnival_ticket_booth',
    'rusted_carousel_horse',
    'broken_fairground_signpost',
    'overgrown_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_crimson', 'faded_teal', 'sunbleached_gold'], 'vintage_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinWidth = clamp(options.cabinWidth, 1.24, 1.76, 1.48);
  const hasBrokenYoke = options.hasBrokenYoke !== undefined ? Boolean(options.hasBrokenYoke) : true;
  const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinWidth, hasBrokenYoke, hasOvergrowth, openAmount, nightMode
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
    vintage_crimson: {
      body: '#A84248',
      trim: '#E8DEC8',
      wood: '#7A5638',
      iron: '#3E454F',
      rust: '#7E4D36',
      brass: '#C99742',
      glow: '#FF9E2C',
      moss: '#4D7B43'
    },
    faded_teal: {
      body: '#488182',
      trim: '#EAE2CE',
      wood: '#71533B',
      iron: '#39414B',
      rust: '#835139',
      brass: '#D09F4B',
      glow: '#FFB347',
      moss: '#46743F'
    },
    sunbleached_gold: {
      body: '#C69546',
      trim: '#EFE6D2',
      wood: '#6D4B30',
      iron: '#40464E',
      rust: '#804B34',
      brass: '#D8A84E',
      glow: '#FF8C3B',
      moss: '#538246'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const w = cabinWidth;
  const d = 1.26;
  const halfW = w * 0.5;
  const halfD = d * 0.5;
  const skidH = 0.085;
  const floorThick = 0.075;
  const floorTopY = skidH + floorThick;
  const wallThick = 0.075;
  const waistH = 0.72;
  const waistTopY = floorTopY + waistH;
  const railH = 0.055;
  const doorW = Math.min(0.56, w * 0.38);
  const cheekW = (w - doorW) * 0.5;
  const cabinInnerH = 1.12;
  const roofBotY = waistTopY + cabinInnerH;
  const valanceH = 0.13;
  const roofDomeH = 0.18;
  const roofCapH = 0.095;
  const roofTopY = roofBotY + valanceH + roofDomeH + roofCapH;
  const postX = halfW - 0.075;
  const postZ = halfD - 0.075;
  const rPost = 0.032;
  const rRivet = 0.014;
  const rBulb = 0.032;
  const yokePeakY = roofTopY + 0.52;

  const L = strictLayout({
    w, d, halfW, halfD,
    skidH, floorThick, floorTopY, wallThick,
    waistH, waistTopY, railH,
    doorW, cheekW, cabinInnerH,
    roofBotY, valanceH, roofDomeH, roofCapH, roofTopY,
    postX, postZ, rPost, rRivet, rBulb, yokePeakY,
    hasBrokenYoke, hasOvergrowth
  });

  const matBody = makeMat('mat_gondola_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.62,
    metalness: 0.14,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_gondola_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_gondola_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_gondola_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matRust = makeMat('mat_gondola_rust', 'metal_hardware', {
    color: pal.rust,
    roughness: 0.66,
    metalness: 0.38,
    hdrMetalness: 0.55,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_gondola_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_gondola_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matGlassDead = makeMat('mat_gondola_glass_dead', 'glass_clear', {
    color: '#A9B8C2',
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matBulb = makeMat('mat_gondola_bulb', 'emissive_core', {
    color: '#FFF2D6',
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gondola_body) matByName.mat_gondola_body.color.set(p.body);
    if (matByName.mat_gondola_trim) matByName.mat_gondola_trim.color.set(p.trim);
    if (matByName.mat_gondola_wood) matByName.mat_gondola_wood.color.set(p.wood);
    if (matByName.mat_gondola_iron) matByName.mat_gondola_iron.color.set(p.iron);
    if (matByName.mat_gondola_rust) matByName.mat_gondola_rust.color.set(p.rust);
    if (matByName.mat_gondola_brass) matByName.mat_gondola_brass.color.set(p.brass);
    if (matByName.mat_gondola_moss) matByName.mat_gondola_moss.color.set(p.moss);
    if (matByName.mat_gondola_bulb) {
      setDayEmissive(matByName.mat_gondola_bulb, gHex, 0.16);
      setNightEmissive(matByName.mat_gondola_bulb, gHex, 1.45);
    }
  });

  // 1. Undercarriage Skids & Floor Deck (flat at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.skidH, L.d - 0.10, 0.018, 2, 2.5));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`gondola_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
    skid.position.set(sx * (L.halfW - 0.22), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w - 0.34, L.skidH * 0.62, 0.09, 0.014, 1, 2.5));
  for (const sz of [-1, 1]) {
    const beam = makeMesh(`gondola_crossbeam_${sz > 0 ? 'f' : 'b'}`, crossBeamGeo, matRust);
    beam.position.set(0, L.skidH * 0.65, sz * (L.halfD - 0.26));
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const floorGeo = makeRoundedBox(L.w - 0.024, L.floorThick, L.d - 0.024, 0.020, 2, 2.4);
  const floorMesh = markNamedPart(makeMesh('gondola_floor', floorGeo, matWood));
  floorMesh.position.set(0, L.skidH + L.floorThick * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  // 2. Sculpted Hollow Gondola Waist Hull (Left, Right, Rear, and 2 Front Cheeks)
  const hullMidY = L.floorTopY + L.waistH * 0.5 - 0.008;
  const sideWallGeo = makeRoundedBox(L.wallThick, L.waistH + 0.016, L.d, 0.022, 2, 2.4);
  const sideWallL = markNamedPart(makeMesh('gondola_wall_l', sideWallGeo, matBody));
  sideWallL.position.set(L.halfW - L.wallThick * 0.5, hullMidY, 0);
  animGroup.add(sideWallL);

  const sideWallR = markNamedPart(makeMesh('gondola_wall_r', sideWallGeo, matBody));
  sideWallR.position.set(-(L.halfW - L.wallThick * 0.5), hullMidY, 0);
  animGroup.add(sideWallR);
  sideWallGeo.dispose();

  const rearWallGeo = makeRoundedBox(L.w - L.wallThick * 1.6, L.waistH + 0.016, L.wallThick, 0.022, 2, 2.4);
  const rearWall = markNamedPart(makeMesh('gondola_wall_rear', rearWallGeo, matBody));
  rearWall.position.set(0, hullMidY, -(L.halfD - L.wallThick * 0.5));
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const cheekGeo = makeRoundedBox(L.cheekW - L.wallThick * 0.4, L.waistH + 0.016, L.wallThick, 0.020, 2, 2.4);
  const frontCheekL = markNamedPart(makeMesh('gondola_cheek_l', cheekGeo, matBody));
  frontCheekL.position.set(L.doorW * 0.5 + (L.cheekW - L.wallThick * 0.4) * 0.5, hullMidY, L.halfD - L.wallThick * 0.5);
  animGroup.add(frontCheekL);

  const frontCheekR = markNamedPart(makeMesh('gondola_cheek_r', cheekGeo, matBody));
  frontCheekR.position.set(-(L.doorW * 0.5 + (L.cheekW - L.wallThick * 0.4) * 0.5), hullMidY, L.halfD - L.wallThick * 0.5);
  animGroup.add(frontCheekR);
  cheekGeo.dispose();

  // Outer lower bumper skirt & top cream waist molding (stepped proud to avoid coplanar Z-fighting)
  const skirtSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.11, L.d + 0.032, 0.012, 2, 2.4));
  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.036, L.railH, L.d + 0.036, 0.018, 2, 2.3));
  for (const sx of [-1, 1]) {
    const skirtS = makeMesh(`gondola_skirt_${sx > 0 ? 'l' : 'r'}`, skirtSideGeo, matTrim);
    skirtS.position.set(sx * (L.halfW + 0.008), L.floorTopY + 0.06, 0);
    animGroup.add(skirtS);

    const railS = makeMesh(`gondola_rail_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matTrim);
    railS.position.set(sx * (L.halfW - L.wallThick * 0.5), L.waistTopY + L.railH * 0.42, 0);
    animGroup.add(railS);
  }
  skirtSideGeo.dispose();
  railSideGeo.dispose();

  const skirtRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.032, 0.11, 0.032, 0.012, 2, 2.4));
  const skirtRear = makeMesh('gondola_skirt_rear', skirtRearGeo, matTrim);
  skirtRear.position.set(0, L.floorTopY + 0.06, -(L.halfD + 0.008));
  animGroup.add(skirtRear);
  skirtRearGeo.dispose();

  const railRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.016, L.railH, L.wallThick + 0.036, 0.018, 2, 2.3));
  const railRear = makeMesh('gondola_rail_rear', railRearGeo, matTrim);
  railRear.position.set(0, L.waistTopY + L.railH * 0.42, -(L.halfD - L.wallThick * 0.5));
  animGroup.add(railRear);
  railRearGeo.dispose();

  const railCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.014, L.railH, L.wallThick + 0.036, 0.018, 2, 2.3));
  const skirtCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.012, 0.11, 0.032, 0.012, 2, 2.4));
  for (const sx of [-1, 1]) {
    const cx = sx * (L.doorW * 0.5 + L.cheekW * 0.5);
    const railC = makeMesh(`gondola_rail_front_${sx > 0 ? 'l' : 'r'}`, railCheekGeo, matTrim);
    railC.position.set(cx, L.waistTopY + L.railH * 0.42, L.halfD - L.wallThick * 0.5);
    animGroup.add(railC);

    const skirtC = makeMesh(`gondola_skirt_front_${sx > 0 ? 'l' : 'r'}`, skirtCheekGeo, matTrim);
    skirtC.position.set(cx, L.floorTopY + 0.06, L.halfD + 0.008);
    animGroup.add(skirtC);
  }
  railCheekGeo.dispose();
  skirtCheekGeo.dispose();

  // Corner bumper armor straps & 1.5x chunky rivets
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.waistH + 0.02, 0.068, 0.014, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 7, 5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strap = makeMesh(`gondola_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.halfW - 0.014), hullMidY, sz * (L.halfD - 0.014));
      animGroup.add(strap);

      for (const [ri, ry] of [L.floorTopY + 0.16, L.waistTopY - 0.10].entries()) {
        const rv = makeMesh(`gondola_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.halfW + 0.018), ry, sz * (L.halfD - 0.016));
        animGroup.add(rv);
      }
    }
  }
  cornerStrapGeo.dispose();
  rivetGeo.dispose();

  // Doorway threshold kick-plate
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.036, L.wallThick + 0.04, 0.008, 1, 2.6));
  const sill = makeMesh('gondola_door_sill', sillGeo, matIron);
  sill.position.set(0, L.floorTopY + 0.012, L.halfD - L.wallThick * 0.5);
  animGroup.add(sill);
  sillGeo.dispose();

  // 3. Interior Wooden Benches & Central Hand-Spinner Wheel
  const benchY = L.floorTopY + 0.34;
  const benchLen = L.d - L.wallThick * 2 - 0.14;
  const benchSeatGeo = makeRoundedBox(0.28, 0.052, benchLen, 0.014, 2, 2.4);
  const benchLegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.32, 0.048, 0.010, 1, 2.6));
  for (const sx of [-1, 1]) {
    const bx = sx * (L.halfW - L.wallThick - 0.155);
    const seat = markNamedPart(makeMesh(`gondola_bench_${sx > 0 ? 'l' : 'r'}`, benchSeatGeo, matWood));
    seat.position.set(bx, benchY, -0.02);
    animGroup.add(seat);

    for (const sz of [-1, 1]) {
      const bLeg = makeMesh(`gondola_bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, benchLegGeo, matIron);
      bLeg.position.set(bx, L.floorTopY + 0.16, sz * (benchLen * 0.36) - 0.02);
      animGroup.add(bLeg);
    }
  }
  benchSeatGeo.dispose();
  benchLegGeo.dispose();

  const rearBenchGeo = makeRoundedBox(L.w - L.wallThick * 2 - 0.62, 0.052, 0.25, 0.014, 2, 2.4);
  const rearBench = makeMesh('gondola_bench_rear', rearBenchGeo, matWood);
  rearBench.position.set(0, benchY, -(L.halfD - L.wallThick - 0.15));
  animGroup.add(rearBench);
  rearBenchGeo.dispose();

  const pedProfile = [
    [0, 0],
    [0.14, 0],
    [0.13, 0.04],
    [0.065, 0.09],
    [0.048, 0.38],
    [0.068, 0.50],
    [0.055, 0.56],
    [0, 0.56]
  ];
  const pedGeo = makeLatheProfile(pedProfile, 14);
  const pedMesh = markNamedPart(makeMesh('gondola_spinner_pedestal', pedGeo, matIron));
  pedMesh.position.set(0, L.floorTopY - 0.008, -0.04);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const spinnerPivot = markNamedPart(mountPivotAtLocal('spinner_pivot', animGroup, [0, L.floorTopY + 0.56, -0.04], {
    role: 'hand_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const wheelRimGeo = new THREE.TorusGeometry(0.18, 0.022, 8, 18);
  const wheelRim = makeMesh('gondola_spinner_rim', wheelRimGeo, matBrass);
  wheelRim.rotation.x = Math.PI * 0.5;
  spinnerPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const hubCapGeo = makeLatheProfile([[0, -0.025], [0.052, -0.025], [0.056, 0.015], [0.032, 0.04], [0, 0.042]], 12);
  const hubCap = makeMesh('gondola_spinner_hub', hubCapGeo, matBrass);
  spinnerPivot.add(hubCap);
  hubCapGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI) * 0.5 + 0.25;
    makeStrutBetween(
      `gondola_spinner_spoke_${si}`,
      [0, 0, 0],
      [Math.cos(ang) * 0.175, 0, Math.sin(ang) * 0.175],
      0.013,
      matIron,
      { embed: 0.012, radialSeg: 6, parent: spinnerPivot }
    );
  }

  // 4. Articulated Front Entry Gate (door_l_pivot on -X jamb, swings outward toward +Z with -Y rotation)
  const doorH = L.waistH + 0.04;
  const doorHingeX = -L.doorW * 0.5;
  const doorHingeZ = L.halfD - 0.012;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.floorTopY + 0.03, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const gatePanelW = L.doorW - 0.024;
  const gateLowerH = doorH * 0.54;
  const gatePanelGeo = makeRoundedBox(gatePanelW, gateLowerH, 0.044, 0.012, 2, 2.4);
  const gatePanel = markNamedPart(makeMesh('gondola_gate_panel', gatePanelGeo, matBody));
  gatePanel.position.set(gatePanelW * 0.5 + 0.012, gateLowerH * 0.5 + 0.015, 0);
  doorLOffset.add(gatePanel);
  gatePanelGeo.dispose();

  const gateTopBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gatePanelW + 0.016, 0.046, 0.056, 0.012, 1, 2.4));
  const gateTopBar = makeMesh('gondola_gate_top_bar', gateTopBarGeo, matTrim);
  gateTopBar.position.set(gatePanelW * 0.5 + 0.012, doorH - 0.01, 0);
  doorLOffset.add(gateTopBar);
  gateTopBarGeo.dispose();

  for (const [pi, px] of [0.05, gatePanelW * 0.5 + 0.012, gatePanelW - 0.025].entries()) {
    makeStrutBetween(
      `gondola_gate_picket_${pi}`,
      [px, gateLowerH + 0.01, 0],
      [px, doorH - 0.015, 0],
      0.014,
      matIron,
      { embed: 0.016, radialSeg: 6, parent: doorLOffset }
    );
  }

  // Twin barrel hinges + high-contrast brass latch affordance
  const hingeGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.085, 8);
  for (const [hi, hy] of [0.14, doorH - 0.14].entries()) {
    const hPin = makeMesh(`gondola_gate_hinge_${hi}`, hingeGeo, matIron);
    hPin.position.set(0.004, hy, 0.014);
    doorLOffset.add(hPin);
  }
  hingeGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042, 0.055], [0.042, 0.055], [0.036, -0.055], [-0.036, -0.055]],
    0.018, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('gondola_gate_latch', latchPlateGeo, matBrass));
  latchPlate.position.set(gatePanelW - 0.04, doorH - 0.14, 0.026);
  doorLOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const handleKnobGeo = new THREE.SphereGeometry(0.024, 8, 6);
  const handleKnob = makeMesh('gondola_gate_knob', handleKnobGeo, matBrass);
  handleKnob.position.set(gatePanelW - 0.04, doorH - 0.14, 0.050);
  doorLOffset.add(handleKnob);
  handleKnobGeo.dispose();

  // 5. Corner Stanchion Posts & Mid-Height Safety Grille Rails
  const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.55, L.rPost * 1.75, 0.065, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.postX;
      const pz = sz * L.postZ;
      makeStrutBetween(
        `gondola_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.waistTopY + 0.01, pz],
        [px * 0.96, L.roofBotY + 0.03, pz * 0.96],
        L.rPost,
        matIron,
        { embed: 0.035, radialSeg: 8, parent: animGroup }
      );
      const botCollar = makeMesh(`gondola_post_collar_b_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
      botCollar.position.set(px, L.waistTopY + L.railH + 0.02, pz);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`gondola_post_collar_t_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matRust);
      topCollar.position.set(px * 0.965, L.roofBotY - 0.02, pz * 0.965);
      animGroup.add(topCollar);
    }
  }
  collarGeo.dispose();

  // Mid-height side & rear window safety rails (one rear bar slightly askew for abandoned storytelling)
  const midRailY = L.waistTopY + L.cabinInnerH * 0.38;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `gondola_side_guard_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.postX * 0.985, midRailY, -L.postZ * 0.985],
      [sx * L.postX * 0.985, midRailY, L.postZ * 0.985],
      0.016,
      matIron,
      { embed: 0.025, radialSeg: 7, parent: animGroup }
    );
    makeStrutBetween(
      `gondola_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.postX * 0.985, L.waistTopY + 0.03, 0],
      [sx * L.postX * 0.985, midRailY, 0],
      0.013,
      matRust,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
  }
  makeStrutBetween(
    'gondola_rear_guard_skewed',
    [-L.postX * 0.985, midRailY - 0.04, -L.postZ * 0.985],
    [L.postX * 0.985, midRailY + 0.05, -L.postZ * 0.985],
    0.016,
    matRust,
    { embed: 0.025, radialSeg: 7, parent: animGroup }
  );

  // 6. Scalloped Vintage Carnival Canopy Roof (Stepped Non-Coplanar Tiers)
  const roofW = L.w + 0.16;
  const roofD = L.d + 0.16;
  const valanceGeo = makeRoundedBox(roofW, L.valanceH, roofD, 0.028, 2, 2.35, 0.96);
  const valanceMesh = markNamedPart(makeMesh('gondola_roof_valance', valanceGeo, matTrim));
  valanceMesh.position.set(0, L.roofBotY + L.valanceH * 0.5, 0);
  animGroup.add(valanceMesh);
  valanceGeo.dispose();

  const roofDomeGeo = makeRoundedBox(roofW - 0.08, L.roofDomeH, roofD - 0.08, 0.055, 2, 2.25, 0.78);
  const roofDome = markNamedPart(makeMesh('gondola_roof_dome', roofDomeGeo, matBody));
  roofDome.position.set(0, L.roofBotY + L.valanceH + L.roofDomeH * 0.5 - 0.012, 0);
  animGroup.add(roofDome);
  roofDomeGeo.dispose();

  const roofCapGeo = makeRoundedBox(roofW * 0.44, L.roofCapH, roofD * 0.44, 0.032, 2, 2.3, 0.72);
  const roofCap = markNamedPart(makeMesh('gondola_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.roofBotY + L.valanceH + L.roofDomeH + L.roofCapH * 0.5 - 0.018, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // Roof ridge ribs for rich top-down detail
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.032, roofD * 0.76, 0.008, 1, 2.6));
  for (const [ri, rx] of [-roofW * 0.24, roofW * 0.24].entries()) {
    const rib = makeMesh(`gondola_roof_rib_${ri}`, ribGeo, matRust);
    rib.position.set(rx, L.roofBotY + L.valanceH + L.roofDomeH - 0.015, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Carnival Marquee Bulbs along Front & Rear Eaves (6 working warm-glow + 2 burnt-out glass)
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 9, 7);
  const socketCupGeo = new THREE.CylinderGeometry(0.018, 0.024, 0.028, 8);
  const bulbXs = [-roofW * 0.34, -roofW * 0.115, roofW * 0.115, roofW * 0.34];
  for (const sz of [1, -1]) {
    for (const [bi, bx] of bulbXs.entries()) {
      const isDead = (sz === 1 && bi === 2) || (sz === -1 && bi === 1);
      const bz = sz * (roofD * 0.5 - 0.015);
      const cup = makeMesh(`gondola_bulb_cup_${sz > 0 ? 'f' : 'b'}_${bi}`, socketCupGeo, matBrass);
      cup.rotation.x = sz * Math.PI * 0.5;
      cup.position.set(bx, L.roofBotY + L.valanceH * 0.52, bz);
      animGroup.add(cup);

      const bulb = makeMesh(
        `gondola_bulb_${sz > 0 ? 'f' : 'b'}_${bi}`,
        bulbGeo,
        isDead ? matGlassDead : matBulb,
        false
      );
      bulb.position.set(bx, L.roofBotY + L.valanceH * 0.52, bz + sz * 0.028);
      animGroup.add(bulb);
    }
  }
  bulbGeo.dispose();
  socketCupGeo.dispose();

  // 7. Structure Knob 1: Broken Overhead Suspension Yoke & Sheared Axle Stub (Asymmetric Hero Silhouette)
  if (L.hasBrokenYoke) {
    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.roofTopY - 0.02, 0], {
      role: 'hanger_yoke',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-18, 18] }
    }));
    const yokeOffset = makeOffsetGroup(yokePivot, 'yoke_tilt_offset', { rot: [0.04, 0, -0.09] });

    const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.075, 0.24, 0.016, 1, 2.5));
    const yokeBase = makeMesh('gondola_yoke_base', yokeBaseGeo, matIron);
    yokeBase.position.set(0, 0.025, 0);
    yokeOffset.add(yokeBase);
    yokeBaseGeo.dispose();

    const yokeH = L.yokePeakY - L.roofTopY;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `gondola_yoke_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.13, 0.03, 0],
        [sx * 0.06, yokeH, 0],
        [0.034, 0.028],
        matIron,
        { embed: 0.025, radialSeg: 8, parent: yokeOffset }
      );
    }
    makeStrutBetween(
      'gondola_yoke_crossbar',
      [-0.10, yokeH * 0.52, 0],
      [0.10, yokeH * 0.52, 0],
      0.022,
      matRust,
      { embed: 0.02, radialSeg: 7, parent: yokeOffset }
    );

    const axleHubGeo = makeLatheProfile(
      [[0, -0.14], [0.056, -0.14], [0.066, -0.09], [0.066, 0.09], [0.056, 0.14], [0, 0.14]],
      12
    );
    const axleHub = markNamedPart(makeMesh('gondola_yoke_axle', axleHubGeo, matBrass));
    axleHub.rotation.z = Math.PI * 0.5;
    axleHub.position.set(0, yokeH, 0);
    yokeOffset.add(axleHub);
    axleHubGeo.dispose();

    // Sheared-off broken ferris wheel spoke fragment jutting asymmetrically from the axle
    const brokenSpokeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.020, 0.034, 0.34, 6)));
    const brokenSpoke = makeMesh('gondola_broken_spoke', brokenSpokeGeo, matRust);
    brokenSpoke.position.set(0.11, yokeH + 0.11, -0.04);
    brokenSpoke.rotation.set(-0.22, 0.18, -0.58);
    yokeOffset.add(brokenSpoke);
    brokenSpokeGeo.dispose();
  } else {
    const finialGeo = makeLatheProfile([[0, 0], [0.095, 0], [0.085, 0.035], [0.045, 0.09], [0.055, 0.13], [0, 0.18]], 12);
    const finial = makeMesh('gondola_roof_finial', finialGeo, matBrass);
    finial.position.set(0, L.roofTopY - 0.015, 0);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 8. Structure Knob 2: Overgrown Climbing Vines, Roof Moss & Ground Debris (Zero Floor-Lift)
  if (L.hasOvergrowth) {
    const vinePts = [
      [L.halfW + 0.02, L.floorTopY + 0.04, -L.halfD + 0.18],
      [L.halfW + 0.03, L.floorTopY + 0.38, -L.halfD + 0.06],
      [L.postX + 0.035, L.waistTopY + 0.16, -L.postZ + 0.02],
      [L.postX - 0.02, L.waistTopY + 0.58, -L.postZ - 0.03],
      [L.postX + 0.025, L.roofBotY - 0.06, -L.postZ + 0.04],
      [L.halfW * 0.58, L.roofBotY + L.valanceH + 0.05, -L.halfD * 0.72],
      [L.halfW * 0.18, L.roofBotY + L.valanceH + L.roofDomeH - 0.01, -L.halfD * 0.42]
    ];
    const vineGeo = makeTaperedTube(vinePts, [0.026, 0.022, 0.018, 0.016, 0.014, 0.012, 0.008], 20, 7);
    const vineMesh = markNamedPart(makeMesh('gondola_climbing_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafClusterGeo = makeSmoothBlob(0.085, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: 19
    });
    const leafSpots = [
      [L.halfW + 0.03, L.floorTopY + 0.24, -L.halfD + 0.14],
      [L.postX + 0.04, L.waistTopY + 0.24, -L.postZ + 0.01],
      [L.postX + 0.01, L.waistTopY + 0.76, -L.postZ - 0.03],
      [L.halfW * 0.74, L.roofBotY + L.valanceH + 0.04, -L.halfD * 0.84],
      [L.halfW * 0.34, L.roofBotY + L.valanceH + L.roofDomeH - 0.01, -L.halfD * 0.55]
    ];
    for (const [li, [lx, ly, lz]] of leafSpots.entries()) {
      const tuft = makeMesh(`gondola_moss_tuft_${li}`, leafClusterGeo, matMoss);
      tuft.position.set(lx, ly, lz);
      tuft.rotation.set((rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.4);
      animGroup.add(tuft);
    }
    leafClusterGeo.dispose();

    // Grounded fallen plank + rubble stone resting cleanly outside rear-left skid (y >= 0)
    const debrisPlankGeo = makeRoundedBox(0.54, 0.042, 0.14, 0.008, 1, 2.5);
    const debrisPlank = makeMesh('gondola_debris_plank', debrisPlankGeo, matWood);
    debrisPlank.position.set(-(L.halfW + 0.14), 0.021, -L.halfD * 0.38);
    debrisPlank.rotation.y = 0.42;
    animGroup.add(debrisPlank);
    debrisPlankGeo.dispose();

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11, {
      wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 31
    })));
    const rubble = makeMesh('gondola_debris_stone', rubbleGeo, matRust);
    rubble.position.set(L.halfW + 0.14, 0.068, -L.halfD * 0.62);
    rubble.rotation.y = 0.85;
    animGroup.add(rubble);
    rubbleGeo.dispose();
  }

  // 9. Crisp Weathered Carnival Decals (Front Number Plaque & Rear Fairground Emblem)
  const matNumberDecal = makeCanvasDecal('mat_gondola_number_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#EAE0C8';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#3E454F';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.strokeStyle = '#C99742';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, cw - 44, ch - 44);
    ctx2d.fillStyle = '#8C2D32';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAR', cw * 0.5, ch * 0.27, cw - 60);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 104px sans-serif';
    ctx2d.fillText('07', cw * 0.5, ch * 0.64, cw - 60);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08 });

  const numSize = Math.min(0.24, L.cheekW - 0.12);
  mountSurfaceDecal('gondola_front_number', frontCheekL, matNumberDecal, [numSize, numSize], {
    face: '+z',
    offsetUV: [0, 0.02],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_gondola_rear_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#332A24';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D09F4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, cw - 20, ch - 20);
    ctx2d.fillStyle = '#EFE4CC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STARLIGHT FAIR', cw * 0.5, ch * 0.42, cw - 52);
    ctx2d.fillStyle = '#D09F4B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EST. 1968 · OUT OF ORDER', cw * 0.5, ch * 0.74, cw - 52);
  }, { width: 512, height: 192, roughness: 0.54, metalness: 0.12 });

  mountSurfaceDecal('gondola_rear_emblem', rearWall, matRearDecal, [Math.min(0.72, L.w * 0.52), 0.27], {
    face: '-z',
    offsetUV: [0, 0.03],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.02, 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('seat_point', animGroup, [0, benchY + 0.03, -(L.halfD - L.wallThick - 0.16)], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([floorMesh, sideWallL, sideWallR, rearWall, frontCheekL, frontCheekR], {
    name: 'col_gondola_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([valanceMesh, roofDome, roofCap], {
    name: 'col_gondola_roof',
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