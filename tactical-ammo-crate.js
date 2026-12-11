// Asset: tactical_ammo_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (openable_container) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tactical_ammo_crate',
  name: 'Tactical Ammo Crate',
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
  sceneTags: ['tactical', 'ammo', 'crate', 'military', 'supply', 'container', 'prop', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of crate interior bay for ammo pickups, medkits, or glowing supply beacons',
    slot_1: 'Left interior ordnance bay for heavy shells or canisters',
    slot_2: 'Center interior bay for magazine packs or tactical gear',
    slot_3: 'Right interior bay for utility canisters or battery cells',
    top_stack: 'Top center of lid between stacking ribs for stacking crates or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'urban_specops']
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
      min: 0.78,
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
      label: 'Olive Tactical Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateWidth: 0.98, hasAmmoLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Box',
      values: { colorway: 'desert_tan', accentColor: '', crateWidth: 0.78, hasAmmoLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Spec-Ops Supply Case',
      values: { colorway: 'urban_specops', accentColor: '', crateWidth: 1.22, hasAmmoLoadout: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Drop Beacon Crate',
      values: { colorway: 'urban_specops', accentColor: '#00E5FF', crateWidth: 1.02, hasAmmoLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Empty Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateWidth: 1.14, hasAmmoLoadout: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_fuel_jerrycan',
    'reinforced_sandbag_barricade',
    'portable_field_radio',
    'military_supply_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_specops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.24, 0.98);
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
      body: '#4F5D42',
      trim: '#32383E',
      hardware: '#9AA4AE',
      foam: '#2A2E33',
      brass: '#D4A24C',
      shell: '#3F4B37',
      canister: '#5E6856',
      led: '#FF9E2C',
      stencilBg: '#46533A',
      stencilFg: '#E6C24C',
      hazard: '#E8A825'
    },
    desert_tan: {
      body: '#B59B72',
      trim: '#4A4136',
      hardware: '#A8A298',
      foam: '#2F2B26',
      brass: '#D9A74A',
      shell: '#6B5C47',
      canister: '#7D6E59',
      led: '#FF6B2B',
      stencilBg: '#A68D66',
      stencilFg: '#2F2922',
      hazard: '#D9822B'
    },
    urban_specops: {
      body: '#3D4552',
      trim: '#232830',
      hardware: '#B4BEC9',
      foam: '#1D2127',
      brass: '#CFA04A',
      shell: '#2F3640',
      canister: '#4A5463',
      led: '#00E5FF',
      stencilBg: '#343B47',
      stencilFg: '#DCE6F2',
      hazard: '#00C8E8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);
  const sm = clamp(roleProfile.smoothness, 2.35, 2.8, 2.55);

  const S = scaleVal;
  const skidH = 0.044 * S;
  const baseW = crateWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.54 * S;
  const wallBorder = 0.052 * S;
  const recessDepth = baseH * 0.76;
  const baseCenterY = skidH + baseH * 0.5 - 0.008 * S;
  const baseTopY = baseCenterY + baseH * 0.5;
  const cavityFloorY = baseTopY - recessDepth;
  const foamH = 0.042 * S;
  const innerW = baseW - wallBorder * 2 - 0.016 * S;
  const innerD = baseD - wallBorder * 2 - 0.016 * S;

  const lidW = baseW + 0.018 * S;
  const lidH = 0.115 * S;
  const lidD = baseD + 0.018 * S;
  const lidHingeY = baseTopY;
  const lidHingeZ = -baseD * 0.5;
  const topRibH = 0.024 * S;
  const latchX = baseW * 0.28;
  const ribX = baseW * 0.28;
  const rHinge = 0.016 * S;
  const rRivet = 0.009 * S;
  const rHandle = 0.011 * S;
  const rShell = 0.026 * S;
  const rCanister = 0.032 * S;

  const L = strictLayout({
    S, skidH, baseW, baseH, baseD, wallBorder, recessDepth,
    baseCenterY, baseTopY, cavityFloorY, foamH, innerW, innerD,
    lidW, lidH, lidD, lidHingeY, lidHingeZ, topRibH, latchX, ribX,
    rHinge, rRivet, rHandle, rShell, rCanister, sm
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.36,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_crate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matShell = makeMat('mat_ammo_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.48
  });
  const matCanister = makeMat('mat_ammo_canister', 'primary_surface', {
    color: pal.canister, roughness: 0.48, metalness: 0.18, hdrMetalness: 0.44
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.15,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_hardware) matByName.mat_crate_hardware.color.set(p.hardware);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_shell) matByName.mat_ammo_shell.color.set(p.shell);
    if (matByName.mat_ammo_canister) matByName.mat_ammo_canister.color.set(p.canister);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(lHex);
      setDayEmissive(matByName.mat_crate_led, lHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, lHex, 1.45);
    }
  });

  // 1. Hollow Crate Base & Bottom Skid Rails
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallBorder, L.recessDepth, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.skidH, L.baseD - 0.05 * S, 0.010 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matTrim);
    skid.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Corner Shock Bumpers, Vertical Reinforcement Ribs & Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.010 * S, 0.058 * S, 0.012 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.baseCenterY, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(bumper);

      for (const ryFrac of [0.22, 0.78]) {
        const rivet = makeMesh(`crate_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryFrac > 0.5 ? 't' : 'b'}`, rivetGeo, matHardware);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.015 * S),
          L.baseCenterY - L.baseH * 0.5 + L.baseH * ryFrac,
          sz * (L.baseD * 0.5 + 0.012 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - 0.042 * S, 0.026 * S, 0.008 * S, 2, L.sm));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, ribGeo, matTrim);
      rib.position.set(sx * L.ribX, L.baseCenterY, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 3. Side Heavy Carry Handles & Mounting Plates
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.22 * S, 0.007 * S, 2, L.sm));
  const handlePts = [
    [0, 0.036 * S, -0.072 * S],
    [0.032 * S, 0.016 * S, -0.068 * S],
    [0.038 * S, -0.028 * S, -0.056 * S],
    [0.038 * S, -0.028 * S, 0.056 * S],
    [0.032 * S, 0.016 * S, 0.068 * S],
    [0, 0.036 * S, 0.072 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, L.rHandle, 16, 8, { profile: 'round' });
  const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.095 * S, 0.008 * S, 2, L.sm));

  for (const sx of [-1, 1]) {
    const sidePlate = markNamedPart(makeMesh(`crate_handle_plate_${sx > 0 ? 'l' : 'r'}`, sidePlateGeo, matTrim));
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.baseCenterY + 0.018 * S, 0);
    animGroup.add(sidePlate);

    const handleBar = makeMesh(`crate_handle_bar_${sx > 0 ? 'l' : 'r'}`, handleGeo, matHardware);
    handleBar.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.baseCenterY + 0.024 * S, 0);
    if (sx < 0) handleBar.rotation.y = Math.PI;
    animGroup.add(handleBar);

    const gripSleeve = makeMesh(`crate_handle_grip_${sx > 0 ? 'l' : 'r'}`, gripSleeveGeo, matTrim);
    gripSleeve.position.set(sx * (L.baseW * 0.5 + 0.044 * S), L.baseCenterY - 0.004 * S, 0);
    animGroup.add(gripSleeve);
  }
  sidePlateGeo.dispose(); handleGeo.dispose(); gripSleeveGeo.dispose();

  // 4. Front Electronic Status Module & Lower Latch Catches
  const statusBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.064 * S, 0.024 * S, 0.007 * S, 2, L.sm));
  const statusBezel = markNamedPart(makeMesh('crate_status_bezel', statusBezelGeo, matTrim));
  statusBezel.position.set(0, L.baseTopY - 0.056 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(statusBezel);
  statusBezelGeo.dispose();

  const statusLedGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const statusLed = markNamedPart(makeMesh('crate_status_led', statusLedGeo, matLed, false));
  statusLed.position.set(0, L.baseTopY - 0.056 * S, L.baseD * 0.5 + 0.016 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.024 * S, 0.006 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    const catchBase = makeMesh(`crate_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matHardware);
    catchBase.position.set(sx * L.latchX, L.baseTopY - 0.048 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(catchBase);
  }
  catchGeo.dispose();

  // 5. Rear Industrial Knuckle Hinges (Back-3/4 Polish)
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.082 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hx] of [-L.latchX, 0, L.latchX].entries()) {
    const barrel = makeMesh(`crate_hinge_barrel_${hIdx + 1}`, hingeBarrelGeo, matHardware);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`crate_hinge_leaf_low_${hIdx + 1}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose(); hingeLeafGeo.dispose();

  // 6. Front Tactical Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(10, 10, w - 20, 18);
    ctx2d.fillRect(10, h - 28, w - 20, 18);
    ctx2d.fillStyle = '#1E2226';
    for (let x = -20; x < w; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10); ctx2d.lineTo(x + 18, 10); ctx2d.lineTo(x + 6, 28); ctx2d.lineTo(x - 12, 28);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 28); ctx2d.lineTo(x + 18, h - 28); ctx2d.lineTo(x + 6, h - 10); ctx2d.lineTo(x - 12, h - 10);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 38, w - 36, h - 76);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO // 5.56', w * 0.5, h * 0.44, w - 64);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('LOT-094 · TACTICAL', w * 0.5, h * 0.68, w - 64);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.40, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Interior Shock Foam & Tactical Ammo Loadout (Structure Toggle)
  const foamGeo = makeRoundedBox(L.innerW, L.foamH, L.innerD, 0.008 * S, 1, 2.6);
  const foamMesh = markNamedPart(makeMesh('crate_interior_foam', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  if (hasAmmoLoadout) {
    const trayTopY = L.cavityFloorY + L.foamH;
    const baySpanX = L.innerW * 0.30;

    // Left Bay: 4 Watertight Ordnance Shells (2x2 Grid)
    const shellH = 0.165 * S;
    const shellProfile = [
      [0, 0],
      [L.rShell * 1.04, 0],
      [L.rShell * 1.04, shellH * 0.10],
      [L.rShell * 0.96, shellH * 0.14],
      [L.rShell * 0.96, shellH * 0.62],
      [L.rShell * 0.80, shellH * 0.80],
      [L.rShell * 0.42, shellH * 0.94],
      [0, shellH]
    ];
    const shellGeo = makeLatheProfile(shellProfile, 14);
    const rimRingGeo = makeLatheProfile([
      [0, 0], [L.rShell * 1.08, 0], [L.rShell * 1.08, shellH * 0.24], [0, shellH * 0.24]
    ], 14);
    const shellOffsets = [
      [-0.036 * S, -0.042 * S],
      [0.036 * S, -0.042 * S],
      [-0.036 * S, 0.042 * S],
      [0.036 * S, 0.042 * S]
    ];
    for (const [si, [ox, oz]] of shellOffsets.entries()) {
      const sh = makeMesh(`ammo_shell_${si + 1}`, shellGeo, matShell);
      sh.position.set(-baySpanX + ox, trayTopY - 0.006 * S, oz);
      animGroup.add(sh);

      const casing = makeMesh(`ammo_casing_${si + 1}`, rimRingGeo, matBrass);
      casing.position.set(-baySpanX + ox, trayTopY - 0.006 * S, oz);
      animGroup.add(casing);
    }
    shellGeo.dispose(); rimRingGeo.dispose();

    // Center Bay: 3 Tactical Magazine Packs with Brass Feed Strips
    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.155 * S, 0.165 * S, 0.008 * S, 2, L.sm));
    const magTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.020 * S, 0.125 * S, 0.005 * S, 1, 2.6));
    for (const [mi, mx] of [-0.072 * S, 0, 0.072 * S].entries()) {
      const tilt = (rand() - 0.5) * 0.05;
      const mag = makeMesh(`ammo_mag_pack_${mi + 1}`, magGeo, matTrim);
      mag.position.set(mx, trayTopY + 0.070 * S, 0);
      mag.rotation.z = tilt;
      animGroup.add(mag);

      const feedStrip = makeMesh(`ammo_mag_brass_${mi + 1}`, magTopGeo, matBrass);
      feedStrip.position.set(mx, trayTopY + 0.150 * S, 0);
      feedStrip.rotation.z = tilt;
      animGroup.add(feedStrip);
    }
    magGeo.dispose(); magTopGeo.dispose();

    // Right Bay: 2 Tactical Canisters + Diagnostic Power Cell
    const canH = 0.150 * S;
    const canGeo = makeLatheProfile([
      [0, 0], [L.rCanister, 0], [L.rCanister, canH * 0.86],
      [L.rCanister * 0.72, canH * 0.94], [L.rCanister * 0.52, canH], [0, canH]
    ], 14);
    const pinRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 6, 12);
    for (const [ci, cz] of [-0.052 * S, 0.052 * S].entries()) {
      const can = makeMesh(`ammo_canister_${ci + 1}`, canGeo, matCanister);
      can.position.set(baySpanX - 0.012 * S, trayTopY - 0.006 * S, cz);
      animGroup.add(can);

      const pin = makeMesh(`ammo_canister_pin_${ci + 1}`, pinRingGeo, matHardware);
      pin.position.set(baySpanX + 0.016 * S, trayTopY + canH - 0.016 * S, cz);
      pin.rotation.y = Math.PI * 0.35;
      animGroup.add(pin);
    }
    canGeo.dispose(); pinRingGeo.dispose();

    const cellGeo = makeRoundedBox(0.038 * S, 0.068 * S, 0.092 * S, 0.006 * S, 1, 2.6);
    const cell = makeMesh('ammo_beacon_cell', cellGeo, matLed, false);
    cell.position.set(baySpanX + 0.062 * S, trayTopY + 0.028 * S, 0);
    animGroup.add(cell);
    cellGeo.dispose();
  }

  // 8. Hinged Hollow Tactical Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.048 * S, L.lidH * 0.66, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Stacking Interlock Ribs & Corner Pads (Top-Down Polish)
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.topRibH, L.lidD - 0.075 * S, 0.008 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    const tRib = makeMesh(`crate_lid_rib_${sx > 0 ? 'l' : 'r'}`, topRibGeo, matTrim);
    tRib.position.set(sx * L.ribX, L.lidH + L.topRibH * 0.5 - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(tRib);
  }
  topRibGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.030 * S, 0.072 * S, 0.009 * S, 2, L.sm));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lCorner = makeMesh(`crate_lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matTrim);
      lCorner.position.set(
        sx * (L.lidW * 0.5 - 0.032 * S),
        L.lidH - 0.004 * S,
        L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.032 * S)
      );
      lidOffset.add(lCorner);
    }
  }
  lidCornerGeo.dispose();

  // Front Over-Center Latch Clasps on Lid
  const claspPts = [
    [-0.022 * S, 0.044 * S],
    [0.022 * S, 0.044 * S],
    [0.026 * S, -0.048 * S],
    [0, -0.062 * S],
    [-0.026 * S, -0.048 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const clasp = markNamedPart(makeMesh(`crate_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matHardware));
    clasp.position.set(sx * L.latchX, 0.012 * S, L.baseD + 0.018 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Rear Upper Hinge Leaf Straps on Lid
  const upperLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hx] of [-L.latchX, 0, L.latchX].entries()) {
    const uLeaf = makeMesh(`crate_hinge_leaf_top_${hIdx + 1}`, upperLeafGeo, matHardware);
    uLeaf.position.set(hx, 0.036 * S, -0.010 * S);
    lidOffset.add(uLeaf);
  }
  upperLeafGeo.dispose();

  // Top Lid Stencil Decal
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(28, 28, w - 56, 16);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE', w * 0.5, h * 0.48, w - 72);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HANDLE WITH CARE', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.42, L.lidD * 0.58], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  const socketFloorY = L.cavityFloorY + L.foamH + 0.02 * S;
  addSocket('interior_socket', animGroup, [0, socketFloorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.30, socketFloorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, socketFloorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.innerW * 0.30, socketFloorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.topRibH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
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