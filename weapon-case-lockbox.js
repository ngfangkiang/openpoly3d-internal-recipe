// Asset: weapon_case_lockbox | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical hinged hard-shell weapon case lockbox with biometric latch, hollow lid, and modular interior loadout.

export const meta = {
  id: 'weapon_case_lockbox',
  name: 'Tactical Weapon Case Lockbox',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['weapon', 'lockbox', 'tactical', 'case', 'military', 'container', 'loot', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of die-cut interior foam bay for primary rifle or relic weapon drops',
    slot_1: 'Front-right interior compartment for spare magazines, sidearms, or utility pickups',
    top_stack: 'Center deck of closed case lid for stacking ammo boxes, radios, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'desert_sand', 'stealth_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasWeaponLoadout: {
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
      label: 'Tactical Field Case',
      values: { colorway: 'olive_tactical', accentColor: '', caseWidth: 1.05, hasWeaponLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'stealth_obsidian', accentColor: '', caseWidth: 0.75, hasWeaponLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Armory Crate',
      values: { colorway: 'desert_sand', accentColor: '', caseWidth: 1.35, hasWeaponLoadout: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Armed Night Lockbox',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', caseWidth: 1.00, hasWeaponLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Transport Case',
      values: { colorway: 'desert_sand', accentColor: '#FF9E2C', caseWidth: 1.25, hasWeaponLoadout: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'biometric_keycard_terminal',
    'modular_carbine_rifle',
    'field_supply_drop_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'stealth_obsidian'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.75, 1.35, 1.05);
  const hasWeaponLoadout = options.hasWeaponLoadout !== undefined ? Boolean(options.hasWeaponLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasWeaponLoadout, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'industrial_heavy_hazard'
  });

  const PALETTES = {
    olive_tactical:   { shell: '#4E5D47', bumper: '#2A2F2B', metal: '#7C8794', darkMetal: '#333942', brass: '#D4A24C', foam: '#252930', led: '#3FB950' },
    desert_sand:      { shell: '#B69C72', bumper: '#433A30', metal: '#888F96', darkMetal: '#3B3732', brass: '#DEB052', foam: '#282726', led: '#FF9E2C' },
    stealth_obsidian: { shell: '#373D47', bumper: '#1E2228', metal: '#8A96A6', darkMetal: '#262B33', brass: '#C99B49', foam: '#1D2026', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.48 * S;
  const footH = 0.026 * S;
  const wallT = 0.044 * S;
  const recessD = baseH * 0.76;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2 - 0.014 * S;
  const innerD = baseD - wallT * 2 - 0.014 * S;
  const lidH = 0.092 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, smoothness
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_case_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_case_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_case_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_bumper) matByName.mat_case_bumper.color.set(p.bumper);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_foam) matByName.mat_case_foam.color.set(p.foam);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.22);
      setNightEmissive(matByName.mat_case_led, lHex, 1.45);
    }
  });

  // 1. Primary Lower Case Tub (true hollow upward cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lockbox_base_tub', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Rubberized Feet, Corner Shock Bumpers & Rivets
  const footFullH = L.footH + 0.010 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, footFullH, 0.095 * S, 0.010 * S, 2, L.smoothness));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.010 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.075 * S), footFullH * 0.5, sz * (L.baseD * 0.5 - 0.065 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${tag}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`case_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 3. Structural Molded Ribs (Front & Back) + Rear Hinge Knuckles
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.baseH * 0.78, 0.020 * S, 0.005 * S, 1, L.smoothness));
  const ribXs = [-L.baseW * 0.36, -L.baseW * 0.16, L.baseW * 0.16, L.baseW * 0.36];
  for (const [idx, rx] of ribXs.entries()) {
    const ribF = makeMesh(`case_rib_f_${idx + 1}`, ribGeo, matShell);
    ribF.position.set(rx, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(ribF);

    const ribB = makeMesh(`case_rib_b_${idx + 1}`, ribGeo, matShell);
    ribB.position.set(rx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(ribB);
  }
  ribGeo.dispose();

  const rHinge = 0.016 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.075 * S, lodSeg(10, 6));
  const hingeXs = [-L.baseW * 0.32, 0, L.baseW * 0.32];
  for (const [idx, hx] of hingeXs.entries()) {
    const knuckle = makeMesh(`case_rear_hinge_${idx + 1}`, hingeKnuckleGeo, matDarkMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Side Carry Handles (+/-X) & Front Main Carry Handle (+Z)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.030 * S, 0.005 * S, 1, L.smoothness));
  const sideBarPts = [
    [0, 0, -0.072 * S],
    [0.036 * S, 0, -0.068 * S],
    [0.042 * S, 0, 0],
    [0.036 * S, 0, 0.068 * S],
    [0, 0, 0.072 * S]
  ];
  const sideHandleGeo = makeTaperedTube(sideBarPts, 0.010 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.088 * S, 0.007 * S, 1, L.smoothness));

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`side_handle_lug_${sTag}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matDarkMetal);
      lug.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.52, sz * 0.072 * S);
      animGroup.add(lug);
    }
    const bar = makeMesh(`side_handle_bar_${sTag}`, sideHandleGeo, matMetal);
    bar.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.52, 0);
    if (sx < 0) bar.rotation.y = Math.PI;
    animGroup.add(bar);

    const grip = makeMesh(`side_handle_grip_${sTag}`, sideGripGeo, matBumper);
    grip.position.set(sx * (L.baseW * 0.5 + 0.046 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(grip);
  }
  lugGeo.dispose();
  sideHandleGeo.dispose();
  sideGripGeo.dispose();

  const frontHandlePts = [
    [-0.105 * S, 0, 0],
    [-0.098 * S, 0, 0.044 * S],
    [0, 0, 0.048 * S],
    [0.098 * S, 0, 0.044 * S],
    [0.105 * S, 0, 0]
  ];
  const frontHandleGeo = makeTaperedTube(frontHandlePts, 0.011 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
  const frontHandle = markNamedPart(makeMesh('front_carry_handle', frontHandleGeo, matMetal));
  frontHandle.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(frontHandle);
  frontHandleGeo.dispose();

  const frontGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, L.smoothness));
  const frontGrip = makeMesh('front_handle_grip', frontGripGeo, matBumper);
  frontGrip.position.set(0, L.footH + L.baseH * 0.28, L.baseD * 0.5 + 0.052 * S);
  animGroup.add(frontGrip);
  frontGripGeo.dispose();

  // 5. Biometric Lock Core & Pressure Relief Valve (+Z)
  const lockBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.044 * S], [0.088 * S, 0.044 * S], [0.072 * S, -0.044 * S], [-0.072 * S, -0.044 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockBezel = markNamedPart(makeMesh('biometric_lock_bezel', lockBezelGeo, matDarkMetal));
  lockBezel.position.set(0, L.lidHingeY - 0.062 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.024 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-15, 15] }
  }));

  const ledBarGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledBar = makeMesh('biometric_status_led', ledBarGeo, matLed, false);
  ledBar.position.set(0, 0.016 * S, 0.002 * S);
  corePivot.add(ledBar);
  ledBarGeo.dispose();

  const scanPadGeo = makeRoundedBox(0.046 * S, 0.028 * S, 0.008 * S, 0.004 * S, 1, 2.2);
  const scanPad = makeMesh('biometric_scanner_glass', scanPadGeo, matGlass, false);
  scanPad.position.set(0, -0.012 * S, 0.002 * S);
  corePivot.add(scanPad);
  scanPadGeo.dispose();

  const rValve = 0.020 * S;
  const valveGeo = makeLatheProfile([
    [0, 0],
    [rValve * 1.15, 0],
    [rValve * 1.15, 0.008 * S],
    [rValve * 0.85, 0.010 * S],
    [rValve * 0.95, 0.022 * S],
    [rValve * 0.72, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const valve = markNamedPart(makeMesh('pressure_relief_valve', valveGeo, matBrass));
  valve.rotation.x = Math.PI * 0.5;
  valve.position.set(-L.baseW * 0.26, L.footH + L.baseH * 0.36, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(valve);
  valveGeo.dispose();

  // 6. Front Serial Plate Decal
  const matFrontDecal = makeCanvasDecal('mat_case_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, w - 32, 22);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARMORY CLASS-IV', w * 0.5, 33, w - 40);
    ctx2d.fillStyle = '#E5E9F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEC-04 // LOCKED', w * 0.5, 76, w - 36);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('case_front_serial_decal', baseMesh, matFrontDecal, [0.16 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.26, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Interior Die-Cut Foam Floor & Optional Modular Weapon Loadout
  const foamBedH = 0.044 * S;
  const foamBedGeo = makeRoundedBox(L.innerW, foamBedH, L.innerD, 0.006 * S, 1, 2.2);
  const foamBed = markNamedPart(makeMesh('interior_foam_bed', foamBedGeo, matFoam));
  foamBed.position.set(0, L.cavityFloorY + foamBedH * 0.5, 0);
  animGroup.add(foamBed);
  foamBedGeo.dispose();

  if (hasWeaponLoadout) {
    const gunY = L.cavityFloorY + foamBedH + 0.026 * S;
    const gunZ = -L.innerD * 0.14;
    const gunSpan = Math.min(L.innerW * 0.84, 0.82 * S);
    const gScale = gunSpan / (0.82 * S);

    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * gScale, 0.044 * S, 0.078 * S, 0.007 * S, 1, 2.4));
    const receiver = markNamedPart(makeMesh('loadout_rifle_receiver', recGeo, matDarkMetal));
    receiver.position.set(-0.04 * S * gScale, gunY, gunZ);
    animGroup.add(receiver);
    recGeo.dispose();

    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * gScale, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.4));
    const handguard = makeMesh('loadout_rifle_handguard', hgGeo, matBumper);
    handguard.position.set(0.19 * S * gScale, gunY, gunZ);
    animGroup.add(handguard);
    hgGeo.dispose();

    const rBarrel = 0.011 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [rBarrel, 0],
      [rBarrel, 0.11 * S * gScale],
      [rBarrel * 1.45, 0.115 * S * gScale],
      [rBarrel * 1.45, 0.155 * S * gScale],
      [rBarrel * 1.1, 0.16 * S * gScale],
      [0, 0.16 * S * gScale]
    ], lodSeg(10, 6));
    const barrel = makeMesh('loadout_rifle_barrel', barrelGeo, matMetal);
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(0.27 * S * gScale, gunY, gunZ);
    animGroup.add(barrel);
    barrelGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.20 * S * gScale, -0.042 * S], [0, -0.022 * S], [0, 0.032 * S], [-0.20 * S * gScale, 0.038 * S]],
      0.036 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const stock = makeMesh('loadout_rifle_stock', stockGeo, matBumper);
    stock.position.set(-0.17 * S * gScale, gunY, gunZ);
    animGroup.add(stock);
    stockGeo.dispose();

    const gripGeo = makeRoundedBox(0.042 * S * gScale, 0.032 * S, 0.072 * S, 0.006 * S, 1, 2.2);
    const grip = makeMesh('loadout_rifle_grip', gripGeo, matBumper);
    grip.rotation.y = -0.26;
    grip.position.set(-0.10 * S * gScale, gunY - 0.004 * S, gunZ + 0.062 * S);
    animGroup.add(grip);
    gripGeo.dispose();

    const opticGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S * gScale, 0.034 * S, 0.042 * S, 0.006 * S, 1, 2.3));
    const optic = makeMesh('loadout_rifle_optic', opticGeo, matMetal);
    optic.position.set(-0.02 * S * gScale, gunY + 0.004 * S, gunZ - 0.056 * S);
    animGroup.add(optic);
    opticGeo.dispose();

    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.115 * S, 0.006 * S, 1, 2.4));
    const tipGeo = makeRoundedBox(0.032 * S, 0.020 * S, 0.016 * S, 0.003 * S, 1, 2.2);
    for (const [mIdx, mx] of [[1, L.innerW * 0.18], [2, L.innerW * 0.30]]) {
      const mag = makeMesh(`loadout_spare_mag_${mIdx}`, magGeo, matDarkMetal);
      mag.position.set(mx, L.cavityFloorY + foamBedH + 0.018 * S, L.innerD * 0.24);
      mag.rotation.y = mIdx === 1 ? 0.06 : -0.05;
      animGroup.add(mag);

      const tip = makeMesh(`loadout_mag_brass_${mIdx}`, tipGeo, matBrass);
      tip.position.set(mx, L.cavityFloorY + foamBedH + 0.020 * S, L.innerD * 0.24 - 0.058 * S);
      animGroup.add(tip);
    }
    magGeo.dispose();
    tipGeo.dispose();

    const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.092 * S, 0.007 * S, 1, 2.4));
    const tin = markNamedPart(makeMesh('loadout_ammo_tin', tinGeo, matBrass));
    tin.position.set(-L.innerW * 0.28, L.cavityFloorY + foamBedH + 0.022 * S, L.innerD * 0.25);
    animGroup.add(tin);
    tinGeo.dispose();
  }

  // 8. Articulated Hollow Lid (Zeroed Rest Pose + Preview Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallT, L.lidH * 0.65, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('lockbox_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Interior acoustic lid foam pad
  const lidFoamGeo = makeRoundedBox(L.innerW, 0.024 * S, L.innerD, 0.005 * S, 1, 2.2);
  const lidFoam = makeMesh('lid_interior_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH * 0.56, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  // Top lid corner bumpers & longitudinal reinforcement ridges
  const lidBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.lidH + 0.010 * S, 0.068 * S, 0.012 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lb = makeMesh(`lid_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidBumperGeo, matBumper);
      lb.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.lidH * 0.5, L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.020 * S));
      lidOffset.add(lb);
    }
  }
  lidBumperGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.018 * S, 0.044 * S, 0.006 * S, 1, L.smoothness));
  for (const [rIdx, rz] of [[1, L.baseD * 0.24], [2, L.baseD * 0.76]]) {
    const ridge = makeMesh(`lid_top_ridge_${rIdx}`, ridgeGeo, matBumper);
    ridge.position.set(0, L.lidH + 0.006 * S, rz);
    lidOffset.add(ridge);
  }
  ridgeGeo.dispose();

  // Twin front heavy-duty cam latches mounted to lidOffset
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.026 * S, 0.007 * S, 1, L.smoothness));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const [lIdx, lx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const latch = markNamedPart(makeMesh(`lid_cam_latch_${lIdx}`, latchGeo, matMetal));
    latch.position.set(lx, -0.008 * S, L.baseD + 0.012 * S);
    lidOffset.add(latch);

    const tab = makeMesh(`lid_latch_tab_${lIdx}`, latchTabGeo, matBrass);
    tab.position.set(lx, -0.040 * S, L.baseD + 0.024 * S);
    lidOffset.add(tab);
  }
  latchGeo.dispose();
  latchTabGeo.dispose();

  // Top Lid Stencil Decal
  const matTopDecal = makeCanvasDecal('mat_case_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TACTICAL WEAPON CASE', w * 0.5, 58, w - 48);
    ctx2d.fillStyle = '#E5E9F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNIT-04 // HANDLE WITH CARE', w * 0.5, 96, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.16 });
  mountSurfaceDecal('lid_top_stencil_decal', lidMesh, matTopDecal, [L.baseW * 0.50, 0.125 * S], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + foamBedH + 0.026 * S, -L.innerD * 0.12], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, L.cavityFloorY + foamBedH + 0.022 * S, L.innerD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.015 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_lockbox_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_lockbox_lid',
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