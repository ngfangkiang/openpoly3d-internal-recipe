// Asset: tactical_range_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m ballistic shooting-range cover barrier with concrete jersey plinth,
// steel stanchions, hinged firing-port shutter, reactive armor plates, and range beacons.

export const meta = {
  id: 'tactical_range_barrier',
  name: 'Tactical Range Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'ballistic_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['tactical', 'range', 'barrier', 'military', 'cover', 'fence', 'modular', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating face at x = -1.0m',
    snap_right: 'Right 2.0m modular grid mating face at x = +1.0m',
    top_stack: 'Top center rail mount for tactical beacons, optics, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'urban_slate', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.4,
      max: 2.2,
      step: 0.2
    },
    hasRangeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArmorPlates: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Live-Fire Range Barrier',
      values: { colorway: 'olive_drab', accentColor: '', wallHeight: 1.8, hasRangeBeacon: true, hasArmorPlates: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Jersey Cover',
      values: { colorway: 'urban_slate', accentColor: '', wallHeight: 1.4, hasRangeBeacon: false, hasArmorPlates: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Heavy Blast Wall',
      values: { colorway: 'desert_tan', accentColor: '', wallHeight: 2.2, hasRangeBeacon: true, hasArmorPlates: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Live Range',
      values: { colorway: 'urban_slate', accentColor: '#FF3B30', wallHeight: 1.8, hasRangeBeacon: true, hasArmorPlates: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Desert Fortified Cover',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', wallHeight: 1.6, hasRangeBeacon: false, hasArmorPlates: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'modular_shooting_target',
    'range_ammo_crate',
    'tactical_sandbag_wall',
    'portable_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'urban_slate', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 1.4, 2.2, 1.8);
  const hasRangeBeacon = options.hasRangeBeacon !== undefined ? Boolean(options.hasRangeBeacon) : true;
  const hasArmorPlates = options.hasArmorPlates !== undefined ? Boolean(options.hasArmorPlates) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasRangeBeacon, hasArmorPlates, openAmount, nightMode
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
    olive_drab:  { armor: '#4E5D46', concrete: '#8A8F96', steel: '#3A424B', rubber: '#282C32', hazard: '#E5A924', beacon: '#FF453A' },
    urban_slate: { armor: '#495464', concrete: '#7D848F', steel: '#2F3640', rubber: '#22262C', hazard: '#F2B83B', beacon: '#00E5FF' },
    desert_tan:  { armor: '#B59B76', concrete: '#A39887', steel: '#46423D', rubber: '#332E29', hazard: '#E07A2F', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const footH = 0.18;
  const curbH = 0.26;
  const baseH = footH + curbH;
  const topRailH = 0.14;
  const portH = clamp(wallHeight * 0.24, 0.34, 0.48, 0.42);
  const portTopY = wallHeight - topRailH - 0.04;
  const portBotY = portTopY - portH;
  const lowerWallH = Math.max(0.36, portBotY - baseH);

  const L = strictLayout({
    wallW: 2.0,
    wallHeight,
    footH,
    curbH,
    baseH,
    footD: 0.54,
    curbD: 0.38,
    postX: 0.88,
    postW: 0.16,
    postD: 0.30,
    topRailH,
    shieldW: 1.62,
    shieldD: 0.20,
    portW: 0.86,
    portH,
    portBotY,
    portTopY,
    lowerWallH,
    shutterZ: 0.148
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.89,
    metalness: 0.02,
    aoYRange: [0, L.wallHeight],
    weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.58,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    aoYRange: [0, L.wallHeight],
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoYRange: [0, L.wallHeight]
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.80,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHazard = makeMat('mat_barrier_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.46,
    metalness: 0.10
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_hazard) matByName.mat_barrier_hazard.color.set(p.hazard);
    if (matByName.mat_barrier_beacon) {
      matByName.mat_barrier_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.55);
    }
  });

  // 1. Concrete Jersey Plinth (strict 2.000m flat mating faces on X)
  const footGeo = makeRoundedBox(L.wallW, L.footH, L.footD, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const footMesh = markNamedPart(makeMesh('barrier_concrete_foot', footGeo, matConcrete));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const curbMesh = markNamedPart(makeMesh('barrier_concrete_curb', curbGeo, matConcrete));
  curbMesh.position.set(0, L.footH + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const bumperGeo = makeRoundedBox(0.32, 0.10, 0.036, 0.010, 1, 2.6);
  const slotGeo = makeRecessedPanel(0.24, 0.095, 0.030, 0.022, 0.020, 0.004);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bumper = makeMesh(`base_bumper_${sideTag}_${faceTag}`, bumperGeo, matRubber);
      bumper.position.set(sx * 0.72, L.footH * 0.5, sz * (L.footD * 0.5 + 0.010));
      animGroup.add(bumper);

      const forkSlot = makeMesh(`forklift_slot_${sideTag}_${faceTag}`, slotGeo, matSteel);
      forkSlot.position.set(sx * 0.34, L.footH * 0.46, sz * (L.footD * 0.5 + 0.013));
      if (sz < 0) forkSlot.rotation.y = Math.PI;
      animGroup.add(forkSlot);
    }
  }
  bumperGeo.dispose();
  slotGeo.dispose();

  // 2. Side Armored Steel Stanchion Posts (inset strictly inside |x| <= 0.99m)
  const postH = L.wallHeight - L.baseH - 0.02;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014, 1, 2.6));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.048, 0.35, 0.010, 1, 2.8));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.046, 0.33, 0.012, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.024, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postGeo, matSteel));
    post.position.set(sx * L.postX, L.baseH + postH * 0.5 - 0.01, 0);
    animGroup.add(post);

    const flange = makeMesh(`stanchion_flange_${tag}`, flangeGeo, matSteel);
    flange.position.set(sx * L.postX, L.baseH + 0.024, 0);
    animGroup.add(flange);

    const cap = makeMesh(`stanchion_cap_${tag}`, capGeo, matHazard);
    cap.position.set(sx * L.postX, L.wallHeight - 0.023, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHazard);
      bolt.position.set(sx * L.postX, L.baseH + 0.052, sz * 0.135);
      animGroup.add(bolt);
    }
  }
  postGeo.dispose();
  flangeGeo.dispose();
  capGeo.dispose();

  // 3. Continuous 2.000m Mating Tie-Beams (flat X ends, narrower Z than posts)
  const lowRailGeo = makeRoundedBox(L.wallW, 0.11, 0.24, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const lowRail = markNamedPart(makeMesh('barrier_lower_tie_rail', lowRailGeo, matSteel));
  lowRail.position.set(0, L.baseH + 0.085, 0);
  animGroup.add(lowRail);
  lowRailGeo.dispose();

  const topRailGeo = makeRoundedBox(L.wallW, L.topRailH, 0.26, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  const topRail = markNamedPart(makeMesh('barrier_top_header_rail', topRailGeo, matSteel));
  topRail.position.set(0, L.wallHeight - L.topRailH * 0.5, 0);
  animGroup.add(topRail);
  topRailGeo.dispose();

  // 4. Ballistic Main Bulkhead & Firing-Port Aperture
  const lowerWallGeo = makeRoundedBox(L.shieldW, L.lowerWallH + 0.02, L.shieldD, 0.012, 1, 2.5);
  const lowerWall = markNamedPart(makeMesh('barrier_lower_bulkhead', lowerWallGeo, matArmor));
  lowerWall.position.set(0, L.baseH + L.lowerWallH * 0.5, 0);
  animGroup.add(lowerWall);
  lowerWallGeo.dispose();

  const cheekW = (L.shieldW - L.portW) * 0.5;
  const cheekGeo = makeRoundedBox(cheekW, L.portH + 0.02, L.shieldD, 0.012, 1, 2.5);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`port_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
    cheek.position.set(sx * (L.portW * 0.5 + cheekW * 0.5), L.portBotY + L.portH * 0.5, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.06, 0.044, L.shieldD + 0.04, 0.008, 1, 2.8));
  const portSill = markNamedPart(makeMesh('firing_port_sill', sillGeo, matSteel));
  portSill.position.set(0, L.portBotY + 0.016, 0);
  animGroup.add(portSill);

  const portLintel = markNamedPart(makeMesh('firing_port_lintel', sillGeo, matSteel));
  portLintel.position.set(0, L.portTopY - 0.016, 0);
  animGroup.add(portLintel);
  sillGeo.dispose();

  const glassGeo = makeRoundedBox(L.portW - 0.02, L.portH - 0.075, 0.022, 0.004, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('firing_port_ballistic_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.portBotY + L.portH * 0.5, -0.02);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 5. Hinged Ballistic Firing-Port Shutter (lid_pivot at Z <= 0, swings up & forward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.portTopY, -0.015], {
    role: 'shutter_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.09, 10);
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.036, L.shutterZ + 0.02, 0.006, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`shutter_hinge_knuckle_${tag}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * 0.30, 0, 0);
    lidOffset.add(knuckle);

    const arm = makeMesh(`shutter_hinge_arm_${tag}`, armGeo, matSteel);
    arm.position.set(sx * 0.30, 0, L.shutterZ * 0.5);
    lidOffset.add(arm);
  }
  knuckleGeo.dispose();
  armGeo.dispose();

  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + 0.08, L.portH + 0.03, 0.044, 0.010, 1, 2.6));
  const shutterPlate = markNamedPart(makeMesh('ballistic_shutter_plate', shutterGeo, matArmor));
  shutterPlate.position.set(0, -L.portH * 0.5, L.shutterZ);
  lidOffset.add(shutterPlate);
  shutterGeo.dispose();

  const slitGeo = makeRecessedPanel(L.portW * 0.64, 0.09, 0.026, 0.018, 0.018, 0.004);
  const shutterSlit = makeMesh('shutter_view_slit', slitGeo, matSteel);
  shutterSlit.position.set(0, -L.portH * 0.44, L.shutterZ + 0.024);
  lidOffset.add(shutterSlit);
  slitGeo.dispose();

  const handleGeo = makeRoundedBox(0.24, 0.026, 0.042, 0.008, 1, 2.5);
  const shutterHandle = makeMesh('shutter_grab_handle', handleGeo, matHazard);
  shutterHandle.position.set(0, -L.portH + 0.035, L.shutterZ + 0.032);
  lidOffset.add(shutterHandle);
  handleGeo.dispose();

  // 6. Optional Bolted Reactive Armor Plates (+Z) & Rear Shooter Ammo Shelf (-Z)
  let frontDecalHost = lowerWall;
  let frontDecalSize = [0.76, Math.min(0.32, L.lowerWallH * 0.55)];
  let frontDecalUV = [0, 0.02];

  if (hasArmorPlates) {
    const plateW = 0.48;
    const plateH = Math.max(0.26, L.lowerWallH - 0.14);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.048, 0.012, 1, 2.6));
    const platePositions = [-0.52, 0, 0.52];
    for (const [idx, px] of platePositions.entries()) {
      const plate = markNamedPart(makeMesh(`reactive_armor_plate_${idx + 1}`, plateGeo, matArmor));
      plate.position.set(px, L.baseH + L.lowerWallH * 0.5 + 0.02, L.shieldD * 0.5 + 0.026);
      animGroup.add(plate);
      if (idx === 1) {
        frontDecalHost = plate;
        frontDecalSize = [0.40, Math.min(0.22, plateH * 0.62)];
        frontDecalUV = [0, 0];
      }
      for (const bx of [-1, 1]) {
        for (const by of [-1, 1]) {
          const pBolt = makeMesh(`armor_bolt_${idx + 1}_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matSteel);
          pBolt.rotation.x = Math.PI * 0.5;
          pBolt.position.set(px + bx * (plateW * 0.40), L.baseH + L.lowerWallH * 0.5 + 0.02 + by * (plateH * 0.38), L.shieldD * 0.5 + 0.052);
          animGroup.add(pBolt);
        }
      }
    }
    plateGeo.dispose();

    const shelfY = L.portBotY - 0.06;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.042, 0.22, 0.008, 1, 2.6));
    const rearShelf = markNamedPart(makeMesh('rear_shooter_ammo_shelf', shelfGeo, matSteel));
    rearShelf.position.set(0, shelfY, -(L.shieldD * 0.5 + 0.105));
    animGroup.add(rearShelf);
    shelfGeo.dispose();

    const matPadGeo = makeRoundedBox(1.04, 0.014, 0.17, 0.005, 1, 2.5);
    const shelfPad = makeMesh('rear_shelf_grip_pad', matPadGeo, matRubber);
    shelfPad.position.set(0, shelfY + 0.026, -(L.shieldD * 0.5 + 0.105));
    animGroup.add(shelfPad);
    matPadGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rear_shelf_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.44, shelfY - 0.012, -(L.shieldD * 0.5 + 0.17)],
        [sx * 0.44, shelfY - 0.20, -(L.shieldD * 0.5 - 0.01)],
        0.018,
        matSteel,
        { embed: 0.018, radialSeg: 8, parent: animGroup }
      );
    }
  }
  boltGeo.dispose();

  // 7. Optional Top Tactical Range Beacons & Rear Comms Box
  if (hasRangeBeacon) {
    const collarGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.058, 0.032], [0.044, 0.042], [0, 0.042]], 12);
    const domeGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.042], [0.032, 0.068], [0.014, 0.082], [0, 0.086]], 12);
    const cageGeo = new THREE.TorusGeometry(0.056, 0.009, 6, 14, Math.PI);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const collar = markNamedPart(makeMesh(`beacon_collar_${tag}`, collarGeo, matSteel));
      collar.position.set(sx * L.postX, L.wallHeight - 0.008, 0);
      animGroup.add(collar);

      const dome = markNamedPart(makeMesh(`beacon_dome_${tag}`, domeGeo, matBeacon, false));
      dome.position.set(sx * L.postX, L.wallHeight + 0.030, 0);
      animGroup.add(dome);

      const cage = makeMesh(`beacon_cage_${tag}`, cageGeo, matSteel);
      cage.position.set(sx * L.postX, L.wallHeight + 0.032, 0);
      animGroup.add(cage);
    }
    collarGeo.dispose();
    domeGeo.dispose();
    cageGeo.dispose();

    const commsGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.20, 0.075, 0.010, 1, 2.6));
    const commsBox = markNamedPart(makeMesh('rear_range_comms_box', commsGeo, matSteel));
    commsBox.position.set(-L.postX, L.baseH + 0.44, -(L.postD * 0.5 + 0.032));
    animGroup.add(commsBox);
    commsGeo.dispose();

    const commsLed = makeMesh('rear_comms_led', new THREE.SphereGeometry(0.014, 8, 6), matBeacon, false);
    commsLed.position.set(-L.postX, L.baseH + 0.49, -(L.postD * 0.5 + 0.072));
    animGroup.add(commsLed);

    const antGeo = makeTaperedTube(
      [[-L.postX - 0.03, L.baseH + 0.53, -(L.postD * 0.5 + 0.032)], [-L.postX - 0.03, L.baseH + 0.78, -(L.postD * 0.5 + 0.032)]],
      [0.011, 0.005], 6, 8
    );
    const antMesh = makeMesh('rear_comms_antenna', antGeo, matRubber);
    animGroup.add(antMesh);
    antGeo.dispose();
  }

  // 8. Front & Rear Tactical Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_barrier_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 6, 22);
      ctx2d.lineTo(x - 12, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 18, h - 22);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RANGE 04', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LIVE FIRE ZONE', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('barrier_front_stencil', frontDecalHost, matFrontDecal, frontDecalSize, {
    face: '+z',
    offsetUV: frontDecalUV,
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_barrier_rear_placard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LANE 04', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('EYES & EARS REQ', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06 });

  mountSurfaceDecal('barrier_rear_placard', lowerWall, matRearDecal, [0.46, Math.min(0.20, L.lowerWallH * 0.44)], {
    face: '-z',
    offsetUV: [0, -L.lowerWallH * 0.14],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('top_stack', animGroup, [0, L.wallHeight, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_barrier_main',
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