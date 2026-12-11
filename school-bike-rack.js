// Asset: school_bike_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Campus Bike Rack with Inverted-U Hoops, Wheel Chocks, Curved Shelter Canopy, Signpost & Air Pump

export const meta = {
  id: 'school_bike_rack',
  name: 'School Bike Rack',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'campus_fixture', 'bike_parking', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'bike_rack', 'bicycle', 'outdoor', 'fixture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach lane centered in front of the bike rack',
    snap_left: 'Left modular chaining anchor (+X edge of concrete plinth)',
    snap_right: 'Right modular chaining anchor (-X edge of concrete plinth)',
    slot_1: 'Bicycle parking bay 1 wheel-chock anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campus_navy',
      options: ['campus_navy', 'galvanized_steel', 'varsity_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasShelterCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSignAndPump: {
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
      label: 'Campus Navy Shelter Rack',
      values: { colorway: 'campus_navy', accentColor: '', slotCount: 5, hasShelterCanopy: true, hasSignAndPump: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open 3-Bay Rack',
      values: { colorway: 'galvanized_steel', accentColor: '', slotCount: 3, hasShelterCanopy: false, hasSignAndPump: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Varsity 7-Bay Shelter',
      values: { colorway: 'varsity_red', accentColor: '', slotCount: 7, hasShelterCanopy: true, hasSignAndPump: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Lit Bike Station',
      values: { colorway: 'campus_navy', accentColor: '#00E5FF', slotCount: 5, hasShelterCanopy: true, hasSignAndPump: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open 6-Bay With Pump & Sign',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', slotCount: 6, hasShelterCanopy: false, hasSignAndPump: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'school_campus_bench',
    'school_notice_board',
    'school_trash_recycling_bin',
    'school_classroom_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campus_navy', 'galvanized_steel', 'varsity_red'], 'campus_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slotCount = clampInt(options.slotCount, 3, 7, 5);
  const hasShelterCanopy = options.hasShelterCanopy !== undefined ? Boolean(options.hasShelterCanopy) : true;
  const hasSignAndPump = options.hasSignAndPump !== undefined ? Boolean(options.hasSignAndPump) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, hasShelterCanopy, hasSignAndPump, nightMode, scale: S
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
    campus_navy:      { paint: '#264B7F', steel: '#B8C4D0', concrete: '#8A919B', rubber: '#2E343D', trim: '#E8B23A', canopy: '#8FD3F4', glow: '#FFF0B8' },
    galvanized_steel: { paint: '#4B5665', steel: '#C2CDD8', concrete: '#9298A1', rubber: '#333942', trim: '#E59A2E', canopy: '#A6DDF5', glow: '#FF9E2C' },
    varsity_red:      { paint: '#B83644', steel: '#BAC5D1', concrete: '#898F98', rubber: '#2B3038', trim: '#F2C14E', canopy: '#9CD8F2', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.campus_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bayPitch = 0.44 * S;
  const rackSpan = (slotCount - 1) * bayPitch;
  const sideMargin = (hasSignAndPump ? 0.56 : 0.34) * S;
  const padW = rackSpan + sideMargin * 2;
  const padD = 1.48 * S;
  const padH = 0.085 * S;
  const hoopH = 0.78 * S;
  const hoopD = 0.74 * S;
  const rTube = 0.024 * S;
  const rPost = 0.042 * S;
  const rRib = 0.022 * S;
  const rBollard = 0.046 * S;
  const railH = 0.032 * S;
  const railW = 0.072 * S;
  const canopyRearZ = -padD * 0.5 + 0.14 * S;
  const canopyFrontZ = padD * 0.5 - 0.06 * S;
  const canopyRearY = padH + 1.88 * S;
  const canopyFrontY = padH + 2.08 * S;
  const canopyArchH = 0.16 * S;
  const roofThick = 0.024 * S;
  const canopyW = padW + 0.12 * S;

  const L = strictLayout({
    S, slotCount, bayPitch, rackSpan, sideMargin,
    padW, padD, padH, hoopH, hoopD,
    rTube, rPost, rRib, rBollard, railH, railW,
    canopyRearZ, canopyFrontZ, canopyRearY, canopyFrontY, canopyArchH, roofThick, canopyW,
    hoopZCenter: 0.04 * S
  });

  const sm = roleProfile.smoothness || 2.4;
  const matConcrete = makeMat('mat_rack_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_rack_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_rack_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.36, metalness: 0.12
  });
  const matCanopy = makeMat('mat_rack_canopy', 'glass_clear', {
    color: pal.canopy, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campus_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_paint) matByName.mat_rack_paint.color.set(p.paint);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_concrete) matByName.mat_rack_concrete.color.set(p.concrete);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_canopy) matByName.mat_rack_canopy.color.set(p.canopy);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.022 * S, 2, sm);
  const padMesh = markNamedPart(makeMesh('rack_concrete_pad', padGeo, matConcrete));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const frontCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.14 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.5));
  const frontCurb = markNamedPart(makeMesh('rack_safety_curb_front', frontCurbGeo, matTrim));
  frontCurb.position.set(0, L.padH + 0.004 * S, L.padD * 0.5 - 0.075 * S);
  const rearCurb = makeMesh('rack_safety_curb_rear', frontCurbGeo, matRubber);
  rearCurb.position.set(0, L.padH + 0.004 * S, -L.padD * 0.5 + 0.062 * S);
  animGroup.add(frontCurb, rearCurb);
  frontCurbGeo.dispose();

  const railLen = L.rackSpan + 0.28 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railW, 0.008 * S, 2, 2.5));
  const frontRailZ = L.hoopZCenter + L.hoopD * 0.5;
  const rearRailZ = L.hoopZCenter - L.hoopD * 0.5;
  const frontRail = markNamedPart(makeMesh('rack_base_rail_front', railGeo, matSteel));
  frontRail.position.set(0, L.padH + L.railH * 0.5 - 0.006 * S, frontRailZ);
  const rearRail = markNamedPart(makeMesh('rack_base_rail_rear', railGeo, matSteel));
  rearRail.position.set(0, L.padH + L.railH * 0.5 - 0.006 * S, rearRailZ);
  animGroup.add(frontRail, rearRail);
  railGeo.dispose();

  const crossBarGeo = makeTaperedTube(
    [[-railLen * 0.48, 0, 0], [railLen * 0.48, 0, 0]],
    0.015 * S, lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }
  );
  const crossBar = markNamedPart(makeMesh('rack_rear_tie_bar', crossBarGeo, matSteel));
  crossBar.position.set(0, L.padH + L.hoopH * 0.34, rearRailZ);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const hoopPts = [];
  const halfD = L.hoopD * 0.5;
  const archR = halfD;
  const straightH = Math.max(0.18 * S, L.hoopH - archR);
  const baseY = L.padH + L.railH - 0.012 * S;
  hoopPts.push([0, baseY, -halfD]);
  hoopPts.push([0, baseY + straightH * 0.55, -halfD]);
  const arcSteps = 9;
  for (let a = 0; a <= arcSteps; a++) {
    const theta = Math.PI - (a / arcSteps) * Math.PI;
    hoopPts.push([0, baseY + straightH + Math.sin(theta) * archR, Math.cos(theta) * archR]);
  }
  hoopPts.push([0, baseY + straightH * 0.55, halfD]);
  hoopPts.push([0, baseY, halfD]);

  const hoopGeo = makeTaperedTube(hoopPts, L.rTube, lodSeg(18, 12), lodSeg(8, 6), { capEnds: true });
  const bumperPts = [];
  for (let a = 2; a <= arcSteps - 2; a++) {
    const theta = Math.PI - (a / arcSteps) * Math.PI;
    bumperPts.push([0, baseY + straightH + Math.sin(theta) * archR, Math.cos(theta) * archR]);
  }
  const bumperGeo = makeTaperedTube(bumperPts, L.rTube * 1.24, lodSeg(10, 8), lodSeg(8, 6), { capEnds: true });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.096 * S, 0.005 * S, 1, 2.6));
  const chockSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.24 * S, 0.007 * S, 1, 2.5));
  const chockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.26 * S, 0.006 * S, 1, 2.5));

  const rackStartX = -L.rackSpan * 0.5;
  for (let i = 0; i < L.slotCount; i++) {
    const bx = rackStartX + i * L.bayPitch;
    const idx = i + 1;
    const hoop = markNamedPart(makeMesh(`rack_hoop_${idx}`, hoopGeo, matPaint));
    hoop.position.set(bx, 0, L.hoopZCenter);
    const bumper = makeMesh(`rack_hoop_bumper_${idx}`, bumperGeo, matRubber);
    bumper.position.set(bx, 0, L.hoopZCenter);
    const flF = makeMesh(`rack_flange_f_${idx}`, flangeGeo, matSteel);
    flF.position.set(bx, L.padH + L.railH + 0.002 * S, frontRailZ);
    const flB = makeMesh(`rack_flange_b_${idx}`, flangeGeo, matSteel);
    flB.position.set(bx, L.padH + L.railH + 0.002 * S, rearRailZ);
    animGroup.add(hoop, bumper, flF, flB);

    const chockZ = L.hoopZCenter + 0.16 * S;
    const cBase = makeMesh(`rack_chock_base_${idx}`, chockBaseGeo, matSteel);
    cBase.position.set(bx, L.padH + 0.006 * S, chockZ);
    const cL = makeMesh(`rack_chock_l_${idx}`, chockSideGeo, matRubber);
    cL.position.set(bx + 0.044 * S, L.padH + 0.052 * S, chockZ);
    cL.rotation.z = -0.14;
    const cR = makeMesh(`rack_chock_r_${idx}`, chockSideGeo, matRubber);
    cR.position.set(bx - 0.044 * S, L.padH + 0.052 * S, chockZ);
    cR.rotation.z = 0.14;
    animGroup.add(cBase, cL, cR);

    addSocket(`slot_${idx}`, animGroup, [bx, L.padH + 0.018 * S, L.hoopZCenter + 0.06 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  hoopGeo.dispose(); bumperGeo.dispose(); flangeGeo.dispose(); chockSideGeo.dispose(); chockBaseGeo.dispose();

  const lockPts = [
    [0, 0, 0], [0.055 * S, 0.03 * S, 0.015 * S], [0.065 * S, 0.14 * S, 0.018 * S],
    [0.0, 0.19 * S, 0.012 * S], [-0.065 * S, 0.14 * S, -0.012 * S], [-0.055 * S, 0.03 * S, -0.015 * S], [0, 0, 0]
  ];
  const lockShackleGeo = makeTaperedTube(lockPts, 0.0095 * S, lodSeg(14, 10), 7, { closed: true });
  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.032 * S, 0.034 * S, 0.009 * S, 2, 2.5));
  const lockX = rackStartX + L.bayPitch;
  const lockShackle = makeMesh('rack_spare_lock_shackle', lockShackleGeo, matSteel);
  lockShackle.position.set(lockX + 0.025 * S, baseY + straightH + archR - 0.15 * S, L.hoopZCenter + 0.04 * S);
  lockShackle.rotation.set(0.12, 0.55, -0.22);
  const lockBody = makeMesh('rack_spare_lock_body', lockBodyGeo, matTrim);
  lockBody.position.set(lockX + 0.032 * S, baseY + straightH + archR - 0.16 * S, L.hoopZCenter + 0.04 * S);
  lockBody.rotation.set(0.12, 0.55, -0.22);
  animGroup.add(lockShackle, lockBody);
  lockShackleGeo.dispose(); lockBodyGeo.dispose();

  const bollardH = 0.52 * S;
  const bollardGeo = makeLatheProfile([
    [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.026 * S],
    [L.rBollard, 0.038 * S], [L.rBollard, bollardH - 0.035 * S],
    [L.rBollard * 0.84, bollardH - 0.008 * S], [0, bollardH]
  ], lodSeg(12, 8));
  const bandGeo = makeLatheProfile([
    [L.rBollard * 1.03, bollardH - 0.12 * S],
    [L.rBollard * 1.05, bollardH - 0.06 * S]
  ], lodSeg(12, 8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * (L.padW * 0.5 - 0.15 * S);
    const bz = L.padD * 0.5 - 0.24 * S;
    const bol = markNamedPart(makeMesh(`rack_end_bollard_${tag}`, bollardGeo, matPaint));
    bol.position.set(bx, L.padH - 0.008 * S, bz);
    const bBand = makeMesh(`rack_bollard_band_${tag}`, bandGeo, matTrim);
    bBand.position.set(bx, L.padH - 0.008 * S, bz);
    animGroup.add(bol, bBand);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rack_pad_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sgn * (railLen * 0.5 - 0.06 * S), L.padH + L.railH + 0.002 * S, sz > 0 ? frontRailZ : rearRailZ);
      animGroup.add(bolt);
    }
  }
  bollardGeo.dispose(); bandGeo.dispose(); boltGeo.dispose();

  const canopyColliders = [];
  if (hasShelterCanopy) {
    const evalRoofY = (t) => L.canopyRearY + (L.canopyFrontY - L.canopyRearY) * t + Math.sin(t * Math.PI) * L.canopyArchH;
    const evalRoofZ = (t) => L.canopyRearZ + (L.canopyFrontZ - L.canopyRearZ) * t;

    const postXs = L.slotCount >= 6
      ? [-L.padW * 0.5 + 0.20 * S, 0, L.padW * 0.5 - 0.20 * S]
      : [-L.padW * 0.5 + 0.20 * S, L.padW * 0.5 - 0.20 * S];

    const postH = L.canopyRearY - L.padH + 0.02 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.012 * S, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 3.4, 0.036 * S, L.rPost * 3.4, 0.009 * S, 2, 2.5));

    const ribPts = [];
    const ribSteps = 10;
    for (let s = 0; s <= ribSteps; s++) {
      const t = s / ribSteps;
      ribPts.push([0, evalRoofY(t) - L.roofThick * 0.5 - L.rRib * 0.72, evalRoofZ(t)]);
    }
    const ribGeo = makeTaperedTube(ribPts, L.rRib, lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });

    for (const [pIdx, px] of postXs.entries()) {
      const pTag = pIdx + 1;
      const post = markNamedPart(makeMesh(`rack_canopy_post_${pTag}`, postGeo, matPaint));
      post.position.set(px, L.padH + postH * 0.5 - 0.010 * S, L.canopyRearZ);
      const shoe = makeMesh(`rack_post_shoe_${pTag}`, shoeGeo, matSteel);
      shoe.position.set(px, L.padH + 0.012 * S, L.canopyRearZ);
      const rib = markNamedPart(makeMesh(`rack_roof_rib_${pTag}`, ribGeo, matSteel));
      rib.position.set(px, 0, 0);
      animGroup.add(post, shoe, rib);
      canopyColliders.push(post);

      const braceTopT = 0.32;
      makeStrutBetween(
        `rack_canopy_brace_${pTag}`,
        [px, L.padH + postH * 0.74, L.canopyRearZ],
        [px, evalRoofY(braceTopT) - L.roofThick * 0.5 - L.rRib * 0.5, evalRoofZ(braceTopT)],
        0.016 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
      );
    }
    postGeo.dispose(); shoeGeo.dispose(); ribGeo.dispose();

    const roofPts2D = [];
    const archPts = 12;
    for (let s = 0; s <= archPts; s++) {
      const t = s / archPts;
      roofPts2D.push([evalRoofZ(t), evalRoofY(t) + L.roofThick * 0.5]);
    }
    for (let s = archPts; s >= 0; s--) {
      const t = s / archPts;
      roofPts2D.push([evalRoofZ(t), evalRoofY(t) - L.roofThick * 0.5]);
    }
    const roofGeo = makeBeveledExtrude(roofPts2D, L.canopyW, 0.006 * S, { axis: 'x', bevelSegments: 1 });
    const roofMesh = markNamedPart(makeMesh('rack_canopy_roof', roofGeo, matCanopy, false));
    animGroup.add(roofMesh);
    canopyColliders.push(roofMesh);
    roofGeo.dispose();

    const purlinGeo = makeTaperedTube(
      [[-L.canopyW * 0.47, 0, 0], [L.canopyW * 0.47, 0, 0]],
      0.018 * S, lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }
    );
    for (const [tag, tVal] of [['rear', 0.07], ['mid', 0.48], ['front', 0.90]]) {
      const pur = makeMesh(`rack_roof_purlin_${tag}`, purlinGeo, matPaint);
      pur.position.set(0, evalRoofY(tVal) - L.roofThick * 0.5 - L.rRib * 1.45, evalRoofZ(tVal));
      animGroup.add(pur);
    }
    purlinGeo.dispose();

    const wbW = postXs[postXs.length - 1] - postXs[0] - L.rPost * 2.2;
    const wbH = 1.08 * S;
    const wbY = L.padH + 0.92 * S;
    const wbFrameGeo = makeRecessedPanel(wbW, wbH, 0.044 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
    const wbFrame = markNamedPart(makeMesh('rack_rear_windbreak_frame', wbFrameGeo, matPaint));
    wbFrame.position.set(0, wbY, L.canopyRearZ);
    const wbGlassGeo = makeRoundedBox(wbW - 0.095 * S, wbH - 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const wbGlass = makeMesh('rack_rear_windbreak_glass', wbGlassGeo, matCanopy, false);
    wbGlass.position.set(0, wbY, L.canopyRearZ + 0.002 * S);
    const wbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(wbW + 0.04 * S, 0.036 * S, 0.056 * S, 0.008 * S, 1, 2.5));
    const wbRail = makeMesh('rack_rear_guard_rail', wbRailGeo, matSteel);
    wbRail.position.set(0, L.padH + 0.34 * S, L.canopyRearZ);
    animGroup.add(wbFrame, wbGlass, wbRail);
    wbFrameGeo.dispose(); wbGlassGeo.dispose(); wbRailGeo.dispose();

    const ledT = 0.86;
    const ledY = evalRoofY(ledT) - L.roofThick * 0.5 - L.rRib * 2.35;
    const ledZ = evalRoofZ(ledT);
    const ledLen = L.rackSpan + 0.16 * S;
    const ledHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledLen, 0.034 * S, 0.062 * S, 0.008 * S, 1, 2.5));
    const ledHouse = markNamedPart(makeMesh('rack_led_housing', ledHouseGeo, matRubber));
    ledHouse.position.set(0, ledY, ledZ);
    const ledStripGeo = makeRoundedBox(ledLen - 0.06 * S, 0.016 * S, 0.038 * S, 0.005 * S, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('rack_led_strip', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, ledY - 0.018 * S, ledZ);
    animGroup.add(ledHouse, ledStrip);
    ledHouseGeo.dispose(); ledStripGeo.dispose();
  }

  if (hasSignAndPump) {
    const signX = L.padW * 0.5 - 0.24 * S;
    const signZ = L.hoopZCenter - 0.06 * S;
    const signPostH = 1.44 * S;
    const signPostGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.058 * S, 0.024 * S],
      [0.028 * S, 0.038 * S], [0.028 * S, signPostH], [0, signPostH]
    ], lodSeg(10, 8));
    const signPost = markNamedPart(makeMesh('rack_sign_post', signPostGeo, matSteel));
    signPost.position.set(signX, L.padH - 0.008 * S, signZ);

    const signBoardW = 0.40 * S;
    const signBoardH = 0.48 * S;
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signBoardW, signBoardH, 0.038 * S, 0.014 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('rack_sign_board', signBoardGeo, matPaint));
    signBoard.position.set(signX, L.padH + signPostH - 0.04 * S, signZ);

    const signCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.058 * S, 0.008 * S, 1, 2.5));
    const signCap = makeMesh('rack_sign_solar_cap', signCapGeo, matRubber);
    signCap.position.set(signX, L.padH + signPostH + signBoardH * 0.5 - 0.028 * S, signZ);
    const signBeaconGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.044 * S, 0.006 * S, 1, 2.4);
    const signBeacon = makeMesh('rack_sign_beacon', signBeaconGeo, matGlow, false);
    signBeacon.position.set(signX, L.padH + signPostH + signBoardH * 0.5 - 0.042 * S, signZ + 0.012 * S);
    animGroup.add(signPost, signBoard, signCap, signBeacon);
    signPostGeo.dispose(); signBoardGeo.dispose(); signCapGeo.dispose(); signBeaconGeo.dispose();

    const matSignFront = makeCanvasDecal('mat_rack_sign_front', (ctx, w, h) => {
      ctx.fillStyle = '#1D3557';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#F4F7FA';
      ctx.lineWidth = 14;
      ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.fillStyle = '#E8B23A';
      ctx.fillRect(28, 28, w - 56, 78);
      ctx.fillStyle = '#162438';
      ctx.font = 'bold 42px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('BIKE PARKING', w * 0.5, 68, w - 80);

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(w * 0.32, h * 0.58, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w * 0.68, h * 0.58, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.32, h * 0.58);
      ctx.lineTo(w * 0.46, h * 0.42);
      ctx.lineTo(w * 0.62, h * 0.42);
      ctx.lineTo(w * 0.50, h * 0.58);
      ctx.closePath();
      ctx.moveTo(w * 0.68, h * 0.58);
      ctx.lineTo(w * 0.58, h * 0.36);
      ctx.lineTo(w * 0.66, h * 0.35);
      ctx.stroke();

      ctx.fillStyle = '#D9E6F2';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText('CAMPUS ZONE A', w * 0.5, h * 0.84, w - 80);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08 });

    mountSurfaceDecal('rack_sign_decal_front', signBoard, matSignFront, [signBoardW * 0.86, signBoardH * 0.86], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matSignBack = makeCanvasDecal('mat_rack_sign_back', (ctx, w, h) => {
      ctx.fillStyle = '#4B5563';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#9CA3AF';
      ctx.lineWidth = 8;
      ctx.strokeRect(14, 14, w - 28, h - 28);
      ctx.fillStyle = '#E5E7EB';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('FACILITIES', w * 0.5, h * 0.38, w - 48);
      ctx.fillText('RACK #04', w * 0.5, h * 0.64, w - 48);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

    mountSurfaceDecal('rack_sign_decal_back', signBoard, matSignBack, [signBoardW * 0.70, signBoardH * 0.52], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pumpX = -L.padW * 0.5 + 0.25 * S;
    const pumpZ = L.hoopZCenter + 0.04 * S;
    const pumpH = 0.88 * S;
    const rPump = 0.056 * S;
    const pumpBodyGeo = makeLatheProfile([
      [0, 0], [rPump * 1.65, 0], [rPump * 1.65, 0.028 * S],
      [rPump * 1.15, 0.055 * S], [rPump, 0.14 * S],
      [rPump * 0.94, pumpH - 0.06 * S], [rPump * 1.08, pumpH - 0.02 * S], [0, pumpH]
    ], lodSeg(12, 8));
    const pumpBody = markNamedPart(makeMesh('rack_pump_station', pumpBodyGeo, matTrim));
    pumpBody.position.set(pumpX, L.padH - 0.008 * S, pumpZ);

    const handleStemGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.12 * S], [0, 0.12 * S]], 8);
    const handleStem = makeMesh('rack_pump_stem', handleStemGeo, matSteel);
    handleStem.position.set(pumpX, L.padH + pumpH - 0.018 * S, pumpZ);
    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.042 * S, 0.014 * S, 2, 2.5));
    const handleBar = makeMesh('rack_pump_handle', handleBarGeo, matRubber);
    handleBar.position.set(pumpX, L.padH + pumpH + 0.105 * S, pumpZ);

    const rGauge = 0.052 * S;
    const gaugeBezelGeo = makeLatheProfile([
      [0, 0], [rGauge, 0], [rGauge, 0.032 * S], [rGauge * 0.88, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(14, 10));
    const gaugeBezel = markNamedPart(makeMesh('rack_pump_gauge', gaugeBezelGeo, matSteel));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(pumpX, L.padH + pumpH * 0.72, pumpZ + rPump * 0.82);

    const matGaugeFace = makeCanvasDecal('mat_rack_pump_gauge', (ctx, w, h) => {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.35);
      ctx.stroke();
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.5);
      ctx.lineTo(w * 0.72, h * 0.32);
      ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PSI', w * 0.5, h * 0.74, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });

    mountSurfaceDecal('rack_pump_gauge_face', gaugeBezel, matGaugeFace, [rGauge * 1.62, rGauge * 1.62], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const hosePts = [
      [pumpX - rPump * 0.85, L.padH + pumpH * 0.18, pumpZ],
      [pumpX - rPump * 1.85, L.padH + pumpH * 0.10, pumpZ + 0.06 * S],
      [pumpX - rPump * 2.05, L.padH + pumpH * 0.38, pumpZ + 0.08 * S],
      [pumpX - rPump * 1.35, L.padH + pumpH * 0.62, pumpZ + 0.03 * S],
      [pumpX - rPump * 0.85, L.padH + pumpH * 0.66, pumpZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.011 * S, lodSeg(14, 10), 7, { capEnds: true });
    const hoseMesh = makeMesh('rack_pump_hose', hoseGeo, matRubber);
    const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.032 * S, 0.007 * S, 1, 2.4));
    const nozzle = makeMesh('rack_pump_nozzle', nozzleGeo, matSteel);
    nozzle.position.set(pumpX - rPump * 1.02, L.padH + pumpH * 0.66, pumpZ);
    animGroup.add(pumpBody, handleStem, handleBar, gaugeBezel, hoseMesh, nozzle);
    pumpBodyGeo.dispose(); handleStemGeo.dispose(); handleBarGeo.dispose();
    gaugeBezelGeo.dispose(); hoseGeo.dispose(); nozzleGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.padD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_left', animGroup, [L.padW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.padW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([padMesh, frontRail, rearRail], {
    name: 'col_rack_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasShelterCanopy && canopyColliders.length > 0) {
    addAutoCollider(canopyColliders, {
      name: 'col_rack_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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