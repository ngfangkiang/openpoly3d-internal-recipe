// Asset: tactical_supply_drop | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_supply_drop',
  name: 'Tactical Supply Drop Crate',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'beacon_signal', 'customizable_colorway'],
  sceneTags: ['supply_drop', 'airdrop', 'crate', 'tactical', 'loot', 'trigger', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow supply bay for primary loot drops or flare VFX',
    top_stack: 'Top center of lid for stacking beacons, small crates, or pickups',
    slot_1: 'Left interior supply bay compartment for medkits or small gear',
    slot_2: 'Right interior supply bay compartment for ammo or power cells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'airdrop_red',
      options: ['airdrop_red', 'olive_tactical', 'arctic_rescue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.80,
      max: 1.24,
      step: 0.04
    },
    hasParachuteRig: {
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
      label: 'Airdrop Red Supply Crate',
      values: { colorway: 'airdrop_red', accentColor: '', crateWidth: 1.02, hasParachuteRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tactical Field Case',
      values: { colorway: 'olive_tactical', accentColor: '', crateWidth: 0.80, hasParachuteRig: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Open Airdrop Container',
      values: { colorway: 'airdrop_red', accentColor: '#FF9E2C', crateWidth: 1.24, hasParachuteRig: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Supply Drop',
      values: { colorway: 'olive_tactical', accentColor: '#00E5FF', crateWidth: 1.08, hasParachuteRig: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arctic Rescue Relief Crate',
      values: { colorway: 'arctic_rescue', accentColor: '#00E5FF', crateWidth: 1.14, hasParachuteRig: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_smoke_flare',
    'field_medkit_case',
    'deployed_parachute_canopy',
    'radio_beacon_tripod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['airdrop_red', 'olive_tactical', 'arctic_rescue'], 'airdrop_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.80, 1.24, 1.02);
  const hasParachuteRig = options.hasParachuteRig !== undefined ? Boolean(options.hasParachuteRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasParachuteRig, openAmount, nightMode, scale: scaleVal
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
    airdrop_red: {
      hull: '#C4343D',
      bumper: '#2F3A4A',
      hardware: '#D4A24C',
      strap: '#D8C7A8',
      ammo: '#4B5B45',
      medkit: '#F2F5F8',
      beacon: '#FF3B5C',
      stencilBg: '#232B36',
      stencilFg: '#F5F7FA',
      hazard: '#F2B83B'
    },
    olive_tactical: {
      hull: '#4E6244',
      bumper: '#2D333B',
      hardware: '#C79B46',
      strap: '#7C6B53',
      ammo: '#3A453B',
      medkit: '#EAECE6',
      beacon: '#FF9E2C',
      stencilBg: '#262E24',
      stencilFg: '#F4EEDB',
      hazard: '#E5A93B'
    },
    arctic_rescue: {
      hull: '#D8E4EE',
      bumper: '#E06224',
      hardware: '#B8C4D0',
      strap: '#364659',
      ammo: '#485A6E',
      medkit: '#FFFFFF',
      beacon: '#00E5FF',
      stencilBg: '#253140',
      stencilFg: '#FFFFFF',
      hazard: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.airdrop_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.50 * S;
  const baseD = 0.66 * S;
  const skidH = 0.052 * S;
  const wallBorder = 0.056 * S;
  const cavityDepth = baseH * 0.78;
  const cavityFloorY = skidH + baseH - cavityDepth;
  const lidH = 0.11 * S;
  const archH = 0.055 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rBeacon = 0.048 * S;
  const rCell = 0.062 * S;
  const rRing = 0.030 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallBorder, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rBeacon, rCell, rRing,
    hasParachuteRig
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.46,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBumper = makeMat('mat_crate_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matStrap = makeMat('mat_crate_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matAmmo = makeMat('mat_crate_ammo', 'secondary_trim', {
    color: pal.ammo,
    roughness: 0.54,
    metalness: 0.22
  });
  const matMedkit = makeMat('mat_crate_medkit', 'cloth_accent', {
    color: pal.medkit,
    roughness: 0.48,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#9FE0F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_crate_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.airdrop_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_bumper) matByName.mat_crate_bumper.color.set(p.bumper);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_crate_strap) matByName.mat_crate_strap.color.set(p.strap);
    if (matByName.mat_crate_ammo) matByName.mat_crate_ammo.color.set(p.ammo);
    if (matByName.mat_crate_medkit) matByName.mat_crate_medkit.color.set(p.medkit);
    if (matByName.mat_crate_beacon) {
      matByName.mat_crate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crate_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_crate_beacon, bHex, 1.65);
    }
  });

  // 1. Shock-absorbing pallet skids & corner feet (grounded at y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.skidH, 0.11 * S, 0.014 * S, 2, smooth));
  for (const [idx, sz] of [[-1, -L.baseD * 0.34], [1, L.baseD * 0.34]]) {
    const skid = markNamedPart(makeMesh(`drop_skid_${idx > 0 ? 'f' : 'b'}`, skidGeo, matBumper));
    skid.position.set(0, L.skidH * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossSkidGeo = makeRoundedBox(0.10 * S, L.skidH * 0.72, L.baseD * 0.78, 0.010 * S, 1, smooth);
  for (const [idx, sx] of [[-1, -L.baseW * 0.32], [1, L.baseW * 0.32]]) {
    const cSkid = makeMesh(`drop_cross_skid_${idx > 0 ? 'l' : 'r'}`, crossSkidGeo, matBumper);
    cSkid.position.set(sx, L.skidH * 0.64, 0);
    animGroup.add(cSkid);
  }
  crossSkidGeo.dispose();

  // 2. Hollow crate base body (native upward recessed cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('drop_crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Corner bumper armor posts, rivets, side structural ribs & recessed handles
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.014 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`drop_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBumper);
      post.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.skidH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(post);

      for (const [ri, ry] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`drop_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ri}`, rivetGeo, matHardware);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.014 * S),
          L.skidH + L.baseH * ry,
          sz * (L.baseD * 0.5 + 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }

    // Side structural rail + carry handle assembly
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, L.baseD * 0.72, 0.008 * S, 1, smooth));
    const sideRail = makeMesh(`drop_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBumper);
    sideRail.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.24, 0);
    animGroup.add(sideRail);
    sideRailGeo.dispose();

    const handleBracketGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.16 * S, 0.008 * S, 1, smooth);
    const handleBracket = makeMesh(`drop_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleBracketGeo, matBumper);
    handleBracket.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.skidH + L.baseH * 0.66, 0);
    animGroup.add(handleBracket);
    handleBracketGeo.dispose();

    const handleBarGeo = makeTaperedTube(
      [
        [sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.66, -0.056 * S],
        [sx * (L.baseW * 0.5 + 0.042 * S), L.skidH + L.baseH * 0.62, -0.046 * S],
        [sx * (L.baseW * 0.5 + 0.042 * S), L.skidH + L.baseH * 0.62, 0.046 * S],
        [sx * (L.baseW * 0.5 + 0.012 * S), L.skidH + L.baseH * 0.66, 0.056 * S]
      ],
      0.011 * S, 12, 8
    );
    const handleBar = makeMesh(`drop_side_handle_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matHardware);
    animGroup.add(handleBar);
    handleBarGeo.dispose();
  }
  cornerPostGeo.dispose();
  rivetGeo.dispose();

  // Front electronic lock keypad + twin latch keeper plates + status LED strip
  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 0.034 * S, 0.010 * S, 2, smooth));
  const lockHousing = markNamedPart(makeMesh('drop_lock_housing', lockHousingGeo, matBumper));
  lockHousing.position.set(0, L.skidH + L.baseH * 0.72, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.2);
  const statusLed = markNamedPart(makeMesh('drop_status_led', statusLedGeo, matBeacon, false));
  statusLed.position.set(0, L.skidH + L.baseH * 0.76, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, smooth));
  for (const [li, lx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const keeper = makeMesh(`drop_latch_keeper_${li}`, keeperGeo, matHardware);
    keeper.position.set(lx, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(keeper);
  }
  keeperGeo.dispose();

  // Rear (-Z) reinforcement bar + 3 barrel-hinge knuckles for back-3/4 polish
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.80, 0.048 * S, 0.028 * S, 0.008 * S, 1, smooth));
  const rearBar = makeMesh('drop_rear_bumper_bar', rearBarGeo, matBumper);
  rearBar.position.set(0, L.skidH + L.baseH * 0.24, -L.baseD * 0.5 - 0.010 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.036 * S, 0.012 * S, 2, smooth));
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, 0], [3, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`drop_rear_hinge_${hi}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Canvas decals: Front tactical stencil, Left/Right supply emblems, Rear manifest
  const matFrontStencil = makeCanvasDecal('mat_drop_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 8, 28);
      ctx2d.lineTo(x - 14, 28);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 28);
      ctx2d.lineTo(x + 22, h - 28);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x - 14, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY DROP', w * 0.5, h * 0.44, w - 48);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillText('UNIT AIR-07  //  PRIORITY', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('drop_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.58, L.baseH * 0.40], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideStencil = makeCanvasDecal('mat_drop_side_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(28, 34, 60, 60);
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(50, 42, 16, 44);
    ctx2d.fillRect(36, 56, 44, 16);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESUPPLY', 102, h * 0.5, w - 122);
  }, { width: 256, height: 128, roughness: 0.54, metalness: 0.06 });

  for (const [sideTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`drop_side_stencil_${sideTag}`, baseMesh, matSideStencil, [L.baseD * 0.54, L.baseH * 0.30], {
      face,
      offsetUV: [0, -L.baseH * 0.02],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearStencil = makeCanvasDecal('mat_drop_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencilFg;
    for (let bx = 24; bx < 120; bx += 10) {
      ctx2d.fillRect(bx, 26, bx % 20 === 0 ? 6 : 3, 50);
    }
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('120 KG', 136, 48, w - 152);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('AIR DROP', 136, 86, w - 152);
  }, { width: 256, height: 128, roughness: 0.56, metalness: 0.06 });

  mountSurfaceDecal('drop_rear_stencil', baseMesh, matRearStencil, [L.baseW * 0.44, L.baseH * 0.34], {
    face: '-z',
    offsetUV: [0, L.baseH * 0.12],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior foam tray & organized tactical supply loadout (strictly below lidHingeY)
  const innerW = L.baseW - L.wallBorder * 2.15;
  const innerD = L.baseD - L.wallBorder * 2.15;
  const foamH = 0.045 * S;
  const foamGeo = makeRoundedBox(innerW, foamH, innerD, 0.010 * S, 1, 2.4);
  const foamTray = makeMesh('drop_interior_foam', foamGeo, matBumper);
  foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
  animGroup.add(foamTray);
  foamGeo.dispose();

  const trayTopY = L.cavityFloorY + foamH;

  // Left compartment: Field Medkit Case + cross decal
  const medW = innerW * 0.42;
  const medH = 0.18 * S;
  const medD = innerD * 0.72;
  const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(medW, medH, medD, 0.018 * S, 2, smooth));
  const medCase = markNamedPart(makeMesh('drop_supply_medkit', medGeo, matMedkit));
  medCase.position.set(-innerW * 0.24, trayTopY + medH * 0.5 - 0.008 * S, 0);
  animGroup.add(medCase);
  medGeo.dispose();

  const matMedCross = makeCanvasDecal('mat_medkit_cross', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9383A';
    ctx2d.fillRect(w * 0.36, h * 0.14, w * 0.28, h * 0.72);
    ctx2d.fillRect(w * 0.14, h * 0.36, w * 0.72, h * 0.28);
  }, { width: 128, height: 128, roughness: 0.45, metalness: 0.04 });
  mountSurfaceDecal('drop_medkit_cross_decal', medCase, matMedCross, [medW * 0.52, medW * 0.52], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Right-front compartment: Tactical Ammo Canister
  const ammoW = innerW * 0.42;
  const ammoH = 0.16 * S;
  const ammoD = innerD * 0.38;
  const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW, ammoH, ammoD, 0.012 * S, 2, smooth));
  const ammoCan = markNamedPart(makeMesh('drop_supply_ammo_can', ammoGeo, matAmmo));
  ammoCan.position.set(innerW * 0.24, trayTopY + ammoH * 0.5 - 0.008 * S, innerD * 0.22);
  animGroup.add(ammoCan);
  ammoGeo.dispose();

  const ammoLatchGeo = makeRoundedBox(ammoW * 0.36, 0.024 * S, ammoD * 0.28, 0.006 * S, 1, 2.4);
  const ammoLatch = makeMesh('drop_ammo_latch', ammoLatchGeo, matHardware);
  ammoLatch.position.set(innerW * 0.24, trayTopY + ammoH - 0.004 * S, innerD * 0.22);
  animGroup.add(ammoLatch);
  ammoLatchGeo.dispose();

  // Right-rear compartment: Glowing Power Supply Cell (watertight lathe)
  const cellH = 0.22 * S;
  const cellGeo = makeLatheProfile([
    [0, 0],
    [L.rCell * 0.86, 0],
    [L.rCell, 0.018 * S],
    [L.rCell, 0.055 * S],
    [L.rCell * 0.84, 0.068 * S],
    [L.rCell * 0.84, cellH - 0.068 * S],
    [L.rCell, cellH - 0.055 * S],
    [L.rCell, cellH - 0.018 * S],
    [L.rCell * 0.86, cellH],
    [0, cellH]
  ], 16, null, 35);
  const cellMesh = markNamedPart(makeMesh('drop_supply_energy_cell', cellGeo, matHardware));
  cellMesh.position.set(innerW * 0.24, trayTopY - 0.008 * S, -innerD * 0.20);
  animGroup.add(cellMesh);
  cellGeo.dispose();

  const cellCoreGeo = makeLatheProfile([
    [0, 0.062 * S],
    [L.rCell * 0.90, 0.068 * S],
    [L.rCell * 0.90, cellH - 0.068 * S],
    [0, cellH - 0.062 * S]
  ], 14, null, 30);
  const cellCore = makeMesh('drop_energy_cell_core', cellCoreGeo, matBeacon, false);
  cellCore.position.set(innerW * 0.24, trayTopY - 0.008 * S, -innerD * 0.20);
  animGroup.add(cellCore);
  cellCoreGeo.dispose();

  // 4. Hinged Reinforced Lid (zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('drop_crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow reinforced lid bumper ribs
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.072 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.018 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const rib = makeMesh(`drop_lid_rib_${bi}`, ribGeo, matBumper);
    rib.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Twin front cam-latch clasps on lid
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.092 * S, 0.026 * S, 0.008 * S, 1, smooth));
  for (const [ci, cx] of [[1, -L.baseW * 0.27], [2, L.baseW * 0.27]]) {
    const clasp = makeMesh(`drop_lid_clasp_${ci}`, claspGeo, matHardware);
    clasp.position.set(cx, -0.010 * S, L.baseD + 0.016 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Asymmetric Hero Telemetry Beacon Assembly (front-left of lid top)
  const lidCrownY = L.lidH + L.archH;
  const beaconX = L.baseW * 0.27;
  const beaconZ = L.baseD * 0.68;

  const beaconCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.32, 0],
    [L.rBeacon * 1.24, 0.028 * S],
    [L.rBeacon * 1.05, 0.046 * S],
    [0, 0.046 * S]
  ], 16, null, 35);
  const beaconCollar = markNamedPart(makeMesh('drop_beacon_base', beaconCollarGeo, matBumper));
  beaconCollar.position.set(beaconX, lidCrownY - 0.018 * S, beaconZ);
  lidOffset.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0.032 * S],
    [L.rBeacon * 0.62, 0.032 * S],
    [L.rBeacon * 0.62, 0.095 * S],
    [L.rBeacon * 0.42, 0.116 * S],
    [0, 0.122 * S]
  ], 14, null, 30);
  const beaconCore = markNamedPart(makeMesh('drop_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, lidCrownY - 0.018 * S, beaconZ);
  lidOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0.040 * S],
    [L.rBeacon * 0.96, 0.040 * S],
    [L.rBeacon * 0.96, 0.105 * S],
    [L.rBeacon * 0.72, 0.138 * S],
    [L.rBeacon * 0.34, 0.152 * S],
    [0, 0.156 * S]
  ], 16, null, 25);
  const beaconDome = makeMesh('drop_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, lidCrownY - 0.018 * S, beaconZ);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  // Protective metal cage struts around beacon dome
  for (let gi = 0; gi < 3; gi++) {
    const ang = (gi * Math.PI * 2) / 3 + 0.4;
    const gx = Math.cos(ang) * L.rBeacon * 1.06;
    const gz = Math.sin(ang) * L.rBeacon * 1.06;
    const strut = makeStrutBetween(
      `drop_beacon_guard_${gi + 1}`,
      [beaconX + gx, lidCrownY + 0.016 * S, beaconZ + gz],
      [beaconX + gx * 0.32, lidCrownY + 0.144 * S, beaconZ + gz * 0.32],
      0.007 * S,
      matHardware,
      { embed: 0.008 * S, radialSeg: 6, parent: lidOffset }
    );
    strut.castShadow = true;
  }

  // 5. Structure Knob: Folded Parachute Harness Rig + Corner D-Rings + Whip Antenna
  if (hasParachuteRig) {
    const chutePackX = -L.baseW * 0.05;
    const chutePackZ = L.baseD * 0.46;

    const chutePackGeo = makeSmoothBlob(0.15 * S, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.55, scaleY: 0.56, scaleZ: 1.15, seed: 19
    });
    const chutePack = markNamedPart(makeMesh('drop_parachute_pack', chutePackGeo, matStrap));
    chutePack.position.set(chutePackX, lidCrownY + 0.056 * S, chutePackZ);
    lidOffset.add(chutePack);
    chutePackGeo.dispose();

    // Twin compression straps + brass quick-release buckle across chute pack
    const strapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.125 * S, 0.34 * S, 0.010 * S, 1, 2.4));
    for (const [si, sx] of [[1, chutePackX - 0.095 * S], [2, chutePackX + 0.095 * S]]) {
      const band = makeMesh(`drop_chute_strap_${si}`, strapBandGeo, matBumper);
      band.position.set(sx, lidCrownY + 0.052 * S, chutePackZ);
      lidOffset.add(band);
    }
    strapBandGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.058 * S, 0.006 * S, 1, smooth));
    const buckle = makeMesh('drop_chute_buckle', buckleGeo, matHardware);
    buckle.position.set(chutePackX, lidCrownY + 0.132 * S, chutePackZ);
    lidOffset.add(buckle);
    buckleGeo.dispose();

    // 4 Corner Shackle D-Rings + taut webbing risers to chute pack
    const shackleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.030 * S, 0.046 * S, 0.008 * S, 1, smooth));
    const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = sx * (L.baseW * 0.42);
        const cz = L.baseD * 0.5 + sz * (L.baseD * 0.40);
        const cy = L.lidH + L.archH * 0.48;

        const shackle = makeMesh(`drop_shackle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shackleBaseGeo, matHardware);
        shackle.position.set(cx, cy, cz);
        lidOffset.add(shackle);

        const dRing = makeMesh(`drop_dring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dRingGeo, matHardware);
        dRing.position.set(cx, cy + 0.024 * S, cz);
        dRing.rotation.y = sx * sz * Math.PI * 0.25;
        lidOffset.add(dRing);

        makeStrutBetween(
          `drop_riser_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [cx, cy + 0.022 * S, cz],
          [chutePackX + sx * 0.12 * S, lidCrownY + 0.065 * S, chutePackZ + sz * 0.09 * S],
          0.011 * S,
          matStrap,
          { embed: 0.012 * S, radialSeg: 6, parent: lidOffset }
        );
      }
    }
    shackleBaseGeo.dispose();
    dRingGeo.dispose();

    // Angled telemetry whip antenna behind beacon
    const whipGeo = makeTaperedTube(
      [
        [beaconX + 0.036 * S, lidCrownY - 0.005 * S, beaconZ - 0.042 * S],
        [beaconX + 0.052 * S, lidCrownY + 0.18 * S, beaconZ - 0.072 * S],
        [beaconX + 0.074 * S, lidCrownY + 0.34 * S, beaconZ - 0.11 * S]
      ],
      [0.010 * S, 0.006 * S, 0.004 * S], 10, 8
    );
    const whip = markNamedPart(makeMesh('drop_telemetry_antenna', whipGeo, matHardware));
    lidOffset.add(whip);
    whipGeo.dispose();

    const tipBall = makeMesh('drop_antenna_tip', new THREE.SphereGeometry(0.012 * S, 8, 6), matBeacon, false);
    tipBall.position.set(beaconX + 0.074 * S, lidCrownY + 0.34 * S, beaconZ - 0.11 * S);
    lidOffset.add(tipBall);
  } else {
    // Clean top-down target stencil when parachute rig is removed
    const matTopStencil = makeCanvasDecal('mat_drop_top_stencil', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.stencilFg;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 84, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.hazard;
      ctx2d.fillRect(w * 0.5 - 6, 16, 12, 52);
      ctx2d.fillRect(w * 0.5 - 6, h - 68, 12, 52);
      ctx2d.fillRect(16, h * 0.5 - 6, 52, 12);
      ctx2d.fillRect(w - 68, h * 0.5 - 6, 52, 12);
      ctx2d.fillStyle = pal.stencilFg;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DROP', w * 0.5, h * 0.5, 130);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.08 });

    mountSurfaceDecal('drop_lid_top_stencil', lidMesh, matTopStencil, [L.baseW * 0.36, L.baseW * 0.36], {
      face: '+y',
      offsetUV: [-L.baseW * 0.06, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.skidH + L.baseH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.24, trayTopY + medH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.24, trayTopY + ammoH + 0.01 * S, innerD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidCrownY + (hasParachuteRig ? 0.145 * S : 0.008 * S), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_supply_drop_body',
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