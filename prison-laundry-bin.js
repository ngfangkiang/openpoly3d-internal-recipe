// Asset: prison_laundry_bin | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Institutional rolling steel prison laundry cart with hollow vaulted hinged lid, casters, and toggleable uniform pile.

export const meta = {
  id: 'prison_laundry_bin',
  name: 'Prison Laundry Bin',
  pack: 'prison_escape',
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
  affordances: ['placeable_floor', 'openable_container', 'hideable_prop', 'customizable_colorway'],
  sceneTags: ['prison', 'laundry', 'bin', 'cart', 'industrial', 'escape', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow laundry tub for hidden contraband, uniforms, or quest pickups',
    top_stack: 'Top crown of closed lid for stacking folded linens, clipboards, or small props',
    slot_1: 'Side push-handle rail mount for hanging tags, clipboards, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'penitentiary_steel',
      options: ['penitentiary_steel', 'olive_drab', 'vintage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.18,
      step: 0.05
    },
    hasLaundryPile: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cellblock Rolling Bin',
      values: { colorway: 'penitentiary_steel', accentColor: '', binWidth: 0.92, hasLaundryPile: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cart',
      values: { colorway: 'olive_drab', accentColor: '', binWidth: 0.72, hasLaundryPile: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Laundry Trolley',
      values: { colorway: 'vintage_enamel', accentColor: '', binWidth: 1.18, hasLaundryPile: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Escape Cart',
      values: { colorway: 'penitentiary_steel', accentColor: '#00E5FF', binWidth: 0.96, hasLaundryPile: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Utility Bin',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', binWidth: 1.10, hasLaundryPile: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_cell_door',
    'industrial_washing_machine',
    'folded_prison_jumpsuit',
    'warden_security_clipboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['penitentiary_steel', 'olive_drab', 'vintage_enamel'], 'penitentiary_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.72, 1.18, 0.92);
  const hasLaundryPile = options.hasLaundryPile !== undefined ? Boolean(options.hasLaundryPile) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasLaundryPile, openAmount, nightMode, scale: scaleVal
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
    penitentiary_steel: {
      tub: '#687686', frame: '#3A424D', hardware: '#B8C4D0', rubber: '#2B3038',
      jumpsuit: '#E66A2C', linen: '#DCD6C8', brass: '#D4A24C', led: '#FF9E2C'
    },
    olive_drab: {
      tub: '#5F6E56', frame: '#384034', hardware: '#ADB6A8', rubber: '#2A2E2A',
      jumpsuit: '#D96426', linen: '#E2DCCB', brass: '#C99A44', led: '#3FB950'
    },
    vintage_enamel: {
      tub: '#7E959C', frame: '#444C54', hardware: '#C4CDD6', rubber: '#31353B',
      jumpsuit: '#EE7430', linen: '#E8E3D5', brass: '#DEB054', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.penitentiary_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const binW = binWidth * S;
  const binD = 0.60 * S;
  const binH = 0.62 * S;
  const wallT = 0.048 * S;
  const rWheel = 0.064 * S;
  const wheelW = 0.042 * S;
  const casterClearY = rWheel * 2 + 0.022 * S;
  const chassisH = 0.054 * S;
  const tubBotY = casterClearY + chassisH - 0.012 * S;
  const lidHingeY = tubBotY + binH;
  const lidHingeZ = -binD * 0.5;
  const lidH = 0.072 * S;
  const archH = 0.068 * S;
  const innerW = binW - wallT * 2;
  const innerD = binD - wallT * 2;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, binW, binD, binH, wallT, rWheel, wheelW, casterClearY, chassisH,
    tubBotY, lidHingeY, lidHingeZ, lidH, archH, innerW, innerD, smoothness
  });

  const matTub = makeMat('mat_bin_tub', 'primary_surface', {
    color: pal.tub, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_bin_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_bin_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBumper = makeMat('mat_bin_bumper', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matJumpsuit = makeMat('mat_bin_jumpsuit', 'cloth_accent', {
    color: pal.jumpsuit, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLinen = makeMat('mat_bin_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.penitentiary_steel;
    const nextLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_tub) matByName.mat_bin_tub.color.set(p.tub);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_hardware) matByName.mat_bin_hardware.color.set(p.hardware);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_bumper) matByName.mat_bin_bumper.color.set(p.rubber);
    if (matByName.mat_bin_jumpsuit) matByName.mat_bin_jumpsuit.color.set(p.jumpsuit);
    if (matByName.mat_bin_linen) matByName.mat_bin_linen.color.set(p.linen);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(nextLed);
      setDayEmissive(matByName.mat_bin_led, nextLed, 0.22);
      setNightEmissive(matByName.mat_bin_led, nextLed, 1.45);
    }
  });

  // Primary hollow steel tub body
  const tubGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallT, L.binH * 0.78, 0.016 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('bin_tub_body', tubGeo, matTub));
  tubMesh.position.set(0, L.tubBotY + L.binH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Lower steel chassis plinth
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.binW + 0.036 * S, L.chassisH, L.binD + 0.036 * S, 0.014 * S, 2, L.smoothness
  ));
  const chassisMesh = markNamedPart(makeMesh('bin_chassis_base', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.casterClearY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Top rim bumper collar (4 non-overlapping rails proud of tub walls)
  const rimH = 0.032 * S;
  const rimThick = 0.022 * S;
  const rimY = L.lidHingeY - rimH * 0.5 - 0.006 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.028 * S, rimH, rimThick, 0.008 * S, 1, L.smoothness));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matFrame);
    rail.position.set(0, rimY, sz * (L.binD * 0.5 + rimThick * 0.32));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.binD - 0.012 * S, 0.008 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matFrame);
    rail.position.set(sx * (L.binW * 0.5 + rimThick * 0.32), rimY, 0);
    animGroup.add(rail);
  }
  rimSideGeo.dispose();

  // Four corner bumpers + swivel caster assemblies
  const casterX = L.binW * 0.5 - 0.105 * S;
  const casterZ = L.binD * 0.5 - 0.105 * S;
  const halfWW = L.wheelW * 0.5;
  const wheelGeo = makeLatheProfile([
    [0, -halfWW],
    [L.rWheel * 0.72, -halfWW],
    [L.rWheel, -halfWW * 0.76],
    [L.rWheel, halfWW * 0.76],
    [L.rWheel * 0.72, halfWW],
    [0, halfWW]
  ], 16);
  const hubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, L.wheelW + 0.012 * S, 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.024 * S, L.rWheel * 1.15, 0.056 * S, 0.008 * S, 1, 2.8));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.8));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.chassisH + 0.012 * S, 0.072 * S, 0.018 * S, 2, 2.3));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterX;
      const cz = sz * casterZ;

      const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matHardware);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const fork = makeMesh(`caster_fork_${tag}`, forkGeo, matHardware);
      fork.position.set(cx, L.rWheel + L.rWheel * 0.62, cz);
      animGroup.add(fork);

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matHardware);
      plate.position.set(cx, L.casterClearY + 0.004 * S, cz);
      animGroup.add(plate);

      const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.binW * 0.5 + 0.014 * S), L.casterClearY + L.chassisH * 0.5, sz * (L.binD * 0.5 + 0.014 * S));
      animGroup.add(bumper);
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); plateGeo.dispose(); bumperGeo.dispose();

  // Vertical reinforcement ribs & 1.5x domed rivets (front, back, and sides)
  const ribH = L.binH - 0.068 * S;
  const ribFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, ribH, 0.022 * S, 0.007 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const ribXOff = L.binW * 0.30;

  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const tag = `${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`;
      const rib = makeMesh(`bin_rib_${tag}`, ribFBGeo, matFrame);
      rib.position.set(sx * ribXOff, L.tubBotY + L.binH * 0.48, sz * (L.binD * 0.5 + 0.006 * S));
      animGroup.add(rib);

      for (const ry of [L.tubBotY + 0.07 * S, L.lidHingeY - 0.075 * S]) {
        const rv = makeMesh(`bin_rivet_${tag}_${ry > L.tubBotY + 0.2 * S ? 't' : 'b'}`, rivetGeo, matHardware);
        rv.position.set(sx * ribXOff, ry, sz * (L.binD * 0.5 + 0.016 * S));
        animGroup.add(rv);
      }
    }
  }
  ribFBGeo.dispose();

  const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, ribH, 0.044 * S, 0.007 * S, 1, L.smoothness));
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.binD * 0.32, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sRib = makeMesh(`bin_side_rib_${sideTag}`, ribSideGeo, matFrame);
    sRib.position.set(sx * (L.binW * 0.5 + 0.006 * S), L.tubBotY + L.binH * 0.48, 0);
    animGroup.add(sRib);

    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`bin_vent_${sideTag}_${vi + 1}`, ventGeo, matBumper);
      vent.position.set(sx * (L.binW * 0.5 + 0.005 * S), L.tubBotY + (0.14 + vi * 0.055) * S, 0);
      animGroup.add(vent);
    }

    // Sculpted tubular side push handle (keeps rear hinge sweep clear)
    const handleY = L.lidHingeY - 0.115 * S;
    const hOut = 0.072 * S;
    const hHalfZ = L.binD * 0.26;
    const handlePts = [
      [sx * (L.binW * 0.5 - 0.012 * S), handleY, -hHalfZ],
      [sx * (L.binW * 0.5 + hOut), handleY, -hHalfZ * 0.88],
      [sx * (L.binW * 0.5 + hOut), handleY, hHalfZ * 0.88],
      [sx * (L.binW * 0.5 - 0.012 * S), handleY, hHalfZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.016 * S, 16, 10, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`bin_push_handle_${sideTag}`, handleGeo, matHardware));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  ribSideGeo.dispose(); ventGeo.dispose(); rivetGeo.dispose();

  // Front security latch, brass padlock & RFID status LED affordance
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.052 * S], [0.068 * S, 0.052 * S], [0.056 * S, -0.068 * S], [-0.056 * S, -0.068 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('bin_front_latch_plate', latchPlateGeo, matHardware));
  latchPlate.position.set(0, L.lidHingeY - 0.064 * S, L.binD * 0.5 + 0.010 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.060 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const padlockBody = markNamedPart(makeMesh('bin_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(0, L.lidHingeY - 0.118 * S, L.binD * 0.5 + 0.026 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const shackleGeo = makeTaperedTube([
    [-0.015 * S, L.lidHingeY - 0.095 * S, L.binD * 0.5 + 0.026 * S],
    [-0.015 * S, L.lidHingeY - 0.068 * S, L.binD * 0.5 + 0.026 * S],
    [0, L.lidHingeY - 0.058 * S, L.binD * 0.5 + 0.026 * S],
    [0.015 * S, L.lidHingeY - 0.068 * S, L.binD * 0.5 + 0.026 * S],
    [0.015 * S, L.lidHingeY - 0.095 * S, L.binD * 0.5 + 0.026 * S]
  ], 0.006 * S, 12, 8, { capEnds: true });
  const shackleMesh = makeMesh('bin_padlock_shackle', shackleGeo, matHardware);
  animGroup.add(shackleMesh);
  shackleGeo.dispose();

  const rfidBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const rfidBox = markNamedPart(makeMesh('bin_rfid_tag', rfidBoxGeo, matFrame));
  rfidBox.position.set(L.binW * 0.16, L.lidHingeY - 0.072 * S, L.binD * 0.5 + 0.012 * S);
  animGroup.add(rfidBox);
  rfidBoxGeo.dispose();

  const ledGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledMesh = markNamedPart(makeMesh('bin_rfid_led', ledGeo, matLed, false));
  ledMesh.position.set(L.binW * 0.16, L.lidHingeY - 0.072 * S, L.binD * 0.5 + 0.020 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear hinge knuckles & inspection louver plate for back_34 detail
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.078 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.binW * 0.30, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.34, L.binH * 0.24, 0.018 * S, 0.006 * S, 1, 2.8));
  const rearPlate = makeMesh('bin_rear_inspection_plate', rearPlateGeo, matFrame);
  rearPlate.position.set(0, L.tubBotY + L.binH * 0.28, -L.binD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Institutional front & rear stencil decals
  const matFrontDecal = makeCanvasDecal('mat_bin_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A832';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL BLOCK B', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E6A832';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LAUNDRY #04', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('bin_front_stencil_decal', tubMesh, matFrontDecal, [L.binW * 0.42, L.binH * 0.32], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_bin_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#313740';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECEF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOC CART-04', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('bin_rear_stencil_decal', tubMesh, matRearDecal, [L.binW * 0.38, L.binH * 0.22], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Optional interior prison laundry pile (stays safely inside hollow lid envelope)
  if (hasLaundryPile) {
    const baseMoundGeo = makeSmoothBlob(L.innerD * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.8,
      scaleX: (L.innerW / L.innerD) * 1.12, scaleY: 0.56, scaleZ: 0.92, seed: 11
    });
    const baseMound = markNamedPart(makeMesh('laundry_linen_mound', baseMoundGeo, matLinen));
    baseMound.position.set(0, L.tubBotY + L.binH * 0.58, 0);
    animGroup.add(baseMound);
    baseMoundGeo.dispose();

    const orangePileGeo = makeSmoothBlob(L.innerD * 0.24, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.85, seed: 23
    });
    const orangePile = markNamedPart(makeMesh('laundry_jumpsuit_mound', orangePileGeo, matJumpsuit));
    orangePile.position.set(-L.innerW * 0.14, L.tubBotY + L.binH * 0.78, 0.04 * S);
    orangePile.rotation.y = 0.28;
    animGroup.add(orangePile);
    orangePileGeo.dispose();

    const foldGeo = makeRoundedBox(L.innerW * 0.30, 0.085 * S, L.innerD * 0.34, 0.028 * S, 2, 2.2);
    const foldConfigs = [
      ['laundry_folded_jumpsuit_1', L.innerW * 0.18, L.tubBotY + L.binH * 0.78, -0.04 * S, 0.08, -0.22, 0.06, matJumpsuit],
      ['laundry_folded_linen_1', L.innerW * 0.15, L.tubBotY + L.binH * 0.88, -0.02 * S, -0.06, 0.14, -0.05, matLinen],
      ['laundry_folded_jumpsuit_2', -L.innerW * 0.06, L.tubBotY + L.binH * 0.86, 0.08 * S, 0.05, 0.35, -0.08, matJumpsuit]
    ];
    for (const [fName, fx, fy, fz, rx, ry, rz, fMat] of foldConfigs) {
      const fMesh = makeMesh(fName, foldGeo, fMat);
      fMesh.position.set(fx, fy, fz);
      fMesh.rotation.set(rx, ry, rz);
      animGroup.add(fMesh);
    }
    foldGeo.dispose();
  }

  // Zeroed rear-hinged lid pivot & hollow vaulted lid assembly
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidW = L.binW + 0.020 * S;
  const lidD = L.binD + 0.020 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW * 1.01, L.lidH, lidD, lidD * 1.01, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidGeo, matTub));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.056 * S, 0.060 * S, L.lidH + 0.014 * S, lidD + 0.018 * S, lidD + 0.022 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const sx of [-1, 1]) {
    const band = makeMesh(`bin_lid_band_${sx > 0 ? 'l' : 'r'}`, lidBandGeo, matFrame);
    band.position.set(sx * L.binW * 0.30, L.lidH * 0.5, L.binD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Lid front lift handle & latch hasp
  const lidHandlePts = [
    [-0.085 * S, L.lidH * 0.42, lidD - 0.008 * S],
    [-0.085 * S, L.lidH * 0.42, lidD + 0.044 * S],
    [0.085 * S, L.lidH * 0.42, lidD + 0.044 * S],
    [0.085 * S, L.lidH * 0.42, lidD - 0.008 * S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.012 * S, 14, 8, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matHardware));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const hasp = makeMesh('bin_lid_hasp', haspGeo, matHardware);
  hasp.position.set(0, -0.008 * S, lidD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_bin_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#38404B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6A832';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SORTED LINENS', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 80, roughness: 0.44, metalness: 0.10 });
  mountSurfaceDecal('bin_lid_top_stencil', lidMesh, matTopDecal, [L.binW * 0.36, L.binD * 0.20], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Strongly-bound sockets & physics collider
  addSocket('interior_socket', animGroup, [0, L.tubBotY + L.binH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.binW * 0.5 + 0.072 * S, L.lidHingeY - 0.115 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_laundry_bin',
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