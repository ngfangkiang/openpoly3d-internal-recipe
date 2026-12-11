// Asset: train_station_trash_can | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Stylized train station platform waste & recycling bin with hinged canopy lid, swing push-flap, and modular top ashtray.

export const meta = {
  id: 'train_station_trash_can',
  name: 'Train Station Trash Can',
  pack: 'railway_metro_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'transit_fixture', 'customizable_colorway'],
  sceneTags: ['train', 'station', 'metro', 'railway', 'trash', 'bin', 'recycling', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for bagged waste or small discarded pickups',
    top_stack: 'Top crown surface of lid for coffee cups, newspapers, or small props',
    slot_1: 'Front chute mouth anchor for throw-in interaction targets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_steel',
      options: ['metro_steel', 'transit_blue', 'vintage_station']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.90,
      step: 0.05
    },
    hasAshtrayTop: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Stainless Station Bin',
      values: { colorway: 'metro_steel', accentColor: '', binWidth: 0.66, hasAshtrayTop: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Bin',
      values: { colorway: 'vintage_station', accentColor: '', binWidth: 0.50, hasAshtrayTop: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Dual-Chute Transit Bin',
      values: { colorway: 'transit_blue', accentColor: '', binWidth: 0.90, hasAshtrayTop: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Platform Illuminated Bin',
      values: { colorway: 'metro_steel', accentColor: '#00E5FF', binWidth: 0.72, hasAshtrayTop: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Chute Heritage Bin',
      values: { colorway: 'vintage_station', accentColor: '#FF9E2C', binWidth: 0.80, hasAshtrayTop: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_platform_bench',
    'metro_ticket_vending_kiosk',
    'railway_departure_signboard',
    'station_umbrella_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_steel', 'transit_blue', 'vintage_station'], 'metro_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.50, 0.90, 0.66);
  const hasAshtrayTop = options.hasAshtrayTop !== undefined ? Boolean(options.hasAshtrayTop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasAshtrayTop, openAmount, nightMode, scale: scaleVal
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
    metro_steel:     { body: '#B8C4D0', frame: '#3A414A', hardware: '#CFD8E3', band: '#3B8C5A', liner: '#2B3038', led: '#FF9E2C' },
    transit_blue:    { body: '#2F6FD6', frame: '#323842', hardware: '#C4CED9', band: '#E6B84C', liner: '#262B33', led: '#00E5FF' },
    vintage_station: { body: '#2E6F40', frame: '#2E333B', hardware: '#D4A24C', band: '#C93B4B', liner: '#2A2826', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.60, 2.35);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyD = 0.48 * S;
  const plinthH = 0.075 * S;
  const bodyH = 0.72 * S;
  const hoodH = 0.19 * S;
  const hoodArchH = 0.085 * S;
  const lidHingeY = plinthH + bodyH;
  const lidHingeZ = -bodyD * 0.48;
  const chuteW = bodyW * 0.68;
  const chuteH = 0.145 * S;
  const ashtrayH = 0.068 * S;
  const topCrownY = hoodH + hoodArchH + (hasAshtrayTop ? ashtrayH : 0.024 * S);

  const L = strictLayout({
    S, bodyW, bodyD, plinthH, bodyH, hoodH, hoodArchH,
    lidHingeY, lidHingeZ, chuteW, chuteH, ashtrayH, topCrownY,
    hasAshtrayTop
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_bin_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.76, metalness: 0.18,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_bin_band', 'cloth_accent', {
    color: pal.band, roughness: 0.46, metalness: 0.06
  });
  const matLiner = makeMat('mat_bin_liner', 'stone_mineral', {
    color: pal.liner, roughness: 0.88, metalness: 0.02
  });
  const matSand = makeMat('mat_bin_sand', 'stone_mineral', {
    color: '#D8C39E', roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#B8E8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.hardware);
    if (matByName.mat_bin_band) matByName.mat_bin_band.color.set(p.band);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.18);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.35);
    }
  });

  // 1. Anchored Platform Plinth & Bolted Floor Flanges
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.045 * S, L.plinthH, L.bodyD + 0.045 * S, 0.014 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.006 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 + 0.022 * S);
      const fz = sz * (L.bodyD * 0.5 + 0.022 * S);
      const flange = makeMesh(`bin_anchor_flange_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matFrame);
      flange.position.set(fx, 0.009 * S, fz);
      animGroup.add(flange);

      const bolt = makeMesh(`bin_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(fx, 0.020 * S, fz);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 2. Main Hollow Bin Cabinet (Upward-Opening Recessed Cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, L.bodyH * 0.78, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.008 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner Removable Liner Bucket Collar & Folded Bag Lip
  const linerRimGeo = makeRecessedPanel(L.bodyW - 0.095 * S, 0.14 * S, L.bodyD - 0.095 * S, 0.016 * S, 0.11 * S, 0.006 * S, { upAxis: '+y' });
  const linerRim = markNamedPart(makeMesh('bin_inner_liner', linerRimGeo, matLiner));
  linerRim.position.set(0, L.lidHingeY - 0.075 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  // 3. Mid-Body Transit Color Band & Corner Rubber Bumpers
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.078 * S, L.bodyD + 0.016 * S, 0.010 * S, 2, smoothVal));
  const bandMesh = markNamedPart(makeMesh('bin_transit_band', bandGeo, matBand));
  bandMesh.position.set(0, L.plinthH + L.bodyH * 0.74, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.90, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`bin_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.plinthH + L.bodyH * 0.48, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 4. Lower Front Service Access Door, Cam-Lock & Handle
  const doorW = L.bodyW * 0.74;
  const doorH = L.bodyH * 0.50;
  const doorD = 0.026 * S;
  const doorGeo = makeRecessedPanel(doorW, doorH, doorD, 0.024 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const doorMesh = markNamedPart(makeMesh('bin_service_door', doorGeo, matBody));
  doorMesh.position.set(0, L.plinthH + doorH * 0.5 + 0.045 * S, L.bodyD * 0.5 + doorD * 0.5 - 0.004 * S);
  animGroup.add(doorMesh);
  doorGeo.dispose();

  const lockProfile = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const camLock = makeMesh('bin_cam_lock', lockProfile, matHardware);
  camLock.rotation.x = Math.PI * 0.5;
  camLock.position.set(doorW * 0.34, L.plinthH + doorH * 0.80 + 0.045 * S, L.bodyD * 0.5 + doorD - 0.004 * S);
  animGroup.add(camLock);
  lockProfile.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const handleBar = makeMesh('bin_door_handle', handleBarGeo, matHardware);
  handleBar.position.set(-doorW * 0.34, L.plinthH + doorH * 0.54 + 0.045 * S, L.bodyD * 0.5 + doorD + 0.008 * S);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  // 5. Front Recycling / Transit Signage Decal (256x256 with explicit maxWidth)
  const matFrontSign = makeCanvasDecal('mat_bin_front_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STATION WASTE', w * 0.5, h * 0.13, w - 28);

    // Stylized recycling arrows triangle
    ctx2d.strokeStyle = '#2E6F40';
    ctx2d.lineWidth = 14;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.34);
    ctx2d.lineTo(w * 0.72, h * 0.70);
    ctx2d.lineTo(w * 0.28, h * 0.70);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('RECYCLE / GENERAL', w * 0.5, h * 0.86, w - 32);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.08 });

  mountSurfaceDecal('bin_front_sign_decal', doorMesh, matFrontSign, [doorW * 0.62, doorH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Back-3/4 Details: Ventilation Louvers, Asset Tag Plate & Wall Cleats
  const ventW = L.bodyW * 0.66;
  const ventH = 0.22 * S;
  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.022 * S, 0.018 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const ventFrame = markNamedPart(makeMesh('bin_back_vent_frame', ventFrameGeo, matFrame));
  ventFrame.position.set(0, L.plinthH + L.bodyH * 0.44, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventW - 0.044 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`bin_back_louver_${i + 1}`, louverGeo, matHardware);
    louver.position.set(0, L.plinthH + L.bodyH * 0.44 + (1.5 - i) * 0.040 * S, -L.bodyD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.35;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const tagPlate = makeMesh('bin_back_id_plate', tagPlateGeo, matHardware);
  tagPlate.position.set(0, L.plinthH + L.bodyH * 0.16, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matBackTag = makeCanvasDecal('mat_bin_back_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PLATFORM-04', w * 0.5, h * 0.38, w - 20);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(28 + b * 14, h * 0.62, b % 3 === 0 ? 7 : 4, h * 0.22);
    }
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('bin_back_tag_decal', tagPlate, matBackTag, [0.16 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Side Details & Asymmetric Right-Side Umbrella-Bag / Ticket Dispenser
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bodyH * 0.52, 0.065 * S, 0.007 * S, 1, 2.8));
  const sideRibL = makeMesh('bin_side_rib_l', sideRibGeo, matHardware);
  sideRibL.position.set(L.bodyW * 0.5 + 0.006 * S, L.plinthH + L.bodyH * 0.42, 0);
  animGroup.add(sideRibL);
  sideRibGeo.dispose();

  const dispW = 0.078 * S;
  const dispH = 0.24 * S;
  const dispD = 0.16 * S;
  const dispGeo = makeRecessedPanel(dispW, dispH, dispD, 0.014 * S, 0.026 * S, 0.006 * S, { face: '-x' });
  const dispMesh = markNamedPart(makeMesh('bin_side_dispenser', dispGeo, matFrame));
  dispMesh.position.set(-L.bodyW * 0.5 - dispW * 0.5 - 0.012 * S, L.plinthH + L.bodyH * 0.52, 0.03 * S);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  for (const [bIdx, by] of [[1, L.plinthH + L.bodyH * 0.60], [2, L.plinthH + L.bodyH * 0.44]]) {
    makeStrutBetween(`bin_dispenser_bracket_${bIdx}`,
      [-L.bodyW * 0.5 + 0.012 * S, by, 0.03 * S],
      [-L.bodyW * 0.5 - 0.024 * S, by, 0.03 * S],
      0.012 * S, matHardware, { parent: animGroup }
    );
  }

  // 8. Rear Barrel Hinge Knuckles (Visual Anchor for lid_pivot)
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.075 * S, 10);
  for (const [hIdx, hx] of [[1, -L.bodyW * 0.30], [2, L.bodyW * 0.30]]) {
    const knuckle = makeMesh(`bin_rear_hinge_${hIdx}`, hingeKnuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 9. Articulated Canopy Hood Lid (Zeroed lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.bodyW + 0.018 * S, L.bodyW + 0.008 * S, L.hoodH, L.bodyD + 0.024 * S, L.bodyD * 0.94, L.hoodArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const hoodMesh = markNamedPart(makeMesh('bin_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.bodyD * 0.48);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Front Hood Rain Visor & Recessed Throw-In Chute Frame
  const hoodVisorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.bodyW * 0.48, 0], [L.bodyW * 0.48, 0], [L.bodyW * 0.44, 0.036 * S], [-L.bodyW * 0.44, 0.036 * S]],
    0.065 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const hoodVisor = makeMesh('bin_hood_visor', hoodVisorGeo, matFrame);
  hoodVisor.position.set(0, L.hoodH - 0.016 * S, L.bodyD + 0.004 * S);
  lidOffset.add(hoodVisor);
  hoodVisorGeo.dispose();

  const chuteFrameGeo = makeRecessedPanel(L.chuteW + 0.044 * S, L.chuteH + 0.034 * S, 0.042 * S, 0.022 * S, 0.028 * S, 0.007 * S, { face: '+z' });
  const chuteFrame = markNamedPart(makeMesh('bin_chute_frame', chuteFrameGeo, matFrame));
  chuteFrame.position.set(0, L.hoodH * 0.48, L.bodyD * 0.96 + 0.012 * S);
  lidOffset.add(chuteFrame);
  chuteFrameGeo.dispose();

  // Secondary Hinged Push-Flap inside Chute
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', lidOffset, [0, L.hoodH * 0.48 + L.chuteH * 0.44, L.bodyD * 0.96 + 0.022 * S], {
    role: 'push_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 8] },
    defaultOpenRatio: 0
  }));
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.012 * S, L.chuteH - 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matHardware));
  flapMesh.position.set(0, -(L.chuteH * 0.44), 0);
  flapPivot.add(flapMesh);
  flapGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('bin_flap_push_decal', flapMesh, matPushDecal, [L.chuteW * 0.54, L.chuteH * 0.52], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: flapPivot
  });

  // Twin Side Hood Cheek Ribs
  const hoodRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.hoodH * 0.78, L.bodyD * 0.68, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`bin_hood_rib_${sx > 0 ? 'l' : 'r'}`, hoodRibGeo, matBand);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.hoodH * 0.52, L.bodyD * 0.48);
    lidOffset.add(rib);
  }
  hoodRibGeo.dispose();

  // Localized Illuminated Transit Status Bar & Protective Glass Lens (<= 10% emissive rule)
  const ledW = L.chuteW * 0.52;
  const ledBarGeo = makeRoundedBox(ledW, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.8);
  const ledBar = markNamedPart(makeMesh('bin_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.hoodH + 0.002 * S, L.bodyD + 0.024 * S);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  const ledLensGeo = makeRoundedBox(ledW + 0.012 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  const ledLens = makeMesh('bin_led_lens', ledLensGeo, matGlass, false);
  ledLens.position.set(0, L.hoodH + 0.002 * S, L.bodyD + 0.036 * S);
  lidOffset.add(ledLens);
  ledLensGeo.dispose();

  // 10. Structural Toggle: Top Recessed Ashtray / Snuffer Crown vs. Heritage Roof Finial
  if (L.hasAshtrayTop) {
    const trayW = L.bodyW * 0.62;
    const trayD = L.bodyD * 0.56;
    const trayGeo = makeRecessedPanel(trayW, L.ashtrayH, trayD, 0.024 * S, L.ashtrayH * 0.58, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('bin_ashtray_basin', trayGeo, matFrame));
    trayMesh.position.set(0, L.hoodH + L.hoodArchH + L.ashtrayH * 0.36, L.bodyD * 0.48);
    lidOffset.add(trayMesh);
    trayGeo.dispose();

    const sandGeo = makeRoundedBox(trayW - 0.056 * S, 0.016 * S, trayD - 0.056 * S, 0.004 * S, 1, 2.8);
    const sandMesh = makeMesh('bin_ashtray_sand', sandGeo, matSand);
    sandMesh.position.set(0, L.hoodH + L.hoodArchH + L.ashtrayH * 0.42, L.bodyD * 0.48);
    lidOffset.add(sandMesh);
    sandGeo.dispose();

    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW - 0.052 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8));
    for (let g = -1; g <= 1; g++) {
      const grateBar = makeMesh(`bin_ashtray_grate_${g + 2}`, grateGeo, matHardware);
      grateBar.position.set(0, L.hoodH + L.hoodArchH + L.ashtrayH * 0.72, L.bodyD * 0.48 + g * (trayD * 0.22));
      lidOffset.add(grateBar);
    }
    grateGeo.dispose();
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.028 * S, 0.056 * S, 0.009 * S, 1, 2.6));
    const finialMesh = markNamedPart(makeMesh('bin_roof_finial', finialGeo, matHardware));
    finialMesh.position.set(0, L.hoodH + L.hoodArchH + 0.006 * S, L.bodyD * 0.48);
    lidOffset.add(finialMesh);
    finialGeo.dispose();

    const capRivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [rIdx, rx] of [[1, -L.bodyW * 0.26], [2, L.bodyW * 0.26]]) {
      const rCap = makeMesh(`bin_finial_rivet_${rIdx}`, capRivetGeo, matFrame);
      rCap.position.set(rx, L.hoodH + L.hoodArchH + 0.020 * S, L.bodyD * 0.48);
      lidOffset.add(rCap);
    }
    capRivetGeo.dispose();
  }

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.bodyH * 0.66, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.topCrownY, L.bodyD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lidHingeY + L.hoodH * 0.48, L.bodyD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_trash_can_body',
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