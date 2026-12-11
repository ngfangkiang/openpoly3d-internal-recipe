// Asset: arena_safe_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arena_safe_chest',
  name: 'Arena Safe Chest',
  pack: 'dungeon_pack',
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
  sceneTags: ['arena', 'safe', 'chest', 'vault', 'loot', 'dungeon', 'tactical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside foam-lined safe cavity for arena pickups, weapons, or status VFX',
    top_stack: 'Top center of vaulted safe lid for stacking beacons, kits, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arena_titanium',
      options: ['arena_titanium', 'champion_gold', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.18,
      step: 0.04
    },
    loadoutTier: {
      type: 'select',
      group: 'structure',
      default: 'armored_hoard',
      options: ['empty_vault', 'tactical_loot', 'armored_hoard']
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
      label: 'Arena Titanium Safe',
      values: { colorway: 'arena_titanium', accentColor: '', chestWidth: 0.94, loadoutTier: 'armored_hoard', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Safe',
      values: { colorway: 'obsidian_vault', accentColor: '', chestWidth: 0.74, loadoutTier: 'empty_vault', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Champion Vault',
      values: { colorway: 'champion_gold', accentColor: '', chestWidth: 1.18, loadoutTier: 'armored_hoard', openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Arena Vault',
      values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', chestWidth: 0.98, loadoutTier: 'tactical_loot', openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Field Strongbox',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', chestWidth: 1.10, loadoutTier: 'empty_vault', openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_keycard_terminal',
    'tactical_supply_crate',
    'arena_trophy_pedestal',
    'armored_weapon_locker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arena_titanium', 'champion_gold', 'obsidian_vault'], 'arena_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.74, 1.18, 0.94);
  const loadoutTier = pick(options.loadoutTier, ['empty_vault', 'tactical_loot', 'armored_hoard'], 'armored_hoard');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, loadoutTier, openAmount, nightMode, scale: scaleVal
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
    arena_titanium: {
      hull: '#5A6776', armor: '#3A434E', hardware: '#D4A24C',
      rubber: '#2A2F36', foam: '#382B3A', bullion: '#F2B83B', core: '#00E5FF'
    },
    champion_gold: {
      hull: '#3B4A62', armor: '#D4A24C', hardware: '#E8C164',
      rubber: '#2E2B28', foam: '#5C2432', bullion: '#FFD147', core: '#FF9E2C'
    },
    obsidian_vault: {
      hull: '#353B45', armor: '#252A33', hardware: '#A9B6C4',
      rubber: '#1E2228', foam: '#26323D', bullion: '#E0AE42', core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arena_titanium;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const hasLoot = loadoutTier !== 'empty_vault';
  const hasArmorCage = loadoutTier === 'armored_hoard';
  const baseW = chestWidth * S;
  const baseH = 0.42 * S;
  const baseD = 0.58 * S;
  const footH = 0.044 * S;
  const wallThick = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const linerH = 0.024 * S;
  const linerTopY = cavityFloorY + linerH;
  const lidH = 0.145 * S;
  const archH = 0.115 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const lockY = footH + baseH * 0.62;
  const lockWheelZ = baseD * 0.5 + 0.036 * S;
  const rWheel = 0.056 * S;
  const rSpoke = 0.0085 * S;
  const rHinge = 0.022 * S;
  const rRivet = 0.011 * S;
  const rRail = 0.014 * S;
  const rHandle = 0.048 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, hasLoot, hasArmorCage, baseW, baseH, baseD, footH,
    wallThick, cavityDepth, cavityFloorY, linerH, linerTopY,
    lidH, archH, lidHingeY, lidHingeZ, lockY, lockWheelZ,
    rWheel, rSpoke, rHinge, rRivet, rRail, rHandle, smoothness
  });

  const matHull = makeMat('mat_safe_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matArmor = makeMat('mat_safe_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_safe_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_safe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFoam = makeMat('mat_safe_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBullion = makeMat('mat_safe_bullion', 'metal_hardware', {
    color: pal.bullion, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_safe_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arena_titanium;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_safe_hull) matByName.mat_safe_hull.color.set(p.hull);
    if (matByName.mat_safe_armor) matByName.mat_safe_armor.color.set(p.armor);
    if (matByName.mat_safe_hardware) matByName.mat_safe_hardware.color.set(p.hardware);
    if (matByName.mat_safe_rubber) matByName.mat_safe_rubber.color.set(p.rubber);
    if (matByName.mat_safe_foam) matByName.mat_safe_foam.color.set(p.foam);
    if (matByName.mat_safe_bullion) matByName.mat_safe_bullion.color.set(p.bullion);
    if (matByName.mat_safe_core) {
      matByName.mat_safe_core.color.set(cHex);
      setDayEmissive(matByName.mat_safe_core, cHex, 0.24);
      setNightEmissive(matByName.mat_safe_core, cHex, 1.40);
    }
  });

  // Primary hollow safe body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('safe_base_hull', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Underside armored skid plinth & rubber bumper feet
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, L.footH * 0.65, L.baseD * 0.84, 0.010 * S, 1, L.smoothness));
  const skidMesh = makeMesh('safe_under_skid', skidGeo, matArmor);
  skidMesh.position.set(0, L.footH * 0.68, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.014 * S, 2, L.smoothness));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`safe_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const guard = makeMesh(`safe_corner_guard_${tag}`, cornerGuardGeo, matArmor);
      guard.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(guard);

      for (const [ri, ry] of [[1, 0.22], [2, 0.82]]) {
        const rivet = makeMesh(`safe_corner_rivet_${tag}_${ri}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    // Side heavy-duty carry handle + mounting bracket
    const sideTag = sx > 0 ? 'l' : 'r';
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.092 * S, 0.15 * S, 0.008 * S, 1, L.smoothness));
    const mountMesh = makeMesh(`safe_handle_mount_${sideTag}`, mountGeo, matArmor);
    mountMesh.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.55, 0);
    animGroup.add(mountMesh);
    mountGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
    const handleMesh = markNamedPart(makeMesh(`safe_side_handle_${sideTag}`, handleGeo, matHardware));
    handleMesh.rotation.y = Math.PI * 0.5;
    handleMesh.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // Horizontal base armor belt ribs (front & rear)
  const beltW = L.baseW - 0.11 * S;
  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(beltW, 0.036 * S, 0.022 * S, 0.008 * S, 1, L.smoothness));
  for (const [bTag, bz] of [['front', L.baseD * 0.5 + 0.004 * S], ['rear', -L.baseD * 0.5 - 0.004 * S]]) {
    const belt = makeMesh(`safe_upper_belt_${bTag}`, beltGeo, matArmor);
    belt.position.set(0, L.lidHingeY - 0.024 * S, bz);
    animGroup.add(belt);
  }
  beltGeo.dispose();

  // Rear armored hinge knuckles + louver vent detail (back_34 polish)
  const knuckleGeo = makeLatheProfile(
    [[0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge * 1.12, -0.022 * S], [L.rHinge * 1.12, 0.022 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]],
    14
  );
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`safe_rear_hinge_${hi}`, knuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, L.smoothness));
  for (const [li, ly] of [[1, 0.26], [2, 0.36]]) {
    const louver = makeMesh(`safe_rear_louver_${li}`, louverGeo, matArmor);
    louver.position.set(0, L.footH + L.baseH * ly, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Front armored vault lock bezel plate
  const bezelPts = [
    [-0.105 * S, 0.072 * S], [0.105 * S, 0.072 * S],
    [0.120 * S, 0.020 * S], [0.098 * S, -0.068 * S],
    [0.048 * S, -0.088 * S], [-0.048 * S, -0.088 * S],
    [-0.098 * S, -0.068 * S], [-0.120 * S, 0.020 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.024 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const bezelMesh = markNamedPart(makeMesh('safe_lock_bezel', bezelGeo, matArmor));
  bezelMesh.position.set(0, L.lockY, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Status LED collar ring around lock hub
  const ledRingGeo = new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, 20);
  const ledRing = markNamedPart(makeMesh('safe_lock_status_ring', ledRingGeo, matCore, false));
  ledRing.position.set(0, L.lockY, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  // Articulated combination handwheel pivot (Zeroed Rest Pose)
  const lockWheelPivot = markNamedPart(mountPivotAtLocal('lock_wheel_pivot', animGroup, [0, L.lockY, L.lockWheelZ], {
    role: 'lock_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const lockWheelOffset = makeOffsetGroup(lockWheelPivot, 'lock_wheel_offset', { rot: [0, 0, openAmount * Math.PI * 0.75] });

  const hubGeo = makeLatheProfile(
    [[0, -0.018 * S], [0.026 * S, -0.018 * S], [0.028 * S, 0.012 * S], [0.020 * S, 0.020 * S], [0, 0.020 * S]],
    14
  );
  const wheelHub = makeMesh('safe_wheel_hub', hubGeo, matHardware);
  wheelHub.rotation.x = Math.PI * 0.5;
  lockWheelOffset.add(wheelHub);
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * S, 10, 22);
  const wheelRim = markNamedPart(makeMesh('safe_wheel_rim', rimGeo, matHardware));
  wheelRim.position.set(0, 0, 0.010 * S);
  lockWheelOffset.add(wheelRim);
  rimGeo.dispose();

  const spokeGeo = new THREE.CylinderGeometry(L.rSpoke, L.rSpoke, L.rWheel * 1.92, 8);
  for (let si = 0; si < 3; si++) {
    const spoke = makeMesh(`safe_wheel_spoke_${si + 1}`, spokeGeo, matHardware);
    spoke.rotation.z = (si * Math.PI) / 3;
    spoke.position.set(0, 0, 0.008 * S);
    lockWheelOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Standard energy core pivot mounted inside wheel hub
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lockWheelOffset, [0, 0, 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const coreGem = makeMesh('safe_lock_core_gem', coreGemGeo, matCore, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // Interior foam lining pad (inset from cavity walls to avoid coplanar overlap)
  const innerW = L.baseW - 2 * L.wallThick - 0.014 * S;
  const innerD = L.baseD - 2 * L.wallThick - 0.014 * S;
  const linerGeo = makeRoundedBox(innerW, L.linerH, innerD, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('safe_interior_liner', linerGeo, matFoam));
  linerMesh.position.set(0, L.cavityFloorY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Interior arena loot loadout (when loadoutTier !== 'empty_vault')
  if (L.hasLoot) {
    const barW = Math.min(0.15 * S, innerW * 0.28);
    const barH = 0.044 * S;
    const barD = Math.min(0.088 * S, innerD * 0.24);
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barD, 0.008 * S, 1, 2.8, 0.84));
    const barOffsets = [
      [-innerW * 0.24, 0, -innerD * 0.14, 0.08],
      [-innerW * 0.22, 0, innerD * 0.14, -0.06],
      [-innerW * 0.23, barH + 0.002 * S, 0.0, 0.04],
      [innerW * 0.23, 0, -innerD * 0.12, -0.09],
      [innerW * 0.22, 0, innerD * 0.15, 0.05]
    ];
    for (const [bi, [bx, by, bz, bry]] of barOffsets.entries()) {
      const bar = makeMesh(`safe_loot_bullion_${bi + 1}`, barGeo, matBullion);
      bar.position.set(bx, L.linerTopY + barH * 0.5 + by, bz);
      bar.rotation.y = bry;
      animGroup.add(bar);
    }
    barGeo.dispose();

    // Central arena energy canister
    const canH = 0.13 * S;
    const canGeo = makeLatheProfile(
      [[0, 0], [0.046 * S, 0], [0.052 * S, 0.02 * S], [0.048 * S, canH * 0.5], [0.052 * S, canH - 0.02 * S], [0.044 * S, canH], [0, canH]],
      14
    );
    const canMesh = markNamedPart(makeMesh('safe_loot_canister', canGeo, matArmor));
    canMesh.position.set(0, L.linerTopY, -0.02 * S);
    animGroup.add(canMesh);
    canGeo.dispose();

    const canCoreGeo = new THREE.CylinderGeometry(0.053 * S, 0.053 * S, 0.042 * S, 14);
    const canCore = makeMesh('safe_loot_canister_core', canCoreGeo, matCore, false);
    canCore.position.set(0, L.linerTopY + canH * 0.5, -0.02 * S);
    animGroup.add(canCore);
    canCoreGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const [gi, gx, gz] of [[1, 0.02 * S, innerD * 0.24], [2, innerW * 0.22, 0.02 * S]]) {
      const gem = makeMesh(`safe_loot_crystal_${gi}`, gemGeo, matCore, false);
      gem.position.set(gx, L.linerTopY + 0.046 * S, gz);
      gem.rotation.set(0.35 * gi, 0.8 * gi, 0.25 * gi);
      animGroup.add(gem);
    }
    gemGeo.dispose();
  }

  // Front stencil decal (unobstructed below lock bezel)
  const matFrontStencil = makeCanvasDecal('mat_safe_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(16 + i * 12, 16, 6, h - 32);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA VAULT 01', w * 0.58, h * 0.52, w * 0.68);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('safe_front_stencil', baseMesh, matFrontStencil, [0.24 * S, 0.062 * S], {
    face: '+z',
    offsetUV: [0, -0.125 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear serial decal (between hinges, above louvers)
  const matRearPlate = makeCanvasDecal('mat_safe_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-CLASS IV', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('LOCKED SAFE', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 112, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('safe_rear_plate', baseMesh, matRearPlate, [0.24 * S, 0.096 * S], {
    face: '-z',
    offsetUV: [0, 0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hinged vaulted hollow lid (Zeroed Rest Pose)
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
  const lidMesh = markNamedPart(makeMesh('safe_lid_shell', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin vaulted hollow armor bands on lid
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`safe_lid_band_${bIdx}`, bandGeo, matArmor);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz] of [[1, 0.055 * S], [2, L.baseD - 0.055 * S]]) {
      const bandRivet = makeMesh(`safe_lid_rivet_${bIdx}_${ri}`, rivetGeo, matHardware);
      bandRivet.position.set(bx, L.lidH * 0.72, rz);
      lidOffset.add(bandRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Front armored lid latch clasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.098 * S, 0.026 * S, 0.008 * S, 1, L.smoothness));
  const hasp = markNamedPart(makeMesh('safe_lid_latch', haspGeo, matHardware));
  hasp.position.set(0, 0.008 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Optional exterior armored roll-bar cage on lid (loadoutTier === 'armored_hoard')
  if (L.hasArmorCage) {
    const railPts = [
      [0, L.lidH * 0.45, 0.07 * S],
      [0, L.lidH + L.archH * 0.88, 0.14 * S],
      [0, L.lidH + L.archH * 0.96, L.baseD * 0.5],
      [0, L.lidH + L.archH * 0.88, L.baseD - 0.14 * S],
      [0, L.lidH * 0.45, L.baseD - 0.07 * S]
    ];
    const railGeo = makeTaperedTube(railPts, L.rRail, 16, 10, { profile: 'round' });
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.044 * S, 0.006 * S, 1, L.smoothness));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rx = sx * (L.baseW * 0.44);
      const rail = markNamedPart(makeMesh(`safe_lid_rollbar_${sideTag}`, railGeo, matHardware));
      rail.position.set(rx, 0, 0);
      lidOffset.add(rail);

      for (const [li, lz] of [[1, 0.07 * S], [2, L.baseD - 0.07 * S]]) {
        const lug = makeMesh(`safe_lid_lug_${sideTag}_${li}`, lugGeo, matArmor);
        lug.position.set(rx, L.lidH * 0.44, lz);
        lidOffset.add(lug);
      }
    }
    railGeo.dispose();
    lugGeo.dispose();
  }

  // Top-down circular arena crest decal on lid crown
  const matTopEmblem = makeCanvasDecal('mat_safe_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.20, cy + w * 0.06);
    ctx2d.lineTo(cx, cy + w * 0.24);
    ctx2d.lineTo(cx - w * 0.20, cy + w * 0.06);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

  mountSurfaceDecal('safe_lid_emblem', lidMesh, matTopEmblem, [0.19 * S, 0.19 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Strongly-bound sockets & collider
  addSocket('interior_socket', animGroup, [0, L.linerTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_safe_chest_body',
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