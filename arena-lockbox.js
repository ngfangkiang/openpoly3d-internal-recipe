// Asset: arena_lockbox | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Armored arena reward lockbox with hollow vaulted lid, tactical lock core, and interior supply cache.
export const meta = {
  id: 'arena_lockbox',
  name: 'Arena Lockbox',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['arena', 'lockbox', 'chest', 'loot', 'trigger', 'tactical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior cavity for hero weapon, relic, or glowing reward pickup',
    slot_1: 'Left interior supply bay for power cell or ammo pickup',
    slot_2: 'Right interior supply bay for power cell or ammo pickup',
    top_stack: 'Top center of closed lid for stacking arena beacons or small tactical props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'champion_cobalt',
      options: ['champion_cobalt', 'crimson_vanguard', 'obsidian_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasLootCache: {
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
      label: 'Champion Cobalt Lockbox',
      values: { colorway: 'champion_cobalt', accentColor: '', boxWidth: 0.94, hasLootCache: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Lockbox',
      values: { colorway: 'obsidian_hazard', accentColor: '', boxWidth: 0.72, hasLootCache: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vanguard Cache',
      values: { colorway: 'crimson_vanguard', accentColor: '', boxWidth: 1.24, hasLootCache: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon Box',
      values: { colorway: 'obsidian_hazard', accentColor: '#00E5FF', boxWidth: 0.98, hasLootCache: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Crate',
      values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', boxWidth: 1.12, hasLootCache: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_supply_beacon',
    'tactical_energy_cell',
    'arena_keycard_terminal',
    'armored_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['champion_cobalt', 'crimson_vanguard', 'obsidian_hazard'], 'champion_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.72, 1.24, 0.94);
  const hasLootCache = options.hasLootCache !== undefined ? Boolean(options.hasLootCache) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLootCache, openAmount, nightMode, scale: scaleVal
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
    champion_cobalt:  { hull: '#2F5FA8', trim: '#D4A24C', iron: '#363E4A', rubber: '#262B33', gold: '#F2B83B', core: '#00E5FF', decalBg: '#1D2D48' },
    crimson_vanguard: { hull: '#A9323E', trim: '#D8B25C', iron: '#383A42', rubber: '#282528', gold: '#FFCA3A', core: '#FF9E2C', decalBg: '#421A20' },
    obsidian_hazard:  { hull: '#464E59', trim: '#B8C4D0', iron: '#2A3038', rubber: '#1F2329', gold: '#E8B038', core: '#FF3B6B', decalBg: '#252A32' }
  };
  const pal = PALETTES[colorway] || PALETTES.champion_cobalt;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallT = 0.056 * S;
  const cavityD = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityD;
  const lidH = 0.13 * S;
  const archH = 0.105 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const hasCenterBand = boxWidth >= 1.06;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, smooth, hasCenterBand
  });

  const matHull = makeMat('mat_lockbox_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.48, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_lockbox_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_lockbox_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_lockbox_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_lockbox_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_lockbox_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.champion_cobalt;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lockbox_hull) matByName.mat_lockbox_hull.color.set(p.hull);
    if (matByName.mat_lockbox_rubber) matByName.mat_lockbox_rubber.color.set(p.rubber);
    if (matByName.mat_lockbox_trim) matByName.mat_lockbox_trim.color.set(p.trim);
    if (matByName.mat_lockbox_iron) matByName.mat_lockbox_iron.color.set(p.iron);
    if (matByName.mat_lockbox_gold) matByName.mat_lockbox_gold.color.set(p.gold);
    if (matByName.mat_lockbox_core) {
      matByName.mat_lockbox_core.color.set(cHex);
      setDayEmissive(matByName.mat_lockbox_core, cHex, 0.22);
      setNightEmissive(matByName.mat_lockbox_core, cHex, 1.35);
    }
  });

  // Primary hollow base shell
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lockbox_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior dark foam tray seated cleanly on cavity floor
  const linerGeo = makeRoundedBox(L.baseW - L.wallT * 2.18, 0.026 * S, L.baseD - L.wallT * 2.18, 0.008 * S, 2, L.smooth);
  const linerMesh = markNamedPart(makeMesh('lockbox_foam_liner', linerGeo, matRubber));
  linerMesh.position.set(0, L.cavityFloorY + 0.014 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Corner skid feet, armored corner brackets, and 1.5x domed rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH + 0.008 * S, 0.125 * S, 0.014 * S, 2, L.smooth, 0.88));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.016 * S, 0.062 * S, 0.012 * S, 2, L.smooth));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lockbox_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const corner = makeMesh(`lockbox_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      for (const [ryIdx, ry] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`lockbox_rivet_${tag}_${ryIdx + 1}`, rivetGeo, matGold);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    // Side armored bumper rails and heavy grab handles
    const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.22 * S, 0.008 * S, 2, L.smooth));
    const sideMount = makeMesh(`lockbox_handle_plate_${sx > 0 ? 'l' : 'r'}`, sideMountGeo, matIron);
    sideMount.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sideMount);
    sideMountGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.16 * S, 0.008 * S, 2, L.smooth));
    const handleBar = makeMesh(`lockbox_handle_bar_${sx > 0 ? 'l' : 'r'}`, handleBarGeo, matTrim);
    handleBar.position.set(sx * (L.baseW * 0.5 + 0.044 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    const strutGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, L.smooth);
    for (const [stIdx, sz] of [-0.068 * S, 0.068 * S].entries()) {
      const strut = makeMesh(`lockbox_handle_arm_${sx > 0 ? 'l' : 'r'}_${stIdx + 1}`, strutGeo, matIron);
      strut.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.50, sz);
      animGroup.add(strut);
    }
    strutGeo.dispose();
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Lower perimeter skid bumper bars (front & rear)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.044 * S, 0.028 * S, 0.009 * S, 2, L.smooth));
  for (const [bIdx, sz] of [1, -1].entries()) {
    const bumper = makeMesh(`lockbox_bumper_${bIdx === 0 ? 'f' : 'b'}`, bumperGeo, matIron);
    bumper.position.set(0, L.footH + 0.036 * S, sz * (L.baseD * 0.5 + 0.008 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Back-3/4 structural detail: twin rear hinge knuckles + rear armored serial plate
  const rHinge = 0.026 * S;
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S], [rHinge, -0.055 * S], [rHinge, -0.022 * S],
    [rHinge * 0.84, -0.018 * S], [rHinge * 0.84, 0.018 * S],
    [rHinge, 0.022 * S], [rHinge, 0.055 * S], [0, 0.055 * S]
  ], 12));
  for (const [hIdx, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const knuckle = makeMesh(`lockbox_rear_hinge_${hIdx + 1}`, knuckleGeo, matIron);
    knuckle.rotation.z = -Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.baseW * 0.36, 0.14 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('lockbox_rear_vent_plate', rearPlateGeo, matIron));
  rearPlate.position.set(0, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Front beveled tactical lock housing + status bars + energy core pivot
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.068 * S], [0.088 * S, 0.068 * S], [0.072 * S, -0.066 * S], [0, -0.105 * S], [-0.072 * S, -0.066 * S]],
    0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('lockbox_lock_housing', lockHousingGeo, matTrim));
  lockHousing.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.032 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z' }
  }));
  const rCore = 0.032 * S;
  const coreMesh = makeMesh('lockbox_lock_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0))), matCore, false);
  coreMesh.scale.set(1.0, 1.0, 0.55);
  corePivot.add(coreMesh);

  const statusBarGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
  for (const [sbIdx, sx] of [-1, 1].entries()) {
    const statusBar = makeMesh(`lockbox_status_bar_${sbIdx === 0 ? 'l' : 'r'}`, statusBarGeo, matCore, false);
    statusBar.position.set(sx * 0.145 * S, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(statusBar);
  }
  statusBarGeo.dispose();

  // Front arena identification stencil decal
  const matFrontDecal = makeCanvasDecal('mat_lockbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.gold;
    ctx2d.fillRect(22, 22, 18, h - 44);
    ctx2d.fillRect(w - 40, 22, 18, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA-01', w * 0.5, h * 0.52, w - 96);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('lockbox_front_stencil', baseMesh, matFrontDecal, [0.26 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Optional interior arena supply cache (energy cells + champion medallion)
  if (hasLootCache) {
    const rCell = 0.048 * S;
    const cellH = 0.145 * S;
    const cellBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCell * 0.92, 0], [rCell, 0.015 * S], [rCell, cellH - 0.015 * S],
      [rCell * 0.88, cellH], [0, cellH]
    ], 14));
    const cellCoreGeo = makeLatheProfile([
      [0, 0.028 * S], [rCell * 1.04, 0.028 * S], [rCell * 1.04, cellH - 0.028 * S], [0, cellH - 0.028 * S]
    ], 12);

    const cellSpacingX = Math.min(L.baseW * 0.24, 0.22 * S);
    for (const [ci, cx] of [-cellSpacingX, cellSpacingX].entries()) {
      const cell = markNamedPart(makeMesh(`lockbox_energy_cell_${ci + 1}`, cellBodyGeo, matIron));
      cell.position.set(cx, L.cavityFloorY + 0.026 * S, -0.02 * S);
      animGroup.add(cell);

      const glow = makeMesh(`lockbox_energy_core_${ci + 1}`, cellCoreGeo, matCore, false);
      glow.position.set(cx, L.cavityFloorY + 0.026 * S, -0.02 * S);
      animGroup.add(glow);
    }
    cellBodyGeo.dispose();
    cellCoreGeo.dispose();

    const rMedal = 0.078 * S;
    const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rMedal, 0], [rMedal, 0.024 * S], [rMedal * 0.78, 0.036 * S], [0, 0.036 * S]
    ], 16));
    const medal = markNamedPart(makeMesh('lockbox_arena_medallion', medalGeo, matGold));
    medal.position.set(0, L.cavityFloorY + 0.026 * S, 0.03 * S);
    animGroup.add(medal);
    medalGeo.dispose();

    const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const relic = makeMesh('lockbox_medallion_gem', relicGeo, matCore, false);
    relic.position.set(0, L.cavityFloorY + 0.072 * S, 0.03 * S);
    animGroup.add(relic);
    relicGeo.dispose();
  }

  // Zeroed rear lid hinge + hollow vaulted lid assembly
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('lockbox_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow vaulted armor straps (2 default, 3 on wide lockboxes)
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const bandXs = L.hasCenterBand ? [-L.baseW * 0.34, 0, L.baseW * 0.34] : [-L.baseW * 0.30, L.baseW * 0.30];
  for (const [bIdx, bx] of bandXs.entries()) {
    const band = makeMesh(`lockbox_lid_band_${bIdx + 1}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top-down focal crest plate + recessed handle ridge on lid crown
  const crownPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.022 * S, 0.14 * S, 0.008 * S, 2, L.smooth));
  const crownPlate = markNamedPart(makeMesh('lockbox_lid_crown_plate', crownPlateGeo, matIron));
  crownPlate.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(crownPlate);
  crownPlateGeo.dispose();

  const crownStripGeo = makeRoundedBox(L.baseW * 0.24, 0.012 * S, 0.028 * S, 0.004 * S, 1, L.smooth);
  const crownStrip = makeMesh('lockbox_lid_beacon_strip', crownStripGeo, matCore, false);
  crownStrip.position.set(0, L.lidH + L.archH + 0.006 * S, L.baseD * 0.5);
  lidOffset.add(crownStrip);
  crownStripGeo.dispose();

  // Front interlocking lid claw hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.028 * S, 0.009 * S, 2, L.smooth));
  const hasp = makeMesh('lockbox_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.008 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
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