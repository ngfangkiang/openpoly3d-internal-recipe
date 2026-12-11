// Asset: bombsite_crate_stack | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical bombsite crate cluster on slatted pallet with openable supply crate, hazard drum & site beacon.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'bombsite_crate_stack',
  name: 'Bombsite Crate Stack',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'objective_trigger', 'customizable_colorway'],
  sceneTags: ['bombsite', 'crate', 'tactical', 'military', 'cover', 'trigger', 'objective', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the main or stacked upper crate for bomb plant objectives or tactical props',
    interior_socket: 'Inside the openable front supply crate cavity for defuse kits, charges, or loot pickups',
    slot_1: 'Top center of the supply crate lid for small ammo cans, radios, or flares'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_a_desert',
      options: ['site_a_desert', 'site_b_olive', 'hazard_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    hasUpperCrateAndBeacon: {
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
      label: 'Site A Desert Stack',
      values: { colorway: 'site_a_desert', accentColor: '', stackWidth: 1.80, hasUpperCrateAndBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low Cover',
      values: { colorway: 'site_b_olive', accentColor: '', stackWidth: 1.45, hasUpperCrateAndBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Industrial Depot',
      values: { colorway: 'hazard_industrial', accentColor: '', stackWidth: 2.25, hasUpperCrateAndBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Active Site',
      values: { colorway: 'site_b_olive', accentColor: '#FF3B30', stackWidth: 1.85, hasUpperCrateAndBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Supply Base',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', stackWidth: 2.05, hasUpperCrateAndBeacon: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_c4_charge',
    'hazard_oil_drum',
    'sandbag_barricade_wall',
    'portable_site_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_a_desert', 'site_b_olive', 'hazard_industrial'], 'site_a_desert');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackWidth = clamp(options.stackWidth, 1.45, 2.25, 1.80);
  const hasUpperCrateAndBeacon = options.hasUpperCrateAndBeacon !== undefined ? Boolean(options.hasUpperCrateAndBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackWidth, hasUpperCrateAndBeacon, openAmount, nightMode, scale: scaleVal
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
    site_a_desert: {
      wood: '#A67C52',
      pallet: '#7C5836',
      trim: '#4A5240',
      steel: '#3B424C',
      brass: '#D4A24C',
      drum: '#B84A39',
      foam: '#2A2F36',
      glow: '#FF453A',
      stencil: 'SITE A',
      stripe: '#E8B838'
    },
    site_b_olive: {
      wood: '#5E6B4C',
      pallet: '#6F5034',
      trim: '#3D4736',
      steel: '#353C45',
      brass: '#C99B42',
      drum: '#3B6E8C',
      foam: '#252B31',
      glow: '#00E5FF',
      stencil: 'SITE B',
      stripe: '#E2C285'
    },
    hazard_industrial: {
      wood: '#8C6239',
      pallet: '#69482A',
      trim: '#4E555E',
      steel: '#383E47',
      brass: '#E2AA3B',
      drum: '#D9822B',
      foam: '#272C33',
      glow: '#FF9E2C',
      stencil: 'DANGER',
      stripe: '#F2C94C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.site_a_desert;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const palletW = stackWidth * S;
  const palletD = 1.24 * S;
  const runnerH = 0.092 * S;
  const slatH = 0.036 * S;
  const palletH = runnerH + slatH;

  const mainW = palletW * 0.50;
  const mainH = 0.86 * S;
  const mainD = 0.84 * S;
  const mainX = -palletW * 0.21;
  const mainZ = -0.10 * S;
  const bracketOverhang = 0.022 * S;
  const mainRightX = mainX + mainW * 0.5 + bracketOverhang;

  const supplyW = palletW * 0.35;
  const supplyH = 0.44 * S;
  const supplyD = 0.54 * S;
  const supplyX = mainRightX + supplyW * 0.5 + 0.045 * S;
  const supplyZ = 0.16 * S;
  const lidH = 0.075 * S;
  const lidArchH = 0.042 * S;
  const lidHingeY = palletH + supplyH - 0.008 * S;
  const lidHingeZ = supplyZ - supplyD * 0.5;

  const rDrum = 0.155 * S;
  const drumH = 0.48 * S;
  const drumX = supplyX + 0.015 * S;
  const drumZ = -0.43 * S;

  const upperW = mainW * 0.72;
  const upperH = 0.52 * S;
  const upperD = mainD * 0.72;
  const upperX = mainX - 0.025 * S;
  const upperZ = mainZ - 0.02 * S;
  const upperBaseY = palletH + mainH - 0.016 * S;

  const rRivet = 0.012 * S;
  const rCanister = 0.042 * S;
  const rBeacon = 0.068 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, palletW, palletD, runnerH, slatH, palletH,
    mainW, mainH, mainD, mainX, mainZ, bracketOverhang, mainRightX,
    supplyW, supplyH, supplyD, supplyX, supplyZ, lidH, lidArchH, lidHingeY, lidHingeZ,
    rDrum, drumH, drumX, drumZ,
    upperW, upperH, upperD, upperX, upperZ, upperBaseY,
    rRivet, rCanister, rBeacon, smoothVal,
    hasUpperCrateAndBeacon: hasUpperCrateAndBeacon ? 1 : 0
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet, roughness: 0.84, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.06, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDrum = makeMat('mat_hazard_drum', 'primary_surface', {
    color: pal.drum, roughness: 0.44, metalness: 0.14, weathering: 'subtle'
  });
  const matFoam = makeMat('mat_foam_liner', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_a_desert;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_hazard_drum) matByName.mat_hazard_drum.color.set(p.drum);
    if (matByName.mat_foam_liner) matByName.mat_foam_liner.color.set(p.foam);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.55);
    }
  });

  const palletGroup = makeGroup('pallet_base_group');
  animGroup.add(palletGroup);

  const runnerGeo = makeRoundedBox(0.11 * S, L.runnerH, L.palletD - 0.024 * S, 0.012 * S, { segments: 1, smoothness: 2.6 });
  for (const [ri, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
    const runner = makeMesh(`pallet_runner_${ri}`, runnerGeo, matPallet);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    palletGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 6;
  const slatGap = 0.022 * S;
  const slatD = (L.palletD - slatGap * (slatCount - 1)) / slatCount;
  const slatGeo = makeRoundedBox(L.palletW, L.slatH, slatD, 0.008 * S, { segments: 1, smoothness: 2.5 });
  for (let i = 0; i < slatCount; i++) {
    const sz = -L.palletD * 0.5 + slatD * 0.5 + i * (slatD + slatGap);
    const slat = makeMesh(`pallet_slat_${i}`, slatGeo, matPallet);
    slat.position.set(0, L.runnerH + L.slatH * 0.5, sz);
    palletGroup.add(slat);
  }
  slatGeo.dispose();

  const mainGeo = makeRoundedBox(L.mainW, L.mainH, L.mainD, 0.024 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.985
  });
  const mainMesh = markNamedPart(makeMesh('crate_main', mainGeo, matWood));
  mainMesh.position.set(L.mainX, L.palletH + L.mainH * 0.5 - 0.008 * S, L.mainZ);
  animGroup.add(mainMesh);
  mainGeo.dispose();

  const mainCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.mainH + 0.016 * S, 0.064 * S, 0.012 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`crate_main_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mainCornerGeo, matSteel);
      corner.position.set(
        L.mainX + sx * (L.mainW * 0.5 - 0.014 * S),
        L.palletH + L.mainH * 0.5 - 0.008 * S,
        L.mainZ + sz * (L.mainD * 0.5 - 0.014 * S)
      );
      animGroup.add(corner);

      for (const [ryIdx, ryFrac] of [0.18, 0.82].entries()) {
        const rivet = makeMesh(`crate_main_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(
          L.mainX + sx * (L.mainW * 0.5 - 0.012 * S),
          L.palletH + L.mainH * ryFrac - 0.008 * S,
          L.mainZ + sz * (L.mainD * 0.5 + 0.018 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  mainCornerGeo.dispose();

  const beltGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.mainW - 0.09 * S, 0.072 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const beltGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, L.mainD - 0.09 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  for (const sz of [-1, 1]) {
    const bTop = makeMesh(`crate_main_batten_z_top_${sz > 0 ? 'f' : 'b'}`, beltGeoZ, matTrim);
    bTop.position.set(L.mainX, L.palletH + L.mainH * 0.84 - 0.008 * S, L.mainZ + sz * (L.mainD * 0.5 + 0.008 * S));
    animGroup.add(bTop);

    const bBot = makeMesh(`crate_main_batten_z_bot_${sz > 0 ? 'f' : 'b'}`, beltGeoZ, matTrim);
    bBot.position.set(L.mainX, L.palletH + L.mainH * 0.16 - 0.008 * S, L.mainZ + sz * (L.mainD * 0.5 + 0.008 * S));
    animGroup.add(bBot);
  }
  for (const sx of [-1, 1]) {
    const bSide = makeMesh(`crate_main_batten_x_${sx > 0 ? 'l' : 'r'}`, beltGeoX, matTrim);
    bSide.position.set(L.mainX + sx * (L.mainW * 0.5 + 0.008 * S), L.palletH + L.mainH * 0.50 - 0.008 * S, L.mainZ);
    animGroup.add(bSide);

    const handleRing = makeMesh(`crate_main_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14), matSteel);
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(L.mainX + sx * (L.mainW * 0.5 + 0.024 * S), L.palletH + L.mainH * 0.50 - 0.008 * S, L.mainZ);
    animGroup.add(handleRing);
  }
  beltGeoZ.dispose();
  beltGeoX.dispose();

  const matSiteDecal = makeCanvasDecal('mat_bombsite_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.stripe;
    for (let x = 28; x < w - 28; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 26);
      ctx2d.lineTo(x + 22, 26);
      ctx2d.lineTo(x + 8, 56);
      ctx2d.lineTo(x - 14, 56);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5EFE0';
    ctx2d.font = 'bold 92px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.stencil, w * 0.5, h * 0.62, w - 72);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('crate_main_front_stencil', mainMesh, matSiteDecal, [L.mainW * 0.66, L.mainH * 0.34], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('crate_main_back_stencil', mainMesh, matSiteDecal, [L.mainW * 0.66, L.mainH * 0.34], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const supplyBaseGeo = makeRecessedPanel(L.supplyW, L.supplyH, L.supplyD, 0.044 * S, L.supplyH * 0.72, 0.014 * S, { upAxis: '+y' });
  const supplyBaseMesh = markNamedPart(makeMesh('supply_crate_base', supplyBaseGeo, matTrim));
  supplyBaseMesh.position.set(L.supplyX, L.palletH + L.supplyH * 0.5 - 0.008 * S, L.supplyZ);
  animGroup.add(supplyBaseMesh);
  supplyBaseGeo.dispose();

  const supCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.supplyH + 0.012 * S, 0.044 * S, 0.009 * S, { segments: 1, smoothness: 2.8 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sc = makeMesh(`supply_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, supCornerGeo, matSteel);
      sc.position.set(
        L.supplyX + sx * (L.supplyW * 0.5 - 0.012 * S),
        L.palletH + L.supplyH * 0.5 - 0.008 * S,
        L.supplyZ + sz * (L.supplyD * 0.5 - 0.012 * S)
      );
      animGroup.add(sc);
    }
  }
  supCornerGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.048 * S], [0.062 * S, 0.048 * S], [0.048 * S, -0.052 * S], [0, -0.072 * S], [-0.048 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('supply_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.supplyX, L.lidHingeY - 0.048 * S, L.supplyZ + L.supplyD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockLed = makeMesh('supply_status_led', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matGlow, false);
  lockLed.position.set(L.supplyX, L.lidHingeY - 0.046 * S, L.supplyZ + L.supplyD * 0.5 + 0.024 * S);
  animGroup.add(lockLed);

  const foamGeo = makeRoundedBox(L.supplyW - 0.11 * S, L.supplyH * 0.36, L.supplyD - 0.11 * S, 0.010 * S, { segments: 1, smoothness: 2.2 });
  const foamMesh = makeMesh('supply_interior_foam', foamGeo, matFoam);
  foamMesh.position.set(L.supplyX, L.palletH + L.supplyH * 0.34, L.supplyZ);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const canLen = L.supplyD * 0.56;
  const canGeo = makeLatheProfile([
    [0, -canLen * 0.5],
    [L.rCanister * 0.88, -canLen * 0.5],
    [L.rCanister, -canLen * 0.42],
    [L.rCanister, canLen * 0.42],
    [L.rCanister * 0.88, canLen * 0.5],
    [0, canLen * 0.5]
  ], 14);
  const canRingGeo = new THREE.TorusGeometry(L.rCanister * 1.03, 0.008 * S, 6, 14);
  for (const [ci, cxOff] of [-0.075 * S, 0.075 * S].entries()) {
    const can = makeMesh(`supply_charge_canister_${ci}`, canGeo, matSteel);
    can.rotation.x = Math.PI * 0.5;
    can.position.set(L.supplyX + cxOff, L.palletH + L.supplyH * 0.60, L.supplyZ);
    animGroup.add(can);

    const ring = makeMesh(`supply_charge_ring_${ci}`, canRingGeo, matGlow, false);
    ring.position.set(L.supplyX + cxOff, L.palletH + L.supplyH * 0.60, L.supplyZ + canLen * 0.22);
    animGroup.add(ring);
  }
  canGeo.dispose();
  canRingGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.supplyX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.supplyW, L.supplyW * 0.98, L.lidH, L.supplyD, L.supplyD * 0.98, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('supply_crate_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.lidH * 0.5, L.supplyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.052 * S, 0.056 * S, L.lidH + 0.014 * S, L.supplyD + 0.020 * S, L.supplyD + 0.022 * S, L.lidArchH + 0.012 * S, {
    hollow: true, wallThickness: 0.022 * S
  }));
  for (const [bi, bx] of [-L.supplyW * 0.30, L.supplyW * 0.30].entries()) {
    const band = makeMesh(`supply_lid_band_${bi}`, lidBandGeo, matSteel);
    band.position.set(bx, L.lidH * 0.5, L.supplyD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.076 * S, 0.022 * S, 0.007 * S, { segments: 1, smoothness: 2.8 }));
  const hasp = makeMesh('supply_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.supplyD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const drumProfile = [
    [0, 0],
    [L.rDrum * 0.94, 0],
    [L.rDrum, 0.02 * S],
    [L.rDrum, L.drumH * 0.28],
    [L.rDrum * 1.07, L.drumH * 0.32],
    [L.rDrum, L.drumH * 0.36],
    [L.rDrum, L.drumH * 0.64],
    [L.rDrum * 1.07, L.drumH * 0.68],
    [L.rDrum, L.drumH * 0.72],
    [L.rDrum, L.drumH - 0.02 * S],
    [L.rDrum * 0.92, L.drumH],
    [0, L.drumH]
  ];
  const drumGeo = makeLatheProfile(drumProfile, 18);
  const drumMesh = markNamedPart(makeMesh('hazard_barrel', drumGeo, matDrum));
  drumMesh.position.set(L.drumX, L.palletH - 0.008 * S, L.drumZ);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const bungGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const bungMesh = makeMesh('hazard_barrel_cap', bungGeo, matSteel);
  bungMesh.position.set(L.drumX + 0.055 * S, L.palletH + L.drumH - 0.012 * S, L.drumZ + 0.045 * S);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  let upperMesh = null;
  if (hasUpperCrateAndBeacon) {
    const upperGroup = makeGroup('upper_crate_cluster');
    upperGroup.position.set(L.upperX, L.upperBaseY, L.upperZ);
    upperGroup.rotation.y = 0.075;
    animGroup.add(upperGroup);

    const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.020 * S, {
      segments: 2, smoothness: L.smoothVal, taper: 0.975
    });
    upperMesh = markNamedPart(makeMesh('crate_upper', upperGeo, matWood));
    upperMesh.position.set(0, L.upperH * 0.5, 0);
    upperGroup.add(upperMesh);
    upperGeo.dispose();

    const upCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.upperH + 0.014 * S, 0.048 * S, 0.009 * S, { segments: 1, smoothness: 2.8 }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const uc = makeMesh(`crate_upper_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, upCornerGeo, matSteel);
        uc.position.set(sx * (L.upperW * 0.5 - 0.012 * S), L.upperH * 0.5, sz * (L.upperD * 0.5 - 0.012 * S));
        upperGroup.add(uc);
      }
      const eyeRing = makeMesh(`crate_upper_eye_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12), matBrass);
      eyeRing.position.set(sx * (L.upperW * 0.34), L.upperH + 0.014 * S, 0);
      upperGroup.add(eyeRing);
    }
    upCornerGeo.dispose();

    const matHazardStrip = makeCanvasDecal('mat_upper_hazard_strip', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#24272B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.stripe;
      for (let x = -h; x < w + h; x += 64) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 32, 0);
        ctx2d.lineTo(x + 32 - h * 0.6, h);
        ctx2d.lineTo(x - h * 0.6, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1C1E22';
      ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
      ctx2d.fillStyle = '#F5EFE0';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EXPLOSIVES', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.08 });

    mountSurfaceDecal('crate_upper_front_hazard', upperMesh, matHazardStrip, [L.upperW * 0.72, L.upperH * 0.24], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      parent: upperGroup
    });

    const bX = L.upperW * 0.24;
    const bZ = L.upperD * 0.22;
    const bY = L.upperH - 0.008 * S;
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.036 * S], [L.rBeacon * 0.92, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('site_beacon_base', beaconBaseGeo, matSteel));
    beaconBase.position.set(bX, bY, bZ);
    upperGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.78, 0], [L.rBeacon * 0.78, 0.072 * S], [L.rBeacon * 0.58, 0.112 * S], [0, 0.125 * S]
    ], 14);
    const beaconLens = markNamedPart(makeMesh('site_beacon_lens', beaconLensGeo, matGlow, false));
    beaconLens.position.set(bX, bY + 0.044 * S, bZ);
    upperGroup.add(beaconLens);
    beaconLensGeo.dispose();

    for (let gi = 0; gi < 3; gi++) {
      const ang = (gi / 3) * Math.PI * 2;
      const gx = Math.cos(ang) * L.rBeacon * 0.96;
      const gz = Math.sin(ang) * L.rBeacon * 0.96;
      makeStrutBetween(
        `site_beacon_guard_${gi}`,
        [bX + gx, bY + 0.035 * S, bZ + gz],
        [bX + gx * 0.45, bY + 0.175 * S, bZ + gz * 0.45],
        0.008 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: upperGroup }
      );
    }

    const antGeo = makeTaperedTube(
      [
        [bX - L.rBeacon * 0.72, bY + 0.03 * S, bZ - L.rBeacon * 0.55],
        [bX - L.rBeacon * 0.78, bY + 0.24 * S, bZ - L.rBeacon * 0.62],
        [bX - L.rBeacon * 0.85, bY + 0.46 * S, bZ - L.rBeacon * 0.72]
      ],
      [0.011 * S, 0.007 * S, 0.004 * S],
      8, 6, { capEnds: true }
    );
    const antMesh = makeMesh('site_beacon_antenna', antGeo, matSteel);
    upperGroup.add(antMesh);
    antGeo.dispose();
  }
  rivetGeo.dispose();

  const topStackPos = hasUpperCrateAndBeacon
    ? [L.upperX, L.upperBaseY + L.upperH, L.upperZ]
    : [L.mainX, L.palletH + L.mainH - 0.008 * S, L.mainZ];

  addSocket('top_stack', animGroup, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.supplyX, L.palletH + L.supplyH * 0.52, L.supplyZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH + L.lidArchH, L.supplyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(palletGroup, { name: 'col_pallet_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(mainMesh, { name: 'col_crate_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(supplyBaseMesh, { name: 'col_supply_crate', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (upperMesh) {
    addAutoCollider(upperMesh, { name: 'col_crate_upper', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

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