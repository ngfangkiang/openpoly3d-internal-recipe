// Asset: roll_off_dumpster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Open-top steel roll-off waste container with skid rails, rear rollers, hook-lift bar, articulated tailgate door, and optional debris load.

export const meta = {
  id: 'roll_off_dumpster',
  name: 'Roll-Off Dumpster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_object', 'customizable_colorway'],
  sceneTags: ['industrial', 'construction', 'dumpster', 'roll_off', 'debris', 'container', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside open-top dumpster bed for debris piles, scrap, or quest pickups',
    top_stack: 'Upper rim center for tarps, warning beacons, or stacked props',
    slot_1: 'Front hook-lift pull bar anchor for roll-off winch attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_green',
      options: ['hazard_green', 'construction_yellow', 'rust_slate', 'industrial_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dumpsterLength: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.8,
      step: 0.2
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasDebrisLoad: {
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
    }
  },
  presets: {
    default_hero: {
      label: '20-Yard Hazard Green',
      values: { colorway: 'hazard_green', accentColor: '', dumpsterLength: 3.6, ribCount: 4, hasDebrisLoad: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'rust_slate', accentColor: '', dumpsterLength: 2.6, ribCount: 2, hasDebrisLoad: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand 30-Yard Construction',
      values: { colorway: 'construction_yellow', accentColor: '', dumpsterLength: 4.8, ribCount: 6, hasDebrisLoad: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Site Strobe',
      values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', dumpsterLength: 3.8, ribCount: 4, hasDebrisLoad: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Tailgate Empty',
      values: { colorway: 'construction_yellow', accentColor: '#00E5FF', dumpsterLength: 3.2, ribCount: 3, hasDebrisLoad: false, openAmount: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'construction_debris_pile',
    'hazard_traffic_cone',
    'steel_scaffolding_rack',
    'portable_work_floodlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_green', 'construction_yellow', 'rust_slate', 'industrial_blue'], 'hazard_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dumpsterLength = clamp(options.dumpsterLength, 2.6, 4.8, 3.6);
  const ribCount = clampInt(options.ribCount, 2, 6, 4);
  const hasDebrisLoad = options.hasDebrisLoad !== undefined ? Boolean(options.hasDebrisLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dumpsterLength, ribCount, hasDebrisLoad, openAmount, nightMode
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
    hazard_green:        { body: '#2E6B47', trim: '#234F36', steel: '#3A414A', latch: '#E86A24', beacon: '#FF9E2C', drum: '#C93B4B' },
    construction_yellow: { body: '#D99B26', trim: '#9C6C14', steel: '#333942', latch: '#D63B2F', beacon: '#FF9E2C', drum: '#2F6FD6' },
    rust_slate:          { body: '#525C68', trim: '#3D444E', steel: '#34383F', latch: '#D96B27', beacon: '#FF9E2C', drum: '#8C4A2B' },
    industrial_blue:     { body: '#2B5B84', trim: '#1E4160', steel: '#373E47', latch: '#E87A24', beacon: '#00E5FF', drum: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_green;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const smooth = roleProfile.smoothness || 2.55;
  const len = dumpsterLength;
  const halfL = len * 0.5;
  const width = 1.92;
  const halfW = width * 0.5;
  const skidH = 0.16;
  const skidW = 0.10;
  const skidX = 0.46;
  const floorT = 0.08;
  const floorTopY = skidH + floorT;
  const wallH = 1.24;
  const wallT = 0.065;
  const topRimY = floorTopY + wallH;
  const railH = 0.085;
  const railW = wallT + 0.048;
  const innerW = width - wallT * 2;
  const innerHalfW = innerW * 0.5;
  const rRoller = 0.092;
  const rFrontRoller = 0.064;
  const rHinge = 0.024;
  const rBeacon = 0.052;
  const doorHingeX = -halfW - 0.012;
  const doorHingeY = floorTopY;
  const doorHingeZ = -halfL - 0.012;

  const L = strictLayout({
    len, halfL, width, halfW, skidH, skidW, skidX,
    floorT, floorTopY, wallH, wallT, topRimY, railH, railW,
    innerW, innerHalfW, rRoller, rFrontRoller, rHinge, rBeacon,
    doorHingeX, doorHingeY, doorHingeZ, ribCount
  });

  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.32, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dumpster_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_dumpster_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matLatch = makeMat('mat_dumpster_latch', 'cloth_accent', {
    color: pal.latch, roughness: 0.40, metalness: 0.14
  });
  const matConcrete = makeMat('mat_debris_concrete', 'stone_mineral', {
    color: '#828890', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_debris_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matDrum = makeMat('mat_debris_drum', 'secondary_trim', {
    color: pal.drum, roughness: 0.38, metalness: 0.36, hdrMetalness: 0.62
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_green;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_dumpster_trim) matByName.mat_dumpster_trim.color.set(p.trim);
    if (matByName.mat_dumpster_steel) matByName.mat_dumpster_steel.color.set(p.steel);
    if (matByName.mat_dumpster_latch) matByName.mat_dumpster_latch.color.set(p.latch);
    if (matByName.mat_debris_drum) matByName.mat_debris_drum.color.set(p.drum);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.65);
    }
  });

  // --- Primary Structure: Undercarriage Skid Rails & Cross-Beams ---
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.len - 0.08, 0.012, 1, smooth));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`skid_rail_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSteel));
    skid.position.set(sx * L.skidX, L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossCount = Math.max(4, L.ribCount + 1);
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.12, 0.068, 0.072, 0.008, 1, smooth));
  for (let i = 0; i < crossCount; i++) {
    const t = i / (crossCount - 1);
    const cz = -L.halfL + 0.24 + t * (L.len - 0.48);
    const cross = makeMesh(`under_cross_beam_${i + 1}`, crossGeo, matSteel);
    cross.position.set(0, L.skidH - 0.036, cz);
    animGroup.add(cross);
  }
  crossGeo.dispose();

  // Rear heavy ground rollers & front nose guide rollers
  const rearRollerGeo = makeLatheProfile([
    [0, -0.075], [L.rRoller * 0.72, -0.075], [L.rRoller, -0.062],
    [L.rRoller, 0.062], [L.rRoller * 0.72, 0.075], [0, 0.075]
  ], 18);
  const rollerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.14, 0.16, 0.006, 1, smooth));
  const rollerAxleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.21, 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.halfW - 0.18);
    const rz = -L.halfL + 0.26;
    const roller = markNamedPart(makeMesh(`rear_roller_${tag}`, rearRollerGeo, matSteel));
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(rx, L.rRoller, rz);
    animGroup.add(roller);

    const axle = makeMesh(`rear_roller_axle_${tag}`, rollerAxleGeo, matTrim);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(rx, L.rRoller, rz);
    animGroup.add(axle);

    for (const bx of [-0.095, 0.095]) {
      const br = makeMesh(`rear_roller_bracket_${tag}_${bx > 0 ? 'o' : 'i'}`, rollerBracketGeo, matSteel);
      br.position.set(rx + bx, L.skidH - 0.035, rz);
      animGroup.add(br);
    }
  }
  rearRollerGeo.dispose();
  rollerBracketGeo.dispose();
  rollerAxleGeo.dispose();

  const frontRollerGeo = makeLatheProfile([
    [0, -0.058], [L.rFrontRoller * 0.75, -0.058], [L.rFrontRoller, -0.048],
    [L.rFrontRoller, 0.048], [L.rFrontRoller * 0.75, 0.058], [0, 0.058]
  ], 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fr = makeMesh(`front_nose_roller_${tag}`, frontRollerGeo, matSteel);
    fr.rotation.z = Math.PI * 0.5;
    fr.position.set(sx * (L.skidX + 0.14), L.rFrontRoller + 0.015, L.halfL - 0.18);
    animGroup.add(fr);
  }
  frontRollerGeo.dispose();

  // --- Primary Tub: Open-Top Hollow Steel Bed (Zero Coplanar Overlap) ---
  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.016, L.floorT, L.len - 0.016, 0.012, 1, smooth));
  const floorMesh = markNamedPart(makeMesh('dumpster_floor', floorGeo, matTrim));
  floorMesh.position.set(0, L.skidH + L.floorT * 0.5, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const sideWallLen = L.len - L.wallT;
  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, sideWallLen, 0.010, 1, smooth));
  const wallLeft = markNamedPart(makeMesh('dumpster_wall_l', sideWallGeo, matBody));
  wallLeft.position.set(L.halfW - L.wallT * 0.5, L.floorTopY + L.wallH * 0.5, -L.wallT * 0.5);
  wallLeft.userData.aoOccluder = false;
  animGroup.add(wallLeft);

  const wallRight = markNamedPart(makeMesh('dumpster_wall_r', sideWallGeo, matBody));
  wallRight.position.set(-(L.halfW - L.wallT * 0.5), L.floorTopY + L.wallH * 0.5, -L.wallT * 0.5);
  wallRight.userData.aoOccluder = false;
  animGroup.add(wallRight);
  sideWallGeo.dispose();

  const frontWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.wallH, L.wallT, 0.010, 1, smooth));
  const wallFront = markNamedPart(makeMesh('dumpster_wall_front', frontWallGeo, matBody));
  wallFront.position.set(0, L.floorTopY + L.wallH * 0.5, L.halfL - L.wallT * 0.5);
  wallFront.userData.aoOccluder = false;
  animGroup.add(wallFront);
  frontWallGeo.dispose();

  // Heavy Top Perimeter Tube Rails & Bottom Rub-Rails
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.len + 0.02, 0.014, 1, smooth));
  const rubRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.044, 0.078, L.len + 0.01, 0.012, 1, smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const topRail = markNamedPart(makeMesh(`top_rail_${tag}`, sideRailGeo, matTrim));
    topRail.position.set(sx * (L.halfW - L.wallT * 0.5 + 0.008), L.topRimY + L.railH * 0.5, 0);
    animGroup.add(topRail);

    const rubRail = makeMesh(`bottom_rub_rail_${tag}`, rubRailGeo, matTrim);
    rubRail.position.set(sx * (L.halfW - L.wallT * 0.5 + 0.008), L.floorTopY + 0.022, 0);
    animGroup.add(rubRail);
  }
  sideRailGeo.dispose();
  rubRailGeo.dispose();

  const frontTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012, L.railH, L.railW, 0.014, 1, smooth));
  const frontTopRail = makeMesh('top_rail_front', frontTopRailGeo, matTrim);
  frontTopRail.position.set(0, L.topRimY + L.railH * 0.5, L.halfL - L.wallT * 0.5 + 0.008);
  animGroup.add(frontTopRail);
  frontTopRailGeo.dispose();

  // Rear & Front Vertical Corner Posts
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.wallH + L.railH + 0.02, 0.095, 0.014, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.halfW - 0.024), L.floorTopY + (L.wallH + L.railH) * 0.5, sz * (L.halfL - 0.024));
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  // --- Secondary Structure: Vertical Side Structural Ribs (`ribCount` knob) ---
  const ribSpanStart = -L.halfL + 0.44;
  const ribSpanEnd = L.halfL - 0.44;
  const ribZs = [];
  for (let i = 0; i < L.ribCount; i++) {
    const t = L.ribCount === 1 ? 0.5 : i / (L.ribCount - 1);
    ribZs.push(ribSpanStart + t * (ribSpanEnd - ribSpanStart));
  }

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.wallH - 0.04, 0.088, 0.010, 1, smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.14, 0.104, 0.010, 1, smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (let i = 0; i < ribZs.length; i++) {
      const rz = ribZs[i];
      const rib = makeMesh(`side_rib_${tag}_${i + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.halfW + 0.024), L.floorTopY + L.wallH * 0.5, rz);
      animGroup.add(rib);

      const gusset = makeMesh(`side_rib_gusset_${tag}_${i + 1}`, gussetGeo, matSteel);
      gusset.position.set(sx * (L.halfW + 0.028), L.floorTopY + 0.11, rz);
      animGroup.add(gusset);
    }
  }
  ribGeo.dispose();
  gussetGeo.dispose();

  // --- Front Bulkhead: Hook-Lift A-Frame, Pull Bar & Asymmetric Side Access Ladder ---
  const hookFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, L.wallH * 0.84, 0.12, 0.012, 1, smooth));
  for (const sx of [-1, 1]) {
    const hf = markNamedPart(makeMesh(`hook_lift_upright_${sx > 0 ? 'l' : 'r'}`, hookFrameGeo, matSteel));
    hf.position.set(sx * 0.24, L.floorTopY + L.wallH * 0.44, L.halfL + 0.048);
    animGroup.add(hf);
  }
  hookFrameGeo.dispose();

  const hookPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.11, 0.095, 0.012, 1, smooth));
  const hookPlateTop = makeMesh('hook_lift_crossbar_top', hookPlateGeo, matSteel);
  hookPlateTop.position.set(0, L.floorTopY + L.wallH * 0.84, L.halfL + 0.052);
  animGroup.add(hookPlateTop);
  hookPlateGeo.dispose();

  const hookBarMesh = markNamedPart(makeStrutBetween(
    'hook_lift_pull_bar',
    [-0.24, L.floorTopY + L.wallH * 0.56, L.halfL + 0.095],
    [0.24, L.floorTopY + L.wallH * 0.56, L.halfL + 0.095],
    0.028, matLatch, { embed: 0.02, radialSeg: 12, parent: animGroup }
  ));
  hookBarMesh.userData.isHookBar = true;

  // Front angled brace struts into skid rails
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `hook_skid_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.24, L.floorTopY + 0.18, L.halfL + 0.06],
      [sx * L.skidX, L.skidH * 0.55, L.halfL - 0.06],
      0.024, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }
    );
  }

  // Asymmetric hero detail: Front-left steel inspection ladder rungs
  const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.026, 0.075, 0.006, 1, smooth));
  for (let r = 0; r < 3; r++) {
    const rung = makeMesh(`front_ladder_rung_${r + 1}`, rungGeo, matSteel);
    rung.position.set(0.62, L.floorTopY + 0.24 + r * 0.34, L.halfL + 0.032);
    animGroup.add(rung);
  }
  rungGeo.dispose();

  // Asymmetric hero detail: Magnetic solar amber safety strobe beacon on front-left top rail
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.024], [L.rBeacon * 0.92, 0.036], [0, 0.036]
  ], 16);
  const beaconBase = markNamedPart(makeMesh('safety_beacon_base', beaconBaseGeo, matSteel));
  beaconBase.position.set(L.halfW - L.wallT * 0.5 + 0.008, L.topRimY + L.railH - 0.006, L.halfL - 0.22);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.84, 0.065], [L.rBeacon * 0.58, 0.095], [0, 0.105]
  ], 16);
  const beaconDome = markNamedPart(makeMesh('safety_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(L.halfW - L.wallT * 0.5 + 0.008, L.topRimY + L.railH + 0.028, L.halfL - 0.22);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 4 Corner reflective safety markers (localized night emissive accents)
  const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.044, 0.095, 0.006, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const marker = makeMesh(`corner_marker_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, markerGeo, matBeacon, false);
      marker.position.set(sx * (L.halfW + 0.018), L.topRimY + L.railH * 0.5, sz * (L.halfL - 0.14));
      animGroup.add(marker);
    }
  }
  markerGeo.dispose();

  // --- Articulated Rear Tailgate Door (`door_r_pivot` -> `door_open_offset`) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'tailgate_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const doorW = L.width - 0.024;
  const doorH = L.wallH;
  const doorLocalCenterX = 0.012 + L.halfW;
  const doorLocalZ = -L.wallT * 0.5 - 0.004;

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.wallT, 0.010, 1, smooth));
  const doorPanel = markNamedPart(makeMesh('tailgate_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(doorLocalCenterX, doorH * 0.5, doorLocalZ);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Door top & bottom horizontal reinforcement channels
  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.012, 0.075, L.wallT + 0.036, 0.010, 1, smooth));
  const doorTopRail = makeMesh('tailgate_top_rail', doorRailGeo, matTrim);
  doorTopRail.position.set(doorLocalCenterX, doorH - 0.032, doorLocalZ - 0.008);
  doorOffset.add(doorTopRail);

  const doorBotRail = makeMesh('tailgate_bottom_rail', doorRailGeo, matTrim);
  doorBotRail.position.set(doorLocalCenterX, 0.042, doorLocalZ - 0.008);
  doorOffset.add(doorBotRail);
  doorRailGeo.dispose();

  // Door vertical frame stiles & center stiffener
  const doorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, doorH - 0.06, 0.056, 0.008, 1, smooth));
  for (const [sIdx, sxOff] of [[1, 0.08], [2, doorW * 0.5], [3, doorW - 0.08]]) {
    const stile = makeMesh(`tailgate_stile_${sIdx}`, doorStileGeo, matTrim);
    stile.position.set(0.024 + sxOff, doorH * 0.5, doorLocalZ - L.wallT * 0.5 - 0.018);
    doorOffset.add(stile);
  }
  doorStileGeo.dispose();

  // 3 Heavy cylindrical barrel hinges along pivot axis
  const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, 10);
  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.065, 0.028, 0.006, 1, smooth));
  for (const [hIdx, hy] of [[1, 0.22], [2, doorH * 0.5], [3, doorH - 0.22]]) {
    const barrel = makeMesh(`tailgate_hinge_${hIdx}`, hingeGeo, matSteel);
    barrel.position.set(0, hy, 0);
    doorOffset.add(barrel);

    const tab = makeMesh(`tailgate_hinge_tab_${hIdx}`, hingeTabGeo, matSteel);
    tab.position.set(0.045, hy, doorLocalZ - L.wallT * 0.5 - 0.006);
    doorOffset.add(tab);
  }
  hingeGeo.dispose();
  hingeTabGeo.dispose();

  // High-contrast safety cam-latch bar & vertical handle on free (+X) edge of tailgate
  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, doorH * 0.62, 0.048, 0.008, 1, smooth));
  const latchBar = markNamedPart(makeMesh('tailgate_latch_bar', latchBarGeo, matLatch));
  latchBar.position.set(doorW - 0.06, doorH * 0.52, doorLocalZ - L.wallT * 0.5 - 0.032);
  doorOffset.add(latchBar);
  latchBarGeo.dispose();

  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.042, 0.042, 0.008, 1, smooth));
  const latchHandle = makeMesh('tailgate_latch_handle', latchHandleGeo, matLatch);
  latchHandle.position.set(doorW - 0.12, doorH * 0.44, doorLocalZ - L.wallT * 0.5 - 0.056);
  doorOffset.add(latchHandle);
  latchHandleGeo.dispose();

  // --- Decals: Side Capacity Stencils, Front Placard & Rear Hazard Chevron ---
  // Pick center of widest unobstructed bay between adjacent side ribs
  let bestBayZ = 0;
  let bestBayW = 0.65;
  if (ribZs.length >= 2) {
    const midIdx = Math.floor((ribZs.length - 1) * 0.5);
    bestBayZ = (ribZs[midIdx] + ribZs[midIdx + 1]) * 0.5;
    bestBayW = Math.abs(ribZs[midIdx + 1] - ribZs[midIdx]) - 0.14;
  }
  const stencilW = Math.min(0.86, Math.max(0.36, bestBayW * 0.84));
  const stencilH = stencilW * 0.48;

  const matSideDecal = makeCanvasDecal('mat_dumpster_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Hazard chevron footer bar
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(16, h - 54, w - 32, 38);
    ctx2d.clip();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(16, h - 54, w - 32, 38);
    ctx2d.fillStyle = '#1A1E24';
    for (let sx = -40; sx < w + 40; sx += 38) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 54);
      ctx2d.lineTo(sx + 20, h - 54);
      ctx2d.lineTo(sx - 4, h - 16);
      ctx2d.lineTo(sx - 24, h - 16);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('20 YD · ROLL-OFF', w * 0.5, h * 0.34, w - 56);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CAUTION: DO NOT OVERFILL', w * 0.5, h * 0.62, w - 56);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });

  // Note: side wall center is at z = -wallT * 0.5; offsetUV[0] shifts along wall Z
  const sideOffsetZ = bestBayZ + L.wallT * 0.5;
  mountSurfaceDecal('dumpster_side_stencil_l', wallLeft, matSideDecal, [stencilW, stencilH], {
    face: '+x',
    offsetUV: [-sideOffsetZ, 0.06],
    surfaceOffset: 0.005,
    parent: animGroup
  });
  mountSurfaceDecal('dumpster_side_stencil_r', wallRight, matSideDecal, [stencilW, stencilH], {
    face: '-x',
    offsetUV: [sideOffsetZ, 0.06],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const matRearChevron = makeCanvasDecal('mat_tailgate_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2028';
    for (let sx = -64; sx < w + 64; sx += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 28, 0);
      ctx2d.lineTo(sx - 12, h);
      ctx2d.lineTo(sx - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1B2028';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('tailgate_hazard_chevron', doorPanel, matRearChevron, [doorW * 0.42, 0.18], {
    face: '-z',
    offsetUV: [doorW * 0.22, -doorH * 0.24],
    surfaceOffset: 0.005,
    parent: doorOffset
  });

  const matFrontPlacard = makeCanvasDecal('mat_front_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 10 TON', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('UNIT #RO-402', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('front_capacity_placard', wallFront, matFrontPlacard, [0.36, 0.18], {
    face: '+z',
    offsetUV: [-0.62, 0.12],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // --- Optional Interior Construction Debris Load (`hasDebrisLoad` knob) ---
  if (hasDebrisLoad) {
    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.56, {
      wSeg: 14, hSeg: 9, amp: 0.12, freq: 3.2,
      scaleX: (L.innerW * 0.44) / 0.56,
      scaleY: 0.78,
      scaleZ: (L.len * 0.38) / 0.56,
      seed: 19
    })));
    const rubbleMound = markNamedPart(makeMesh('debris_rubble_mound', rubbleGeo, matConcrete));
    rubbleMound.position.set(0, L.floorTopY + 0.32, 0.06);
    animGroup.add(rubbleMound);
    rubbleGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.14, 0.38, 0.018, 1, 2.2));
    const slabDefs = [
      [-0.36, 0.58, -0.45, 0.16, 0.42, -0.14],
      [0.32, 0.64, 0.36, -0.18, -0.55, 0.12],
      [-0.08, 0.72, -0.05, 0.12, 0.88, 0.22]
    ];
    for (let i = 0; i < slabDefs.length; i++) {
      const [sx, sy, sz, rx, ry, rz] = slabDefs[i];
      const slab = makeMesh(`debris_concrete_slab_${i + 1}`, slabGeo, matConcrete);
      slab.position.set(sx, L.floorTopY + sy, sz);
      slab.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
      animGroup.add(slab);
    }
    slabGeo.dispose();

    const plankLen = Math.min(1.55, L.len * 0.46);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.055, plankLen, 0.008, 1, 2.4));
    const plankDefs = [
      [-0.28, 0.78, 0.18, -0.22, 0.24, 0.14],
      [0.24, 0.84, -0.16, 0.18, -0.32, -0.12],
      [0.02, 0.90, 0.08, -0.14, 0.18, 0.08]
    ];
    for (let i = 0; i < plankDefs.length; i++) {
      const [px, py, pz, rx, ry, rz] = plankDefs[i];
      const plank = makeMesh(`debris_timber_plank_${i + 1}`, plankGeo, matWood);
      plank.position.set(px, L.floorTopY + py, pz);
      plank.rotation.set(rx, ry, rz);
      animGroup.add(plank);
    }
    plankGeo.dispose();

    // Scrap steel pipe resting diagonally in rubble
    const rPipe = 0.044;
    const pipeGeo = makeTaperedTube([
      [-0.42, L.floorTopY + 0.62, -0.52],
      [-0.12, L.floorTopY + 0.86, 0.05],
      [0.22, L.floorTopY + 0.96, 0.58]
    ], rPipe, 10, 10);
    const scrapPipe = makeMesh('debris_scrap_pipe', pipeGeo, matSteel);
    animGroup.add(scrapPipe);
    pipeGeo.dispose();

    // Discarded dented industrial paint drum nestled in front-right rubble
    const rDrum = 0.19;
    const drumGeo = makeLatheProfile([
      [0, -0.24], [rDrum, -0.24], [rDrum * 1.03, -0.12],
      [rDrum, 0], [rDrum * 1.03, 0.12], [rDrum, 0.24], [0, 0.24]
    ], 16);
    const scrapDrum = markNamedPart(makeMesh('debris_scrap_drum', drumGeo, matDrum));
    scrapDrum.position.set(0.38, L.floorTopY + 0.74, 0.52);
    scrapDrum.rotation.set(0.45, 0.35, -0.62);
    animGroup.add(scrapDrum);
    drumGeo.dispose();
  }

  // --- Standard Hardware Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topRimY + L.railH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.floorTopY + L.wallH * 0.56, L.halfL + 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumpster_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_dumpster_door',
    type: 'box',
    parentNode: doorOffset,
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