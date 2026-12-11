// Asset: iron_locked_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'iron_locked_chest',
  name: 'Iron Locked Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'lockable_vault', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'iron', 'locked', 'strongbox', 'padlock', 'vault', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow chest cavity for loot drops, ingots, or glowing relic pickups',
    top_stack: 'Top center of vaulted iron lid for stacking candles, keys, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'gunmetal_vault', 'rusted_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.68,
      max: 1.18,
      step: 0.05
    },
    hasPadlockAndChains: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Strongbox',
      values: { colorway: 'forged_iron', accentColor: '', chestWidth: 0.90, hasPadlockAndChains: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unlocked Coffer',
      values: { colorway: 'gunmetal_vault', accentColor: '', chestWidth: 0.68, hasPadlockAndChains: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vault Strongbox',
      values: { colorway: 'gunmetal_vault', accentColor: '', chestWidth: 1.18, hasPadlockAndChains: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sealed Chest',
      values: { colorway: 'forged_iron', accentColor: '#00E5FF', chestWidth: 0.95, hasPadlockAndChains: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Crypt Strongbox',
      values: { colorway: 'rusted_crypt', accentColor: '#FF9E2C', chestWidth: 1.05, hasPadlockAndChains: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'forged_iron_key',
    'heavy_iron_padlock',
    'dungeon_wall_sconce',
    'ironbound_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'gunmetal_vault', 'rusted_crypt'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.68, 1.18, 0.90);
  const hasPadlockAndChains = options.hasPadlockAndChains !== undefined ? Boolean(options.hasPadlockAndChains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasPadlockAndChains, openAmount, nightMode, scale: scaleVal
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
    forged_iron:    { iron: '#383F49', steel: '#7D8997', wood: '#573D2A', brass: '#D4A24C', velvet: '#7A2331', rune: '#00E5FF' },
    gunmetal_vault: { iron: '#2B313B', steel: '#9AA6B5', wood: '#463A32', brass: '#C8A858', velvet: '#274066', rune: '#3FB950' },
    rusted_crypt:   { iron: '#4B3933', steel: '#75665E', wood: '#4D3322', brass: '#C98A42', velvet: '#5E2436', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const footH = 0.044 * S;
  const wallT = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const lidH = 0.13 * S;
  const archH = 0.115 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandle = 0.054 * S;
  const rHinge = 0.022 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandle, rHinge,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matIron = makeMat('mat_chest_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.84,
    microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_chest_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', weathering: 'subtle'
  });
  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_chest_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_chest_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_steel) matByName.mat_chest_steel.color.set(p.steel);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_rune) {
      matByName.mat_chest_rune.color.set(gHex);
      setDayEmissive(matByName.mat_chest_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_rune, gHex, 1.40);
    }
  });

  // Hollow chest body
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matIron));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Bottom rim plinth & horizontal front/back steel armor belts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.036 * S, L.baseD + 0.022 * S, 0.008 * S, 1, L.smoothness));
  const plinth = markNamedPart(makeMesh('chest_plinth_rim', plinthGeo, matSteel));
  plinth.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, L.smoothness));
  for (const [bTag, sz] of [['front', 1], ['back', -1]]) {
    const belt = makeMesh(`chest_belt_${bTag}`, beltGeo, matSteel);
    belt.position.set(0, L.footH + L.baseH * 0.44, sz * (L.baseD * 0.5 + 0.007 * S));
    animGroup.add(belt);
  }
  beltGeo.dispose();

  // Four corner feet, L-bracket posts, and chunky rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.012 * S, 1, L.smoothness, 0.84));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.010 * S, 1, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${xTag}_${zTag}`, footGeo, matSteel);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${xTag}_${zTag}`, cornerPostGeo, matSteel);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [[1, 0.22], [2, 0.78]]) {
        const rivet = makeMesh(`chest_rivet_${xTag}_${zTag}_${rIdx}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(rivet);
      }
    }

    // Side recessed wood-backed armor panel + carry handle mount & ring
    const sidePanelGeo = makeRoundedBox(0.016 * S, L.baseH * 0.64, L.baseD * 0.66, 0.006 * S, 1, L.smoothness);
    const sidePanel = makeMesh(`chest_side_panel_${xTag}`, sidePanelGeo, matWood);
    sidePanel.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.072 * S, 0.008 * S, 1, L.smoothness));
    const mount = makeMesh(`chest_handle_mount_${xTag}`, mountGeo, matSteel);
    mount.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.footH + L.baseH * 0.58, 0);
    animGroup.add(mount);
    mountGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
    const handleRing = makeMesh(`chest_handle_ring_${xTag}`, ringGeo, matBrass);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(handleRing);
    ringGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  // Rear barrel hinges & mounting straps for back-3/4 detail
  const hingeCylGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.018 * S, 0.006 * S, 1, L.smoothness));
  for (const [hTag, hx] of [['l', L.baseW * 0.28], ['r', -L.baseW * 0.28]]) {
    const knuckle = makeMesh(`chest_hinge_knuckle_${hTag}`, hingeCylGeo, matSteel);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const strap = makeMesh(`chest_hinge_strap_${hTag}`, hingeStrapGeo, matSteel);
    strap.position.set(hx, L.lidHingeY - 0.075 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeCylGeo.dispose();
  hingeStrapGeo.dispose();

  // Front lock escutcheon plate, staple loop, and glowing seal rune
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082 * S, 0.068 * S], [0.082 * S, 0.068 * S], [0.068 * S, -0.072 * S], [0, -0.108 * S], [-0.068 * S, -0.072 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matSteel));
  lockPlate.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const stapleGeo = new THREE.TorusGeometry(0.022 * S, 0.008 * S, 8, 12);
  const staple = makeMesh('chest_lock_staple', stapleGeo, matBrass);
  staple.rotation.y = Math.PI / 2;
  staple.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(staple);
  stapleGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matRune, false));
  lockGem.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // Foundry serial & emblem plate decal on lower front
  const matFoundryDecal = makeCanvasDecal('mat_chest_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A858';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8D5A3';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT IV', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('chest_front_foundry_plate', baseMesh, matFoundryDecal, [0.22 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Interior velvet liner, stacked forged bullion ingots, and arcane relic
  const linerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const linerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const linerGeo = makeRoundedBox(linerW, 0.036 * S, linerD, 0.010 * S, 1, 2.2);
  const liner = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  liner.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(liner);
  linerGeo.dispose();

  const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.078 * S, 0.008 * S, 1, 2.6, 0.80));
  const ingotSpecs = [
    [1, -0.14 * S, L.cavityFloorY + 0.058 * S, -0.05 * S, 0.08],
    [2, 0.13 * S, L.cavityFloorY + 0.058 * S, -0.04 * S, -0.12],
    [3, -0.01 * S, L.cavityFloorY + 0.106 * S, -0.05 * S, 0.03]
  ];
  for (const [idx, ix, iy, iz, ry] of ingotSpecs) {
    const ingot = makeMesh(`chest_ingot_${idx}`, ingotGeo, matBrass);
    ingot.position.set(ix, iy, iz);
    ingot.rotation.y = ry;
    animGroup.add(ingot);
  }
  ingotGeo.dispose();

  const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const relic = markNamedPart(makeMesh('chest_interior_relic', relicGeo, matRune, false));
  relic.position.set(0.02 * S, L.cavityFloorY + 0.088 * S, 0.075 * S);
  relic.rotation.set(0.25, 0.55, 0.15);
  animGroup.add(relic);
  relicGeo.dispose();

  // Structural feature: Heavy Forged Padlock & Side Locking Chains
  if (hasPadlockAndChains) {
    const padBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0.042 * S], [0.048 * S, 0.042 * S], [0.052 * S, -0.036 * S], [0.028 * S, -0.062 * S], [-0.028 * S, -0.062 * S], [-0.052 * S, -0.036 * S]],
      0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const padBody = markNamedPart(makeMesh('chest_padlock_body', padBodyGeo, matIron));
    padBody.position.set(0, L.lidHingeY - 0.168 * S, L.baseD * 0.5 + 0.036 * S);
    animGroup.add(padBody);
    padBodyGeo.dispose();

    const padCollarGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.014 * S, 10);
    const padCollar = makeMesh('chest_padlock_collar', padCollarGeo, matBrass);
    padCollar.rotation.x = Math.PI / 2;
    padCollar.position.set(0, L.lidHingeY - 0.172 * S, L.baseD * 0.5 + 0.056 * S);
    animGroup.add(padCollar);
    padCollarGeo.dispose();

    const shacklePts = [
      [-0.026 * S, L.lidHingeY - 0.132 * S, L.baseD * 0.5 + 0.034 * S],
      [-0.026 * S, L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.034 * S],
      [0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.034 * S],
      [0.026 * S, L.lidHingeY - 0.092 * S, L.baseD * 0.5 + 0.034 * S],
      [0.026 * S, L.lidHingeY - 0.132 * S, L.baseD * 0.5 + 0.034 * S]
    ];
    const shackleGeo = makeTaperedTube(shacklePts, 0.011 * S, 12, 8);
    const shackle = makeMesh('chest_padlock_shackle', shackleGeo, matSteel);
    animGroup.add(shackle);
    shackleGeo.dispose();

    // Draped forged security chains from front corners to central lock plate
    for (const sx of [-1, 1]) {
      const cTag = sx > 0 ? 'l' : 'r';
      const chainPts = [
        [sx * (L.baseW * 0.5 - 0.020 * S), L.footH + L.baseH * 0.24, L.baseD * 0.5 + 0.012 * S],
        [sx * (L.baseW * 0.28), L.footH + L.baseH * 0.16, L.baseD * 0.5 + 0.024 * S],
        [sx * 0.062 * S, L.lidHingeY - 0.105 * S, L.baseD * 0.5 + 0.022 * S]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 1.35 });
      const chain = makeMesh(`chest_lock_chain_${cTag}`, chainGeo, matSteel);
      animGroup.add(chain);
      chainGeo.dispose();
    }
  }

  // Articulated Hollow Vaulted Lid (Zeroed Rest Pose via lid_open_offset)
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
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matIron));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Three hollow arched steel reinforcing bands + domed brass crown rivets
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const bandPositions = [
    [1, -L.baseW * 0.34],
    [2, 0],
    [3, L.baseW * 0.34]
  ];
  for (const [bIdx, bx] of bandPositions) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matSteel);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const topRivet = makeMesh(`chest_lid_rivet_top_${bIdx}`, rivetGeo, matBrass);
    topRivet.position.set(bx, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
    lidOffset.add(topRivet);

    for (const [fTag, fz] of [['f', L.baseD + 0.014 * S], ['b', -0.014 * S]]) {
      const sideRivet = makeMesh(`chest_lid_rivet_${fTag}_${bIdx}`, rivetGeo, matBrass);
      sideRivet.position.set(bx, L.lidH * 0.55, fz);
      lidOffset.add(sideRivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // Top crown forged spine bar (top-down silhouette detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.024 * S, 0.056 * S, 0.008 * S, 1, L.smoothness));
  const spine = markNamedPart(makeMesh('chest_lid_spine', spineGeo, matSteel));
  spine.position.set(0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5);
  lidOffset.add(spine);
  spineGeo.dispose();

  // Articulated front hasp strap mounted on lidOffset
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.108 * S, 0.022 * S, 0.008 * S, 1, L.smoothness));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.018 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.024 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chest_body',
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