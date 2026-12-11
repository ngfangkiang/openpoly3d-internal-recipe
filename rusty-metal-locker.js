// Asset: rusty_metal_locker | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rusty_metal_locker',
  name: 'Rusty Metal Locker',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['industrial', 'locker', 'metal', 'rusty', 'storage', 'prop', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Middle shelf interior anchor for loot, tools, or supply pickups',
    slot_1: 'Upper shelf storage slot for small props, helmets, or lanterns',
    slot_2: 'Lower floor bay inside locker for heavy gear or supply boxes',
    top_stack: 'Top crown of locker for stacking crates, lamps, or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_olive',
      options: ['industrial_olive', 'oxidized_slate', 'hazard_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.76,
      step: 0.04
    },
    hasPadlockAndLoot: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Olive Locker',
      values: { colorway: 'industrial_olive', accentColor: '', lockerWidth: 0.58, hasPadlockAndLoot: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Narrow Empty Locker',
      values: { colorway: 'oxidized_slate', accentColor: '', lockerWidth: 0.46, hasPadlockAndLoot: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Hazard Supply Locker',
      values: { colorway: 'hazard_ochre', accentColor: '', lockerWidth: 0.76, hasPadlockAndLoot: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Open Locker',
      values: { colorway: 'oxidized_slate', accentColor: '#FF9E2C', lockerWidth: 0.62, hasPadlockAndLoot: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Maintenance Locker',
      values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', lockerWidth: 0.70, hasPadlockAndLoot: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'industrial_supply_crate',
    'heavy_brass_padlock',
    'emergency_work_lantern',
    'rusted_oil_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_olive', 'oxidized_slate', 'hazard_ochre'], 'industrial_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerWidth = clamp(options.lockerWidth, 0.46, 0.76, 0.58);
  const hasPadlockAndLoot = options.hasPadlockAndLoot !== undefined ? Boolean(options.hasPadlockAndLoot) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, lockerWidth, hasPadlockAndLoot, openAmount, nightMode, scale: scaleVal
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
    industrial_olive: {
      body: '#5A6856',
      interior: '#3E473D',
      rust: '#8A4426',
      steel: '#444C56',
      brass: '#C99846',
      toolbox: '#B83B32',
      canvas: '#7C735B',
      glow: '#FF9E2C'
    },
    oxidized_slate: {
      body: '#515E6B',
      interior: '#374049',
      rust: '#7E3E24',
      steel: '#3A414A',
      brass: '#BFA054',
      toolbox: '#C95A2B',
      canvas: '#6A6C64',
      glow: '#00E5FF'
    },
    hazard_ochre: {
      body: '#A67C37',
      interior: '#52442E',
      rust: '#7A381E',
      steel: '#3D4249',
      brass: '#D4A24C',
      toolbox: '#3B6E8C',
      canvas: '#6E6652',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.08 * S;
  const bodyW = lockerWidth * S;
  const bodyH = 1.72 * S;
  const bodyD = 0.54 * S;
  const wallT = 0.036 * S;
  const innerW = bodyW - wallT * 2;
  const innerH = bodyH - wallT * 2;
  const innerD = bodyD - wallT;
  const bodyCenterY = footH + bodyH * 0.5;
  const topY = footH + bodyH;
  const crownH = 0.044 * S;
  const doorW = bodyW - 0.028 * S;
  const doorH = bodyH - 0.032 * S;
  const doorThick = 0.028 * S;
  const hingeX = -doorW * 0.5;
  const hingeZ = bodyD * 0.5 + 0.004 * S;
  const floorInnerY = footH + wallT;
  const shelfBotY = floorInnerY + innerH * 0.36;
  const shelfTopY = floorInnerY + innerH * 0.76;
  const smoothVal = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, wallT, innerW, innerH, innerD,
    bodyCenterY, topY, crownH, doorW, doorH, doorThick, hingeX, hingeZ,
    floorInnerY, shelfBotY, shelfTopY, smoothVal
  });

  const matBody = makeMat('mat_locker_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.24, hdrMetalness: 0.42,
    microKind: 'panel_lines', weathering: 'worn'
  });
  const matInterior = makeMat('mat_locker_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.76, metalness: 0.16, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRust = makeMat('mat_locker_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.88, metalness: 0.08, hdrMetalness: 0.14,
    microKind: 'stone', weathering: 'worn'
  });
  const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_locker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matToolbox = makeMat('mat_locker_toolbox', 'cloth_accent', {
    color: pal.toolbox, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.34,
    microKind: 'metal', weathering: 'subtle'
  });
  const matCanvas = makeMat('mat_locker_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_locker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
    if (matByName.mat_locker_interior) matByName.mat_locker_interior.color.set(p.interior);
    if (matByName.mat_locker_rust) matByName.mat_locker_rust.color.set(p.rust);
    if (matByName.mat_locker_steel) matByName.mat_locker_steel.color.set(p.steel);
    if (matByName.mat_locker_brass) matByName.mat_locker_brass.color.set(p.brass);
    if (matByName.mat_locker_toolbox) matByName.mat_locker_toolbox.color.set(p.toolbox);
    if (matByName.mat_locker_canvas) matByName.mat_locker_canvas.color.set(p.canvas);
    if (matByName.mat_locker_glow) {
      matByName.mat_locker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_locker_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_locker_glow, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Cabinet Shell (+Z front opening)
  const cabinetGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.innerD, 0.012 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('locker_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // 2. Corner Feet & Corroded Base Plinth Apron
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.012 * S, 0.072 * S, 0.010 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`locker_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.044 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.04 * S, L.footH * 0.62, L.bodyD - 0.04 * S, 0.008 * S, 1, 2.8);
  const plinthMesh = markNamedPart(makeMesh('locker_base_plinth', plinthGeo, matRust));
  plinthMesh.position.set(0, L.footH * 0.68, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 3. Top Crown Cap, Stiffening Ribs & Corner Weld Brackets (Top-Down Polish)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, L.crownH, L.bodyD + 0.022 * S, 0.012 * S, 2, L.smoothVal, 0.96));
  const crownMesh = markNamedPart(makeMesh('locker_top_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.topY + L.crownH * 0.42, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, 0.014 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (const [rIdx, rz] of [[-0.14 * S], [0.14 * S]].map((v, i) => [i + 1, v[0]])) {
    const rib = makeMesh(`locker_top_rib_${rIdx}`, topRibGeo, matRust);
    rib.position.set(0, L.topY + L.crownH * 0.92, rz);
    animGroup.add(rib);
  }
  topRibGeo.dispose();

  // 4. Rear Stiffening Channels, Wall Anchor Brackets & Asymmetric Welded Patch Plates (Back-3/4 Polish)
  const rearChannelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH * 0.88, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const [cIdx, cx] of [1, 2].map((i) => [i, (i === 1 ? -1 : 1) * L.bodyW * 0.28])) {
    const ch = makeMesh(`locker_rear_channel_${cIdx}`, rearChannelGeo, matSteel);
    ch.position.set(cx, L.bodyCenterY, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(ch);
  }
  rearChannelGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const anchor = makeMesh(`locker_wall_bracket_${sx > 0 ? 'r' : 'l'}`, anchorGeo, matSteel);
    anchor.position.set(sx * (L.bodyW * 0.5 - 0.06 * S), L.topY - 0.14 * S, -L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(anchor);
  }
  anchorGeo.dispose();

  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  // Asymmetric Side Repair Patch Plate (+X lower-right)
  const sidePatchW = 0.014 * S;
  const sidePatchH = 0.34 * S;
  const sidePatchD = 0.24 * S;
  const sidePatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePatchW, sidePatchH, sidePatchD, 0.004 * S, 1, 2.8));
  const sidePatch = markNamedPart(makeMesh('locker_side_patch', sidePatchGeo, matRust));
  sidePatch.position.set(L.bodyW * 0.5 + 0.004 * S, L.footH + 0.42 * S, 0.04 * S);
  sidePatch.rotation.x = 0.04;
  animGroup.add(sidePatch);
  sidePatchGeo.dispose();

  for (const sy of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`side_patch_rivet_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matSteel);
      rv.position.set(L.bodyW * 0.5 + 0.010 * S, L.footH + 0.42 * S + sy * (sidePatchH * 0.38), 0.04 * S + sz * (sidePatchD * 0.38));
      animGroup.add(rv);
    }
  }

  // Asymmetric Rear Rust Patch Plate (-Z upper-left)
  const rearPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.28 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rearPatch = makeMesh('locker_rear_patch', rearPatchGeo, matRust);
  rearPatch.position.set(-L.bodyW * 0.14, L.footH + 1.24 * S, -L.bodyD * 0.5 - 0.004 * S);
  rearPatch.rotation.z = -0.05;
  animGroup.add(rearPatch);
  rearPatchGeo.dispose();

  // Corroded Lower Rust Skirt Bands (Left & Right Sides)
  const rustSkirtGeo = makeRoundedBox(0.012 * S, 0.16 * S, L.bodyD * 0.86, 0.004 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const skirt = makeMesh(`locker_rust_skirt_${sx > 0 ? 'r' : 'l'}`, rustSkirtGeo, matRust);
    skirt.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.footH + 0.11 * S, 0);
    animGroup.add(skirt);
  }
  rustSkirtGeo.dispose();

  // 5. Interior Shelves, Coat Rod & Hooks
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.012 * S, 0.022 * S, L.innerD - 0.024 * S, 0.005 * S, 1, 2.8));
  const shelfLipGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.8);
  for (const [sName, sy] of [['locker_shelf_upper', L.shelfTopY], ['locker_shelf_lower', L.shelfBotY]]) {
    const sh = markNamedPart(makeMesh(sName, shelfGeo, matInterior));
    sh.position.set(0, sy, -L.wallT * 0.5 + 0.004 * S);
    animGroup.add(sh);

    const lip = makeMesh(`${sName}_lip`, shelfLipGeo, matRust);
    lip.position.set(0, sy - 0.010 * S, L.bodyD * 0.5 - 0.028 * S);
    animGroup.add(lip);
  }
  shelfGeo.dispose();
  shelfLipGeo.dispose();

  const rRod = 0.010 * S;
  const rodY = L.shelfTopY - 0.095 * S;
  makeStrutBetween(
    'locker_coat_rod',
    [-L.innerW * 0.5, rodY, -0.02 * S],
    [L.innerW * 0.5, rodY, -0.02 * S],
    rRod, matSteel, { embed: 0.015 * S, parent: animGroup }
  );

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.035 * S], [0.018 * S, 0.035 * S], [0.018 * S, -0.015 * S], [0.048 * S, -0.005 * S], [0.048 * S, -0.024 * S], [0.008 * S, -0.038 * S], [0, -0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (const [hIdx, hx] of [[1, -L.innerW * 0.26], [2, L.innerW * 0.26]]) {
    const hook = makeMesh(`locker_coat_hook_${hIdx}`, hookGeo, matSteel);
    hook.position.set(hx, L.shelfTopY - 0.22 * S, -L.bodyD * 0.5 + L.wallT + 0.004 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // 6. Optional Interior Loot (Structure Knob: hasPadlockAndLoot)
  if (hasPadlockAndLoot) {
    // 6A. Industrial Metal Toolbox on Lower Shelf
    const tbW = Math.min(L.innerW * 0.72, 0.36 * S);
    const tbH = 0.14 * S;
    const tbD = 0.20 * S;
    const tbY = L.shelfBotY + 0.011 * S + tbH * 0.5;
    const tbGeo = bakeConvexEdgeHighlight(makeRoundedBox(tbW, tbH, tbD, 0.014 * S, 2, 2.4));
    const tbMesh = markNamedPart(makeMesh('loot_toolbox', tbGeo, matToolbox));
    tbMesh.position.set(-0.02 * S, tbY, 0.02 * S);
    tbMesh.rotation.y = 0.14;
    animGroup.add(tbMesh);
    tbGeo.dispose();

    const tbLidGeo = makeRoundedBox(tbW + 0.008 * S, 0.026 * S, tbD + 0.008 * S, 0.008 * S, 1, 2.6);
    const tbLid = makeMesh('loot_toolbox_lid', tbLidGeo, matRust);
    tbLid.position.set(-0.02 * S, tbY + tbH * 0.42, 0.02 * S);
    tbLid.rotation.y = 0.14;
    animGroup.add(tbLid);
    tbLidGeo.dispose();

    const tbHandleGeo = makeRoundedBox(tbW * 0.38, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.8);
    const tbHandle = makeMesh('loot_toolbox_handle', tbHandleGeo, matSteel);
    tbHandle.position.set(-0.02 * S, tbY + tbH * 0.62, 0.02 * S);
    tbHandle.rotation.y = 0.14;
    animGroup.add(tbHandle);
    tbHandleGeo.dispose();

    // 6B. Emergency Work Beacon on Upper Shelf (Localized Emissive Core)
    const beaconBaseY = L.shelfTopY + 0.011 * S;
    const beaconGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.045 * S], [0.056 * S, 0.058 * S], [0, 0.058 * S]
    ], 14);
    const beaconBase = markNamedPart(makeMesh('loot_beacon_base', beaconGeo, matSteel));
    beaconBase.position.set(0.04 * S, beaconBaseY, 0.01 * S);
    animGroup.add(beaconBase);
    beaconGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0.052 * S], [0.048 * S, 0.052 * S], [0.044 * S, 0.135 * S], [0.028 * S, 0.155 * S], [0, 0.158 * S]
    ], 14);
    const beaconLens = makeMesh('loot_beacon_lens', beaconLensGeo, matGlow, false);
    beaconLens.position.set(0.04 * S, beaconBaseY, 0.01 * S);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0.150 * S], [0.054 * S, 0.150 * S], [0.050 * S, 0.172 * S], [0, 0.176 * S]
    ], 14);
    const beaconCap = makeMesh('loot_beacon_cap', beaconCapGeo, matBrass);
    beaconCap.position.set(0.04 * S, beaconBaseY, 0.01 * S);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    // 6C. Rolled Canvas Supply Tarp on Floor Bay
    const rRoll = 0.068 * S;
    const rollLen = Math.min(L.innerW * 0.78, 0.38 * S);
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [rRoll * 0.94, -rollLen * 0.5], [rRoll, -rollLen * 0.42],
      [rRoll * 0.96, 0], [rRoll, rollLen * 0.42], [rRoll * 0.94, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    const rollMesh = makeMesh('loot_canvas_roll', rollGeo, matCanvas);
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.rotation.y = -0.18;
    rollMesh.position.set(0, L.floorInnerY + rRoll * 0.96, -0.02 * S);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(rRoll * 1.02, 0.008 * S, 6, 14);
    for (const [stIdx, sx] of [[1, -rollLen * 0.26], [2, rollLen * 0.26]]) {
      const strap = makeMesh(`loot_roll_strap_${stIdx}`, strapGeo, matRust);
      strap.rotation.y = Math.PI * 0.5 - 0.18;
      strap.position.set(sx * Math.cos(0.18), L.floorInnerY + rRoll * 0.96, -0.02 * S + sx * Math.sin(0.18));
      animGroup.add(strap);
    }
    strapGeo.dispose();
  }

  // 7. Articulated Hinged Door (Zeroed Rest Pose + Offset Sink for openAmount)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.bodyCenterY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  // Door Slab with Recessed Inner Frame
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, L.smoothVal));
  const doorMesh = markNamedPart(makeMesh('locker_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Inner Door Reinforcement Rib
  const doorInnerRibGeo = makeRoundedBox(L.doorW * 0.72, L.doorH * 0.86, 0.012 * S, 0.004 * S, 1, 2.8);
  const doorInnerRib = makeMesh('locker_door_inner_rib', doorInnerRibGeo, matInterior);
  doorInnerRib.position.set(L.doorW * 0.5, 0, -0.004 * S);
  doorOffset.add(doorInnerRib);
  doorInnerRibGeo.dispose();

  // 3 Barrel Hinges along -X Pivot Axis
  const rHinge = 0.014 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.085 * S, 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.36], [2, 0], [3, -L.doorH * 0.36]]) {
    const knuckle = makeMesh(`locker_hinge_${hIdx}`, hingeBarrelGeo, matSteel);
    knuckle.position.set(0, hy, 0.006 * S);
    doorOffset.add(knuckle);
  }
  hingeBarrelGeo.dispose();

  // Upper & Lower Stamped Louver Vents on Door Front
  const louverW = L.doorW * 0.68;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`door_louver_top_${i + 1}`, louverGeo, matSteel);
    lv.position.set(L.doorW * 0.5, L.doorH * 0.41 - i * 0.042 * S, L.doorThick + 0.006 * S);
    lv.rotation.x = 0.32;
    doorOffset.add(lv);
  }
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`door_louver_bot_${i + 1}`, louverGeo, matRust);
    lv.position.set(L.doorW * 0.5, -L.doorH * 0.34 - i * 0.042 * S, L.doorThick + 0.006 * S);
    lv.rotation.x = 0.32;
    doorOffset.add(lv);
  }
  louverGeo.dispose();

  // Front Door Rust Corrosion Accent Plate (Lower-Left Corner)
  const doorRustGeo = makeRoundedBox(L.doorW * 0.36, 0.18 * S, 0.010 * S, 0.004 * S, 1, 2.8);
  const doorRust = makeMesh('locker_door_rust_patch', doorRustGeo, matRust);
  doorRust.position.set(L.doorW * 0.24, -L.doorH * 0.14, L.doorThick + 0.003 * S);
  doorRust.rotation.z = 0.06;
  doorOffset.add(doorRust);
  doorRustGeo.dispose();

  // Recessed Handle Plate, Pull Handle, Hasp & Status Indicator LED
  const latchX = L.doorW - 0.072 * S;
  const latchY = 0.02 * S;
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.20 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }));
  const handlePlate = markNamedPart(makeMesh('locker_handle_plate', handlePlateGeo, matSteel));
  handlePlate.position.set(latchX, latchY, L.doorThick + 0.008 * S);
  doorOffset.add(handlePlate);
  handlePlateGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.125 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const pullHandle = makeMesh('locker_pull_handle', pullGeo, matBrass);
  pullHandle.position.set(latchX - 0.012 * S, latchY, L.doorThick + 0.028 * S);
  doorOffset.add(pullHandle);
  pullGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const haspMesh = makeMesh('locker_latch_hasp', haspGeo, matSteel);
  haspMesh.position.set(latchX + 0.018 * S, latchY - 0.048 * S, L.doorThick + 0.024 * S);
  doorOffset.add(haspMesh);
  haspGeo.dispose();

  // Localized Armored Status LED above Handle Plate (Night-Mode Accent)
  const ledBezelGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 10);
  const ledBezel = makeMesh('locker_status_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(latchX, latchY + 0.135 * S, L.doorThick + 0.008 * S);
  doorOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const ledLens = makeMesh('locker_status_led', ledLensGeo, matGlow, false);
  ledLens.position.set(latchX, latchY + 0.135 * S, L.doorThick + 0.015 * S);
  doorOffset.add(ledLens);
  ledLensGeo.dispose();

  // Heavy Weathered Brass Padlock (when hasPadlockAndLoot is true)
  if (hasPadlockAndLoot) {
    const padX = latchX + 0.018 * S;
    const padY = latchY - 0.105 * S;
    const padZ = L.doorThick + 0.046 * S;
    const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.028 * S, 0.009 * S, 2, 2.4));
    const padBody = markNamedPart(makeMesh('locker_padlock_body', padBodyGeo, matBrass));
    padBody.position.set(padX, padY, padZ);
    padBody.rotation.z = -0.08;
    doorOffset.add(padBody);
    padBodyGeo.dispose();

    const rShackle = 0.020 * S;
    const shackleGeo = new THREE.TorusGeometry(rShackle, 0.006 * S, 8, 14, Math.PI);
    const shackle = makeMesh('locker_padlock_shackle', shackleGeo, matSteel);
    shackle.position.set(padX, padY + 0.034 * S, padZ);
    shackle.rotation.z = -0.08;
    doorOffset.add(shackle);
    shackleGeo.dispose();
  }

  // Door Corner Rivets
  for (const [rx, ry] of [
    [0.036 * S, L.doorH * 0.46],
    [L.doorW - 0.036 * S, L.doorH * 0.46],
    [0.036 * S, -L.doorH * 0.46],
    [L.doorW - 0.036 * S, -L.doorH * 0.46]
  ]) {
    const rv = makeMesh(`door_corner_rivet_${rx > L.doorW * 0.5 ? 'r' : 'l'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
    rv.position.set(rx, ry, L.doorThick + 0.004 * S);
    doorOffset.add(rv);
  }
  rivetGeo.dispose();

  // 8. High-Res Weathered Canvas Decals (Unit Nameplate on Door + Hazard Stencil on Side)
  const matNumberDecal = makeCanvasDecal('mat_locker_number_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3036';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E5A36';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D9CBB0';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04', w * 0.5, h * 0.44, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('SECTOR B-17', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.25 });

  mountSurfaceDecal('locker_door_nameplate', doorMesh, matNumberDecal, [L.doorW * 0.52, 0.14 * S], {
    face: '+z',
    offsetUV: [0, 0.28 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const matHazardDecal = makeCanvasDecal('mat_locker_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C9982E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#24272B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - 16, 44);
      ctx2d.lineTo(x - 40, 44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#24272B';
    ctx2d.fillRect(14, 54, w - 28, h - 68);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#D96B2B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('STORAGE', w * 0.5, h * 0.74, w - 44);
  }, { width: 256, height: 256, roughness: 0.64, metalness: 0.12 });

  mountSurfaceDecal('locker_side_hazard_stencil', cabinetMesh, matHazardDecal, [0.24 * S, 0.24 * S], {
    face: '+x',
    offsetUV: [0, 0.24 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.shelfBotY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.floorInnerY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.topY + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_locker_body',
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