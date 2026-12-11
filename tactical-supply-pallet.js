// Asset: tactical_supply_pallet | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_supply_pallet',
  name: 'Tactical Supply Pallet',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'loot_source',
    'destructible_cover',
    'customizable_colorway'
  ],
  sceneTags: ['tactical', 'military', 'pallet', 'supply', 'crate', 'ammo', 'fuel', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the main tactical hard-case cavity for medkits, optics, or weapon attachments',
    top_stack: 'Top center of the hinged tactical crate lid for stacking radios, packs, or small props',
    slot_1: 'Front-right pallet deck bay for an ammo can or portable pickup',
    slot_2: 'Rear-right pallet deck bay for a fuel canister or secondary supply prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    palletWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 1.00,
      max: 1.45,
      step: 0.05
    },
    cargoTier: {
      type: 'select',
      group: 'structure',
      default: 'full_resupply',
      options: ['base_crate', 'ammo_load', 'full_resupply']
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
      label: 'Field Resupply Pallet',
      values: { colorway: 'olive_drab', accentColor: '', palletWidth: 1.20, cargoTier: 'full_resupply', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Supply Drop',
      values: { colorway: 'desert_tan', accentColor: '', palletWidth: 1.00, cargoTier: 'base_crate', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Logistics Pallet',
      values: { colorway: 'arctic_slate', accentColor: '', palletWidth: 1.45, cargoTier: 'full_resupply', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Drop Beacon Pallet',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', palletWidth: 1.20, cargoTier: 'ammo_load', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Munitions Deck',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', palletWidth: 1.35, cargoTier: 'ammo_load', openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_box',
    'military_jerry_can',
    'field_radio_beacon',
    'reinforced_weapon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const palletWidth = clamp(options.palletWidth, 1.00, 1.45, 1.20);
  const cargoTier = pick(options.cargoTier, ['base_crate', 'ammo_load', 'full_resupply'], 'full_resupply');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, palletWidth, cargoTier, openAmount, nightMode, scale: scaleVal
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
      wood: '#946B43',
      crate: '#4E5D3E',
      trim: '#2D333B',
      steel: '#6E7884',
      brass: '#D4A24C',
      strap: '#C98A2E',
      jerry: '#B83B32',
      ammo: '#3F4E34',
      med: '#D8DEE6',
      glow: '#FF9E2C'
    },
    desert_tan: {
      wood: '#A68056',
      crate: '#B49A72',
      trim: '#3B342E',
      steel: '#767E87',
      brass: '#D9A74A',
      strap: '#A8522E',
      jerry: '#C46828',
      ammo: '#8E7854',
      med: '#EAE6DD',
      glow: '#FF9E2C'
    },
    arctic_slate: {
      wood: '#7B7268',
      crate: '#5B6978',
      trim: '#28303A',
      steel: '#8B97A6',
      brass: '#C9A252',
      strap: '#356FA8',
      jerry: '#C44536',
      ammo: '#44505E',
      med: '#EEF4FA',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.8, 2.55);
  const palletW = palletWidth * S;
  const palletD = 0.96 * S;
  const runnerH = 0.024 * S;
  const blockH = 0.088 * S;
  const slatH = 0.024 * S;
  const palletH = runnerH + blockH + slatH;

  const crateW = palletW * 0.56;
  const crateD = 0.62 * S;
  const crateH = 0.34 * S;
  const lidH = 0.092 * S;
  const crateX = -palletW * 0.5 + 0.055 * S + crateW * 0.5;
  const crateZ = -0.07 * S;
  const crateBaseY = palletH - 0.005 * S;
  const lidHingeY = crateBaseY + crateH;
  const lidHingeZ = crateZ - crateD * 0.5;

  const crateRightX = crateX + crateW * 0.5;
  const palletRightX = palletW * 0.5 - 0.045 * S;
  const rightBayW = Math.max(0.24 * S, palletRightX - (crateRightX + 0.032 * S));
  const rightBayX = crateRightX + 0.032 * S + rightBayW * 0.5;

  const ammoW = Math.min(rightBayW * 0.90, 0.31 * S);
  const ammoD = 0.21 * S;
  const ammoH = 0.22 * S;
  const frontBayZ = 0.24 * S;

  const jerryW = Math.min(rightBayW * 0.86, 0.28 * S);
  const jerryD = 0.16 * S;
  const jerryH = 0.36 * S;
  const rearBayZ = -0.18 * S;

  const beaconX = crateX - crateW * 0.32;
  const beaconZ = palletD * 0.5 - 0.115 * S;
  const rBeacon = 0.068 * S;

  const hasAmmo = cargoTier === 'ammo_load' || cargoTier === 'full_resupply';
  const hasFull = cargoTier === 'full_resupply';

  const L = strictLayout({
    S, smooth, palletW, palletD, runnerH, blockH, slatH, palletH,
    crateW, crateD, crateH, lidH, crateX, crateZ, crateBaseY, lidHingeY, lidHingeZ,
    crateRightX, palletRightX, rightBayW, rightBayX,
    ammoW, ammoD, ammoH, frontBayZ,
    jerryW, jerryD, jerryH, rearBayZ,
    beaconX, beaconZ, rBeacon, hasAmmo, hasFull
  });

  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCrate = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.crate, roughness: 0.52, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_tactical_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_tactical_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_cargo_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matAmmo = makeMat('mat_ammo_can', 'primary_surface', {
    color: pal.ammo, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.65, weathering: 'subtle'
  });
  const matJerry = makeMat('mat_jerrycan', 'secondary_trim', {
    color: pal.jerry, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.62, weathering: 'subtle'
  });
  const matFoam = makeMat('mat_foam_liner', 'cloth_accent', {
    color: '#252930', roughness: 0.88, metalness: 0.0
  });
  const matMed = makeMat('mat_med_pack', 'cloth_accent', {
    color: pal.med, roughness: 0.58, metalness: 0.04
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.crate);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_tactical_steel) matByName.mat_tactical_steel.color.set(p.steel);
    if (matByName.mat_tactical_brass) matByName.mat_tactical_brass.color.set(p.brass);
    if (matByName.mat_cargo_strap) matByName.mat_cargo_strap.color.set(p.strap);
    if (matByName.mat_ammo_can) matByName.mat_ammo_can.color.set(p.ammo);
    if (matByName.mat_jerrycan) matByName.mat_jerrycan.color.set(p.jerry);
    if (matByName.mat_med_pack) matByName.mat_med_pack.color.set(p.med);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
  });

  // 1. Wooden Tactical Pallet Base (3 bottom runners, 9 blocks, 6 top deck slats, corner D-ring lugs)
  const runnerW = 0.105 * S;
  const runnerGeo = makeRoundedBox(runnerW, L.runnerH, L.palletD, 0.008 * S, 2, L.smooth);
  const blockGeo = makeRoundedBox(runnerW + 0.008 * S, L.blockH + 0.008 * S, 0.115 * S, 0.010 * S, 2, L.smooth);
  const runnerXs = [-L.palletW * 0.5 + runnerW * 0.5 + 0.015 * S, 0, L.palletW * 0.5 - runnerW * 0.5 - 0.015 * S];
  const blockZs = [-L.palletD * 0.5 + 0.072 * S, 0, L.palletD * 0.5 - 0.072 * S];

  for (const [rxIdx, rx] of runnerXs.entries()) {
    const runner = makeMesh(`pallet_runner_${rxIdx + 1}`, runnerGeo, matWood);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    animGroup.add(runner);
    for (const [bzIdx, bz] of blockZs.entries()) {
      const blk = makeMesh(`pallet_block_${rxIdx + 1}_${bzIdx + 1}`, blockGeo, matWood);
      blk.position.set(rx, L.runnerH + L.blockH * 0.5, bz);
      animGroup.add(blk);
    }
  }
  runnerGeo.dispose();
  blockGeo.dispose();

  const slatCount = 6;
  const slatD = (L.palletD - 0.024 * S) / slatCount - 0.018 * S;
  const slatGeo = makeRoundedBox(L.palletW, L.slatH, slatD, 0.007 * S, 2, L.smooth);
  const nailGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.006 * S, 6);
  for (let i = 0; i < slatCount; i++) {
    const u = i / (slatCount - 1) - 0.5;
    const sz = u * (L.palletD - slatD - 0.016 * S);
    const slat = markNamedPart(makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood));
    slat.position.set(0, L.palletH - L.slatH * 0.5, sz);
    slat.rotation.y = (rand() - 0.5) * 0.012;
    animGroup.add(slat);
    for (const [ni, nx] of [-L.palletW * 0.42, L.palletW * 0.42].entries()) {
      const nail = makeMesh(`pallet_nail_${i + 1}_${ni + 1}`, nailGeo, matSteel, false);
      nail.position.set(nx, L.palletH + 0.001 * S, sz);
      animGroup.add(nail);
    }
  }
  slatGeo.dispose();
  nailGeo.dispose();

  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lug = makeMesh(`pallet_corner_lug_${tag}`, lugPlateGeo, matSteel);
      lug.position.set(sx * (L.palletW * 0.5 - 0.055 * S), L.palletH - 0.022 * S, sz * (L.palletD * 0.5 + 0.002 * S));
      animGroup.add(lug);
      const ring = makeMesh(`pallet_dring_${tag}`, dRingGeo, matBrass, false);
      ring.position.set(sx * (L.palletW * 0.5 - 0.055 * S), L.palletH - 0.024 * S, sz * (L.palletD * 0.5 + 0.014 * S));
      animGroup.add(ring);
    }
  }
  lugPlateGeo.dispose();
  dRingGeo.dispose();

  // 2. Main Hinged Tactical Hard-Case Crate (Hollow Cavity)
  const crateBaseGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.048 * S, L.crateH * 0.74, 0.015 * S, { upAxis: '+y' });
  const crateBase = markNamedPart(makeMesh('tactical_crate_base', crateBaseGeo, matCrate));
  crateBase.position.set(L.crateX, L.crateBaseY + L.crateH * 0.5, L.crateZ);
  animGroup.add(crateBase);
  crateBaseGeo.dispose();

  const foamFloorGeo = makeRoundedBox(L.crateW - 0.105 * S, 0.032 * S, L.crateD - 0.105 * S, 0.008 * S, 1, 2.4);
  const foamFloor = makeMesh('crate_interior_foam', foamFloorGeo, matFoam, false);
  foamFloor.position.set(L.crateX, L.crateBaseY + L.crateH * 0.28, L.crateZ);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  // Interior Tactical Supplies (visible when lid opens; strictly below lidHingeY)
  const medPackGeo = makeRoundedBox(L.crateW * 0.34, 0.095 * S, L.crateD * 0.42, 0.014 * S, 2, 2.4);
  const medPack = markNamedPart(makeMesh('crate_interior_medkit', medPackGeo, matMed));
  medPack.position.set(L.crateX - L.crateW * 0.17, L.crateBaseY + L.crateH * 0.46, L.crateZ + 0.02 * S);
  animGroup.add(medPack);
  medPackGeo.dispose();

  const crossBarH = makeRoundedBox(0.055 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.6);
  const crossBarV = makeRoundedBox(0.016 * S, 0.008 * S, 0.055 * S, 0.002 * S, 1, 2.6);
  const medCross1 = makeMesh('medkit_cross_h', crossBarH, matJerry, false);
  medCross1.position.set(medPack.position.x, medPack.position.y + 0.049 * S, medPack.position.z);
  const medCross2 = makeMesh('medkit_cross_v', crossBarV, matJerry, false);
  medCross2.position.set(medPack.position.x, medPack.position.y + 0.049 * S, medPack.position.z);
  animGroup.add(medCross1, medCross2);
  crossBarH.dispose();
  crossBarV.dispose();

  const batteryGeo = makeRoundedBox(L.crateW * 0.26, 0.082 * S, L.crateD * 0.38, 0.012 * S, 2, 2.5);
  const batteryPack = makeMesh('crate_interior_powercell', batteryGeo, matTrim);
  batteryPack.position.set(L.crateX + L.crateW * 0.18, L.crateBaseY + L.crateH * 0.44, L.crateZ - 0.01 * S);
  animGroup.add(batteryPack);
  batteryGeo.dispose();

  const cellLedGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const cellLed = makeMesh('powercell_status_led', cellLedGeo, matGlow, false);
  cellLed.position.set(batteryPack.position.x, batteryPack.position.y + 0.043 * S, batteryPack.position.z + 0.04 * S);
  animGroup.add(cellLed);
  cellLedGeo.dispose();

  // Crate Corner Bumpers, Vertical Ribs, Side Handles & Front Draw Latches
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.crateH + 0.006 * S, 0.058 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(
        L.crateX + sx * (L.crateW * 0.5 - 0.018 * S),
        L.crateBaseY + L.crateH * 0.5,
        L.crateZ + sz * (L.crateD * 0.5 - 0.018 * S)
      );
      animGroup.add(bumper);

      const rv = makeMesh(`crate_rivet_${tag}`, rivetGeo, matBrass, false);
      rv.position.set(
        L.crateX + sx * (L.crateW * 0.5 - 0.012 * S),
        L.crateBaseY + L.crateH * 0.80,
        L.crateZ + sz * (L.crateD * 0.5 + 0.012 * S)
      );
      animGroup.add(rv);
    }

    const handlePts = [
      [0, 0.022 * S, -0.068 * S],
      [sx * 0.036 * S, 0.018 * S, -0.052 * S],
      [sx * 0.038 * S, 0.018 * S, 0.052 * S],
      [0, 0.022 * S, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 8);
    const handle = makeMesh(`crate_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
    handle.position.set(L.crateX + sx * (L.crateW * 0.5 - 0.006 * S), L.crateBaseY + L.crateH * 0.56, L.crateZ);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const latchPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.058 * S, 8);
  latchPinGeo.rotateZ(Math.PI * 0.5);
  for (const [li, lx] of [-L.crateW * 0.27, L.crateW * 0.27].entries()) {
    const latch = markNamedPart(makeMesh(`crate_front_latch_${li + 1}`, latchBaseGeo, matSteel));
    latch.position.set(L.crateX + lx, L.lidHingeY - 0.048 * S, L.crateZ + L.crateD * 0.5 + 0.008 * S);
    animGroup.add(latch);
    const pin = makeMesh(`crate_latch_pin_${li + 1}`, latchPinGeo, matBrass, false);
    pin.position.set(L.crateX + lx, L.lidHingeY - 0.016 * S, L.crateZ + L.crateD * 0.5 + 0.019 * S);
    animGroup.add(pin);
  }
  latchBaseGeo.dispose();
  latchPinGeo.dispose();

  // Front & Back Tactical Stencil Decals (with explicit maxWidth on every fillText)
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2328';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - 28, 34);
      ctx2d.lineTo(x - 28, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.strokeStyle = '#D8E0E8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 42, w - 20, h - 72);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUPPLY // 04', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('NATO SPEC · CLASS V', w * 0.5, h * 0.76, w - 44);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', crateBase, matFrontStencil, [L.crateW * 0.44, L.crateH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_crate_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2429';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#A8B2BC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECEF';
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 10 : 5;
      ctx2d.fillRect(28 + i * 16, 26, bw, 68);
    }
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LOT-26B · 48KG', 330, 68, w - 350);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillText('KEEP DRY · LIFT', 28, 126, w - 56);
  }, { width: 512, height: 160, roughness: 0.45, metalness: 0.06 });

  mountSurfaceDecal('crate_back_stencil', crateBase, matBackStencil, [L.crateW * 0.52, L.crateH * 0.34], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Hinged Tactical Crate Lid (Zeroed Rest Pose + Preview Open Angle on lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.crateX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.crateW + 0.014 * S, L.lidH, L.crateD + 0.014 * S, 0.044 * S, L.lidH * 0.62, 0.015 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tactical_crate_lid', lidGeo, matCrate));
  lidMesh.position.set(0, L.lidH * 0.5, L.crateD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, L.crateD - 0.075 * S, 0.006 * S, 1, 2.8));
  for (const [ri, rx] of [-L.crateW * 0.30, L.crateW * 0.30].entries()) {
    const rib = makeMesh(`crate_lid_rib_${ri + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.lidH + 0.006 * S, L.crateD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.072 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [-L.crateW * 0.28, L.crateW * 0.28].entries()) {
    const knuckle = makeMesh(`crate_rear_hinge_${hi + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, 0, -0.004 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidLedGeo = makeRoundedBox(0.078 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const lidLed = markNamedPart(makeMesh('crate_lid_status_led', lidLedGeo, matGlow, false));
  lidLed.position.set(0, L.lidH * 0.52, L.crateD + 0.008 * S);
  lidOffset.add(lidLed);
  lidLedGeo.dispose();

  mountSurfaceDecal('crate_lid_top_stencil', lidMesh, matFrontStencil, [L.crateW * 0.42, L.crateD * 0.36], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 4. Lower Ratchet Tie-Down Straps (Anchored below lid hinge line so lid opens unobstructed)
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.056 * S, 0.007 * S, 1, 2.8));
  for (const [si, sx] of [-1, 1].entries()) {
    const sideX = L.crateX + sx * (L.crateW * 0.5 + 0.010 * S);
    const strapPts = [
      [sideX, L.palletH - 0.016 * S, L.crateZ - L.crateD * 0.36],
      [sideX + sx * 0.008 * S, L.crateBaseY + L.crateH * 0.38, L.crateZ - L.crateD * 0.30],
      [sideX + sx * 0.008 * S, L.crateBaseY + L.crateH * 0.38, L.crateZ + L.crateD * 0.30],
      [sideX, L.palletH - 0.016 * S, L.crateZ + L.crateD * 0.36]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.32 });
    const strap = makeMesh(`crate_tie_strap_${si + 1}`, strapGeo, matStrap);
    animGroup.add(strap);
    strapGeo.dispose();

    const buckle = makeMesh(`crate_ratchet_buckle_${si + 1}`, buckleGeo, matSteel);
    buckle.position.set(sideX + sx * 0.010 * S, L.crateBaseY + L.crateH * 0.38, L.crateZ);
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  // 5. Right Bay: Steel Ammo Cans (ammo_load & full_resupply)
  if (L.hasAmmo) {
    const ammoBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ammoW, L.ammoH, L.ammoD, 0.014 * S, 2, L.smooth));
    const ammoCan = markNamedPart(makeMesh('tactical_ammo_can_1', ammoBodyGeo, matAmmo));
    ammoCan.position.set(L.rightBayX, L.palletH + L.ammoH * 0.5 - 0.005 * S, L.frontBayZ);
    animGroup.add(ammoCan);
    ammoBodyGeo.dispose();

    const ammoLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ammoW + 0.014 * S, 0.032 * S, L.ammoD + 0.014 * S, 0.008 * S, 1, 2.8));
    const ammoLid = makeMesh('tactical_ammo_can_1_lid', ammoLidGeo, matAmmo);
    ammoLid.position.set(L.rightBayX, L.palletH + L.ammoH - 0.002 * S, L.frontBayZ);
    animGroup.add(ammoLid);
    ammoLidGeo.dispose();

    const ammoLatchGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.044 * S, 0.005 * S, 1, 2.8);
    const ammoLatch = makeMesh('tactical_ammo_can_1_latch', ammoLatchGeo, matSteel);
    ammoLatch.position.set(L.rightBayX + L.ammoW * 0.5 + 0.008 * S, L.palletH + L.ammoH * 0.72, L.frontBayZ);
    animGroup.add(ammoLatch);
    ammoLatchGeo.dispose();

    const matAmmoStencil = makeCanvasDecal('mat_ammo_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3623';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8BE4A';
      ctx2d.font = 'bold 46px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('5.56 MM', w * 0.5, h * 0.36, w - 28);
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('840 RDS · BALL', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });

    mountSurfaceDecal('ammo_can_front_stencil', ammoCan, matAmmoStencil, [L.ammoW * 0.72, L.ammoH * 0.48], {
      face: '+z',
      offsetUV: [0, -0.01 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Stacked Upper Ammo Can (subtle organic yaw, zero crate clipping)
    const ammo2W = L.ammoW * 0.84;
    const ammo2H = L.ammoH * 0.76;
    const ammo2D = L.ammoD * 0.86;
    const ammo2Geo = bakeConvexEdgeHighlight(makeRoundedBox(ammo2W, ammo2H, ammo2D, 0.012 * S, 2, L.smooth));
    const ammoCan2 = markNamedPart(makeMesh('tactical_ammo_can_2', ammo2Geo, matAmmo));
    ammoCan2.position.set(L.rightBayX, L.palletH + L.ammoH + 0.012 * S + ammo2H * 0.5 - 0.006 * S, L.frontBayZ);
    ammoCan2.rotation.y = 0.08;
    animGroup.add(ammoCan2);
    ammo2Geo.dispose();

    const wirePts = [
      [-ammo2W * 0.24, 0, 0],
      [-ammo2W * 0.20, 0.032 * S, 0],
      [ammo2W * 0.20, 0.032 * S, 0],
      [ammo2W * 0.24, 0, 0]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.006 * S, 10, 6);
    const wireHandle = makeMesh('tactical_ammo_can_2_handle', wireGeo, matSteel);
    wireHandle.position.set(ammoCan2.position.x, ammoCan2.position.y + ammo2H * 0.5 - 0.003 * S, ammoCan2.position.z);
    wireHandle.rotation.y = ammoCan2.rotation.y;
    animGroup.add(wireHandle);
    wireGeo.dispose();
  }

  // 6. Full Resupply Tier: Military Fuel Jerrycan + Tactical Drop Beacon
  if (L.hasFull) {
    const jHalfW = L.jerryW * 0.5;
    const jHalfH = L.jerryH * 0.5;
    const jerryPts = [
      [-jHalfW, -jHalfH],
      [jHalfW, -jHalfH],
      [jHalfW, jHalfH * 0.72],
      [jHalfW * 0.62, jHalfH],
      [-jHalfW * 0.78, jHalfH],
      [-jHalfW, jHalfH * 0.78]
    ];
    const jerryGeo = makeBeveledExtrude(jerryPts, L.jerryD, 0.014 * S, {
      axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, bevelHighlight: 0.14
    });
    const jerryMesh = markNamedPart(makeMesh('tactical_fuel_jerrycan', jerryGeo, matJerry));
    jerryMesh.position.set(L.rightBayX, L.palletH + jHalfH - 0.005 * S, L.rearBayZ);
    animGroup.add(jerryMesh);
    jerryGeo.dispose();

    // Embossed X-stamping ribs on front & back of jerrycan
    const xRibGeo = makeRoundedBox(L.jerryW * 0.58, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      for (const ang of [0.68, -0.68]) {
        const rib = makeMesh(`jerrycan_xrib_${sz > 0 ? 'f' : 'b'}_${ang > 0 ? 'a' : 'b'}`, xRibGeo, matJerry, false);
        rib.position.set(L.rightBayX, jerryMesh.position.y - 0.015 * S, L.rearBayZ + sz * (L.jerryD * 0.5 + 0.004 * S));
        rib.rotation.z = ang;
        animGroup.add(rib);
      }
    }
    xRibGeo.dispose();

    // Jerrycan Top Carry Handle & Angled Filler Cap
    const jHandlePts = [
      [-jHalfW * 0.56, jHalfH - 0.012 * S, 0],
      [-jHalfW * 0.48, jHalfH + 0.042 * S, 0],
      [jHalfW * 0.24, jHalfH + 0.042 * S, 0],
      [jHalfW * 0.30, jHalfH - 0.012 * S, 0]
    ];
    const jHandleGeo = makeTaperedTube(jHandlePts, 0.012 * S, 12, 8);
    const jHandle = makeMesh('jerrycan_carry_handle', jHandleGeo, matJerry);
    jHandle.position.copy(jerryMesh.position);
    animGroup.add(jHandle);
    jHandleGeo.dispose();

    const rCap = 0.022 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [rCap * 0.82, 0], [rCap * 0.82, 0.028 * S],
      [rCap, 0.032 * S], [rCap, 0.052 * S], [rCap * 0.72, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const capMesh = makeMesh('jerrycan_filler_cap', capGeo, matBrass);
    capMesh.position.set(L.rightBayX + jHalfW * 0.62, L.palletH + L.jerryH - 0.036 * S, L.rearBayZ);
    capMesh.rotation.z = -0.52;
    animGroup.add(capMesh);
    capGeo.dispose();

    // Tactical Drop Beacon (Front-Left Apron, clear of crate latches & lid arc)
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.028 * S],
      [L.rBeacon * 0.84, 0.044 * S], [L.rBeacon * 0.78, 0.052 * S], [0, 0.052 * S]
    ], 8);
    const beaconBase = markNamedPart(makeMesh('tactical_drop_beacon', beaconBaseGeo, matTrim));
    beaconBase.position.set(L.beaconX, L.palletH - 0.005 * S, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.44, 0], [L.rBeacon * 0.48, 0.034 * S],
      [L.rBeacon * 0.34, 0.062 * S], [0, 0.066 * S]
    ], 12);
    const beaconCore = makeMesh('beacon_emissive_core', coreGeo, matGlow, false);
    beaconCore.position.set(L.beaconX, L.palletH + 0.044 * S, L.beaconZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.66, 0], [L.rBeacon * 0.66, 0.042 * S],
      [L.rBeacon * 0.52, 0.074 * S], [L.rBeacon * 0.24, 0.088 * S], [0, 0.092 * S]
    ], 14);
    const beaconDome = makeMesh('beacon_glass_dome', domeGeo, matGlass, false);
    beaconDome.position.set(L.beaconX, L.palletH + 0.042 * S, L.beaconZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const topCapGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.46, 0.016 * S], [0, 0.016 * S]
    ], 8);
    const beaconCap = makeMesh('beacon_top_cap', topCapGeo, matSteel);
    beaconCap.position.set(L.beaconX, L.palletH + 0.130 * S, L.beaconZ);
    animGroup.add(beaconCap);
    topCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * Math.PI * 0.5;
      const gx = Math.cos(ang) * L.rBeacon * 0.72;
      const gz = Math.sin(ang) * L.rBeacon * 0.72;
      makeStrutBetween(
        `beacon_guard_${i + 1}`,
        [L.beaconX + gx, L.palletH + 0.032 * S, L.beaconZ + gz],
        [L.beaconX + gx * 0.68, L.palletH + 0.138 * S, L.beaconZ + gz * 0.68],
        0.005 * S,
        matSteel,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const antGeo = makeTaperedTube(
      [[0, 0, 0], [-0.008 * S, 0.12 * S, -0.006 * S], [-0.014 * S, 0.24 * S, -0.012 * S]],
      [0.0055 * S, 0.0038 * S, 0.0024 * S],
      8, 6
    );
    const antenna = makeMesh('beacon_whip_antenna', antGeo, matTrim);
    antenna.position.set(L.beaconX - L.rBeacon * 0.22, L.palletH + 0.142 * S, L.beaconZ);
    animGroup.add(antenna);
    antGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.crateX, L.crateBaseY + L.crateH * 0.52, L.crateZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.crateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rightBayX, L.palletH + 0.004 * S, L.frontBayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.rightBayX, L.palletH + 0.004 * S, L.rearBayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pallet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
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