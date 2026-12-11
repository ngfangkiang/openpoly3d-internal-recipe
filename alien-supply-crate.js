// Asset: alien_supply_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized sci-fi alien cargo crate with hollow recessed bay, hollow vaulted exo-lid,
// glowing plasma core lock (core_pivot), hinged lid_pivot, rear cooling vents, and removable supply canisters.

export const meta = {
  id: 'alien_supply_crate',
  name: 'Alien Supply Crate',
  pack: 'crafting_resource',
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
  sceneTags: ['alien', 'scifi', 'supply', 'crate', 'container', 'cargo', 'exoplanet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow cargo bay for alien relics or supply packs',
    slot_1: 'Left interior supply bay slot for energy cells or small pickups',
    slot_2: 'Right interior supply bay slot for specimen vials or small pickups',
    top_stack: 'Crown telemetry pad on closed lid for stacking smaller crates or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenon_alloy',
      options: ['xenon_alloy', 'bio_chitin', 'void_obsidian']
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
    hasSupplyCanisters: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xenon Alloy Cargo Crate',
      values: { colorway: 'xenon_alloy', accentColor: '', crateWidth: 0.98, hasSupplyCanisters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Void Case',
      values: { colorway: 'void_obsidian', accentColor: '', crateWidth: 0.78, hasSupplyCanisters: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bio-Chitin Supply Pod',
      values: { colorway: 'bio_chitin', accentColor: '', crateWidth: 1.24, hasSupplyCanisters: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Plasma Vault',
      values: { colorway: 'void_obsidian', accentColor: '#00E5FF', crateWidth: 1.02, hasSupplyCanisters: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Exo-Container',
      values: { colorway: 'bio_chitin', accentColor: '#FF9E2C', crateWidth: 1.14, hasSupplyCanisters: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_plasma_canister',
    'exoplanet_beacon_pylon',
    'xeno_crystal_cluster',
    'scifi_hazard_barrel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenon_alloy', 'bio_chitin', 'void_obsidian'], 'xenon_alloy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.24, 0.98);
  const hasSupplyCanisters = options.hasSupplyCanisters !== undefined ? Boolean(options.hasSupplyCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSupplyCanisters, openAmount, nightMode, scale: scaleVal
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
    xenon_alloy:   { hull: '#4B5868', trim: '#92A6BC', rubber: '#262C35', canister: '#B8C4D0', core: '#00E5FF', glass: '#8FD3F4' },
    bio_chitin:    { hull: '#3C5B52', trim: '#C69E4E', rubber: '#222F2C', canister: '#A4B5AA', core: '#5EFF5A', glass: '#9DF4D0' },
    void_obsidian: { hull: '#353145', trim: '#82789E', rubber: '#1D1B27', canister: '#9DA5B8', core: '#FF3B6B', glass: '#C6A0F6' }
  };
  const pal = PALETTES[colorway] || PALETTES.xenon_alloy;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.60 * S;
  const footH = 0.044 * S;
  const lidH = 0.135 * S;
  const archH = 0.105 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const wallThick = 0.062 * S;
  const recessDepth = baseH * 0.74;
  const floorY = footH + (baseH - recessDepth);
  const padH = 0.022 * S;
  const rCanister = 0.056 * S;
  const rBolt = 0.012 * S;
  const rCore = 0.026 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH,
    lidHingeY, lidHingeZ, wallThick, recessDepth, floorY,
    padH, rCanister, rBolt, rCore, hasSupplyCanisters
  });

  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.56,
    metalness: 0.16,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_crate_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_crate_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCanister = makeMat('mat_crate_canister', 'metal_hardware', {
    color: pal.canister,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCore = makeMat('mat_crate_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenon_alloy;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_rubber) matByName.mat_crate_rubber.color.set(p.rubber);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_glass) matByName.mat_crate_glass.color.set(p.glass);
    if (matByName.mat_crate_core) {
      matByName.mat_crate_core.color.set(cHex);
      setDayEmissive(matByName.mat_crate_core, cHex, 0.22);
      setNightEmissive(matByName.mat_crate_core, cHex, 1.35);
    }
  });

  // 1. Primary Hollow Cargo Hull & Shock-Absorbing Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.footH * 0.65, L.baseD - 0.06 * S, 0.010 * S, 2, 2.4));
  const skidMesh = makeMesh('crate_skid_frame', skidGeo, matRubber);
  skidMesh.position.set(0, L.footH * 0.85, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const trayGeo = makeRoundedBox(L.baseW - L.wallThick * 2.25, 0.022 * S, L.baseD - L.wallThick * 2.25, 0.008 * S, 1, 2.5);
  const trayMesh = makeMesh('crate_interior_tray', trayGeo, matRubber);
  trayMesh.position.set(0, L.floorY + 0.011 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // 2. Corner Shock Pads, Exo-Armor Bumpers, Bolts & Side Grab Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, L.footH, 0.135 * S, 0.014 * S, 2, 2.4, 0.88));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.016 * S, 0.064 * S, 0.014 * S, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, L.baseD * 0.68, 0.008 * S, 2, 2.5));
  const handleBarGeo = makeLatheProfile([
    [0, -0.095 * S], [0.014 * S, -0.095 * S], [0.017 * S, -0.055 * S],
    [0.017 * S, 0.055 * S], [0.014 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`crate_foot_${sTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const corner = makeMesh(`crate_corner_${sTag}_${zTag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const bolt = makeMesh(`crate_bolt_${sTag}_${zTag}`, boltGeo, matCanister);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.016 * S));
      animGroup.add(bolt);
    }

    const sideRib = makeMesh(`crate_side_rib_${sTag}`, sideRibGeo, matRubber);
    sideRib.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.28, 0);
    animGroup.add(sideRib);

    const handleBar = markNamedPart(makeMesh(`crate_handle_${sTag}`, handleBarGeo, matTrim));
    handleBar.rotation.x = Math.PI * 0.5;
    handleBar.position.set(sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.62, 0);
    animGroup.add(handleBar);

    for (const [bIdx, bz] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const bracket = makeMesh(`crate_handle_mount_${sTag}_${bIdx}`, bracketGeo, matRubber);
      bracket.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.62, bz);
      animGroup.add(bracket);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); boltGeo.dispose();
  sideRibGeo.dispose(); handleBarGeo.dispose(); bracketGeo.dispose();

  // 3. Back-3/4 Detail: Rear Thermal Radiator & Heavy Hinge Knuckles
  const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, L.baseH * 0.52, 0.028 * S, 0.008 * S, 2, 2.5));
  const rearVent = markNamedPart(makeMesh('crate_rear_vent_housing', rearVentGeo, matRubber));
  rearVent.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  for (const [fIdx, fy] of [[1, -0.052 * S], [2, 0], [3, 0.052 * S]]) {
    const fin = makeMesh(`crate_rear_fin_${fIdx}`, finGeo, matTrim);
    fin.position.set(0, L.footH + L.baseH * 0.48 + fy, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.024 * S, -0.055 * S], [0.028 * S, -0.032 * S],
    [0.028 * S, 0.032 * S], [0.024 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  for (const [kIdx, kx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const knuckle = makeMesh(`crate_hinge_knuckle_${kIdx}`, knuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 4. Front Alien Lock Housing, Energy Core (core_pivot) & Stencil Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.088 * S, 0.062 * S], [0.088 * S, 0.062 * S],
      [0.105 * S, 0.0], [0.064 * S, -0.078 * S],
      [0, -0.102 * S], [-0.064 * S, -0.078 * S], [-0.105 * S, 0.0]
    ],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.026 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = makeMesh('crate_lock_core', coreGeo, matCore, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const bezelMesh = makeMesh('crate_core_bezel', new THREE.TorusGeometry(L.rCore * 1.32, 0.007 * S, 8, 16), matRubber);
  bezelMesh.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(bezelMesh);

  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#92A6BC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(18 + i * 22, h - 22);
      ctx2d.lineTo(30 + i * 22, h - 22);
      ctx2d.lineTo(38 + i * 22, h - 12);
      ctx2d.lineTo(26 + i * 22, h - 12);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XENO-07', w - 20, h * 0.44, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontDecal, [0.26 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Interior Alien Supply Canisters & Xeno-Crystal Shards
  if (L.hasSupplyCanisters) {
    const canLen = (L.baseD - L.wallThick * 2.8) * 0.86;
    const canHalfL = canLen * 0.5;
    const canBodyGeo = makeLatheProfile([
      [0, -canHalfL], [L.rCanister * 0.82, -canHalfL], [L.rCanister, -canHalfL + 0.022 * S],
      [L.rCanister, -canHalfL * 0.42], [L.rCanister * 0.88, -canHalfL * 0.34],
      [L.rCanister * 0.88, canHalfL * 0.34], [L.rCanister, canHalfL * 0.42],
      [L.rCanister, canHalfL - 0.022 * S], [L.rCanister * 0.82, canHalfL], [0, canHalfL]
    ], 12);
    const canCoreGeo = makeLatheProfile([
      [0, -canHalfL * 0.32], [L.rCanister * 0.94, -canHalfL * 0.32],
      [L.rCanister * 0.94, canHalfL * 0.32], [0, canHalfL * 0.32]
    ], 10);
    const canGlassGeo = makeLatheProfile([
      [0, -canHalfL * 0.36], [L.rCanister * 1.02, -canHalfL * 0.36],
      [L.rCanister * 1.02, canHalfL * 0.36], [0, canHalfL * 0.36]
    ], 12);

    const canSpacing = L.rCanister * 2.25;
    const canCenterY = L.floorY + 0.022 * S + L.rCanister;
    const startX = -canSpacing;
    for (let i = 0; i < 3; i++) {
      const cx = startX + i * canSpacing;
      const canMesh = markNamedPart(makeMesh(`crate_canister_${i + 1}`, canBodyGeo, matCanister));
      canMesh.rotation.x = Math.PI * 0.5;
      canMesh.position.set(cx, canCenterY, 0);
      animGroup.add(canMesh);

      const glowMesh = makeMesh(`crate_canister_core_${i + 1}`, canCoreGeo, matCore, false);
      glowMesh.rotation.x = Math.PI * 0.5;
      glowMesh.position.set(cx, canCenterY, 0);
      animGroup.add(glowMesh);

      const glassTube = makeMesh(`crate_canister_glass_${i + 1}`, canGlassGeo, matGlass, false);
      glassTube.rotation.x = Math.PI * 0.5;
      glassTube.position.set(cx, canCenterY, 0);
      animGroup.add(glassTube);
    }
    canBodyGeo.dispose(); canCoreGeo.dispose(); canGlassGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(canSpacing * 2.7, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    for (const [cIdx, cz] of [[1, -canHalfL * 0.58], [2, canHalfL * 0.58]]) {
      const cradle = makeMesh(`crate_canister_cradle_${cIdx}`, cradleGeo, matRubber);
      cradle.position.set(0, L.floorY + 0.028 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [si, sx, sz, ry] of [[1, -L.baseW * 0.34, 0.08 * S, 0.5], [2, L.baseW * 0.34, -0.07 * S, 1.2]]) {
      const shard = makeMesh(`crate_xeno_shard_${si}`, shardGeo, matCore, false);
      shard.scale.set(0.75, 1.35, 0.75);
      shard.rotation.set(0.18, ry, -0.15 * (si === 1 ? 1 : -1));
      shard.position.set(sx, L.floorY + 0.056 * S, sz);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  // 6. Zeroed Hinged Hollow Vaulted Exo-Lid & Top-Down Telemetry Polish
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.074 * S, 0.078 * S, L.lidH + 0.016 * S,
    L.baseD + 0.022 * S, L.baseD * 0.96 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`crate_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.6));
  const hasp = makeMesh('crate_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, 0.004 * S, L.baseD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const statusBar = makeMesh('crate_lid_status_bar', statusBarGeo, matCore, false);
  statusBar.position.set(0, L.lidH * 0.65, L.baseD + 0.004 * S);
  lidOffset.add(statusBar);
  statusBarGeo.dispose();

  const lidPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.125 * S, L.padH], [0, L.padH]
  ], 8));
  const lidPad = markNamedPart(makeMesh('crate_lid_pad', lidPadGeo, matRubber));
  lidPad.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidPad);
  lidPadGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1C242E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#92A6BC';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.21, cy + w * 0.14);
    ctx2d.lineTo(cx - w * 0.21, cy + w * 0.14);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + w * 0.02, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('crate_top_emblem', lidPad, matTopDecal, [0.21 * S, 0.21 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_lid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matTrim);
      lug.position.set(sx * (L.baseW * 0.40), L.lidH + L.archH * 0.38, L.baseD * 0.5 + sz * (L.baseD * 0.36));
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Rear structural tie-bar bridging rear hinge knuckles
  makeStrutBetween(
    'crate_rear_hinge_rod',
    [-L.baseW * 0.34, L.lidHingeY, L.lidHingeZ - 0.006 * S],
    [L.baseW * 0.34, L.lidHingeY, L.lidHingeZ - 0.006 * S],
    0.014 * S,
    matRubber,
    { embed: 0.015 * S, parent: animGroup }
  );

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.floorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.floorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + L.padH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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