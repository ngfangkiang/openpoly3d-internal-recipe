// Asset: military_ammo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Industrial Heavy Hazard Ammo Crate

export const meta = {
  id: 'military_ammo_crate',
  name: 'Military Ammo Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['military', 'ammo', 'crate', 'tactical', 'supply', 'prop', 'industrial', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed crate cavity for tactical pickups or supply packs',
    slot_1: 'Left interior compartment slot for heavy ordnance or magazines',
    slot_2: 'Right interior compartment slot for reserve ammo cans or gear',
    top_stack: 'Top recessed stacking deck on the hinged lid for stacking secondary crates or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasAmmoLoadout: {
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
      label: 'Olive Drab Supply Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 0.98, hasAmmoLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Munitions Case',
      values: { colorway: 'tactical_slate', accentColor: '', crateWidth: 0.76, hasAmmoLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Desert Ordnance Locker',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 1.24, hasAmmoLoadout: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Supply Crate',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', crateWidth: 1.02, hasAmmoLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Desert Crate',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateWidth: 1.12, hasAmmoLoadout: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'military_jerry_can',
    'tactical_sandbag_barricade',
    'explosive_hazard_barrel',
    'field_radio_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'tactical_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.76, 1.24, 0.98);
  const hasAmmoLoadout = options.hasAmmoLoadout !== undefined ? Boolean(options.hasAmmoLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasAmmoLoadout, openAmount, nightMode, scale: scaleVal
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
      body: '#4F5E42',
      lid: '#445238',
      trim: '#2B3034',
      hardware: '#3C434B',
      canister: '#3D4B34',
      beacon: '#FF9E2C',
      stencil: '#E8C55A'
    },
    desert_tan: {
      body: '#B59D76',
      lid: '#A38B65',
      trim: '#3D362D',
      hardware: '#46423D',
      canister: '#7D6A4E',
      beacon: '#FF9E2C',
      stencil: '#2B2620'
    },
    tactical_slate: {
      body: '#454E59',
      lid: '#3A424C',
      trim: '#22262C',
      hardware: '#5B6470',
      canister: '#323942',
      beacon: '#00E5FF',
      stencil: '#E8B931'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smoothVal = clamp(roleProfile.smoothness, 2.35, 2.65, 2.5);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.56 * S;
  const skidH = 0.044 * S;
  const wallT = 0.052 * S;
  const recessH = baseH * 0.76;
  const floorY = skidH + (baseH - recessH);
  const lidCollarH = 0.048 * S;
  const lidDeckH = 0.072 * S;
  const lidH = lidCollarH + lidDeckH;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const foamH = 0.026 * S;
  const foamTopY = floorY + foamH;
  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, recessH, floorY,
    lidCollarH, lidDeckH, lidH, lidHingeY, lidHingeZ,
    innerW, innerD, foamH, foamTopY
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matLid = makeMat('mat_crate_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.54, metalness: 0.26, hdrMetalness: 0.44,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: '#C77442', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCanister = makeMat('mat_ammo_canister', 'primary_surface', {
    color: pal.canister, roughness: 0.62, metalness: 0.18, hdrMetalness: 0.36
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: '#252930', roughness: 0.90, metalness: 0.0, microKind: 'rubber'
  });
  const matHazardTag = makeMat('mat_hazard_tag', 'secondary_trim', {
    color: '#E6B422', roughness: 0.46, metalness: 0.08
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_lid) matByName.mat_crate_lid.color.set(p.lid);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_ammo_canister) matByName.mat_ammo_canister.color.set(p.canister);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Hollow Base Chassis
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessH, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom Forklift Skids & Cross Tie-Bars (grounded at y = 0, embedded into base)
  const skidFullH = L.skidH + 0.014 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, skidFullH, L.baseD - 0.036 * S, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim));
    skid.position.set(sx * (L.baseW * 0.5 - 0.115 * S), skidFullH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const skidTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.24 * S, L.skidH * 0.58, 0.056 * S, 0.008 * S, 1, smoothVal));
  for (const sz of [-1, 1]) {
    const tie = makeMesh(`crate_skid_tie_${sz > 0 ? 'f' : 'b'}`, skidTieGeo, matHardware);
    tie.position.set(0, L.skidH * 0.72, sz * (L.baseD * 0.5 - 0.12 * S));
    animGroup.add(tie);
  }
  skidTieGeo.dispose();

  // 2. Corner Rubber Bumpers, Vertical Stiffener Ribs & Chunky Rivets
  const cornerBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.008 * S, 0.068 * S, 0.012 * S, 2, smoothVal));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.082 * S, 0.009 * S, 1, smoothVal));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_corner_bumper_${tag}`, cornerBumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      const capBot = makeMesh(`crate_corner_cap_bot_${tag}`, cornerBracketGeo, matHardware);
      capBot.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.skidH + 0.032 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(capBot);

      const rivetTop = makeMesh(`crate_rivet_top_${tag}`, rivetGeo, matHardware);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`crate_rivet_bot_${tag}`, rivetGeo, matHardware);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivetBot);
    }
  }
  cornerBumperGeo.dispose();
  cornerBracketGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - 0.056 * S, 0.024 * S, 0.007 * S, 1, smoothVal));
  const ribX = L.baseW * 0.29;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
      rib.position.set(sx * ribX, L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Side Carrying Handles & Backplates (+X and -X)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.24 * S, 0.006 * S, 1, smoothVal));
  const rHandle = 0.013 * S;
  const handleBarGeo = makeTaperedTube(
    [
      [0, 0.018 * S, -0.088 * S],
      [0.052 * S, -0.018 * S, -0.072 * S],
      [0.058 * S, -0.032 * S, 0],
      [0.052 * S, -0.018 * S, 0.072 * S],
      [0, 0.018 * S, 0.088 * S]
    ],
    rHandle, 14, 8, { profile: 'round' }
  );
  const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.034 * S, 0.115 * S, 0.012 * S, 2, smoothVal));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`crate_handle_plate_${side}`, handlePlateGeo, matHardware));
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + L.baseH * 0.58, 0);
    animGroup.add(plate);

    const bar = markNamedPart(makeMesh(`crate_handle_bar_${side}`, handleBarGeo, matHardware));
    bar.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.58, 0);
    if (sx < 0) bar.rotation.y = Math.PI;
    animGroup.add(bar);

    const grip = makeMesh(`crate_handle_grip_${side}`, gripSleeveGeo, matTrim);
    grip.position.set(sx * (L.baseW * 0.5 + 0.066 * S), L.skidH + L.baseH * 0.58 - 0.032 * S, 0);
    animGroup.add(grip);
  }
  handlePlateGeo.dispose();
  handleBarGeo.dispose();
  gripSleeveGeo.dispose();

  // 3. Front Toggle Latches, Central RFID Beacon Lock & Front/Rear Stencil Decals
  const latchBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.055 * S], [0.036 * S, 0.055 * S], [0.028 * S, -0.052 * S], [-0.028 * S, -0.052 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, smoothVal));
  const rPin = 0.008 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.062 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lx = sx * ribX;
    const latchBase = markNamedPart(makeMesh(`crate_latch_base_${side}`, latchBaseGeo, matHardware));
    latchBase.position.set(lx, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(latchBase);

    const lever = makeMesh(`crate_latch_lever_${side}`, latchLeverGeo, matTrim);
    lever.position.set(lx, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.032 * S);
    lever.rotation.x = 0.14;
    animGroup.add(lever);

    const pin = makeMesh(`crate_latch_pin_${side}`, pinGeo, matBrass);
    pin.position.set(lx, L.lidHingeY - 0.022 * S, L.baseD * 0.5 + 0.026 * S);
    animGroup.add(pin);
  }
  latchBaseGeo.dispose();
  latchLeverGeo.dispose();

  // Central Tactical Lock & Glowing Status Indicator (High-Contrast Affordance)
  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.082 * S, 0.032 * S, 0.009 * S, 2, smoothVal));
  const lockHousing = markNamedPart(makeMesh('crate_status_housing', lockHousingGeo, matTrim));
  lockHousing.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const beaconGeo = makeRoundedBox(0.092 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const beaconMesh = markNamedPart(makeMesh('crate_status_beacon', beaconGeo, matBeacon, false));
  beaconMesh.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const padlockLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12);
  const padlockLoop = makeMesh('crate_padlock_loop', padlockLoopGeo, matBrass);
  padlockLoop.position.set(0, L.lidHingeY - 0.082 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(padlockLoop);
  padlockLoopGeo.dispose();

  // Front Stencil Decal (512x256, explicit maxWidth on every fillText)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C55A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // Hazard top/bottom stripe bar
    ctx2d.fillStyle = '#E8C55A';
    ctx2d.fillRect(26, 26, w - 52, 22);
    ctx2d.fillStyle = '#1E2226';
    for (let x = 26; x < w - 26; x += 42) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 26);
      ctx2d.lineTo(x + 20, 26);
      ctx2d.lineTo(x + 8, 48);
      ctx2d.lineTo(x - 12, 48);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2D16B';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO 7.62', w * 0.5, h * 0.50, w - 72);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillStyle = '#EAE4D0';
    ctx2d.fillText('LOT 04-882 // 1.4S', w * 0.5, h * 0.78, w - 72);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.42, L.baseH * 0.48], {
    face: '+z',
    offsetUV: [0, -0.058 * S],
    surfaceOffset: 0.0048 * S,
    parent: animGroup
  });

  // Back-3/4 Logistics Stencil Decal & Twin Heavy Rear Hinge Leaves
  const matRearStencil = makeCanvasDecal('mat_crate_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D9C27A';
    ctx2d.font = 'bold 48px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE DEPOT', w * 0.5, h * 0.38, w - 56);
    ctx2d.font = 'bold 32px monospace';
    ctx2d.fillText('GROSS WT 48 KG', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 200, roughness: 0.62, metalness: 0.06 });

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearStencil, [L.baseW * 0.40, L.baseH * 0.40], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0048 * S,
    parent: animGroup
  });

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.018 * S, 0.005 * S, 1, smoothVal));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.092 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const hx = sx * ribX;
    const leaf = makeMesh(`crate_rear_hinge_leaf_${side}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const barrel = markNamedPart(makeMesh(`crate_rear_hinge_barrel_${side}`, hingeBarrelGeo, matHardware));
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(barrel);

    const hPin = makeMesh(`crate_rear_hinge_pin_${side}`, pinGeo, matBrass);
    hPin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hPin);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();
  pinGeo.dispose();

  // 4. Interior Foam Lining & Conditional Ammo Loadout (Structure Knob)
  const foamPadGeo = makeRoundedBox(L.innerW - 0.016 * S, L.foamH, L.innerD - 0.016 * S, 0.008 * S, 1, 2.2);
  const foamPad = markNamedPart(makeMesh('crate_foam_pad', foamPadGeo, matFoam));
  foamPad.position.set(0, L.floorY + L.foamH * 0.5, 0);
  animGroup.add(foamPad);
  foamPadGeo.dispose();

  if (hasAmmoLoadout) {
    // Center Protective Foam Bulkhead
    const divH = L.recessH * 0.72;
    const divGeo = makeRoundedBox(0.032 * S, divH, L.innerD - 0.020 * S, 0.006 * S, 1, 2.2);
    const divider = markNamedPart(makeMesh('crate_foam_divider', divGeo, matFoam));
    divider.position.set(0, L.foamTopY + divH * 0.5 - 0.006 * S, 0);
    animGroup.add(divider);
    divGeo.dispose();

    // Left Bay: Analytically Stacked Pyramid of 5 Heavy Brass/Copper Ordnance Shells
    const bayHalfW = L.innerW * 0.5 - 0.032 * S;
    const shellLen = clamp(bayHalfW * 0.84, 0.20 * S, 0.42 * S, 0.30 * S);
    const rShell = clamp(L.innerD * 0.115, 0.036 * S, 0.052 * S, 0.044 * S);
    const caseLen = shellLen * 0.66;
    const tipLen = shellLen * 0.34;

    const casingGeo = makeLatheProfile([
      [0, 0],
      [rShell * 1.06, 0],
      [rShell * 1.06, 0.014 * S],
      [rShell * 0.94, 0.018 * S],
      [rShell, 0.028 * S],
      [rShell * 0.98, caseLen * 0.82],
      [rShell * 0.82, caseLen],
      [0, caseLen]
    ], 14, null, 28);
    casingGeo.rotateZ(-Math.PI * 0.5);

    const tipGeo = makeLatheProfile([
      [0, 0],
      [rShell * 0.80, 0],
      [rShell * 0.74, tipLen * 0.38],
      [rShell * 0.46, tipLen * 0.76],
      [rShell * 0.14, tipLen * 0.96],
      [0, tipLen]
    ], 14, null, 28);
    tipGeo.rotateZ(-Math.PI * 0.5);

    const leftBayCenterX = -L.innerW * 0.25 - 0.008 * S;
    const shellStartX = leftBayCenterX - shellLen * 0.5;
    const zGap = rShell * 2.12;
    const yRow1 = L.foamTopY + rShell;
    const yRow2 = L.foamTopY + rShell + rShell * Math.sqrt(3) + 0.004 * S;
    const shellPositions = [
      [1, yRow1, -zGap],
      [2, yRow1, 0],
      [3, yRow1, zGap],
      [4, yRow2, -zGap * 0.5],
      [5, yRow2, zGap * 0.5]
    ];

    for (const [idx, sy, sz] of shellPositions) {
      const shellCase = makeMesh(`ammo_shell_case_${idx}`, casingGeo, matBrass);
      shellCase.position.set(shellStartX, sy, sz);
      animGroup.add(shellCase);

      const shellTip = makeMesh(`ammo_shell_tip_${idx}`, tipGeo, matCopper);
      shellTip.position.set(shellStartX + caseLen - 0.006 * S, sy, sz);
      animGroup.add(shellTip);
    }
    casingGeo.dispose();
    tipGeo.dispose();

    // Right Bay: Twin Tactical Reserve Ammo Canisters
    const canW = clamp(bayHalfW * 0.82, 0.18 * S, 0.38 * S, 0.28 * S);
    const canH = L.recessH * 0.68;
    const canD = (L.innerD - 0.068 * S) * 0.46;
    const canGeo = bakeConvexEdgeHighlight(makeRoundedBox(canW, canH, canD, 0.012 * S, 2, smoothVal));
    const canLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(canW + 0.010 * S, 0.028 * S, canD + 0.010 * S, 0.008 * S, 1, smoothVal));
    const canHandleGeo = makeRoundedBox(canW * 0.42, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
    const rightBayCenterX = L.innerW * 0.25 + 0.008 * S;

    for (const [cIdx, czSign] of [[1, -1], [2, 1]]) {
      const cz = czSign * (canD * 0.5 + 0.014 * S);
      const can = markNamedPart(makeMesh(`reserve_ammo_can_${cIdx}`, canGeo, matCanister));
      can.position.set(rightBayCenterX, L.foamTopY + canH * 0.5 - 0.004 * S, cz);
      animGroup.add(can);

      const canLid = makeMesh(`reserve_ammo_can_lid_${cIdx}`, canLidGeo, matHardware);
      canLid.position.set(rightBayCenterX, L.foamTopY + canH + 0.006 * S, cz);
      animGroup.add(canLid);

      const canHandle = makeMesh(`reserve_ammo_can_handle_${cIdx}`, canHandleGeo, matBrass);
      canHandle.position.set(rightBayCenterX, L.foamTopY + canH + 0.022 * S, cz);
      animGroup.add(canHandle);
    }
    canGeo.dispose();
    canLidGeo.dispose();
    canHandleGeo.dispose();
  }

  // 5. Hinged Lid Assembly (Zeroed Rest Pose + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Lower Lid Perimeter Gasket Collar (hollow underside, zero clipping with ammo)
  const lidCollarGeo = makeRecessedPanel(
    L.baseW + 0.016 * S, L.lidCollarH, L.baseD + 0.016 * S,
    0.044 * S, L.lidCollarH * 0.72, 0.009 * S, { upAxis: '-y' }
  );
  const lidCollar = markNamedPart(makeMesh('crate_lid_collar', lidCollarGeo, matTrim));
  lidCollar.position.set(0, L.lidCollarH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  // Upper Lid Deck with Recessed Top Stacking Bay (top-down silhouette polish)
  const lidDeckGeo = makeRecessedPanel(
    L.baseW - 0.008 * S, L.lidDeckH, L.baseD - 0.008 * S,
    0.072 * S, 0.022 * S, 0.012 * S, { upAxis: '+y' }
  );
  const lidDeckMesh = markNamedPart(makeMesh('crate_lid_deck', lidDeckGeo, matLid));
  lidDeckMesh.position.set(0, L.lidCollarH + L.lidDeckH * 0.5 - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(lidDeckMesh);
  lidDeckGeo.dispose();

  // Lid Top Structural Ribs, Interlocking Stacking Corner Lugs & Top Center Placard
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, L.baseD - 0.042 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const lidRib = makeMesh(`crate_lid_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matHardware);
    lidRib.position.set(sx * ribX, L.lidH - 0.002 * S, L.baseD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_lid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matTrim);
      lug.position.set(
        sx * (L.baseW * 0.5 - 0.056 * S),
        L.lidH + 0.002 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.056 * S)
      );
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Raised Top Placard inside Recess + Top-Down Military Stencil Decal
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.40, 0.010 * S, L.baseD * 0.56, 0.004 * S, 1, smoothVal));
  const topPlate = markNamedPart(makeMesh('crate_lid_top_plate', topPlateGeo, matBody));
  topPlate.position.set(0, L.lidH - 0.022 * S, L.baseD * 0.5);
  lidOffset.add(topPlate);
  topPlateGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C55A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E8C55A';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THIS SIDE UP', w * 0.5, h * 0.34, w - 64);
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillStyle = '#EAE4D0';
    ctx2d.fillText('STACK MAX 4', w * 0.5, h * 0.70, w - 64);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.06 });

  mountSurfaceDecal('crate_top_stencil', topPlate, matTopStencil, [L.baseW * 0.36, L.baseD * 0.48], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid Front Latch Strikes & Asymmetric Yellow Tactical Inspection Tag
  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const strike = makeMesh(`crate_lid_strike_${sx > 0 ? 'l' : 'r'}`, strikeGeo, matHardware);
    strike.position.set(sx * ribX, L.lidCollarH * 0.65, L.baseD + 0.012 * S);
    lidOffset.add(strike);
  }
  strikeGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, smoothVal));
  const inspTag = markNamedPart(makeMesh('crate_inspection_tag', tagGeo, matHazardTag));
  inspTag.position.set(L.baseW * 0.14, L.lidCollarH + L.lidDeckH * 0.48, L.baseD + 0.004 * S);
  inspTag.rotation.z = -0.04;
  lidOffset.add(inspTag);
  tagGeo.dispose();

  const lidRivetGeo = rivetGeo;
  for (const sx of [-1, 1]) {
    const lidRivet = makeMesh(`crate_lid_rivet_${sx > 0 ? 'l' : 'r'}`, lidRivetGeo, matHardware);
    lidRivet.position.set(sx * (L.baseW * 0.5 - 0.042 * S), L.lidCollarH + L.lidDeckH * 0.5, L.baseD + 0.006 * S);
    lidOffset.add(lidRivet);
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.foamTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.foamTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.foamTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidDeckMesh, {
    name: 'col_crate_lid',
    type: 'box',
    parentNode: lidOffset,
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