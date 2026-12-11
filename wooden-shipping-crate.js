// Asset: wooden_shipping_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_shipping_crate',
  name: 'Wooden Shipping Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['crate', 'shipping', 'wooden', 'cargo', 'warehouse', 'prop', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate interior for loot drops or supply pickups',
    top_stack: 'Top center of lid for stacking secondary crates, lanterns, or small props',
    slot_1: 'Interior left cargo bay slot for small pickups',
    slot_2: 'Interior right cargo bay slot for small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_freight',
      options: ['pine_freight', 'aged_harbor', 'tactical_cargo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.3,
      step: 0.05
    },
    hasInteriorCargo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Pine Freight Crate',
      values: { colorway: 'pine_freight', accentColor: '', crateWidth: 1.0, hasInteriorCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Harbor Box',
      values: { colorway: 'aged_harbor', accentColor: '', crateWidth: 0.75, hasInteriorCargo: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Tactical Supply Crate',
      values: { colorway: 'tactical_cargo', accentColor: '', crateWidth: 1.3, hasInteriorCargo: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Cargo',
      values: { colorway: 'tactical_cargo', accentColor: '#FF9E2C', crateWidth: 1.05, hasInteriorCargo: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Crate',
      values: { colorway: 'aged_harbor', accentColor: '#00E5FF', crateWidth: 1.15, hasInteriorCargo: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cargo_pallet',
    'industrial_oil_drum',
    'crowbar_pry_tool',
    'canvas_supply_sack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, packObjectsInBounds,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_freight', 'aged_harbor', 'tactical_cargo'], 'pine_freight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.3, 1.0);
  const hasInteriorCargo = options.hasInteriorCargo !== undefined ? Boolean(options.hasInteriorCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasInteriorCargo, openAmount, nightMode, scale: scaleVal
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
    pine_freight:   { wood: '#B4834E', trim: '#8B5E34', steel: '#3D444E', brass: '#D4A24C', rope: '#C9AD7E', cargo: '#3B7EA1', beacon: '#FF9E2C', stencilBg: '#9F7040', stencilInk: '#2B1F14' },
    aged_harbor:    { wood: '#876B52', trim: '#5E4938', steel: '#4A515B', brass: '#B9924A', rope: '#A99677', cargo: '#C94A3B', beacon: '#00E5FF', stencilBg: '#775D47', stencilInk: '#1F1B18' },
    tactical_cargo: { wood: '#6B7254', trim: '#4A503B', steel: '#323840', brass: '#C8A24A', rope: '#9C8D70', cargo: '#D9822B', beacon: '#3FB950', stencilBg: '#5A6147', stencilInk: '#F4D35E' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_freight;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const S = scaleVal;
  const bodyW = crateWidth * S;
  const bodyD = 0.84 * S;
  const skidH = 0.078 * S;
  const skidW = 0.105 * S;
  const bodyH = 0.72 * S;
  const wallThick = 0.058 * S;
  const cavityDepth = bodyH - 0.068 * S;
  const cavityFloorY = skidH + bodyH - cavityDepth;
  const battenW = 0.088 * S;
  const battenD = 0.032 * S;
  const battenProtrude = 0.022 * S;
  const braceThick = 0.022 * S;
  const braceProtrude = 0.013 * S;
  const lidThick = 0.064 * S;
  const lidBattenH = 0.028 * S;
  const lidHingeY = skidH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rRivet = 0.011 * S;
  const rHinge = 0.018 * S;
  const rRope = 0.015 * S;
  const rCanister = 0.095 * S;

  const L = strictLayout({
    S, bodyW, bodyD, skidH, skidW, bodyH, wallThick, cavityDepth, cavityFloorY,
    battenW, battenD, battenProtrude, braceThick, braceProtrude,
    lidThick, lidBattenH, lidHingeY, lidHingeZ,
    rRivet, rHinge, rRope, rCanister, smooth
  });

  const matWoodMain = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_crate_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matCargo = makeMat('mat_crate_cargo', 'primary_surface', {
    color: pal.cargo, roughness: 0.44, metalness: 0.10
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.16,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_freight;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_steel) matByName.mat_crate_steel.color.set(p.steel);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crate_cargo) matByName.mat_crate_cargo.color.set(p.cargo);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.35);
    }
  });

  // --- Primary: Forklift Pallet Skids & Hollow Crate Body ---
  const skidGeo = makeRoundedBox(L.skidW, L.skidH + 0.012 * S, L.bodyD + 0.02 * S, 0.012 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodTrim));
    skid.position.set(sx * (L.bodyW * 0.5 - L.skidW * 0.5 - 0.03 * S), (L.skidH + 0.012 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const innerSpanX = Math.max(0.18 * S, L.bodyW - L.skidW * 2 - 0.072 * S);
  const crossSkidGeo = makeRoundedBox(innerSpanX, L.skidH * 0.62, 0.092 * S, 0.010 * S, 2, L.smooth);
  for (const sz of [-1, 1]) {
    const crossSkid = makeMesh(`crate_skid_cross_${sz > 0 ? 'f' : 'b'}`, crossSkidGeo, matWoodTrim);
    crossSkid.position.set(0, L.skidH - L.skidH * 0.31 + 0.006 * S, sz * (L.bodyD * 0.5 - 0.08 * S));
    animGroup.add(crossSkid);
  }
  crossSkidGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('crate_body', bodyGeo, matWoodMain));
  bodyMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // --- Secondary: Perimeter Framing Battens & Diagonal Cross-Braces ---
  const hRailFBGeo = makeRoundedBox(L.bodyW + L.battenProtrude * 1.4, L.battenW, L.battenD, 0.009 * S, 2, L.smooth);
  const vStileFBGeo = makeRoundedBox(L.battenW, L.bodyH - L.battenW * 2 + 0.016 * S, L.battenD - 0.004 * S, 0.008 * S, 2, L.smooth);
  const hRailLRGeo = makeRoundedBox(L.battenD, L.battenW, L.bodyD - L.battenD * 1.2, 0.009 * S, 2, L.smooth);
  const vStileLRGeo = makeRoundedBox(L.battenD - 0.004 * S, L.bodyH - L.battenW * 2 + 0.016 * S, L.battenW, 0.008 * S, 2, L.smooth);

  const railBotY = L.skidH + L.battenW * 0.5;
  const railTopY = L.skidH + L.bodyH - L.battenW * 0.5;
  const midY = L.skidH + L.bodyH * 0.5;

  for (const sz of [-1, 1]) {
    const zFace = sz * (L.bodyD * 0.5 + L.battenProtrude - L.battenD * 0.5);
    const tagZ = sz > 0 ? 'f' : 'b';
    const rBot = makeMesh(`crate_rail_${tagZ}_bot`, hRailFBGeo, matWoodTrim);
    rBot.position.set(0, railBotY, zFace);
    animGroup.add(rBot);
    const rTop = makeMesh(`crate_rail_${tagZ}_top`, hRailFBGeo, matWoodTrim);
    rTop.position.set(0, railTopY, zFace);
    animGroup.add(rTop);
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`crate_stile_${tagZ}_${sx > 0 ? 'l' : 'r'}`, vStileFBGeo, matWoodTrim);
      stile.position.set(sx * (L.bodyW * 0.5 - L.battenW * 0.5 + 0.006 * S), midY, zFace - sz * 0.002 * S);
      animGroup.add(stile);
    }
  }

  for (const sx of [-1, 1]) {
    const xFace = sx * (L.bodyW * 0.5 + L.battenProtrude - L.battenD * 0.5);
    const tagX = sx > 0 ? 'l' : 'r';
    const rBot = makeMesh(`crate_rail_${tagX}_bot`, hRailLRGeo, matWoodTrim);
    rBot.position.set(xFace, railBotY, 0);
    animGroup.add(rBot);
    const rTop = makeMesh(`crate_rail_${tagX}_top`, hRailLRGeo, matWoodTrim);
    rTop.position.set(xFace, railTopY, 0);
    animGroup.add(rTop);
    for (const sz of [-1, 1]) {
      const stile = makeMesh(`crate_stile_${tagX}_${sz > 0 ? 'f' : 'b'}`, vStileLRGeo, matWoodTrim);
      stile.position.set(xFace - sx * 0.002 * S, midY, sz * (L.bodyD * 0.5 - L.battenW * 0.5 - 0.012 * S));
      animGroup.add(stile);
    }
  }
  hRailFBGeo.dispose(); vStileFBGeo.dispose(); hRailLRGeo.dispose(); vStileLRGeo.dispose();

  // Diagonal timber braces on back (-Z) and left/right (+X/-X) bays (inset depth vs perimeter battens)
  const bayW = Math.max(0.24 * S, L.bodyW - L.battenW * 2 - 0.016 * S);
  const bayD = Math.max(0.24 * S, L.bodyD - L.battenW * 2 - 0.04 * S);
  const bayH = Math.max(0.24 * S, L.bodyH - L.battenW * 2 - 0.012 * S);

  const diagBackLen = Math.hypot(bayW, bayH) - 0.04 * S;
  const diagBackGeo = makeRoundedBox(diagBackLen, 0.068 * S, L.braceThick, 0.007 * S, 2, L.smooth);
  const diagBack = makeMesh('crate_brace_back', diagBackGeo, matWoodTrim);
  diagBack.position.set(0, midY, -(L.bodyD * 0.5 + L.braceProtrude - L.braceThick * 0.5));
  diagBack.rotation.z = Math.atan2(bayH, bayW);
  animGroup.add(diagBack);
  diagBackGeo.dispose();

  const diagSideLen = Math.hypot(bayD, bayH) - 0.04 * S;
  const diagSideGeo = makeRoundedBox(L.braceThick, 0.068 * S, diagSideLen, 0.007 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    const diagSide = makeMesh(`crate_brace_${sx > 0 ? 'l' : 'r'}`, diagSideGeo, matWoodTrim);
    diagSide.position.set(sx * (L.bodyW * 0.5 + L.braceProtrude - L.braceThick * 0.5), midY, 0);
    diagSide.rotation.x = sx * Math.atan2(bayH, bayD);
    animGroup.add(diagSide);
  }
  diagSideGeo.dispose();

  // Front unobstructed timber stencil plaque & subtle plank seam cleats
  const plaqueW = Math.min(bayW * 0.86, 0.64 * S);
  const plaqueH = Math.min(bayH * 0.64, 0.32 * S);
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.007 * S, 2, L.smooth);
  const plaqueMesh = markNamedPart(makeMesh('crate_front_plaque', plaqueGeo, matWoodMain));
  plaqueMesh.position.set(0, midY - 0.015 * S, L.bodyD * 0.5 + 0.008 * S);
  plaqueMesh.rotation.z = (rand() - 0.5) * 0.025;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  // --- Tertiary: Forged Steel Corner Brackets, Chunky Brass Rivets, Side Rope Handles ---
  const cornerHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.098 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      for (const [tierTag, yPos] of [['bot', railBotY], ['top', railTopY]]) {
        const bracket = makeMesh(`crate_corner_${tierTag}_${tag}`, cornerHGeo, matSteel);
        bracket.position.set(
          sx * (L.bodyW * 0.5 + L.battenProtrude - 0.024 * S),
          yPos,
          sz * (L.bodyD * 0.5 + L.battenProtrude - 0.024 * S)
        );
        animGroup.add(bracket);

        const rZ = makeMesh(`crate_rivet_${tierTag}_${tag}_z`, rivetGeo, matBrass);
        rZ.position.set(
          sx * (L.bodyW * 0.5 + L.battenProtrude - 0.026 * S),
          yPos,
          sz * (L.bodyD * 0.5 + L.battenProtrude + 0.011 * S)
        );
        animGroup.add(rZ);

        const rX = makeMesh(`crate_rivet_${tierTag}_${tag}_x`, rivetGeo, matBrass);
        rX.position.set(
          sx * (L.bodyW * 0.5 + L.battenProtrude + 0.011 * S),
          yPos,
          sz * (L.bodyD * 0.5 + L.battenProtrude - 0.026 * S)
        );
        animGroup.add(rX);
      }
    }
  }
  cornerHGeo.dispose();

  // Side rope carry handles anchored with iron eye plates
  const eyePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.058 * S, 0.058 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.bodyW * 0.5 + 0.004 * S);
    const hY = midY + 0.075 * S;
    for (const sz of [-1, 1]) {
      const plate = makeMesh(`crate_rope_plate_${tag}_${sz > 0 ? 'f' : 'b'}`, eyePlateGeo, matSteel);
      plate.position.set(wallX, hY, sz * 0.13 * S);
      animGroup.add(plate);
    }
    const ropePts = [
      [wallX - sx * 0.01 * S, hY, -0.13 * S],
      [wallX + sx * 0.048 * S, hY - 0.045 * S, -0.075 * S],
      [wallX + sx * 0.062 * S, hY - 0.072 * S, 0],
      [wallX + sx * 0.048 * S, hY - 0.045 * S, 0.075 * S],
      [wallX - sx * 0.01 * S, hY, 0.13 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 7, { profile: 'round', capEnds: true });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${tag}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }
  eyePlateGeo.dispose();

  // Front heavy lock escutcheon + localized emissive transit seal beacon
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.064 * S, 0.052 * S], [0.064 * S, 0.052 * S], [0.052 * S, -0.062 * S], [0, -0.084 * S], [-0.052 * S, -0.062 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matSteel));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + L.battenProtrude + 0.004 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('crate_status_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.lidHingeY - 0.048 * S, L.bodyD * 0.5 + L.battenProtrude + 0.022 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // Rear forged hinge knuckles & lower strap leaves (-Z)
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.078 * S, 10);
  const lowerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${hIdx}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - L.battenProtrude - 0.004 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`crate_hinge_strap_low_${hIdx}`, lowerStrapGeo, matSteel);
    strap.position.set(hx, L.lidHingeY - 0.062 * S, L.lidHingeZ - L.battenProtrude - 0.002 * S);
    animGroup.add(strap);
  }
  knuckleGeo.dispose(); lowerStrapGeo.dispose();

  // Front shipping stencil decal on unobstructed plaque
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CARGO-04', w * 0.5, h * 0.36, w - 64);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('FRAGILE  //  HANDLE WITH CARE', w * 0.5, h * 0.68, w - 64);
    for (const ax of [56, w - 56]) {
      ctx2d.beginPath();
      ctx2d.moveTo(ax, 34);
      ctx2d.lineTo(ax - 16, 62);
      ctx2d.lineTo(ax + 16, 62);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('crate_front_stencil', plaqueMesh, matFrontStencil, [plaqueW * 0.90, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Optional Interior Cargo (Structure Knob) ---
  if (hasInteriorCargo) {
    const innerW = L.bodyW - L.wallThick * 2 - 0.03 * S;
    const innerD = L.bodyD - L.wallThick * 2 - 0.03 * S;
    const padH = 0.055 * S;
    const padGeo = makeRoundedBox(innerW * 0.96, padH, innerD * 0.96, 0.014 * S, 2, 2.2);
    const padMesh = markNamedPart(makeMesh('crate_packing_pad', padGeo, matRope));
    padMesh.position.set(0, L.cavityFloorY + padH * 0.5 - 0.008 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const packed = packObjectsInBounds([
      { id: 'can_1', radius: L.rCanister },
      { id: 'can_2', radius: L.rCanister },
      { id: 'parcel_1', radius: 0.135 * S }
    ], innerW * 0.92, innerD * 0.90, 0.025 * S);

    const canH = Math.min(0.36 * S, L.cavityDepth - padH - 0.05 * S);
    const canGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.88, 0],
      [L.rCanister, 0.02 * S],
      [L.rCanister, canH * 0.82],
      [L.rCanister * 0.72, canH * 0.92],
      [L.rCanister * 0.52, canH],
      [0, canH]
    ], 14);
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.42, 0],
      [L.rCanister * 0.42, 0.036 * S],
      [L.rCanister * 0.30, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const parcelH = Math.min(0.24 * S, L.cavityDepth - padH - 0.08 * S);
    const parcelGeo = makeRoundedBox(0.24 * S, parcelH, 0.20 * S, 0.016 * S, 2, L.smooth);
    const parcelStrapGeo = makeRoundedBox(0.252 * S, parcelH + 0.012 * S, 0.036 * S, 0.006 * S, 1, 2.6);

    const floorTopY = L.cavityFloorY + padH - 0.012 * S;
    for (const item of packed) {
      if (item.overflow) continue;
      if (item.id.startsWith('can_')) {
        const can = makeMesh(`crate_cargo_${item.id}`, canGeo, matCargo);
        can.position.set(item.x, floorTopY, item.z);
        animGroup.add(can);
        const cap = makeMesh(`crate_cargo_${item.id}_cap`, capGeo, matBrass);
        cap.position.set(item.x, floorTopY + canH - 0.006 * S, item.z);
        animGroup.add(cap);
      } else {
        const parcel = markNamedPart(makeMesh('crate_cargo_parcel', parcelGeo, matWoodTrim));
        parcel.position.set(item.x, floorTopY + parcelH * 0.5, item.z);
        parcel.rotation.y = 0.22;
        animGroup.add(parcel);
        const strap = makeMesh('crate_cargo_parcel_strap', parcelStrapGeo, matRope);
        strap.position.set(item.x, floorTopY + parcelH * 0.5, item.z);
        strap.rotation.y = 0.22;
        animGroup.add(strap);
      }
    }
    canGeo.dispose(); capGeo.dispose(); parcelGeo.dispose(); parcelStrapGeo.dispose();
  }

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Offset Sink) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidSlabGeo = makeRoundedBox(L.bodyW + 0.032 * S, L.lidThick, L.bodyD + 0.032 * S, 0.012 * S, 2, L.smooth);
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidSlabGeo, matWoodMain));
  lidMesh.position.set(0, L.lidThick * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidSlabGeo.dispose();

  // Top perimeter framing battens on lid for rich top-down silhouette
  const lidRailXGeo = makeRoundedBox(L.bodyW + 0.036 * S, L.lidBattenH, L.battenW * 0.88, 0.008 * S, 2, L.smooth);
  const lidRailZGeo = makeRoundedBox(L.battenW * 0.88, L.lidBattenH - 0.004 * S, L.bodyD - L.battenW * 1.65, 0.008 * S, 2, L.smooth);
  for (const sz of [-1, 1]) {
    const lr = makeMesh(`crate_lid_rail_${sz > 0 ? 'f' : 'b'}`, lidRailXGeo, matWoodTrim);
    lr.position.set(0, L.lidThick + L.lidBattenH * 0.5 - 0.006 * S, L.bodyD * 0.5 + sz * (L.bodyD * 0.5 - L.battenW * 0.44 + 0.012 * S));
    lidOffset.add(lr);
  }
  for (const sx of [-1, 1]) {
    const ls = makeMesh(`crate_lid_stile_${sx > 0 ? 'l' : 'r'}`, lidRailZGeo, matWoodTrim);
    ls.position.set(sx * (L.bodyW * 0.5 - L.battenW * 0.44 + 0.012 * S), L.lidThick + L.lidBattenH * 0.5 - 0.008 * S, L.bodyD * 0.5);
    lidOffset.add(ls);
  }
  lidRailXGeo.dispose(); lidRailZGeo.dispose();

  // Lid steel corner caps, upper hinge straps & front latch hasp
  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.lidThick + L.lidBattenH + 0.004 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`crate_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matSteel);
      lc.position.set(
        sx * (L.bodyW * 0.5 - 0.012 * S),
        (L.lidThick + L.lidBattenH) * 0.5 - 0.002 * S,
        L.bodyD * 0.5 + sz * (L.bodyD * 0.5 - 0.012 * S)
      );
      lidOffset.add(lc);
    }
  }
  lidCornerGeo.dispose();

  const upperStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.145 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const uStrap = makeMesh(`crate_hinge_strap_top_${hIdx}`, upperStrapGeo, matSteel);
    uStrap.position.set(hx, L.lidThick + L.lidBattenH + 0.002 * S, 0.065 * S);
    lidOffset.add(uStrap);

    const bridge = makeStrutBetween(
      `crate_hinge_bridge_${hIdx}`,
      [hx, 0, -L.battenProtrude - 0.002 * S],
      [hx, L.lidThick + L.lidBattenH, 0.02 * S],
      0.014 * S,
      matSteel,
      { embed: 0.010 * S, radialSeg: 8, parent: lidOffset }
    );
    bridge.castShadow = true;
  }
  upperStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.115 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matSteel));
  hasp.position.set(0, -0.016 * S, L.bodyD + L.battenProtrude + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const haspRivet = makeMesh('crate_hasp_rivet', rivetGeo, matBrass);
  haspRivet.position.set(0, 0.018 * S, L.bodyD + L.battenProtrude + 0.020 * S);
  lidOffset.add(haspRivet);
  rivetGeo.dispose();

  // Top-down lid shipping stencil decal
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 7 // BAY B', w * 0.5, h * 0.42, w - 64);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAX STACK: 350 KG', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

  const topDecalW = Math.max(0.24 * S, L.bodyW - L.battenW * 2.4);
  const topDecalD = Math.max(0.18 * S, L.bodyD - L.battenW * 2.4);
  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [topDecalW * 0.82, topDecalD * 0.56], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Strongly-Bound Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.22, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bodyW * 0.22, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.lidBattenH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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