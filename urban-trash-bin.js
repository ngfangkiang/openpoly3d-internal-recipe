// Asset: urban_trash_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_trash_bin',
  name: 'Urban Trash Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'trash', 'bin', 'waste', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bin cavity for bagged waste, pickups, or odor VFX',
    top_stack: 'Top crown of the hinged dome lid for resting cups, flyers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_green',
      options: ['metro_green', 'civic_slate', 'recycle_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    hasSideAshtray: {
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
      label: 'Metro Green Street Bin',
      values: { colorway: 'metro_green', accentColor: '', binHeight: 0.96, hasSideAshtray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Bin',
      values: { colorway: 'civic_slate', accentColor: '', binHeight: 0.78, hasSideAshtray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Recycling Station',
      values: { colorway: 'recycle_blue', accentColor: '', binHeight: 1.14, hasSideAshtray: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Solar Sensor Bin',
      values: { colorway: 'civic_slate', accentColor: '#00E5FF', binHeight: 0.98, hasSideAshtray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Blue Utility Bin',
      values: { colorway: 'recycle_blue', accentColor: '#FF9E2C', binHeight: 1.04, hasSideAshtray: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_recycling_bin',
    'sidewalk_metal_bench',
    'urban_fire_hydrant',
    'street_bollard_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_green', 'civic_slate', 'recycle_blue'], 'metro_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.78, 1.16, 0.96);
  const hasSideAshtray = options.hasSideAshtray !== undefined ? Boolean(options.hasSideAshtray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideAshtray, openAmount, nightMode, scale: scaleVal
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
    metro_green:  { body: '#2F6E4E', trim: '#363D47', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', bag: '#343B44', led: '#3FB950', decalBg: '#23543B' },
    civic_slate:  { body: '#525B66', trim: '#2E343D', steel: '#C0CBD6', brass: '#D9A74A', rubber: '#22262B', bag: '#2D343D', led: '#FF9E2C', decalBg: '#39414A' },
    recycle_blue: { body: '#2C64A8', trim: '#343C47', steel: '#C2CDD8', brass: '#E0B152', rubber: '#242930', bag: '#2F3845', led: '#00E5FF', decalBg: '#1E4A7E' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const plinthH = 0.062 * S;
  const footH = 0.024 * S;
  const lidBaseH = 0.088 * S;
  const lidArchH = 0.135 * S;
  const bodyH = Math.max(0.42 * S, totalH - plinthH - lidBaseH - lidArchH);
  const bodyW = 0.54 * S;
  const bodyD = 0.48 * S;
  const wallThick = 0.044 * S;
  const lidHingeY = plinthH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rRivet = 0.009 * S;
  const rPin = 0.011 * S;
  const rAshtray = 0.056 * S;
  const ashtrayH = 0.28 * S;
  const ashtrayX = bodyW * 0.5 + rAshtray + 0.052 * S;
  const ashtrayY = plinthH + bodyH * 0.62;

  const L = strictLayout({
    S, totalH, plinthH, footH, lidBaseH, lidArchH,
    bodyH, bodyW, bodyD, wallThick, lidHingeY, lidHingeZ,
    rRivet, rPin, rAshtray, ashtrayH, ashtrayX, ashtrayY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bin_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.34, hdrMetalness: 0.56,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBag = makeMat('mat_bin_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matCup = makeMat('mat_bin_cup', 'primary_surface', {
    color: '#EDE4D3', roughness: 0.72, metalness: 0.0
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_green;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_bag) matByName.mat_bin_bag.color.set(p.bag);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(eHex);
      setDayEmissive(matByName.mat_bin_led, eHex, 0.16);
      setNightEmissive(matByName.mat_bin_led, eHex, 1.35);
    }
  });

  // 1. Grounded Plinth & Bolted Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.056 * S, L.plinthH, L.bodyD + 0.056 * S, 0.014 * S, 2, L.smoothness, 0.96));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 + 0.016 * S);
      const fz = sz * (L.bodyD * 0.5 + 0.016 * S);
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`bin_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(fx + sx * 0.012 * S, L.footH + 0.005 * S, fz + sz * 0.012 * S);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // 2. Main Hollow Bin Body (Upward Recessed Cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.bodyH * 0.80, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upper & lower reinforcing collar bands (stepped proud to prevent Z-fighting)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.026 * S, 0.042 * S, L.bodyD + 0.026 * S, 0.012 * S, 2, L.smoothness));
  const lowerCollar = markNamedPart(makeMesh('bin_lower_collar', collarGeo, matTrim));
  lowerCollar.position.set(0, L.plinthH + 0.036 * S, 0);
  animGroup.add(lowerCollar);

  const upperCollarGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW + 0.032 * S, 0.048 * S, L.bodyD + 0.032 * S, L.wallThick + 0.010 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' }));
  const upperCollar = markNamedPart(makeMesh('bin_upper_collar', upperCollarGeo, matTrim));
  upperCollar.position.set(0, L.lidHingeY - 0.024 * S, 0);
  animGroup.add(upperCollar);
  collarGeo.dispose();
  upperCollarGeo.dispose();

  // Vertical protective corner bumpers & side ribs
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH - 0.06 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`bin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBumperGeo, matTrim);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.plinthH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`bin_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.lidHingeY - 0.024 * S, sz * (L.bodyD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  cornerBumperGeo.dispose();
  rivetGeo.dispose();

  // Side vertical fluted slats (left & right faces)
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bodyH * 0.68, 0.034 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const [si, szOff] of [-0.12, 0.0, 0.12].entries()) {
      const slat = makeMesh(`bin_side_slat_${sx > 0 ? 'l' : 'r'}_${si + 1}`, slatGeo, matTrim);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.plinthH + L.bodyH * 0.5, szOff * S);
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 3. Front Service Door Detail, Cam Lock & Civic Waste Decal (+Z)
  const frontFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, L.bodyH * 0.34, 0.018 * S, 0.007 * S, 1, 2.6));
  const frontDoorPanel = markNamedPart(makeMesh('bin_front_service_panel', frontFrameGeo, matTrim));
  frontDoorPanel.position.set(0, L.plinthH + L.bodyH * 0.25, L.bodyD * 0.5 + 0.005 * S);
  animGroup.add(frontDoorPanel);
  frontFrameGeo.dispose();

  const lockBezelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const lockBezel = markNamedPart(makeMesh('bin_front_lock', lockBezelGeo, matBrass));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(L.bodyW * 0.26, L.plinthH + L.bodyH * 0.33, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const frontHandleGeo = makeTaperedTube([
    [-0.065 * S, 0, -0.012 * S],
    [-0.065 * S, 0, 0.026 * S],
    [0.065 * S, 0, 0.026 * S],
    [0.065 * S, 0, -0.012 * S]
  ], 0.010 * S, 16, 8);
  const frontHandle = markNamedPart(makeMesh('bin_front_handle', frontHandleGeo, matSteel));
  frontHandle.position.set(0, L.plinthH + L.bodyH * 0.33, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(frontHandle);
  frontHandleGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2F5F8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.26, h * 0.5, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillRect(w * 0.26 - 16, h * 0.5 - 12, 32, 30);
    ctx2d.fillRect(w * 0.26 - 22, h * 0.5 - 22, 44, 8);
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE', w * 0.44, h * 0.42, w * 0.46);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillStyle = '#D4E4F0';
    ctx2d.fillText('CITY SANITATION', w * 0.44, h * 0.68, w * 0.46);
  }, { width: 512, height: 256, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('bin_front_signage', bodyMesh, matFrontDecal, [L.bodyW * 0.72, L.bodyH * 0.32], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.19],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Back-3/4 Polish: Rear Louvers, Asset Plate & Twin Hinge Knuckles (-Z)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.58, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`bin_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.plinthH + L.bodyH * (0.24 + li * 0.085), -L.bodyD * 0.5 - 0.005 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_bin_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-042', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('bin_rear_id_plate', bodyMesh, matRearPlate, [L.bodyW * 0.44, L.bodyH * 0.16], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 8);
  for (const [hi, hx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${hi + 1}`, knuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`bin_hinge_pin_${hi + 1}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.016 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // 5. Foot Pedal Mechanism (Front Plinth)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.plinthH * 0.52, L.bodyD * 0.5 + 0.016 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] }
  }));
  const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.082 * S, 0.006 * S, 1, 2.6));
  const pedalArm = makeMesh('bin_pedal_plate', pedalArmGeo, matSteel);
  pedalArm.position.set(0, 0, 0.032 * S);
  pedalPivot.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.012 * S, 0.046 * S, 0.004 * S, 1, 2.5));
  const pedalPad = makeMesh('bin_pedal_rubber_pad', pedalPadGeo, matRubber);
  pedalPad.position.set(0, 0.013 * S, 0.044 * S);
  pedalPivot.add(pedalPad);
  pedalPadGeo.dispose();

  // 6. Interior Sculpted Trash Bag & Discarded Cup (Strictly below lidHingeY)
  const bagGeo = makeSmoothBlob(L.bodyW * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.08, scaleY: 0.92, scaleZ: 0.96, seed: 19
  });
  const bagMesh = markNamedPart(makeMesh('bin_trash_bag', bagGeo, matBag));
  bagMesh.position.set(0, L.plinthH + L.bodyH * 0.54, 0);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  const bagKnotGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0.005 * S], [0.022 * S, 0.042 * S], [0.056 * S, 0.082 * S], [0.018 * S, 0.095 * S], [0, 0.092 * S]
  ], 10);
  const bagKnot = makeMesh('bin_trash_bag_knot', bagKnotGeo, matBag);
  bagKnot.position.set(-0.02 * S, L.plinthH + L.bodyH * 0.78, -0.01 * S);
  bagKnot.rotation.set(0.12, 0.4, -0.15);
  animGroup.add(bagKnot);
  bagKnotGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.038 * S, 0.105 * S], [0.042 * S, 0.112 * S], [0.036 * S, 0.116 * S], [0, 0.112 * S]
  ], 12);
  const cupMesh = makeMesh('bin_discarded_cup', cupGeo, matCup);
  cupMesh.position.set(0.08 * S, L.plinthH + L.bodyH * 0.76, 0.04 * S);
  cupMesh.rotation.set(0.55, 0.3, -0.45);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 7. Asymmetric Side-Mounted Stainless Ashtray Module (Structure Knob)
  if (hasSideAshtray) {
    const ashBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rAshtray * 0.92, 0],
      [L.rAshtray, 0.014 * S],
      [L.rAshtray, L.ashtrayH - 0.016 * S],
      [L.rAshtray * 1.06, L.ashtrayH - 0.006 * S],
      [L.rAshtray * 1.06, L.ashtrayH],
      [L.rAshtray * 0.65, L.ashtrayH],
      [L.rAshtray * 0.55, L.ashtrayH - 0.018 * S],
      [0, L.ashtrayH - 0.018 * S]
    ], 16);
    const ashCan = markNamedPart(makeMesh('bin_side_ashtray', ashBodyGeo, matSteel));
    ashCan.position.set(L.ashtrayX, L.ashtrayY - L.ashtrayH * 0.5, 0);
    animGroup.add(ashCan);
    ashBodyGeo.dispose();

    const ashBandGeo = makeLatheProfile([
      [0, 0], [L.rAshtray * 1.05, 0], [L.rAshtray * 1.05, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const ashBand = makeMesh('bin_ashtray_band', ashBandGeo, matTrim);
    ashBand.position.set(L.ashtrayX, L.ashtrayY - L.ashtrayH * 0.15, 0);
    animGroup.add(ashBand);
    ashBandGeo.dispose();

    for (const [bi, byOff] of [-0.085 * S, 0.085 * S].entries()) {
      makeStrutBetween(
        `bin_ashtray_bracket_${bi + 1}`,
        [L.bodyW * 0.5 - 0.015 * S, L.ashtrayY + byOff, 0],
        [L.ashtrayX - L.rAshtray * 0.75, L.ashtrayY + byOff, 0],
        0.013 * S,
        matTrim,
        { parent: animGroup, radialSeg: 8 }
      );
    }
  }

  // 8. Hinged Hollow Vaulted Dome Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.bodyW + 0.030 * S, L.bodyW - 0.010 * S, L.lidBaseH,
    L.bodyD + 0.030 * S, L.bodyD - 0.010 * S, L.lidArchH,
    { hollow: true, wallThickness: 0.030 * S }
  );
  const lidMesh = markNamedPart(makeMesh('bin_lid_hood', lidGeo, matBody));
  lidMesh.position.set(0, L.lidBaseH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin reinforcing dome straps (strictly hollow so zero interior clip)
  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.046 * S, L.lidBaseH + 0.012 * S,
    L.bodyD + 0.046 * S, L.bodyD + 0.008 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [si, sx] of [-L.bodyW * 0.28, L.bodyW * 0.28].entries()) {
    const strap = makeMesh(`bin_lid_strap_${si + 1}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidBaseH * 0.5, L.bodyD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Top-down crown spine & rain cap bar
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.82, 0.024 * S, 0.058 * S, 0.008 * S, 1, 2.6));
  const crownBar = markNamedPart(makeMesh('bin_lid_crown_bar', crownGeo, matTrim));
  crownBar.position.set(0, L.lidBaseH + L.lidArchH + 0.006 * S, L.bodyD * 0.5);
  lidOffset.add(crownBar);
  crownGeo.dispose();

  // Front push-in waste chute bezel & rubber flap bumper
  const chuteBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.66, L.lidBaseH * 0.84, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }));
  const chuteBezel = markNamedPart(makeMesh('bin_lid_chute_bezel', chuteBezelGeo, matSteel));
  chuteBezel.position.set(0, L.lidBaseH * 0.68, L.bodyD + 0.014 * S);
  chuteBezel.rotation.x = -0.18;
  lidOffset.add(chuteBezel);
  chuteBezelGeo.dispose();

  const lidHandleGeo = makeTaperedTube([
    [-0.085 * S, 0, -0.010 * S],
    [-0.085 * S, 0, 0.032 * S],
    [0.085 * S, 0, 0.032 * S],
    [0.085 * S, 0, -0.010 * S]
  ], 0.010 * S, 16, 8);
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matRubber));
  lidHandle.position.set(0, L.lidBaseH * 0.24, L.bodyD + 0.018 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Localized Solar Night-Visibility LED Status Bar (<= 10% accent budget)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const ledBezel = markNamedPart(makeMesh('bin_solar_led_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(0, L.lidBaseH + L.lidArchH * 0.72, L.bodyD * 0.90);
  ledBezel.rotation.x = -0.42;
  lidOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bodyW * 0.34, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('bin_solar_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.lidBaseH + L.lidArchH * 0.72, L.bodyD * 0.90 + 0.009 * S);
  ledStrip.rotation.x = -0.42;
  lidOffset.add(ledStrip);
  ledStripGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidBaseH + L.lidArchH + 0.018 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_urban_trash_bin',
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