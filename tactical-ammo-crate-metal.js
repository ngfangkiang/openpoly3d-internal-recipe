// Asset: tactical_ammo_crate_metal | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_ammo_crate_metal',
  name: 'Tactical Metal Ammo Crate',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['military', 'tactical', 'ammo', 'crate', 'metal', 'industrial', 'hazard', 'prop', 'supply'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow crate cavity for tactical pickups or supply drops',
    slot_1: 'Left interior compartment slot for ammunition or gear pickups',
    slot_2: 'Right interior compartment slot for ordnance canisters or tools',
    top_stack: 'Top center of lid between stacking lugs for stacking crates or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'spec_ops_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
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
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 0.94, hasAmmoLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Spec-Ops Box',
      values: { colorway: 'spec_ops_charcoal', accentColor: '', crateWidth: 0.74, hasAmmoLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Desert Ordnance Crate',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 1.18, hasAmmoLoadout: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Beacon Crate',
      values: { colorway: 'spec_ops_charcoal', accentColor: '#00E5FF', crateWidth: 0.98, hasAmmoLoadout: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Field Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateWidth: 1.10, hasAmmoLoadout: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'heavy_ordnance_fuel_drum',
    'tactical_explosive_charge_pack',
    'reinforced_sandbag_barricade',
    'portable_field_comms_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'spec_ops_charcoal'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.74, 1.18, 0.94);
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
      body: '#4B5E3F', frame: '#2C3338', hardware: '#9FAAB5',
      rubber: '#22262B', grip: '#363C44', brass: '#D9A84E',
      copper: '#C77B4A', canister: '#3D4E38', led: '#FF9E2C', stencil: '#E6D690'
    },
    desert_tan: {
      body: '#A99268', frame: '#3C352E', hardware: '#A8A399',
      rubber: '#262320', grip: '#453D35', brass: '#DEB052',
      copper: '#CA7D4C', canister: '#6E6045', led: '#FF9E2C', stencil: '#2A251F'
    },
    spec_ops_charcoal: {
      body: '#39414B', frame: '#22272F', hardware: '#ADB8C4',
      rubber: '#1C2026', grip: '#2D333C', brass: '#D4A24C',
      copper: '#C47746', canister: '#2F3842', led: '#00E5FF', stencil: '#D7E0E8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.54 * S;
  const skidH = 0.042 * S;
  const wallT = 0.048 * S;
  const cavityD = baseH * 0.78;
  const lidW = baseW + 0.016 * S;
  const lidD = baseD + 0.016 * S;
  const lidH = 0.115 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityD;
  const innerHalfW = baseW * 0.5 - wallT - 0.010 * S;
  const innerHalfD = baseD * 0.5 - wallT - 0.010 * S;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityD,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    cavityFloorY, innerHalfW, innerHalfD, smoothK
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.68,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_crate_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_crate_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.80, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCanister = makeMat('mat_ordnance_canister', 'secondary_trim', {
    color: pal.canister, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.64, microKind: 'metal'
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_grip) matByName.mat_crate_grip.color.set(p.grip);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_copper) matByName.mat_ammo_copper.color.set(p.copper);
    if (matByName.mat_ordnance_canister) matByName.mat_ordnance_canister.color.set(p.canister);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(lHex);
      setDayEmissive(matByName.mat_crate_led, lHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Stamped Metal Crate Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base_shell', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Floor Runner Skids & Rubber Foot Pads (y = 0 grounded)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.skidH + 0.008 * S, L.baseD * 0.94, 0.010 * S, 2, L.smoothK));
  const padGeo = makeRoundedBox(0.078 * S, 0.010 * S, 0.11 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skidX = sx * (L.baseW * 0.5 - 0.11 * S);
    const skid = markNamedPart(makeMesh(`crate_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(skidX, L.skidH * 0.5 + 0.004 * S, 0);
    animGroup.add(skid);
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_skid_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(skidX, 0.005 * S, sz * (L.baseD * 0.34));
      animGroup.add(pad);
    }
  }
  skidGeo.dispose();
  padGeo.dispose();

  // 2. Corner Armor Bumpers, Stamped Ribs & Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.012 * S, 0.056 * S, 0.010 * S, 2, L.smoothK));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`crate_corner_guard_${cTag}`, cornerGeo, matFrame);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`crate_rivet_${cTag}_${ryIdx + 1}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.skidH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Lower Perimeter Reinforcement Ribs (Front & Back)
  const longRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.08 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, L.smoothK));
  for (const sz of [-1, 1]) {
    const rib = makeMesh(`crate_lower_rib_${sz > 0 ? 'f' : 'b'}`, longRibGeo, matFrame);
    rib.position.set(0, L.skidH + 0.048 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(rib);
  }
  longRibGeo.dispose();

  // Side Reinforcement Ribs & Folding Tactical Carry Handles
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.030 * S, L.baseD - 0.08 * S, 0.006 * S, 1, L.smoothK));
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.042 * S, 0.006 * S, 1, L.smoothK));
  const handleGripGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.145 * S, 0.010 * S, 2, 2.2);
  const rHandleBar = 0.0085 * S;
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const sRib = makeMesh(`crate_side_rib_${sTag}`, sideRibGeo, matFrame);
    sRib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.skidH + 0.048 * S, 0);
    animGroup.add(sRib);

    const hY = L.skidH + L.baseH * 0.62;
    const hBaseX = sx * (L.baseW * 0.5 + 0.006 * S);
    for (const sz of [-1, 1]) {
      const mount = makeMesh(`crate_handle_mount_${sTag}_${sz > 0 ? 'f' : 'b'}`, handleMountGeo, matFrame);
      mount.position.set(hBaseX, hY, sz * 0.095 * S);
      animGroup.add(mount);
    }
    const barPts = [
      [hBaseX, hY, -0.095 * S],
      [hBaseX + sx * 0.038 * S, hY - 0.045 * S, -0.088 * S],
      [hBaseX + sx * 0.044 * S, hY - 0.062 * S, 0],
      [hBaseX + sx * 0.038 * S, hY - 0.045 * S, 0.088 * S],
      [hBaseX, hY, 0.095 * S]
    ];
    const barGeo = makeTaperedTube(barPts, rHandleBar, 14, 8, { profile: 'round' });
    const barMesh = markNamedPart(makeMesh(`crate_carry_handle_${sTag}`, barGeo, matHardware));
    animGroup.add(barMesh);
    barGeo.dispose();

    const grip = makeMesh(`crate_handle_grip_${sTag}`, handleGripGeo, matGrip);
    grip.position.set(hBaseX + sx * 0.044 * S, hY - 0.062 * S, 0);
    animGroup.add(grip);
  }
  sideRibGeo.dispose();
  handleMountGeo.dispose();
  handleGripGeo.dispose();

  // Weatherproof Rubber Rim Gasket (Top Edge of Base)
  const gasketLongGeo = makeRoundedBox(L.baseW - 0.032 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const gasketSideGeo = makeRoundedBox(0.018 * S, 0.012 * S, L.baseD - 0.068 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const gL = makeMesh(`crate_gasket_${sz > 0 ? 'f' : 'b'}`, gasketLongGeo, matRubber);
    gL.position.set(0, L.lidHingeY + 0.002 * S, sz * (L.baseD * 0.5 - L.wallT * 0.45));
    animGroup.add(gL);
  }
  for (const sx of [-1, 1]) {
    const gS = makeMesh(`crate_gasket_${sx > 0 ? 'l' : 'r'}`, gasketSideGeo, matRubber);
    gS.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.45), L.lidHingeY + 0.002 * S, 0);
    animGroup.add(gS);
  }
  gasketLongGeo.dispose();
  gasketSideGeo.dispose();

  // Front Compression Latches & Electronic Lock Status Beacon
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, L.smoothK));
  const latchLeverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.042 * S], [0.018 * S, 0.042 * S], [0.022 * S, -0.042 * S], [-0.022 * S, -0.042 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const lTag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.baseW * 0.31);
    const lBase = markNamedPart(makeMesh(`crate_front_latch_${lTag}`, latchBaseGeo, matFrame));
    lBase.position.set(lx, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(lBase);

    const lever = makeMesh(`crate_latch_lever_${lTag}`, latchLeverGeo, matHardware);
    lever.position.set(lx, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.022 * S);
    animGroup.add(lever);
  }
  latchBaseGeo.dispose();
  latchLeverGeo.dispose();

  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.062 * S, 0.026 * S, 0.007 * S, 2, L.smoothK));
  const lockHousing = markNamedPart(makeMesh('crate_electronic_lock', lockHousingGeo, matFrame));
  lockHousing.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.048 * S, 0.016 * S, 0.012 * S, 0.005 * S, 1, 2.2);
  const ledLens = markNamedPart(makeMesh('crate_status_beacon', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.021 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Rear Heavy-Duty Barrel Hinges (Back-3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, L.smoothK));
  const rPin = 0.014 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rPin, rPin, 0.092 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.28);
    const leaf = makeMesh(`crate_rear_hinge_leaf_${hTag}`, hingeLeafGeo, matFrame);
    leaf.position.set(hx, L.lidHingeY - 0.036 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);

    const barrel = markNamedPart(makeMesh(`crate_rear_hinge_barrel_${hTag}`, hingeBarrelGeo, matHardware));
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeLeafGeo.dispose();
  hingeBarrelGeo.dispose();

  // 3. Military Stencils (Front + Rear via mountSurfaceDecal)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 24, 22, 0.42)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Hazard stripe bar at bottom
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(22, h - 54, w - 44, 26);
    ctx2d.fillStyle = '#1D2024';
    for (let x = 22; x < w - 34; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 54);
      ctx2d.lineTo(x + 18, h - 54);
      ctx2d.lineTo(x + 8, h - 28);
      ctx2d.lineTo(x - 10, h - 28);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('7.62MM NATO', w * 0.5, h * 0.34, w - 64);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('LOT 04-A · 1200 RDS', w * 0.5, h * 0.60, w - 64);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.10 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.42, L.baseH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_crate_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FAAB5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6E9ED';
    for (let x = 28; x < w - 28; x += 12) {
      const bw = (x % 24 === 0) ? 6 : 3;
      ctx2d.fillRect(x, 24, bw, 46);
    }
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORD-8824-TAC', w * 0.5, h - 26, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.20 });

  mountSurfaceDecal('crate_rear_serial', baseMesh, matRearPlate, [L.baseW * 0.34, L.baseH * 0.30], {
    face: '-z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Foam Liner & Optional Tactical Ammo Loadout
  const foamBaseH = 0.026 * S;
  const foamBaseGeo = makeRoundedBox(L.innerHalfW * 1.94, foamBaseH, L.innerHalfD * 1.94, 0.006 * S, 1, 2.2);
  const foamBase = markNamedPart(makeMesh('crate_foam_liner', foamBaseGeo, matRubber));
  foamBase.position.set(0, L.cavityFloorY + foamBaseH * 0.5, 0);
  animGroup.add(foamBase);
  foamBaseGeo.dispose();

  if (hasAmmoLoadout) {
    const foamTopY = L.cavityFloorY + foamBaseH;
    const divH = 0.14 * S;
    const divGeo = makeRoundedBox(0.022 * S, divH, L.innerHalfD * 1.88, 0.005 * S, 1, 2.2);
    for (const dx of [-L.innerHalfW * 0.32, L.innerHalfW * 0.32]) {
      const div = makeMesh(`crate_foam_divider_${dx < 0 ? 'l' : 'r'}`, divGeo, matRubber);
      div.position.set(dx, foamTopY + divH * 0.5 - 0.004 * S, 0);
      animGroup.add(div);
    }
    divGeo.dispose();

    // Left Bay: Standing Brass Cartridges with Copper Bullet Tips
    const rShell = 0.018 * S;
    const shellH = 0.135 * S;
    const casingGeo = makeLatheProfile([
      [0, 0], [rShell * 1.04, 0], [rShell * 1.04, 0.010 * S],
      [rShell * 0.90, 0.014 * S], [rShell, 0.022 * S],
      [rShell * 0.96, shellH * 0.72], [rShell * 0.68, shellH * 0.84],
      [rShell * 0.68, shellH], [0, shellH]
    ], 12);
    const tipH = 0.056 * S;
    const tipGeo = makeLatheProfile([
      [0, 0], [rShell * 0.65, 0], [rShell * 0.62, tipH * 0.35],
      [rShell * 0.36, tipH * 0.78], [0.002 * S, tipH], [0, tipH]
    ], 10);

    const bayLeftCenterX = -L.innerHalfW * 0.66;
    const cols = 3;
    const rows = 4;
    const stepX = Math.min(0.056 * S, (L.innerHalfW * 0.56) / cols);
    const stepZ = Math.min(0.072 * S, (L.innerHalfD * 1.55) / rows);
    let rIdx = 0;
    for (let ci = 0; ci < cols; ci++) {
      for (let ri = 0; ri < rows; ri++) {
        rIdx++;
        const rx = bayLeftCenterX + (ci - (cols - 1) * 0.5) * stepX;
        const rz = (ri - (rows - 1) * 0.5) * stepZ;
        const casing = makeMesh(`ammo_casing_${rIdx}`, casingGeo, matBrass);
        casing.position.set(rx, foamTopY - 0.004 * S, rz);
        animGroup.add(casing);

        const tip = makeMesh(`ammo_bullet_${rIdx}`, tipGeo, matCopper);
        tip.position.set(rx, foamTopY + shellH - 0.006 * S, rz);
        animGroup.add(tip);
      }
    }
    casingGeo.dispose();
    tipGeo.dispose();

    // Center Bay: 3 Tactical Rifle Magazines
    const magW = Math.min(0.11 * S, L.innerHalfW * 0.44);
    const magH = 0.165 * S;
    const magD = 0.054 * S;
    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(magW, magH, magD, 0.009 * S, 2, L.smoothK));
    const magPlateGeo = makeRoundedBox(magW + 0.010 * S, 0.018 * S, magD + 0.010 * S, 0.005 * S, 1, 2.4);
    for (const [mi, mz] of [-0.095 * S, 0, 0.095 * S].entries()) {
      const mag = markNamedPart(makeMesh(`tactical_mag_${mi + 1}`, magGeo, matFrame));
      mag.position.set(0, foamTopY + magH * 0.5 - 0.004 * S, mz);
      mag.rotation.z = 0.06;
      animGroup.add(mag);

      const plate = makeMesh(`tactical_mag_plate_${mi + 1}`, magPlateGeo, matHardware);
      plate.position.set(-0.005 * S, foamTopY + magH - 0.006 * S, mz);
      plate.rotation.z = 0.06;
      animGroup.add(plate);
    }
    magGeo.dispose();
    magPlateGeo.dispose();

    // Right Bay: 2 Heavy Ordnance Canisters
    const rCanister = Math.min(0.058 * S, L.innerHalfW * 0.25);
    const canLen = Math.min(0.28 * S, L.innerHalfD * 1.48);
    const canGeo = makeLatheProfile([
      [0, -canLen * 0.5], [rCanister * 0.85, -canLen * 0.5], [rCanister, -canLen * 0.42],
      [rCanister, canLen * 0.42], [rCanister * 0.85, canLen * 0.5], [0, canLen * 0.5]
    ], 14);
    canGeo.rotateX(Math.PI / 2);
    const canBandGeo = new THREE.CylinderGeometry(rCanister * 1.04, rCanister * 1.04, 0.032 * S, 14);
    canBandGeo.rotateX(Math.PI / 2);

    const bayRightCenterX = L.innerHalfW * 0.66;
    for (const [ci, cyOffset] of [[1, 0], [2, rCanister * 1.92]]) {
      if (foamTopY + rCanister + cyOffset + rCanister < L.lidHingeY - 0.008 * S) {
        const can = markNamedPart(makeMesh(`ordnance_canister_${ci}`, canGeo, matCanister));
        can.position.set(bayRightCenterX, foamTopY + rCanister + cyOffset - 0.004 * S, 0);
        animGroup.add(can);

        const band = makeMesh(`ordnance_canister_band_${ci}`, canBandGeo, matBrass);
        band.position.set(bayRightCenterX, foamTopY + rCanister + cyOffset - 0.004 * S, canLen * 0.22);
        animGroup.add(band);
      }
    }
    canGeo.dispose();
    canBandGeo.dispose();
  }

  // 5. Hinged Hollow Stamped Metal Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.88, L.lidH * 0.58, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Stacking Corner Lugs (Top-Down Silhouette Polish)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.008 * S, 2, L.smoothK));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`lid_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matFrame);
      lug.position.set(sx * (L.lidW * 0.5 - 0.068 * S), L.lidH + 0.009 * S, L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.068 * S));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Top Longitudinal Stamped Structural Ribs
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.62, 0.018 * S, 0.036 * S, 0.006 * S, 1, L.smoothK));
  for (const sz of [-1, 1]) {
    const tRib = makeMesh(`lid_top_rib_${sz > 0 ? 'f' : 'b'}`, topRibGeo, matFrame);
    tRib.position.set(0, L.lidH + 0.006 * S, L.baseD * 0.5 + sz * (L.lidD * 0.36));
    lidOffset.add(tRib);
  }
  topRibGeo.dispose();

  // Lid Front Latch Catches & Rear Hinge Straps
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.022 * S, 0.006 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    const cTag = sx > 0 ? 'l' : 'r';
    const lCatch = makeMesh(`lid_front_catch_${cTag}`, catchGeo, matHardware);
    lCatch.position.set(sx * (L.baseW * 0.31), L.lidH * 0.34, L.baseD + 0.012 * S);
    lidOffset.add(lCatch);
  }
  catchGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.052 * S, 0.020 * S, 0.005 * S, 1, L.smoothK));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`lid_rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matFrame);
    strap.position.set(sx * (L.baseW * 0.28), L.lidH * 0.36, -0.006 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // Top Lid Stencil Decal (Top-Down View Polish)
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO · TAC-01', w * 0.5, h * 0.38, w - 64);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('KEEP DRY · MAX STACK 4', w * 0.5, h * 0.68, w - 64);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.10 });

  mountSurfaceDecal('lid_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.54, L.lidD * 0.42], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamBaseH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerHalfW * 0.66, L.cavityFloorY + foamBaseH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerHalfW * 0.66, L.cavityFloorY + foamBaseH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ammo_crate_body',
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