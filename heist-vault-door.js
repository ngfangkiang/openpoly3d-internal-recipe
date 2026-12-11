// Asset: heist_vault_door | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Massive circular armored bank vault door with crane hinge, spinning 5-spoke wheel,
// retractable locking bolts, exposed rear gearworks, recessed gold vestibule, and security rig.

export const meta = {
  id: 'heist_vault_door',
  name: 'Heist Vault Door',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'security_trigger', 'customizable_colorway'],
  sceneTags: ['heist', 'vault', 'door', 'bank', 'security', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed vault vestibule for gold stacks, loot bags, or relic pedestals',
    top_stack: 'Top armored lintel center for mounting security cameras, sirens, or signage',
    slot_1: 'Right armored jamb mount for keycards, thermal drills, or hacking devices'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bank_steel',
      options: ['bank_steel', 'reserve_brass', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.95,
      max: 2.70,
      step: 0.05
    },
    hasSecurityRig: {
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
      label: 'Central Bank Steel Vault',
      values: { colorway: 'bank_steel', accentColor: '', frameWidth: 2.30, hasSecurityRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Safe Bulkhead',
      values: { colorway: 'obsidian_vault', accentColor: '', frameWidth: 1.95, hasSecurityRig: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Reserve Open Vault',
      values: { colorway: 'reserve_brass', accentColor: '', frameWidth: 2.70, hasSecurityRig: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lockdown Alarm Breach',
      values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', frameWidth: 2.35, hasSecurityRig: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Classic Reserve Vault',
      values: { colorway: 'reserve_brass', accentColor: '#FF9E2C', frameWidth: 2.55, hasSecurityRig: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'thermal_vault_drill',
    'gold_bullion_cart',
    'laser_tripwire_emitter',
    'bank_deposit_box_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bank_steel', 'reserve_brass', 'obsidian_vault'], 'bank_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 1.95, 2.70, 2.30);
  const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasSecurityRig, openAmount, nightMode, scale: scaleVal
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
    bank_steel:     { concrete: '#6F7782', steel: '#A8B6C4', dark: '#373E48', brass: '#D6A44B', gold: '#F4BE3C', glow: '#00E5FF' },
    reserve_brass:  { concrete: '#78726B', steel: '#8B95A1', dark: '#3A3531', brass: '#E2B24C', gold: '#FFCA3A', glow: '#FF9E2C' },
    obsidian_vault: { concrete: '#4F5560', steel: '#5B6472', dark: '#282D36', brass: '#C4CCD6', gold: '#F2B83B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.bank_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const frameH = 2.48 * S;
  const frameD = 0.78 * S;
  const plinthH = 0.14 * S;
  const bodyH = frameH - plinthH;
  const wallBorder = 0.27 * S;
  const recessDepth = frameD * 0.60;
  const openW = frameW - wallBorder * 2;
  const openH = bodyH - wallBorder * 2;
  const rDoor = Math.min(openW * 0.46, openH * 0.45);
  const doorCenterY = plinthH + bodyH * 0.50;
  const doorThick = 0.21 * S;
  const hingeX = -rDoor - 0.12 * S;
  const hingeZ = frameD * 0.5 + 0.10 * S;
  const doorOffsetX = -hingeX;
  const doorBackLocalZ = frameD * 0.5 + 0.012 * S - hingeZ;
  const doorFrontLocalZ = doorBackLocalZ + doorThick;
  const rWheel = rDoor * 0.46;
  const rDial = rDoor * 0.15;
  const rBolt = 0.036 * S;
  const rRivet = 0.019 * S;
  const rBeacon = 0.085 * S;
  const boltRetract = openAmount * 0.085 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, frameW, frameH, frameD, plinthH, bodyH, wallBorder, recessDepth,
    openW, openH, rDoor, doorCenterY, doorThick, hingeX, hingeZ,
    doorOffsetX, doorBackLocalZ, doorFrontLocalZ, rWheel, rDial,
    rBolt, rRivet, rBeacon, boltRetract, smooth
  });

  const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_vault_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.86, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_vault_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68, microKind: 'metal'
  });
  const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_vault_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.19, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_vault_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bank_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
    if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
    if (matByName.mat_vault_dark) matByName.mat_vault_dark.color.set(p.dark);
    if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
    if (matByName.mat_vault_gold) matByName.mat_vault_gold.color.set(p.gold);
    if (matByName.mat_vault_emissive) {
      matByName.mat_vault_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_vault_emissive, gHex, 0.26);
      setNightEmissive(matByName.mat_vault_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Bulkhead Plinth, Recessed Vestibule & Top Cap
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.12 * S, L.plinthH, L.frameD + 0.10 * S, 0.022 * S, 2, L.smooth, 0.98));
  const plinthMesh = markNamedPart(makeMesh('vault_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.18 * S, L.plinthH * 0.82], [0, L.plinthH * 0.96]],
    L.openW * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rampMesh = makeMesh('vault_threshold_ramp', rampGeo, matSteel);
  rampMesh.position.set(0, 0.002 * S, L.frameD * 0.5 + 0.03 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const bulkheadGeo = makeRecessedPanel(L.frameW, L.bodyH, L.frameD, L.wallBorder, L.recessDepth, 0.026 * S, { upAxis: '+z' });
  const bulkheadMesh = markNamedPart(makeMesh('vault_bulkhead', bulkheadGeo, matConcrete));
  bulkheadMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(bulkheadMesh);
  bulkheadGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08 * S, 0.095 * S, L.frameD + 0.08 * S, 0.018 * S, 2, L.smooth));
  const roofCap = markNamedPart(makeMesh('vault_roof_cap', roofCapGeo, matDark));
  roofCap.position.set(0, L.frameH + 0.036 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // Front armored steel faceplates & circular jamb collar
  const lintelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.08 * S, L.wallBorder * 0.78, 0.036 * S, 0.010 * S, 1, L.smooth));
  const lintelPlate = makeMesh('vault_front_lintel', lintelPlateGeo, matSteel);
  lintelPlate.position.set(0, L.frameH - L.wallBorder * 0.50, L.frameD * 0.5 + 0.008 * S);
  animGroup.add(lintelPlate);
  lintelPlateGeo.dispose();

  const jambPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallBorder * 0.74, L.bodyH - L.wallBorder * 1.12, 0.032 * S, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const jp = makeMesh(`vault_jamb_plate_${sx < 0 ? 'l' : 'r'}`, jambPlateGeo, matSteel);
    jp.position.set(sx * (L.frameW * 0.5 - L.wallBorder * 0.48), L.doorCenterY - 0.04 * S, L.frameD * 0.5 + 0.006 * S);
    animGroup.add(jp);
  }
  jambPlateGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rDoor + 0.038 * S, 0.046 * S, 10, 28));
  const collarRing = markNamedPart(makeMesh('vault_jamb_collar', collarRingGeo, matDark));
  collarRing.position.set(0, L.doorCenterY, L.frameD * 0.5 - 0.015 * S);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const matLintelDecal = makeCanvasDecal('mat_vault_lintel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0A838';
    for (let i = -2; i < 16; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 20, 0);
      ctx2d.lineTo(i * 44 + 2, 18);
      ctx2d.lineTo(i * 44 - 18, 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 24, w - 20, h - 34);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE VAULT 07', w * 0.5, h * 0.60, w - 48);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('vault_lintel_sign', lintelPlate, matLintelDecal, [L.frameW * 0.52, L.wallBorder * 0.56], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior Vault Vestibule (Deposit Boxes + Gold Bullion Pallet + Ceiling Light)
  const alcoveBackZ = L.frameD * 0.5 - L.recessDepth + 0.015 * S;
  const innerFloorGeo = makeRoundedBox(L.openW - 0.02 * S, 0.032 * S, L.recessDepth - 0.03 * S, 0.006 * S, 1, 2.5);
  const innerFloor = makeMesh('vault_inner_floor', innerFloorGeo, matDark);
  innerFloor.position.set(0, L.plinthH + L.wallBorder + 0.016 * S, L.frameD * 0.5 - L.recessDepth * 0.5);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const innerFloorTopY = L.plinthH + L.wallBorder + 0.032 * S;
  const boxCellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.045 * S, 0.006 * S, 1, 2.5));
  const boxHandleGeo = makeRoundedBox(0.08 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  for (let row = 0; row < 3; row++) {
    for (let col = -1; col <= 1; col++) {
      const bx = col * 0.36 * S;
      const by = innerFloorTopY + 0.68 * S + row * 0.24 * S;
      const cell = makeMesh(`vault_deposit_box_${row}_${col + 1}`, boxCellGeo, matSteel);
      cell.position.set(bx, by, alcoveBackZ + 0.020 * S);
      animGroup.add(cell);
      const handle = makeMesh(`vault_deposit_handle_${row}_${col + 1}`, boxHandleGeo, matBrass);
      handle.position.set(bx, by, alcoveBackZ + 0.046 * S);
      animGroup.add(handle);
    }
  }
  boxCellGeo.dispose();
  boxHandleGeo.dispose();

  const palletGeo = makeRoundedBox(0.84 * S, 0.055 * S, 0.34 * S, 0.008 * S, 1, 2.5);
  const pallet = makeMesh('vault_bullion_pallet', palletGeo, matDark);
  pallet.position.set(0, innerFloorTopY + 0.026 * S, alcoveBackZ + 0.22 * S);
  animGroup.add(pallet);
  palletGeo.dispose();

  const barW = 0.22 * S;
  const barH = 0.068 * S;
  const barD = 0.11 * S;
  const goldBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barD, 0.010 * S, 1, 2.5, 0.84));
  const palletTopY = innerFloorTopY + 0.052 * S;
  const barPositions = [
    [-0.25, 0, -0.06], [0, 0, -0.06], [0.25, 0, -0.06],
    [-0.25, 0, 0.07], [0, 0, 0.07], [0.25, 0, 0.07],
    [-0.125, 1, 0.005], [0.125, 1, 0.005], [0, 2, 0.005]
  ];
  barPositions.forEach(([bx, layer, bz], idx) => {
    const bar = makeMesh(`vault_gold_bar_${idx + 1}`, goldBarGeo, matGold);
    bar.position.set(bx * S, palletTopY + barH * 0.5 + layer * (barH - 0.002 * S), alcoveBackZ + 0.22 * S + bz * S);
    animGroup.add(bar);
  });
  goldBarGeo.dispose();

  const ceilingLightGeo = makeRoundedBox(L.openW * 0.52, 0.024 * S, 0.08 * S, 0.006 * S, 1, 2.5);
  const ceilingLight = makeMesh('vault_interior_light', ceilingLightGeo, matGlow, false);
  ceilingLight.position.set(0, L.frameH - L.wallBorder - 0.014 * S, alcoveBackZ + L.recessDepth * 0.45);
  animGroup.add(ceilingLight);
  ceilingLightGeo.dispose();

  // 3. Top-Down & Back-3/4 Polish (Crane Eye-Lugs, Rear Buttresses, Inspection Hatch & Pressure Tank)
  const lugBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const lugRingGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const lb = makeMesh(`vault_roof_lug_base_${sx < 0 ? 'l' : 'r'}`, lugBaseGeo, matSteel);
    lb.position.set(sx * (L.frameW * 0.36), L.frameH + 0.095 * S, 0);
    animGroup.add(lb);
    const lr = makeMesh(`vault_roof_lug_ring_${sx < 0 ? 'l' : 'r'}`, lugRingGeo, matBrass);
    lr.position.set(sx * (L.frameW * 0.36), L.frameH + 0.145 * S, 0);
    animGroup.add(lr);
  }
  lugBaseGeo.dispose();
  lugRingGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.bodyH * 0.92, 0.12 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const bt = makeMesh(`vault_rear_buttress_${sx < 0 ? 'l' : 'r'}`, buttressGeo, matDark);
    bt.position.set(sx * (L.frameW * 0.36), L.plinthH + L.bodyH * 0.48, -L.frameD * 0.5 - 0.045 * S);
    animGroup.add(bt);
  }
  buttressGeo.dispose();

  const rearHatchGeo = makeRecessedPanel(0.76 * S, 0.88 * S, 0.075 * S, 0.08 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' });
  const rearHatch = makeMesh('vault_rear_service_hatch', rearHatchGeo, matSteel);
  rearHatch.position.set(-0.18 * S, L.doorCenterY + 0.08 * S, -L.frameD * 0.5 - 0.025 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.115 * S, 0.04 * S], [0.115 * S, 0.54 * S],
    [0.095 * S, 0.58 * S], [0.045 * S, 0.62 * S], [0, 0.62 * S]
  ], 16);
  const tankMesh = makeMesh('vault_rear_hydraulic_tank', tankGeo, matBrass);
  tankMesh.position.set(0.42 * S, L.plinthH + 0.45 * S, -L.frameD * 0.5 - 0.13 * S);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const tankPipeGeo = makeTaperedTube([
    [0.42 * S, L.plinthH + 1.04 * S, -L.frameD * 0.5 - 0.13 * S],
    [0.42 * S, L.plinthH + 1.24 * S, -L.frameD * 0.5 - 0.13 * S],
    [0.24 * S, L.plinthH + 1.24 * S, -L.frameD * 0.5 - 0.06 * S],
    [0.24 * S, L.plinthH + 1.24 * S, -L.frameD * 0.5 + 0.04 * S]
  ], 0.022 * S, 12, 8);
  animGroup.add(makeMesh('vault_rear_manifold_pipe', tankPipeGeo, matDark));
  tankPipeGeo.dispose();

  // 4. Hinged Circular Vault Door (door_l_pivot -> door_l_open_offset)
  const knuckleGeo = makeLatheProfile([
    [0, -0.11 * S], [0.072 * S, -0.11 * S], [0.082 * S, -0.09 * S],
    [0.082 * S, 0.09 * S], [0.072 * S, 0.11 * S], [0, 0.11 * S]
  ], 14);
  const hingeMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.14 * S, 0.012 * S, 1, 2.5));
  for (const [kIdx, ky] of [[1, L.doorCenterY + L.rDoor * 0.52], [2, L.doorCenterY - L.rDoor * 0.52]]) {
    const mount = makeMesh(`vault_hinge_mount_${kIdx}`, hingeMountGeo, matDark);
    mount.position.set(L.hingeX - 0.03 * S, ky, L.frameD * 0.5 + 0.04 * S);
    animGroup.add(mount);
    const kn = makeMesh(`vault_hinge_knuckle_${kIdx}`, knuckleGeo, matBrass);
    kn.position.set(L.hingeX, ky, L.hingeZ);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();
  hingeMountGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.rDoor * 0.68], [0.042 * S, -L.rDoor * 0.68], [0.042 * S, L.rDoor * 0.68], [0, L.rDoor * 0.68]
  ], 12);
  const hingePin = makeMesh('vault_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(L.hingeX, L.doorCenterY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.doorCenterY, L.hingeZ], {
    role: 'vault_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.72, 0] });

  // Crane arms bridging hinge pivot to heavy circular door
  for (const [aIdx, ay] of [[1, L.rDoor * 0.52], [2, -L.rDoor * 0.52]]) {
    makeStrutBetween(`vault_crane_arm_${aIdx}`, [0, ay, 0], [L.doorOffsetX - L.rDoor * 0.16, ay * 0.72, L.doorFrontLocalZ - 0.04 * S], [0.048 * S, 0.036 * S], matDark, {
      embed: 0.025 * S, radialSeg: 10, parent: doorOffset
    });
  }

  // Massive multi-stepped circular steel vault door drum (lathe rotated +Y -> +Z)
  const doorDrumGeo = makeLatheProfile([
    [0, 0],
    [L.rDoor * 0.88, 0],
    [L.rDoor * 0.94, 0.03 * S],
    [L.rDoor * 0.94, L.doorThick * 0.42],
    [L.rDoor, L.doorThick * 0.48],
    [L.rDoor, L.doorThick * 0.86],
    [L.rDoor * 0.92, L.doorThick],
    [L.rDoor * 0.74, L.doorThick],
    [L.rDoor * 0.68, L.doorThick - 0.025 * S],
    [L.rDoor * 0.34, L.doorThick - 0.025 * S],
    [L.rDoor * 0.28, L.doorThick + 0.022 * S],
    [0, L.doorThick + 0.022 * S]
  ], 32);
  const doorDrum = markNamedPart(makeMesh('vault_door_drum', doorDrumGeo, matSteel));
  doorDrum.rotation.x = Math.PI / 2;
  doorDrum.position.set(L.doorOffsetX, 0, L.doorBackLocalZ);
  doorOffset.add(doorDrum);
  doorDrumGeo.dispose();

  // Outer brass bezel ring & 12 chunky perimeter rivets
  const doorTrimRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rDoor * 0.84, 0.026 * S, 10, 32));
  const doorTrimRing = makeMesh('vault_door_trim_ring', doorTrimRingGeo, matBrass);
  doorTrimRing.position.set(L.doorOffsetX, 0, L.doorFrontLocalZ + 0.004 * S);
  doorOffset.add(doorTrimRing);
  doorTrimRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const rv = makeMesh(`vault_door_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(L.doorOffsetX + Math.cos(ang) * L.rDoor * 0.91, Math.sin(ang) * L.rDoor * 0.91, L.doorFrontLocalZ + 0.004 * S);
    doorOffset.add(rv);
  }
  rivetGeo.dispose();

  // 6 Retractable Radial Steel Locking Bolts
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.16 * S], [L.rBolt * 0.78, 0.185 * S], [0, 0.185 * S]
  ], 12);
  const sleeveGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.48, 0], [L.rBolt * 1.48, 0.065 * S], [0, 0.065 * S]
  ], 12);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const bx = Math.cos(ang);
    const by = Math.sin(ang);
    const sl = makeMesh(`vault_bolt_sleeve_${i + 1}`, sleeveGeo, matBrass);
    sl.position.set(L.doorOffsetX + bx * (L.rDoor - 0.04 * S), by * (L.rDoor - 0.04 * S), L.doorBackLocalZ + L.doorThick * 0.56);
    sl.rotation.z = ang - Math.PI / 2;
    doorOffset.add(sl);

    const bolt = makeMesh(`vault_locking_bolt_${i + 1}`, boltGeo, matSteel);
    const radialDist = L.rDoor - 0.055 * S - L.boltRetract;
    bolt.position.set(L.doorOffsetX + bx * radialDist, by * radialDist, L.doorBackLocalZ + L.doorThick * 0.56);
    bolt.rotation.z = ang - Math.PI / 2;
    doorOffset.add(bolt);
  }
  boltGeo.dispose();
  sleeveGeo.dispose();

  // Combination Dial Bezel & Round Gauge Decal (clipCircle: true + shape: 'circle')
  const dialX = L.doorOffsetX + L.rDoor * 0.48;
  const dialY = L.rDoor * 0.42;
  const dialBezelGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.15, 0], [L.rDial * 1.15, 0.032 * S], [L.rDial * 0.96, 0.046 * S], [0, 0.046 * S]
  ], 20);
  const dialBezel = markNamedPart(makeMesh('vault_combo_dial', dialBezelGeo, matBrass));
  dialBezel.rotation.x = Math.PI / 2;
  dialBezel.position.set(dialX, dialY, L.doorFrontLocalZ - 0.015 * S);
  doorOffset.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_vault_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 - Math.PI / 2;
      const major = i % 5 === 0;
      ctx2d.strokeStyle = major ? '#FFFFFF' : '#9AA6B8';
      ctx2d.lineWidth = major ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * (major ? 0.68 : 0.78), cy + Math.sin(a) * r * (major ? 0.68 : 0.78));
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.94);
    ctx2d.lineTo(cx - 10, cy - r * 0.70);
    ctx2d.lineTo(cx + 10, cy - r * 0.70);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#E2B24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07-42', cx, cy + 8, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.20 });
  mountSurfaceDecal('vault_combo_dial_face', dialBezel, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Spinning 5-Spoke Locking Wheel (wheel_pivot -> wheel_turn_offset)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOffset, [L.doorOffsetX, 0, L.doorFrontLocalZ + 0.055 * S], {
    role: 'lock_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-720, 720] }
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, -openAmount * Math.PI * 1.35] });

  const hubGeo = makeLatheProfile([
    [0, -0.05 * S], [0.095 * S, -0.05 * S], [0.115 * S, 0.02 * S],
    [0.095 * S, 0.075 * S], [0.055 * S, 0.095 * S], [0, 0.095 * S]
  ], 18);
  const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matBrass));
  wheelHub.rotation.x = Math.PI / 2;
  wheelOffset.add(wheelHub);
  hubGeo.dispose();

  const wheelRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rWheel, 0.028 * S, 10, 28));
  const wheelRim = makeMesh('vault_wheel_rim', wheelRimGeo, matBrass);
  wheelRim.position.set(0, 0, 0.032 * S);
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const sx = Math.cos(ang);
    const sy = Math.sin(ang);
    makeStrutBetween(`vault_wheel_spoke_${i + 1}`, [0, 0, 0.018 * S], [sx * (L.rWheel + 0.04 * S), sy * (L.rWheel + 0.04 * S), 0.034 * S], [0.022 * S, 0.017 * S], matBrass, {
      embed: 0.014 * S, radialSeg: 8, parent: wheelOffset
    });
    const knob = makeMesh(`vault_wheel_knob_${i + 1}`, knobGeo, matDark);
    knob.position.set(sx * (L.rWheel + 0.06 * S), sy * (L.rWheel + 0.06 * S), 0.038 * S);
    wheelOffset.add(knob);
  }
  knobGeo.dispose();

  // Rear Door Exposed Gearworks & Timing Lock Box (visible when swung open)
  const rearBoxGeo = makeRecessedPanel(L.rDoor * 0.92, L.rDoor * 0.72, 0.068 * S, 0.065 * S, 0.034 * S, 0.010 * S, { upAxis: '-z' });
  const rearBox = makeMesh('vault_door_rear_lockbox', rearBoxGeo, matDark);
  rearBox.position.set(L.doorOffsetX, 0, L.doorBackLocalZ - 0.022 * S);
  doorOffset.add(rearBox);
  rearBoxGeo.dispose();

  const cogBigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDoor * 0.24, L.rDoor * 0.18, 0.5), 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const cogBig = makeMesh('vault_door_rear_gear_main', cogBigGeo, matBrass);
  cogBig.position.set(L.doorOffsetX - L.rDoor * 0.12, -L.rDoor * 0.04, L.doorBackLocalZ - 0.036 * S);
  doorOffset.add(cogBig);
  cogBigGeo.dispose();

  const cogSmallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rDoor * 0.14, L.rDoor * 0.10, 0.5), 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const cogSmall = makeMesh('vault_door_rear_gear_aux', cogSmallGeo, matGold);
  cogSmall.position.set(L.doorOffsetX + L.rDoor * 0.20, L.rDoor * 0.10, L.doorBackLocalZ - 0.036 * S);
  doorOffset.add(cogSmall);
  cogSmallGeo.dispose();

  // 5. Conditional Structure: Biometric Security Keypad & Top Alarm Strobe Beacon
  if (hasSecurityRig) {
    const padX = L.frameW * 0.5 - L.wallBorder * 0.46;
    const padY = L.doorCenterY - 0.04 * S;
    const padZ = L.frameD * 0.5 + 0.055 * S;

    const padHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.34 * S, 0.095 * S, 0.016 * S, 2, L.smooth));
    const padHousing = markNamedPart(makeMesh('vault_security_keypad', padHousingGeo, matDark));
    padHousing.position.set(padX, padY, padZ);
    animGroup.add(padHousing);
    padHousingGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_vault_keypad_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(openAmount > 0.15 ? 'UNLOCKED' : 'ARMED', w * 0.5, h * 0.50, w - 28);
    }, {
      width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.10,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('vault_keypad_screen', padHousing, matScreenDecal, [0.155 * S, 0.082 * S], {
      face: '+z',
      offsetUV: [0, 0.092 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const keyBtnGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let kr = 0; kr < 3; kr++) {
      for (let kc = -1; kc <= 1; kc++) {
        const kb = makeMesh(`vault_keypad_btn_${kr}_${kc + 1}`, keyBtnGeo, matSteel);
        kb.position.set(padX + kc * 0.044 * S, padY - 0.015 * S - kr * 0.040 * S, padZ + 0.048 * S);
        animGroup.add(kb);
      }
    }
    keyBtnGeo.dispose();

    // Top-right asymmetric alarm strobe beacon + armored conduit
    const beaconX = L.frameW * 0.24;
    const beaconBaseY = L.frameH + 0.082 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.28, 0], [L.rBeacon * 1.15, 0.055 * S], [0, 0.055 * S]
    ], 16);
    const beaconBase = markNamedPart(makeMesh('vault_alarm_beacon_base', beaconBaseGeo, matDark));
    beaconBase.position.set(beaconX, beaconBaseY, 0.08 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.52, 0.095 * S], [L.rBeacon * 0.26, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const beaconCore = makeMesh('vault_alarm_beacon_core', beaconCoreGeo, matGlow, false);
    beaconCore.position.set(beaconX, beaconBaseY + 0.050 * S, 0.08 * S);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.94, 0], [L.rBeacon * 0.90, 0.105 * S], [L.rBeacon * 0.62, 0.165 * S], [0, 0.185 * S]
    ], 18);
    const beaconDome = makeMesh('vault_alarm_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(beaconX, beaconBaseY + 0.050 * S, 0.08 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [padX, padY + 0.15 * S, padZ - 0.02 * S],
      [padX, L.frameH + 0.04 * S, padZ - 0.02 * S],
      [padX, L.frameH + 0.11 * S, 0.08 * S],
      [beaconX + L.rBeacon * 0.85, beaconBaseY + 0.025 * S, 0.08 * S]
    ], 0.018 * S, 16, 8);
    animGroup.add(makeMesh('vault_security_conduit', conduitGeo, matBrass));
    conduitGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, innerFloorTopY + 0.02 * S, alcoveBackZ + L.recessDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameH + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.frameW * 0.5 - L.wallBorder * 0.46, L.doorCenterY - 0.04 * S, L.frameD * 0.5 + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });

  addAutoCollider(bulkheadMesh, {
    name: 'col_vault_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorDrum, {
    name: 'col_vault_door',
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