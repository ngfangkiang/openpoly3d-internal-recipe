// Asset: hidden_wall_safe | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted recessed vault safe with articulated steel door, combination dial, valuables, and swinging concealing painting.

export const meta = {
  id: 'hidden_wall_safe',
  name: 'Hidden Wall Safe',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'secret_trigger', 'loot_source', 'customizable_colorway'],
  sceneTags: ['secret', 'safe', 'vault', 'wall', 'painting', 'heist', 'mystery', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Lower vault cavity for secret dossiers, bullion, or key items',
    slot_1: 'Upper vault shelf slot for small valuables or quest relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mansion_mahogany',
      options: ['mansion_mahogany', 'industrial_steel', 'gilded_heist']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    safeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.86,
      step: 0.05
    },
    hasSecretPainting: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasValuables: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Mansion Secret Safe',
      values: { colorway: 'mansion_mahogany', accentColor: '', safeWidth: 0.68, hasSecretPainting: true, hasValuables: true, openAmount: 0.55, nightMode: false }
    },
    compact_min: {
      label: 'Compact Locked Vault',
      values: { colorway: 'industrial_steel', accentColor: '', safeWidth: 0.56, hasSecretPainting: false, hasValuables: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Heist Vault',
      values: { colorway: 'gilded_heist', accentColor: '', safeWidth: 0.86, hasSecretPainting: true, hasValuables: true, openAmount: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Cipher Vault',
      values: { colorway: 'mansion_mahogany', accentColor: '#00E5FF', safeWidth: 0.72, hasSecretPainting: true, hasValuables: true, openAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Exposed Industrial Safe',
      values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', safeWidth: 0.76, hasSecretPainting: false, hasValuables: true, openAmount: 0.80, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_skeleton_key',
    'wall_sconce_trigger',
    'antique_secret_bookshelf',
    'cipher_code_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, sat, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mansion_mahogany', 'industrial_steel', 'gilded_heist'], 'mansion_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const safeWidth = clamp(options.safeWidth, 0.56, 0.86, 0.68);
  const hasSecretPainting = options.hasSecretPainting !== undefined ? Boolean(options.hasSecretPainting) : true;
  const hasValuables = options.hasValuables !== undefined ? Boolean(options.hasValuables) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, safeWidth, hasSecretPainting, hasValuables, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mansion_mahogany: { steel: '#3A434E', door: '#4A5563', frame: '#7A4628', molding: '#5A3420', brass: '#D4A24C', chrome: '#C2CDD8', velvet: '#7E2434', gold: '#F2B83B', gem: '#FF9E2C' },
    industrial_steel: { steel: '#353C45', door: '#4E5866', frame: '#48525E', molding: '#3A424D', brass: '#B89552', chrome: '#CED8E2', velvet: '#2C3D4F', gold: '#E8B844', gem: '#00E5FF' },
    gilded_heist:     { steel: '#2E3440', door: '#3E4656', frame: '#C89B3C', molding: '#4E3629', brass: '#E8BC52', chrome: '#D4DEE8', velvet: '#6B1F3A', gold: '#FFCA3A', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mansion_mahogany;
  const glowHex = resolveHex(accentColor, pal.gem);

  const S = safeWidth / 0.68;
  const safeW = safeWidth;
  const safeH = safeWidth * 1.10;
  const safeD = 0.26 * S;
  const wallThick = 0.048 * S;
  const recessDepth = safeD * 0.76;
  const backPlateD = 0.024 * S;
  const backPlateW = safeW + 0.14 * S;
  const backPlateH = safeH + 0.14 * S;
  const safeCenterY = backPlateH * 0.5;
  const housingFrontZ = backPlateD + safeD - 0.008 * S;
  const innerW = safeW - wallThick * 2;
  const innerH = safeH - wallThick * 2;
  const doorW = safeW - 0.036 * S;
  const doorH = safeH - 0.036 * S;
  const doorThick = 0.044 * S;
  const doorHingeZ = housingFrontZ + 0.006 * S;
  const nicheFrontZ = doorHingeZ + doorThick + 0.056 * S;
  const frameW = backPlateW + 0.02 * S;
  const frameH = backPlateH + 0.02 * S;
  const frameD = 0.054 * S;
  const shelfY = safeCenterY + 0.012 * S;
  const velvetTopY = safeCenterY - innerH * 0.5 + 0.016 * S;
  const shelfTopY = shelfY + 0.012 * S;
  const paintOpenRatio = hasSecretPainting ? sat(openAmount / 0.45) : 0;
  const doorOpenRatio = hasSecretPainting ? sat((openAmount - 0.40) / 0.60) : openAmount;

  const L = strictLayout({
    S, safeW, safeH, safeD, wallThick, recessDepth,
    backPlateD, backPlateW, backPlateH, safeCenterY, housingFrontZ,
    innerW, innerH, doorW, doorH, doorThick, doorHingeZ,
    nicheFrontZ, frameW, frameH, frameD, shelfY, velvetTopY, shelfTopY,
    paintOpenRatio, doorOpenRatio,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matSteel = makeMat('mat_safe_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matDoor = makeMat('mat_safe_door', 'primary_surface', {
    color: pal.door, roughness: 0.38, metalness: 0.55, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_painting_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.68, metalness: 0.04
  });
  const matMolding = makeMat('mat_wall_molding', 'secondary_trim', {
    color: pal.molding, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_safe_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_safe_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_vault_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_bullion_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_dossier_paper', 'secondary_trim', {
    color: '#E6D8BE', roughness: 0.86, metalness: 0.0
  });
  const matCash = makeMat('mat_cash_green', 'cloth_accent', {
    color: '#4F8A5B', roughness: 0.84, metalness: 0.0
  });
  const matEmissive = makeMat('mat_vault_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mansion_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_safe_steel) matByName.mat_safe_steel.color.set(p.steel);
    if (matByName.mat_safe_door) matByName.mat_safe_door.color.set(p.door);
    if (matByName.mat_painting_frame) matByName.mat_painting_frame.color.set(p.frame);
    if (matByName.mat_wall_molding) matByName.mat_wall_molding.color.set(p.molding);
    if (matByName.mat_safe_brass) matByName.mat_safe_brass.color.set(p.brass);
    if (matByName.mat_safe_chrome) matByName.mat_safe_chrome.color.set(p.chrome);
    if (matByName.mat_vault_velvet) matByName.mat_vault_velvet.color.set(p.velvet);
    if (matByName.mat_bullion_gold) matByName.mat_bullion_gold.color.set(p.gold);
    if (matByName.mat_vault_glow) {
      matByName.mat_vault_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vault_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vault_glow, gHex, 1.45);
    }
  });

  // 1. Wall Mount Backplate & Rear Service Hardware (back_34 polish)
  const backPlateGeo = makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.010 * L.S, 2, L.smooth);
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matMolding));
  backPlate.position.set(0, L.safeCenterY, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rearBoltGeo = new THREE.CylinderGeometry(0.016 * L.S, 0.016 * L.S, 0.012 * L.S, 8);
  rearBoltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`rear_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBoltGeo, matBrass);
      bolt.position.set(sx * (L.backPlateW * 0.5 - 0.045 * L.S), L.safeCenterY + sy * (L.backPlateH * 0.5 - 0.045 * L.S), 0.004 * L.S);
      animGroup.add(bolt);
    }
  }
  rearBoltGeo.dispose();

  // 2. Recessed Wall Niche Trim (bridges wall backplate to concealing painting plane)
  const nicheD = hasSecretPainting ? (L.nicheFrontZ - L.backPlateD + 0.006 * L.S) : (L.safeD * 0.65);
  const nicheThick = 0.046 * L.S;
  const nicheZ = L.backPlateD - 0.006 * L.S + nicheD * 0.5;
  const hTrimGeo = makeRoundedBox(L.backPlateW - 0.012 * L.S, nicheThick, nicheD, 0.008 * L.S, 2, L.smooth);
  const vTrimGeo = makeRoundedBox(nicheThick, L.backPlateH - nicheThick * 2 - 0.008 * L.S, nicheD, 0.008 * L.S, 2, L.smooth);
  for (const [tag, ty] of [['top', L.safeCenterY + L.backPlateH * 0.5 - nicheThick * 0.5], ['bot', L.safeCenterY - L.backPlateH * 0.5 + nicheThick * 0.5]]) {
    const bar = makeMesh(`wall_niche_${tag}`, hTrimGeo, matMolding);
    bar.position.set(0, ty, nicheZ);
    animGroup.add(bar);
  }
  for (const [tag, tx] of [['l', -L.backPlateW * 0.5 + nicheThick * 0.5], ['r', L.backPlateW * 0.5 - nicheThick * 0.5]]) {
    const bar = makeMesh(`wall_niche_${tag}`, vTrimGeo, matMolding);
    bar.position.set(tx, L.safeCenterY, nicheZ);
    animGroup.add(bar);
  }
  hTrimGeo.dispose(); vTrimGeo.dispose();

  // 3. Recessed Steel Safe Housing (true hollow cavity)
  const housingGeo = makeRecessedPanel(L.safeW, L.safeH, L.safeD, L.wallThick, L.recessDepth, 0.014 * L.S, { upAxis: '+z' });
  const housing = markNamedPart(makeMesh('safe_housing', housingGeo, matSteel));
  housing.position.set(0, L.safeCenterY, L.backPlateD + L.safeD * 0.5 - 0.008 * L.S);
  animGroup.add(housing);
  housingGeo.dispose();

  // Corner reinforcement plates + chunky rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, 0.056 * L.S, 0.018 * L.S, 0.008 * L.S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * L.S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cPlate = makeMesh(`safe_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matBrass);
      cPlate.position.set(sx * (L.safeW * 0.5 - 0.026 * L.S), L.safeCenterY + sy * (L.safeH * 0.5 - 0.026 * L.S), L.housingFrontZ + 0.003 * L.S);
      animGroup.add(cPlate);
      const riv = makeMesh(`safe_rivet_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matChrome);
      riv.position.set(sx * (L.safeW * 0.5 - 0.026 * L.S), L.safeCenterY + sy * (L.safeH * 0.5 - 0.026 * L.S), L.housingFrontZ + 0.013 * L.S);
      animGroup.add(riv);
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  // 4. Interior Velvet Lining, Mid Shelf & Night Vault Lamp
  const cavityCenterZ = L.housingFrontZ - L.recessDepth * 0.5;
  const velvetGeo = makeRoundedBox(L.innerW - 0.016 * L.S, 0.016 * L.S, L.recessDepth - 0.018 * L.S, 0.005 * L.S, 1, 2.5);
  const velvetPad = makeMesh('safe_velvet_pad', velvetGeo, matVelvet);
  velvetPad.position.set(0, L.velvetTopY - 0.008 * L.S, cavityCenterZ);
  animGroup.add(velvetPad);
  velvetGeo.dispose();

  const shelfGeo = makeRoundedBox(L.innerW - 0.014 * L.S, 0.020 * L.S, L.recessDepth - 0.026 * L.S, 0.006 * L.S, 1, 2.6);
  const shelfMesh = markNamedPart(makeMesh('safe_mid_shelf', shelfGeo, matDoor));
  shelfMesh.position.set(0, L.shelfY, cavityCenterZ - 0.004 * L.S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const lampGeo = makeRoundedBox(L.innerW * 0.45, 0.012 * L.S, 0.022 * L.S, 0.004 * L.S, 1, 2.4);
  const vaultLamp = makeMesh('vault_interior_light', lampGeo, matEmissive, false);
  vaultLamp.position.set(0, L.safeCenterY + L.innerH * 0.5 - 0.010 * L.S, L.housingFrontZ - 0.045 * L.S);
  animGroup.add(vaultLamp);
  lampGeo.dispose();

  // 5. Interior Valuables (Gold Bullion, Cash Stack, Secret Dossier & Cipher Gem)
  if (hasValuables) {
    const barW = 0.068 * L.S;
    const barH = 0.036 * L.S;
    const barD = 0.135 * L.S;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barD, 0.007 * L.S, 1, 2.8, 0.78));
    const barPositions = [
      [-0.105 * L.S, L.velvetTopY + barH * 0.5, cavityCenterZ + 0.006 * L.S, 0.04],
      [-0.024 * L.S, L.velvetTopY + barH * 0.5, cavityCenterZ + 0.002 * L.S, -0.03],
      [-0.064 * L.S, L.velvetTopY + barH * 1.48, cavityCenterZ + 0.004 * L.S, 0.02]
    ];
    for (const [idx, [bx, by, bz, ry]] of barPositions.entries()) {
      const bar = makeMesh(`gold_bar_${idx + 1}`, barGeo, matGold);
      bar.position.set(bx, by, bz);
      bar.rotation.y = ry;
      animGroup.add(bar);
    }
    barGeo.dispose();

    const cashGeo = makeRoundedBox(0.115 * L.S, 0.048 * L.S, 0.068 * L.S, 0.006 * L.S, 1, 2.6);
    const cashStack = makeMesh('cash_bundle', cashGeo, matCash);
    cashStack.position.set(0.11 * L.S, L.velvetTopY + 0.024 * L.S, cavityCenterZ + 0.010 * L.S);
    cashStack.rotation.y = -0.14;
    animGroup.add(cashStack);
    cashGeo.dispose();

    const bandGeo = makeRoundedBox(0.032 * L.S, 0.052 * L.S, 0.072 * L.S, 0.004 * L.S, 1, 2.6);
    const cashBand = makeMesh('cash_band', bandGeo, matPaper);
    cashBand.position.set(0.11 * L.S, L.velvetTopY + 0.024 * L.S, cavityCenterZ + 0.010 * L.S);
    cashBand.rotation.y = -0.14;
    animGroup.add(cashBand);
    bandGeo.dispose();

    const dossierGeo = makeRoundedBox(0.18 * L.S, 0.024 * L.S, 0.13 * L.S, 0.005 * L.S, 1, 2.6);
    const dossier = markNamedPart(makeMesh('secret_dossier', dossierGeo, matPaper));
    dossier.position.set(-0.065 * L.S, L.shelfTopY + 0.012 * L.S, cavityCenterZ + 0.006 * L.S);
    dossier.rotation.y = 0.09;
    animGroup.add(dossier);
    dossierGeo.dispose();

    const matDossierDecal = makeCanvasDecal('mat_dossier_stamp', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6D8BE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B8293A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(18, 22, w - 36, h - 44);
      ctx2d.fillStyle = '#B8293A';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TOP SECRET', w * 0.5, h * 0.5, w - 52);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.0, transparent: false });
    mountSurfaceDecal('dossier_stamp_decal', dossier, matDossierDecal, [0.13 * L.S, 0.065 * L.S], {
      face: '+y', surfaceOffset: 0.0035 * L.S, parent: animGroup
    });

    const pedGeo = makeLatheProfile([
      [0, 0], [0.042 * L.S, 0], [0.038 * L.S, 0.014 * L.S], [0.028 * L.S, 0.022 * L.S], [0, 0.022 * L.S]
    ], 14);
    const relicPed = makeMesh('relic_pedestal', pedGeo, matBrass);
    relicPed.position.set(0.115 * L.S, L.shelfTopY, cavityCenterZ + 0.008 * L.S);
    animGroup.add(relicPed);
    pedGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * L.S, 0)));
    const relicGem = markNamedPart(makeMesh('vault_relic_gem', gemGeo, matEmissive, false));
    relicGem.position.set(0.115 * L.S, L.shelfTopY + 0.052 * L.S, cavityCenterZ + 0.008 * L.S);
    relicGem.rotation.set(0.25, 0.65, 0.15);
    animGroup.add(relicGem);
    gemGeo.dispose();
  }

  // 6. Articulated Heavy Safe Door (hinged on left -X, swings outward by -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.safeCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: L.doorOpenRatio
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -L.doorOpenRatio * 1.75, 0] });

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * L.S, 0.015 * L.S, 0.082 * L.S, 10);
  for (const [hTag, hy] of [['top', L.safeCenterY + L.doorH * 0.30], ['bot', L.safeCenterY - L.doorH * 0.30]]) {
    const barrel = makeMesh(`door_hinge_${hTag}`, hingeBarrelGeo, matBrass);
    barrel.position.set(-L.doorW * 0.5 - 0.008 * L.S, hy, L.doorHingeZ);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.014 * L.S, 2, L.smooth));
  const doorSlab = markNamedPart(makeMesh('safe_door_slab', doorSlabGeo, matDoor));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const innerPlugGeo = makeRoundedBox(L.innerW - 0.024 * L.S, L.innerH - 0.024 * L.S, 0.022 * L.S, 0.008 * L.S, 1, 2.6);
  const innerPlug = makeMesh('safe_door_inner_plug', innerPlugGeo, matSteel);
  innerPlug.position.set(L.doorW * 0.5, 0, -0.006 * L.S);
  doorOffset.add(innerPlug);
  innerPlugGeo.dispose();

  const rBolt = 0.013 * L.S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.044 * L.S, 10);
  boltGeo.rotateZ(-Math.PI / 2);
  for (const [bIdx, by] of [-L.innerH * 0.30, 0, L.innerH * 0.30].entries()) {
    const lBolt = makeMesh(`lock_bolt_${bIdx + 1}`, boltGeo, matChrome);
    lBolt.position.set(L.doorW * 0.5 + (L.innerW - 0.024 * L.S) * 0.5 + 0.012 * L.S, by, -0.006 * L.S);
    doorOffset.add(lBolt);
  }
  boltGeo.dispose();

  // Combination Dial (rotary Z pivot + circular 256px dial decal)
  const dialPivot = markNamedPart(mountPivotAtLocal('combo_dial_pivot', doorOffset, [L.doorW * 0.5, L.doorH * 0.10, L.doorThick], {
    role: 'combination_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const rDialBezel = 0.095 * L.S;
  const bezelGeo = makeLatheProfile([
    [0, 0], [rDialBezel, 0], [rDialBezel * 0.96, 0.014 * L.S], [rDialBezel * 0.78, 0.018 * L.S], [0, 0.018 * L.S]
  ], 20);
  bezelGeo.rotateX(Math.PI / 2);
  const dialBezel = makeMesh('dial_bezel', bezelGeo, matBrass);
  dialPivot.add(dialBezel);
  bezelGeo.dispose();

  const rDialDrum = 0.072 * L.S;
  const drumGeo = makeLatheProfile([
    [0, 0.014 * L.S], [rDialDrum, 0.014 * L.S], [rDialDrum * 0.94, 0.036 * L.S], [rDialDrum * 0.76, 0.040 * L.S], [0, 0.040 * L.S]
  ], 20);
  drumGeo.rotateX(Math.PI / 2);
  const dialDrum = markNamedPart(makeMesh('combo_dial_drum', drumGeo, matChrome));
  dialPivot.add(dialDrum);
  drumGeo.dispose();

  const matDialFace = makeCanvasDecal('mat_combo_dial_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rIn = i % 3 === 0 ? w * 0.34 : w * 0.39;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * (w * 0.45), cy + Math.sin(a) * (w * 0.45));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('combo_dial_decal', dialDrum, matDialFace, [rDialDrum * 1.48, rDialDrum * 1.48], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0035 * L.S, parent: dialPivot
  });

  // 3-Spoke Vault Handle below dial
  const handleY = -L.doorH * 0.22;
  const rHub = 0.032 * L.S;
  const hubGeo = new THREE.CylinderGeometry(rHub, rHub * 1.08, 0.034 * L.S, 12);
  hubGeo.rotateX(Math.PI / 2);
  const handleHub = markNamedPart(makeMesh('vault_handle_hub', hubGeo, matBrass));
  handleHub.position.set(L.doorW * 0.5, handleY, L.doorThick + 0.014 * L.S);
  doorOffset.add(handleHub);
  hubGeo.dispose();

  const spokeLen = 0.095 * L.S;
  const spokeGeo = new THREE.CylinderGeometry(0.010 * L.S, 0.012 * L.S, spokeLen, 8);
  const knobGeo = new THREE.SphereGeometry(0.018 * L.S, 10, 8);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const sx = Math.cos(ang);
    const sy = Math.sin(ang);
    const spoke = makeMesh(`vault_handle_spoke_${i + 1}`, spokeGeo, matChrome);
    spoke.position.set(L.doorW * 0.5 + sx * spokeLen * 0.5, handleY + sy * spokeLen * 0.5, L.doorThick + 0.024 * L.S);
    spoke.rotation.z = ang - Math.PI / 2;
    doorOffset.add(spoke);
    const knob = makeMesh(`vault_handle_knob_${i + 1}`, knobGeo, matBrass);
    knob.position.set(L.doorW * 0.5 + sx * spokeLen, handleY + sy * spokeLen, L.doorThick + 0.024 * L.S);
    doorOffset.add(knob);
  }
  spokeGeo.dispose(); knobGeo.dispose();

  // Biometric Status LED on upper-right of door
  const ledBezelGeo = makeRoundedBox(0.056 * L.S, 0.034 * L.S, 0.014 * L.S, 0.006 * L.S, 1, 2.6);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(L.doorW * 0.78, L.doorH * 0.34, L.doorThick + 0.004 * L.S);
  doorOffset.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.036 * L.S, 0.016 * L.S, 0.010 * L.S, 0.004 * L.S, 1, 2.5);
  const ledLens = makeMesh('status_led_lens', ledLensGeo, matEmissive, false);
  ledLens.position.set(L.doorW * 0.78, L.doorH * 0.34, L.doorThick + 0.010 * L.S);
  doorOffset.add(ledLens);
  ledLensGeo.dispose();

  // 7. Concealing Ornate Painting (hinged on right +X, swings outward by +Y)
  if (hasSecretPainting) {
    const paintingPivot = markNamedPart(mountPivotAtLocal('painting_pivot', animGroup, [L.frameW * 0.5, L.safeCenterY, L.nicheFrontZ], {
      role: 'conceal_frame_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 120] },
      defaultOpenRatio: L.paintOpenRatio
    }));
    const paintingOffset = makeOffsetGroup(paintingPivot, 'painting_open_offset', { rot: [0, L.paintOpenRatio * 1.82, 0] });

    const pHingeGeo = new THREE.CylinderGeometry(0.012 * L.S, 0.012 * L.S, 0.068 * L.S, 8);
    for (const [hTag, hy] of [['top', L.safeCenterY + L.frameH * 0.28], ['bot', L.safeCenterY - L.frameH * 0.28]]) {
      const pHinge = makeMesh(`painting_hinge_${hTag}`, pHingeGeo, matBrass);
      pHinge.position.set(L.frameW * 0.5 + 0.004 * L.S, hy, L.nicheFrontZ);
      animGroup.add(pHinge);
    }
    pHingeGeo.dispose();

    const frameBorder = 0.068 * L.S;
    const frameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, frameBorder, 0.022 * L.S, 0.012 * L.S, { upAxis: '+z' });
    const frameMesh = markNamedPart(makeMesh('painting_frame', frameGeo, matFrame));
    frameMesh.position.set(-L.frameW * 0.5, 0, L.frameD * 0.5);
    paintingOffset.add(frameMesh);
    frameGeo.dispose();

    const ornGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * L.S, 0.052 * L.S, 0.016 * L.S, 0.008 * L.S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const orn = makeMesh(`frame_ornament_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, ornGeo, matBrass);
        orn.position.set(-L.frameW * 0.5 + sx * (L.frameW * 0.5 - 0.034 * L.S), sy * (L.frameH * 0.5 - 0.034 * L.S), L.frameD + 0.003 * L.S);
        paintingOffset.add(orn);
      }
    }
    ornGeo.dispose();

    const canvasW = L.frameW - frameBorder * 2 - 0.010 * L.S;
    const canvasH = L.frameH - frameBorder * 2 - 0.010 * L.S;
    const canvasBoardGeo = makeRoundedBox(canvasW, canvasH, 0.014 * L.S, 0.003 * L.S, 1, 2.4);
    const canvasBoard = markNamedPart(makeMesh('painting_canvas_board', canvasBoardGeo, matPaper));
    canvasBoard.position.set(-L.frameW * 0.5, 0, L.frameD - 0.022 * L.S + 0.007 * L.S);
    paintingOffset.add(canvasBoard);
    canvasBoardGeo.dispose();

    const matArtwork = makeCanvasDecal('mat_painting_artwork', (ctx2d, w, h) => {
      const grad = ctx2d.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1D2B4A');
      grad.addColorStop(0.55, '#3E5C76');
      grad.addColorStop(1, '#D49A6A');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#FFF3C4';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.70, h * 0.26, w * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#253549';
      ctx2d.beginPath();
      ctx2d.moveTo(0, h * 0.72);
      ctx2d.lineTo(w * 0.28, h * 0.42);
      ctx2d.lineTo(w * 0.56, h * 0.65);
      ctx2d.lineTo(w * 0.82, h * 0.38);
      ctx2d.lineTo(w, h * 0.62);
      ctx2d.lineTo(w, h);
      ctx2d.lineTo(0, h);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#182433';
      ctx2d.fillRect(0, h * 0.76, w, h * 0.24);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.0, transparent: false });
    mountSurfaceDecal('painting_artwork_decal', canvasBoard, matArtwork, [canvasW * 0.96, canvasH * 0.96], {
      face: '+z', surfaceOffset: 0.0035 * L.S, parent: paintingOffset
    });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * L.S, 0.032 * L.S, 0.012 * L.S, 0.004 * L.S, 1, 2.6));
    const plaque = makeMesh('painting_plaque', plaqueGeo, matBrass);
    plaque.position.set(-L.frameW * 0.5, -L.frameH * 0.5 + 0.034 * L.S, L.frameD + 0.003 * L.S);
    paintingOffset.add(plaque);
    plaqueGeo.dispose();

    const claspGeo = makeRoundedBox(0.065 * L.S, 0.022 * L.S, 0.010 * L.S, 0.003 * L.S, 1, 2.5);
    for (const [cIdx, cy] of [-L.frameH * 0.22, L.frameH * 0.22].entries()) {
      const clasp = makeMesh(`painting_rear_clasp_${cIdx + 1}`, claspGeo, matBrass);
      clasp.position.set(-L.frameW * 0.5, cy, -0.004 * L.S);
      paintingOffset.add(clasp);
    }
    claspGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.velvetTopY + 0.03 * L.S, cavityCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfTopY + 0.02 * L.S, cavityCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_wall_safe_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}