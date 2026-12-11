// Asset: survival_supply_cache | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged tactical polymer-and-steel survival supply cache with hollow vaulted lid,
// corner bumpers, emergency locator beacon, pressure valve, stencil decals, and packed field gear.

export const meta = {
  id: 'survival_supply_cache',
  name: 'Survival Supply Cache',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.66,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['survival', 'camping', 'supply', 'cache', 'crate', 'outdoor', 'emergency', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior foam tray for primary loot or mission pickups',
    top_stack: 'Top center of hinged lid for stacking lanterns, radios, or small field props',
    slot_1: 'Left interior gear bay for medkits or small survival tools',
    slot_2: 'Right interior gear bay for canteens, rations, or flare packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'rescue_amber', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cacheWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hasSupplies: {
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
      label: 'Ranger Field Cache',
      values: { colorway: 'ranger_olive', accentColor: '', cacheWidth: 0.94, hasSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'arctic_slate', accentColor: '', cacheWidth: 0.72, hasSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Rescue Supply Crate',
      values: { colorway: 'rescue_amber', accentColor: '', cacheWidth: 1.22, hasSupplies: true, openAmount: 0.6, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Night Beacon Cache',
      values: { colorway: 'arctic_slate', accentColor: '#00E5FF', cacheWidth: 0.96, hasSupplies: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Drop Box',
      values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', cacheWidth: 1.12, hasSupplies: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_first_aid_kit',
    'camp_solar_lantern',
    'insulated_trail_canteen',
    'emergency_flare_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'rescue_amber', 'arctic_slate'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cacheWidth = clamp(options.cacheWidth, 0.72, 1.22, 0.94);
  const hasSupplies = options.hasSupplies !== undefined ? Boolean(options.hasSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cacheWidth, hasSupplies, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    ranger_olive: { shell: '#4B6448', bumper: '#2E343A', steel: '#AEB9C4', brass: '#D4A24C', fabric: '#3B4248', blanket: '#C98A3E', beacon: '#FF9E2C', decalBg: '#2B3A29', decalFg: '#F2E5C6' },
    rescue_amber: { shell: '#D97928', bumper: '#2B3036', steel: '#BCC6D1', brass: '#E0B24F', fabric: '#383E45', blanket: '#2F6FD6', beacon: '#00E5FF', decalBg: '#3A2412', decalFg: '#FFF6E5' },
    arctic_slate: { shell: '#5A6B7C', bumper: '#292F36', steel: '#C2CDD8', brass: '#D4A24C', fabric: '#343C46', blanket: '#C93B4B', beacon: '#00E5FF', decalBg: '#232C36', decalFg: '#E6F2FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = cacheWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const wallT = 0.052 * S;
  const cavityD = baseH * 0.74;
  const footH = 0.036 * S;
  const lidH = 0.125 * S;
  const archH = 0.085 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - cavityD;
  const trayH = 0.022 * S;
  const trayTopY = cavityFloorY + trayH;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, cavityD, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, trayH, trayTopY, innerW, innerD, smooth
  });

  const matShell = makeMat('mat_cache_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_cache_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_cache_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cache_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_cache_foam', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBlanket = makeMat('mat_cache_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matMedkit = makeMat('mat_cache_medkit', 'primary_surface', {
    color: '#F2F5F8', roughness: 0.42, metalness: 0.04
  });
  const matRed = makeMat('mat_cache_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.46, metalness: 0.04
  });
  const matGlass = makeMat('mat_cache_glass', 'glass_clear', {
    color: '#9EE0FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matBeacon = makeMat('mat_cache_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cache_shell) matByName.mat_cache_shell.color.set(p.shell);
    if (matByName.mat_cache_bumper) matByName.mat_cache_bumper.color.set(p.bumper);
    if (matByName.mat_cache_steel) matByName.mat_cache_steel.color.set(p.steel);
    if (matByName.mat_cache_brass) matByName.mat_cache_brass.color.set(p.brass);
    if (matByName.mat_cache_foam) matByName.mat_cache_foam.color.set(p.fabric);
    if (matByName.mat_cache_blanket) matByName.mat_cache_blanket.color.set(p.blanket);
    if (matByName.mat_cache_beacon) {
      matByName.mat_cache_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_cache_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_cache_beacon, bHex, 1.45);
    }
  });

  // 1. Hollow Base Tub & Structural Hardware
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('cache_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.012 * S, 2, L.smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.012 * S, 0.068 * S, 0.012 * S, 2, L.smooth));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cache_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`cache_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(bumper);

      const rivet = makeMesh(`cache_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();
  rivetGeo.dispose();

  const ribFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.78, 0.024 * S, 0.006 * S, 1, 2.4));
  for (const [ri, rx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const ribF = makeMesh(`cache_front_rib_${ri + 1}`, ribFrontGeo, matBumper);
    ribF.position.set(rx, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(ribF);

    const ribB = makeMesh(`cache_back_rib_${ri + 1}`, ribFrontGeo, matBumper);
    ribB.position.set(rx, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(ribB);
  }
  ribFrontGeo.dispose();

  // Rear Steel Hinge Knuckles (Back-3/4 Polish)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  for (const [hi, hx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const knuckle = makeMesh(`cache_rear_hinge_${hi + 1}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY - 0.020 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Lower Front Latch Catch Plates & Pressure Purge Valve
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  for (const [ci, cx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const catchPlate = makeMesh(`cache_latch_catch_${ci + 1}`, catchGeo, matSteel);
    catchPlate.position.set(cx, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(catchPlate);
  }
  catchGeo.dispose();

  const rValve = 0.030 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.012 * S], [rValve * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const valveMesh = markNamedPart(makeMesh('cache_purge_valve', valveGeo, matBrass));
  valveMesh.rotation.x = Math.PI * 0.5;
  valveMesh.position.set(L.baseW * 0.14, L.footH + L.baseH * 0.80, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  // Side Folding Carry Handles (Left & Right)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.036 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.baseW * 0.5 + 0.006 * S);
    const yHandle = L.footH + L.baseH * 0.54;
    for (const [bi, bz] of [-0.085 * S, 0.085 * S].entries()) {
      const brk = makeMesh(`cache_handle_brk_${sideTag}_${bi + 1}`, bracketGeo, matSteel);
      brk.position.set(xWall, yHandle, bz);
      animGroup.add(brk);
    }
    makeStrutBetween(
      `cache_handle_bar_${sideTag}`,
      [xWall + sx * 0.028 * S, yHandle - 0.014 * S, -0.082 * S],
      [xWall + sx * 0.028 * S, yHandle - 0.014 * S, 0.082 * S],
      0.013 * S,
      matBumper,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
    for (const [ai, bz] of [-0.082 * S, 0.082 * S].entries()) {
      makeStrutBetween(
        `cache_handle_arm_${sideTag}_${ai + 1}`,
        [xWall, yHandle, bz],
        [xWall + sx * 0.028 * S, yHandle - 0.014 * S, bz],
        0.009 * S,
        matSteel,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  bracketGeo.dispose();

  // Front Stencil Decal (Unobstructed Center Panel)
  const matStencilDecal = makeCanvasDecal('mat_cache_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, w - 32, 22);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURVIVAL CACHE // 04', w * 0.5, 27, w - 44);
    ctx2d.fillStyle = pal.decalFg;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('RATIONS · MED', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('cache_front_stencil', baseMesh, matStencilDecal, [0.30 * S, 0.13 * S], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Interior Foam Tray & Packed Survival Supplies
  const trayGeo = makeRoundedBox(L.innerW - 0.016 * S, L.trayH, L.innerD - 0.016 * S, 0.006 * S, 1, 2.2);
  const trayMesh = markNamedPart(makeMesh('cache_foam_tray', trayGeo, matFoam));
  trayMesh.position.set(0, L.cavityFloorY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  if (hasSupplies) {
    // Medkit Box (Front-Left Bay)
    const medW = Math.min(0.24 * S, L.innerW * 0.34);
    const medH = 0.095 * S;
    const medD = 0.16 * S;
    const medX = -L.innerW * 0.24;
    const medZ = L.innerD * 0.14;
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(medW, medH, medD, 0.014 * S, 2, 2.4));
    const medMesh = markNamedPart(makeMesh('supply_medkit', medGeo, matMedkit));
    medMesh.position.set(medX, L.trayTopY + medH * 0.5 - 0.004 * S, medZ);
    animGroup.add(medMesh);
    medGeo.dispose();

    const crossHGeo = makeRoundedBox(0.064 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.2);
    const crossVGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.064 * S, 0.003 * S, 1, 2.2);
    const crossH = makeMesh('supply_medkit_cross_h', crossHGeo, matRed);
    crossH.position.set(medX, L.trayTopY + medH + 0.001 * S, medZ);
    animGroup.add(crossH);
    const crossV = makeMesh('supply_medkit_cross_v', crossVGeo, matRed);
    crossV.position.set(medX, L.trayTopY + medH + 0.003 * S, medZ);
    animGroup.add(crossV);
    crossHGeo.dispose();
    crossVGeo.dispose();

    // Insulated Water Canteen (Front-Right Bay)
    const rCanteen = 0.056 * S;
    const hCanteen = 0.185 * S;
    const canX = L.innerW * 0.26;
    const canZ = L.innerD * 0.16;
    const canteenGeo = makeLatheProfile([
      [0, 0], [rCanteen * 0.90, 0], [rCanteen, 0.014 * S],
      [rCanteen, hCanteen * 0.72], [rCanteen * 0.54, hCanteen * 0.85],
      [rCanteen * 0.42, hCanteen * 0.88], [rCanteen * 0.42, hCanteen], [0, hCanteen]
    ], 16);
    const canteen = markNamedPart(makeMesh('supply_canteen', canteenGeo, matSteel));
    canteen.position.set(canX, L.trayTopY - 0.004 * S, canZ);
    animGroup.add(canteen);
    canteenGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [rCanteen * 0.48, 0], [rCanteen * 0.48, 0.024 * S], [rCanteen * 0.42, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const canteenCap = makeMesh('supply_canteen_cap', capGeo, matBrass);
    canteenCap.position.set(canX, L.trayTopY + hCanteen - 0.008 * S, canZ);
    animGroup.add(canteenCap);
    capGeo.dispose();

    // Stacked Ration Tins (Center-Rear)
    const rTin = 0.054 * S;
    const hTin = 0.068 * S;
    const tinGeo = makeLatheProfile([
      [0, 0], [rTin * 0.96, 0], [rTin, 0.005 * S], [rTin, hTin - 0.005 * S], [rTin * 0.96, hTin], [0, hTin]
    ], 14);
    for (const [ti, ty] of [L.trayTopY - 0.004 * S, L.trayTopY + hTin - 0.006 * S].entries()) {
      const tin = makeMesh(`supply_ration_tin_${ti + 1}`, tinGeo, ti === 0 ? matBrass : matShell);
      tin.position.set(0.01 * S, ty, -L.innerD * 0.18);
      animGroup.add(tin);
    }
    tinGeo.dispose();

    // Rolled Thermal Blanket (Rear-Left Bay)
    const rBlanket = 0.056 * S;
    const lenBlanket = Math.min(0.24 * S, L.innerW * 0.34);
    const rollGeo = makeLatheProfile([
      [0, -lenBlanket * 0.5], [rBlanket * 0.92, -lenBlanket * 0.5],
      [rBlanket, -lenBlanket * 0.44], [rBlanket, lenBlanket * 0.44],
      [rBlanket * 0.92, lenBlanket * 0.5], [0, lenBlanket * 0.5]
    ], 14);
    const roll = markNamedPart(makeMesh('supply_blanket_roll', rollGeo, matBlanket));
    roll.rotation.z = Math.PI * 0.5;
    roll.position.set(-L.innerW * 0.25, L.trayTopY + rBlanket - 0.005 * S, -L.innerD * 0.20);
    animGroup.add(roll);
    rollGeo.dispose();

    const strapGeo = makeLatheProfile([
      [rBlanket * 0.96, -0.011 * S], [rBlanket * 1.07, -0.011 * S],
      [rBlanket * 1.07, 0.011 * S], [rBlanket * 0.96, 0.011 * S]
    ], 14);
    for (const [si, sx] of [-lenBlanket * 0.26, lenBlanket * 0.26].entries()) {
      const strap = makeMesh(`supply_blanket_strap_${si + 1}`, strapGeo, matBumper);
      strap.rotation.z = Math.PI * 0.5;
      strap.position.set(-L.innerW * 0.25 + sx, L.trayTopY + rBlanket - 0.005 * S, -L.innerD * 0.20);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Pair of Emergency Signal Flares (Rear-Right Bay)
    const rFlare = 0.018 * S;
    const lenFlare = 0.165 * S;
    const flareGeo = makeLatheProfile([
      [0, -lenFlare * 0.5], [rFlare, -lenFlare * 0.5], [rFlare, lenFlare * 0.42],
      [rFlare * 0.84, lenFlare * 0.5], [0, lenFlare * 0.5]
    ], 10);
    for (const [fi, fz] of [-L.innerD * 0.25, -L.innerD * 0.25 + rFlare * 2.35].entries()) {
      const flare = makeMesh(`supply_flare_${fi + 1}`, flareGeo, matRed);
      flare.rotation.z = Math.PI * 0.5;
      flare.position.set(L.innerW * 0.26, L.trayTopY + rFlare - 0.003 * S, fz);
      animGroup.add(flare);
    }
    flareGeo.dispose();
  }

  // 3. Hinged Hollow Vaulted Lid & Top-Down Hardware
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('cache_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.026 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const band = makeMesh(`cache_lid_band_${bi + 1}`, bandGeo, matBumper);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top-Down Deck Plate & Twin Tie-Down Rails
  const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.018 * S, L.baseD * 0.56, 0.008 * S, 1, 2.4));
  const deckPlate = markNamedPart(makeMesh('cache_lid_deck', deckPlateGeo, matBumper));
  deckPlate.position.set(0.03 * S, L.lidH + L.archH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(deckPlate);
  deckPlateGeo.dispose();

  const railY = L.lidH + L.archH + 0.028 * S;
  const railBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.2));
  for (const [ri, rz] of [L.baseD * 0.30, L.baseD * 0.70].entries()) {
    const xStart = -L.baseW * 0.14 + 0.03 * S;
    const xEnd = L.baseW * 0.14 + 0.03 * S;
    makeStrutBetween(`cache_lid_rail_${ri + 1}`, [xStart, railY, rz], [xEnd, railY, rz], 0.009 * S, matSteel, {
      embed: 0.006 * S, radialSeg: 8, parent: lidOffset
    });
    for (const [mi, mx] of [xStart, xEnd].entries()) {
      const boss = makeMesh(`cache_rail_boss_${ri + 1}_${mi + 1}`, railBossGeo, matBumper);
      boss.position.set(mx, L.lidH + L.archH + 0.012 * S, rz);
      lidOffset.add(boss);
    }
  }
  railBossGeo.dispose();

  // Asymmetric Emergency Locator Beacon Pod (Front-Left Crown)
  const rBeacon = 0.044 * S;
  const beaconX = -L.baseW * 0.34;
  const beaconY = L.lidH + L.archH * 0.84;
  const beaconZ = L.baseD * 0.62;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [rBeacon * 1.24, 0], [rBeacon * 1.14, 0.016 * S], [rBeacon * 0.94, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('cache_beacon_base', beaconBaseGeo, matBumper));
  beaconBase.position.set(beaconX, beaconY - 0.012 * S, beaconZ);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.56, 0], [rBeacon * 0.56, 0.028 * S], [rBeacon * 0.36, 0.040 * S], [0, 0.042 * S]
  ], 12);
  const beaconCore = markNamedPart(makeMesh('cache_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(beaconX, beaconY + 0.008 * S, beaconZ);
  lidOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [rBeacon * 0.92, 0], [rBeacon * 0.92, 0.024 * S], [rBeacon * 0.76, 0.046 * S],
    [rBeacon * 0.40, 0.060 * S], [0, 0.064 * S]
  ], 14);
  const beaconDome = makeMesh('cache_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(beaconX, beaconY + 0.008 * S, beaconZ);
  lidOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  // Front Heavy-Duty Snap Latches with High-Contrast Red Quick-Release Tabs
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.056 * S], [0.026 * S, 0.056 * S], [0.022 * S, -0.054 * S], [-0.022 * S, -0.054 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.2));
  for (const [li, lx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const latch = markNamedPart(makeMesh(`cache_latch_${li + 1}`, latchGeo, matSteel));
    latch.position.set(lx, 0.012 * S, L.baseD + 0.016 * S);
    lidOffset.add(latch);

    const tab = makeMesh(`cache_latch_tab_${li + 1}`, pullTabGeo, matRed);
    tab.position.set(lx, -0.046 * S, L.baseD + 0.024 * S);
    lidOffset.add(tab);
  }
  latchGeo.dispose();
  pullTabGeo.dispose();

  // Rear Lid Hinge Straps
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  for (const [hi, hx] of [-L.baseW * 0.27, L.baseW * 0.27].entries()) {
    const rStrap = makeMesh(`cache_lid_hinge_leaf_${hi + 1}`, rearStrapGeo, matSteel);
    rStrap.position.set(hx, 0.024 * S, -0.006 * S);
    lidOffset.add(rStrap);
  }
  rearStrapGeo.dispose();

  // 4. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.trayTopY + 0.04 * S, L.innerD * 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.24, L.trayTopY + 0.04 * S, L.innerD * 0.04], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0.03 * S, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cache_body',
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