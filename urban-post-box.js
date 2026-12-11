// Asset: urban_post_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Stylized Vinyl Street Post Box
export const meta = {
  id: 'urban_post_box',
  name: 'Urban Post Box',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'civic_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'postbox', 'mailbox', 'signage', 'prop', 'civic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower mail collection chamber for letters, parcels, or quest items',
    top_stack: 'Top of vaulted rain roof or civic lamp cap for perched birds or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_red',
      options: ['royal_red', 'civic_blue', 'vintage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.05,
      max: 1.55,
      step: 0.05
    },
    hasTopLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideRack: {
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
      label: 'Classic Red Post Box',
      values: { colorway: 'royal_red', accentColor: '', boxHeight: 1.28, hasTopLamp: true, hasSideRack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Park Pillar',
      values: { colorway: 'vintage_green', accentColor: '', boxHeight: 1.05, hasTopLamp: false, hasSideRack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Metro Express Box',
      values: { colorway: 'civic_blue', accentColor: '', boxHeight: 1.55, hasTopLamp: true, hasSideRack: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Post Box',
      values: { colorway: 'civic_blue', accentColor: '#00E5FF', boxHeight: 1.30, hasTopLamp: true, hasSideRack: false, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Heritage Side-Rack Box',
      values: { colorway: 'vintage_green', accentColor: '#FF9E2C', boxHeight: 1.20, hasTopLamp: false, hasSideRack: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_street_lamp',
    'urban_trash_bin',
    'city_bus_stop_sign',
    'newspaper_vending_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeVaultedChestBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_red', 'civic_blue', 'vintage_green'], 'royal_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 1.05, 1.55, 1.28);
  const hasTopLamp = options.hasTopLamp !== undefined ? Boolean(options.hasTopLamp) : true;
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasTopLamp, hasSideRack, openAmount, nightMode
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
    royal_red:     { body: '#C93B4B', plinth: '#343B44', trim: '#D4A24C', interior: '#272B33', paper: '#FFF6E5', glow: '#FF9E2C', seal: '#C93B4B' },
    civic_blue:    { body: '#2F6FD6', plinth: '#2E343D', trim: '#B8C4D0', interior: '#232830', paper: '#F2F6FA', glow: '#00E5FF', seal: '#2F6FD6' },
    vintage_green: { body: '#2E6F40', plinth: '#3B3632', trim: '#CFA049', interior: '#262420', paper: '#F7EEDB', glow: '#FFB347', seal: '#B84A39' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16;
  const capH = 0.064;
  const archH = 0.115;
  const bodyW = 0.50;
  const bodyD = 0.44;
  const plinthW = bodyW + 0.12;
  const plinthD = bodyD + 0.12;
  const usableBodyH = boxHeight - plinthH - capH - archH;
  const lowerH = usableBodyH * 0.62;
  const upperH = usableBodyH * 0.38;
  const upperW = bodyW - 0.014;
  const upperD = bodyD - 0.014;
  const midCollarY = plinthH + lowerH;
  const roofBaseY = plinthH + lowerH + upperH;
  const doorW = bodyW - 0.082;
  const doorH = lowerH - 0.086;
  const doorThick = 0.028;
  const doorCenterY = plinthH + lowerH * 0.5;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = bodyD * 0.5 + 0.008;
  const chuteW = upperW * 0.72;
  const chuteH = 0.088;
  const chuteCenterY = midCollarY + upperH * 0.54;
  const chuteHingeY = chuteCenterY + chuteH * 0.46;
  const chuteHingeZ = upperD * 0.5 + 0.014;
  const lampBaseY = roofBaseY + capH + archH - 0.012;
  const lampH = hasTopLamp ? 0.185 : 0.088;

  const L = strictLayout({
    boxHeight, plinthH, capH, archH, bodyW, bodyD, plinthW, plinthD,
    lowerH, upperH, upperW, upperD, midCollarY, roofBaseY,
    doorW, doorH, doorThick, doorCenterY, doorHingeX, doorHingeZ,
    chuteW, chuteH, chuteCenterY, chuteHingeY, chuteHingeZ,
    lampBaseY, lampH, hasTopLamp, hasSideRack
  });

  const matBody = makeMat('mat_postbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_postbox_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.78, metalness: 0.16, hdrMetalness: 0.32,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_postbox_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matInterior = makeMat('mat_postbox_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.86, metalness: 0.06
  });
  const matPaper = makeMat('mat_postbox_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matSeal = makeMat('mat_postbox_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.52, metalness: 0.04
  });
  const matGlass = makeMat('mat_postbox_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_postbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScheduleDecal = makeCanvasDecal('mat_postbox_schedule_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343B44';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(22, 22, w - 44, 62);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEXT COLLECTION', w * 0.5, 54, w - 68);
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MON - FRI   09:00 · 17:30', w * 0.5, 128, w - 64);
    ctx2d.fillText('SAT         10:00 · 14:00', w * 0.5, 174, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(48, 210, w - 96, 12);
  }, {
    width: 512, height: 256, roughness: 0.34, metalness: 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.32
  });

  const matSerialDecal = makeCanvasDecal('mat_postbox_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E6C9';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CIVIC POST · NO. 042', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_postbox_body) matByName.mat_postbox_body.color.set(p.body);
    if (matByName.mat_postbox_plinth) matByName.mat_postbox_plinth.color.set(p.plinth);
    if (matByName.mat_postbox_trim) matByName.mat_postbox_trim.color.set(p.trim);
    if (matByName.mat_postbox_interior) matByName.mat_postbox_interior.color.set(p.interior);
    if (matByName.mat_postbox_paper) matByName.mat_postbox_paper.color.set(p.paper);
    if (matByName.mat_postbox_seal) matByName.mat_postbox_seal.color.set(p.seal);
    if (matByName.mat_postbox_glow) {
      matByName.mat_postbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_postbox_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_postbox_glow, gHex, 1.45);
    }
    if (matByName.mat_postbox_schedule_decal) {
      setDayEmissive(matByName.mat_postbox_schedule_decal, '#FFF6E5', 0.0);
      setNightEmissive(matByName.mat_postbox_schedule_decal, '#FFE8B8', 0.32);
    }
  });

  // 1. Cast-Iron Stepped Base Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.72, L.plinthD, 0.022, 2, 2.4, 0.94));
  const plinthMesh = markNamedPart(makeMesh('postbox_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.36, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.056, L.plinthH * 0.36, L.bodyD + 0.056, 0.016, 2, 2.4, 0.96));
  const plinthCollar = makeMesh('postbox_plinth_collar', plinthCollarGeo, matPlinth);
  plinthCollar.position.set(0, L.plinthH * 0.82, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.028, 0.088, 0.010, 1, 2.6));
  const rBolt = 0.013;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.022, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`plinth_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matPlinth);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.036), 0.014, sz * (L.plinthD * 0.5 - 0.036));
      animGroup.add(pad);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.036), 0.034, sz * (L.plinthD * 0.5 - 0.036));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  // 2. Lower Hollow Mail Chamber & Interior Envelopes
  const lowerBodyGeo = makeRecessedPanel(L.bodyW, L.lowerH, L.bodyD, 0.046, L.bodyD * 0.56, 0.018, { face: '+z' });
  const lowerBody = markNamedPart(makeMesh('postbox_lower_body', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.doorCenterY, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const linerGeo = makeRoundedBox(L.bodyW - 0.104, 0.018, L.bodyD * 0.50, 0.004, 1, 2.4);
  const linerMesh = makeMesh('postbox_interior_floor', linerGeo, matInterior);
  linerMesh.position.set(0, L.plinthH + 0.055, L.bodyD * 0.16);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const envGeo = makeRoundedBox(0.22, 0.016, 0.145, 0.004, 1, 2.4);
  const sealGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.006, 8);
  for (let i = 0; i < 4; i++) {
    const env = makeMesh(`interior_envelope_${i + 1}`, envGeo, matPaper);
    const yaw = (rand() - 0.5) * 0.28;
    env.position.set((rand() - 0.5) * 0.04, L.plinthH + 0.072 + i * 0.018, L.bodyD * 0.15 + (rand() - 0.5) * 0.025);
    env.rotation.set(0, yaw, 0);
    animGroup.add(env);
    if (i === 3) {
      const wax = makeMesh('interior_envelope_seal', sealGeo, matSeal);
      wax.position.set(env.position.x, env.position.y + 0.010, env.position.z);
      animGroup.add(wax);
    }
  }
  envGeo.dispose();
  sealGeo.dispose();

  // 3. Mid Belt Collar & Upper Chute Housing
  const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036, 0.042, L.bodyD + 0.036, 0.012, 2, 2.4));
  const midCollar = markNamedPart(makeMesh('postbox_mid_collar', midCollarGeo, matTrim));
  midCollar.position.set(0, L.midCollarY, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const upperBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.022, 2, 2.35));
  const upperBody = markNamedPart(makeMesh('postbox_upper_body', upperBodyGeo, matBody));
  upperBody.position.set(0, L.midCollarY + L.upperH * 0.5, 0);
  animGroup.add(upperBody);
  upperBodyGeo.dispose();

  // Recessed mail-drop bay proud of upperBody front face
  const slotBayGeo = makeRecessedPanel(L.chuteW + 0.048, L.chuteH + 0.044, 0.042, 0.022, 0.030, 0.008, { face: '+z' });
  const slotBay = markNamedPart(makeMesh('postbox_slot_frame', slotBayGeo, matTrim));
  slotBay.position.set(0, L.chuteCenterY, L.upperD * 0.5 + 0.012);
  animGroup.add(slotBay);
  slotBayGeo.dispose();

  const slotBackGeo = makeRoundedBox(L.chuteW - 0.008, L.chuteH - 0.008, 0.012, 0.002, 1, 2.4);
  const slotBack = makeMesh('postbox_slot_throat', slotBackGeo, matInterior);
  slotBack.position.set(0, L.chuteCenterY, L.upperD * 0.5 + 0.009);
  animGroup.add(slotBack);
  slotBackGeo.dispose();

  const slotLedGeo = makeRoundedBox(L.chuteW * 0.56, 0.014, 0.014, 0.005, 1, 2.4);
  const slotLed = makeMesh('postbox_slot_indicator', slotLedGeo, matGlow, false);
  slotLed.position.set(0, L.chuteCenterY + L.chuteH * 0.5 + 0.036, L.upperD * 0.5 + 0.008);
  animGroup.add(slotLed);
  slotLedGeo.dispose();

  // 4. Hinged Mail-Drop Chute Flap (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.chuteHingeY, L.chuteHingeZ], {
    role: 'chute_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const chuteOffset = makeOffsetGroup(leverPivot, 'chute_open_offset', { rot: [-openAmount * 0.78, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW, L.chuteH, 0.022, 0.008, 1, 2.6));
  const flapMesh = markNamedPart(makeMesh('postbox_chute_flap', flapGeo, matBody));
  flapMesh.position.set(0, -L.chuteH * 0.46, 0.014);
  chuteOffset.add(flapMesh);
  flapGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [[-L.chuteW * 0.30, -L.chuteH * 0.62, 0.028], [-L.chuteW * 0.24, -L.chuteH * 0.62, 0.056], [L.chuteW * 0.24, -L.chuteH * 0.62, 0.056], [L.chuteW * 0.30, -L.chuteH * 0.62, 0.028]],
    0.011, 14, 8
  );
  const handleBar = makeMesh('postbox_chute_handle', handleBarGeo, matTrim);
  chuteOffset.add(handleBar);
  handleBarGeo.dispose();

  // 5. Hinged Lower Collection Door (door_l_pivot) + Schedule Plaque & Lock
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010, 2, 2.4));
  const doorMesh = markNamedPart(makeMesh('postbox_collection_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024, 0.042], [0.024, 0.042], [0.020, -0.042], [-0.020, -0.042]],
    0.014, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const lockPlate = makeMesh('door_lock_plate', lockPlateGeo, matTrim);
  lockPlate.position.set(L.doorW - 0.044, 0.02, L.doorThick + 0.006);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const rKey = 0.013;
  const keyCylGeo = new THREE.CylinderGeometry(rKey, rKey, 0.016, 10);
  const keyCyl = makeMesh('door_lock_cylinder', keyCylGeo, matPlinth);
  keyCyl.rotation.x = Math.PI * 0.5;
  keyCyl.position.set(L.doorW - 0.044, 0.02, L.doorThick + 0.015);
  doorOffset.add(keyCyl);
  keyCylGeo.dispose();

  const rHinge = 0.012;
  const hingeGeo = makeLatheProfile([[0, -0.028], [rHinge, -0.028], [rHinge, 0.028], [0, 0.028]], 10);
  for (const [idx, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hingePin = makeMesh(`door_hinge_knuckle_${idx}`, hingeGeo, matTrim);
    hingePin.position.set(-0.004, hy, 0.008);
    doorOffset.add(hingePin);
  }
  hingeGeo.dispose();

  mountSurfaceDecal('door_schedule_plaque', doorMesh, matScheduleDecal, [L.doorW * 0.66, L.doorH * 0.38], {
    face: '+z',
    offsetUV: [-0.028, 0.02],
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // 6. Vaulted Rain Dome Roof & Top Beacon Lamp / Classic Finial
  const roofGeo = makeVaultedChestBox(L.bodyW + 0.072, L.bodyW + 0.048, L.capH, L.bodyD + 0.072, L.bodyD + 0.048, L.archH);
  const roofMesh = markNamedPart(makeMesh('postbox_roof_cap', roofGeo, matBody));
  roofMesh.position.set(0, L.roofBaseY + L.capH * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const eaveTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.088, 0.024, L.bodyD + 0.088, 0.008, 1, 2.6));
  const eaveTrim = makeMesh('postbox_roof_eave', eaveTrimGeo, matTrim);
  eaveTrim.position.set(0, L.roofBaseY + 0.012, 0);
  animGroup.add(eaveTrim);
  eaveTrimGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.026, L.bodyD + 0.036, 0.008, 1, 2.4));
  const spineRib = makeMesh('postbox_roof_spine', spineGeo, matTrim);
  spineRib.position.set(0, L.roofBaseY + L.capH + L.archH - 0.014, 0);
  animGroup.add(spineRib);
  spineGeo.dispose();

  if (L.hasTopLamp) {
    const rLampCollar = 0.068;
    const collarGeo = makeLatheProfile([
      [0, 0], [rLampCollar, 0], [rLampCollar * 0.92, 0.024], [rLampCollar * 0.78, 0.042], [0, 0.042]
    ], 14);
    const lampCollar = markNamedPart(makeMesh('lamp_pedestal', collarGeo, matPlinth));
    lampCollar.position.set(0, L.lampBaseY, 0);
    animGroup.add(lampCollar);
    collarGeo.dispose();

    const rCore = 0.032;
    const coreGeo = new THREE.SphereGeometry(rCore, 12, 10);
    const lampCore = markNamedPart(makeMesh('lamp_glow_core', coreGeo, matGlow, false));
    lampCore.position.set(0, L.lampBaseY + 0.095, 0);
    animGroup.add(lampCore);
    coreGeo.dispose();

    const rDome = 0.056;
    const domeGeo = makeLatheProfile([
      [0, 0], [rDome * 0.92, 0], [rDome, 0.042], [rDome * 0.88, 0.092], [rDome * 0.45, 0.115], [0, 0.118]
    ], 16);
    const lampGlass = markNamedPart(makeMesh('lamp_glass_globe', domeGeo, matGlass, false));
    lampGlass.position.set(0, L.lampBaseY + 0.038, 0);
    animGroup.add(lampGlass);
    domeGeo.dispose();

    const capTopGeo = makeLatheProfile([
      [0, 0], [0.072, 0], [0.064, 0.018], [0.022, 0.038], [0, 0.046]
    ], 14);
    const lampCap = makeMesh('lamp_rain_cap', capTopGeo, matPlinth);
    lampCap.position.set(0, L.lampBaseY + 0.146, 0);
    animGroup.add(lampCap);
    capTopGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = Math.cos(ang) * 0.060;
      const gz = Math.sin(ang) * 0.060;
      makeStrutBetween(
        `lamp_guard_strut_${i + 1}`,
        [gx, L.lampBaseY + 0.034, gz],
        [gx * 0.96, L.lampBaseY + 0.154, gz * 0.96],
        0.006,
        matTrim,
        { embed: 0.012, radialSeg: 6, parent: animGroup }
      );
    }
  } else {
    const rFinial = 0.052;
    const finialGeo = makeLatheProfile([
      [0, 0], [rFinial, 0], [rFinial * 0.72, 0.022], [rFinial * 0.34, 0.042],
      [rFinial * 0.62, 0.068], [rFinial * 0.24, 0.094], [0, 0.102]
    ], 14);
    const finialMesh = markNamedPart(makeMesh('postbox_roof_finial', finialGeo, matTrim));
    finialMesh.position.set(0, L.lampBaseY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 7. Back-3/4 & Side Architectural Detailing + Optional Asymmetric Side Rack
  const rearFrameGeo = makeRecessedPanel(L.bodyW * 0.74, L.lowerH * 0.72, 0.022, 0.026, 0.012, 0.006, { face: '-z' });
  const rearFrame = makeMesh('postbox_rear_panel', rearFrameGeo, matBody);
  rearFrame.position.set(0, L.doorCenterY, -L.bodyD * 0.5 - 0.008);
  animGroup.add(rearFrame);
  rearFrameGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.bodyW * 0.34), L.doorCenterY + sy * (L.lowerH * 0.32), -L.bodyD * 0.5 - 0.018);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', lowerBody, matSerialDecal, [0.22, 0.082], {
    face: '-z',
    offsetUV: [0, 0.04],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const sideRecessGeo = makeRecessedPanel(0.020, L.lowerH * 0.68, L.bodyD * 0.64, 0.024, 0.010, 0.005, { face: '-x' });
  const sideLeftPanel = makeMesh('postbox_side_panel_r', sideRecessGeo, matBody);
  sideLeftPanel.position.set(-L.bodyW * 0.5 - 0.007, L.doorCenterY, 0);
  animGroup.add(sideLeftPanel);
  sideRecessGeo.dispose();

  if (L.hasSideRack) {
    const rackW = 0.11;
    const rackH = 0.24;
    const rackD = 0.28;
    const rackX = L.bodyW * 0.5 + rackW * 0.5 + 0.008;
    const rackY = L.doorCenterY + 0.02;

    const rackGeo = makeRecessedPanel(rackW, rackH, rackD, 0.016, rackH * 0.82, 0.006, { upAxis: '+y' });
    const rackMesh = markNamedPart(makeMesh('side_express_rack', rackGeo, matPlinth));
    rackMesh.position.set(rackX, rackY, 0);
    animGroup.add(rackMesh);
    rackGeo.dispose();

    for (const [bIdx, bz] of [[1, -rackD * 0.32], [2, rackD * 0.32]]) {
      makeStrutBetween(
        `side_rack_bracket_${bIdx}`,
        [L.bodyW * 0.5 - 0.018, rackY - rackH * 0.25, bz],
        [rackX, rackY - rackH * 0.25, bz],
        0.011,
        matTrim,
        { embed: 0.014, radialSeg: 8, parent: animGroup }
      );
    }

    const rRoll = 0.024;
    const rollGeo = makeLatheProfile([[0, -0.14], [rRoll, -0.14], [rRoll, 0.14], [0, 0.14]], 10);
    for (const [rIdx, rz, tilt] of [[1, -0.055, 0.08], [2, 0.048, -0.11]]) {
      const roll = makeMesh(`side_rack_roll_${rIdx}`, rollGeo, matPaper);
      roll.position.set(rackX, rackY + 0.055, rz);
      roll.rotation.set(tilt, 0, -0.06);
      animGroup.add(roll);
    }
    rollGeo.dispose();
  } else {
    const sideRightGeo = makeRecessedPanel(0.020, L.lowerH * 0.68, L.bodyD * 0.64, 0.024, 0.010, 0.005, { face: '+x' });
    const sideRightPanel = makeMesh('postbox_side_panel_l', sideRightGeo, matBody);
    sideRightPanel.position.set(L.bodyW * 0.5 + 0.007, L.doorCenterY, 0);
    animGroup.add(sideRightPanel);
    sideRightGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.14, L.bodyD * 0.15], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.lampBaseY + L.lampH + 0.01, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerBody, upperBody, roofMesh], {
    name: 'col_postbox_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorMesh, {
    name: 'col_postbox_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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