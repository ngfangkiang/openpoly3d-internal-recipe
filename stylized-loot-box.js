// Asset: stylized_loot_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stylized_loot_box',
  name: 'Stylized Loot Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['loot', 'lootbox', 'crate', 'reward', 'gacha', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow loot box cavity for reward pickups or glowing relics',
    top_stack: 'Top crown of lid for stacking bonus props or markers',
    slot_1: 'Left interior reward bay slot',
    slot_2: 'Right interior reward bay slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mythic_gold',
      options: ['mythic_gold', 'cyber_cyan', 'crimson_epic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.14,
      step: 0.04
    },
    hasLootCore: {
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
      label: 'Mythic Gold Loot Box',
      values: { colorway: 'mythic_gold', accentColor: '', boxWidth: 0.86, hasLootCore: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'cyber_cyan', accentColor: '', boxWidth: 0.68, hasLootCore: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Supply Drop',
      values: { colorway: 'crimson_epic', accentColor: '', boxWidth: 1.12, hasLootCore: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Cyber Vault Box',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', boxWidth: 0.90, hasLootCore: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Drop Case',
      values: { colorway: 'crimson_epic', accentColor: '#FF9E2C', boxWidth: 1.04, hasLootCore: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'loot_keycard_token',
    'glowing_rarity_crystal',
    'supply_drop_beacon',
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
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mythic_gold', 'cyber_cyan', 'crimson_epic'], 'mythic_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.14, 0.86);
  const hasLootCore = options.hasLootCore !== undefined ? Boolean(options.hasLootCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLootCore, openAmount, nightMode, scale: scaleVal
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
    mythic_gold:  { shell: '#2F6FD6', trim: '#D4A24C', dark: '#3A414A', lining: '#5A2A3B', gold: '#F2B83B', core: '#FF9E2C' },
    cyber_cyan:   { shell: '#434C5E', trim: '#B8C4D0', dark: '#2E333B', lining: '#253342', gold: '#E6C25A', core: '#00E5FF' },
    crimson_epic: { shell: '#A83244', trim: '#E0B24C', dark: '#333842', lining: '#3D2234', gold: '#FFCA3A', core: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mythic_gold;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallThick = 0.056 * S;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.012 * S;
  const rHandle = 0.048 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth,
    lidH, archH, lidHingeY, lidHingeZ, rRivet, rHandle
  });

  const matShell = makeMat('mat_lootbox_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_lootbox_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lootbox_dark', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matLining = makeMat('mat_lootbox_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_lootbox_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_lootbox_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mythic_gold;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_lootbox_shell) matByName.mat_lootbox_shell.color.set(p.shell);
    if (matByName.mat_lootbox_trim) matByName.mat_lootbox_trim.color.set(p.trim);
    if (matByName.mat_lootbox_dark) matByName.mat_lootbox_dark.color.set(p.dark);
    if (matByName.mat_lootbox_lining) matByName.mat_lootbox_lining.color.set(p.lining);
    if (matByName.mat_lootbox_gold) matByName.mat_lootbox_gold.color.set(p.gold);
    if (matByName.mat_lootbox_core) {
      matByName.mat_lootbox_core.color.set(cHex);
      setDayEmissive(matByName.mat_lootbox_core, cHex, 0.24);
      setNightEmissive(matByName.mat_lootbox_core, cHex, 1.40);
    }
  });

  // 1. Hollow Recessed Base & Interior Velvet Cushion
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lootbox_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padW = L.baseW - L.wallThick * 2 - 0.016 * S;
  const padD = L.baseD - L.wallThick * 2 - 0.016 * S;
  const padH = 0.032 * S;
  const padGeo = makeRoundedBox(padW, padH, padD, 0.010 * S, 2, 2.3);
  const padMesh = markNamedPart(makeMesh('lootbox_velvet_pad', padGeo, matLining));
  padMesh.position.set(0, L.footH + (L.baseH - L.cavityDepth) + padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // 2. Corner Feet, Bumper Skirts, Corner Armor Guards, Rivets & Side Handles
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.010 * S, 0.115 * S, 0.014 * S, 2, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.baseH + 0.014 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.088 * S, 0.145 * S, 0.008 * S, 2, 2.4));
  const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
  const sidePipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.064 * S, 0.005 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lootbox_foot_${tag}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5 + 0.005 * S, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const guard = makeMesh(`lootbox_corner_${tag}`, cornerGeo, matTrim);
      guard.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(guard);

      for (const [rIdx, ry] of [[1, 0.22], [2, 0.80]]) {
        const rivet = makeMesh(`lootbox_rivet_${tag}_${rIdx}`, rivetGeo, matDark);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivet);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`lootbox_handle_mount_${sideTag}`, handleMountGeo, matDark);
    mount.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(mount);

    const handle = makeMesh(`lootbox_handle_${sideTag}`, handleRingGeo, matTrim);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handle);

    const pip = makeMesh(`lootbox_side_pip_${sideTag}`, sidePipGeo, matCore, false);
    pip.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.76, 0);
    animGroup.add(pip);
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();
  handleMountGeo.dispose(); handleRingGeo.dispose(); sidePipGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.042 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  for (const [sTag, sz] of [['f', 1], ['b', -1]]) {
    const skirt = makeMesh(`lootbox_skirt_${sTag}`, skirtGeo, matDark);
    skirt.position.set(0, L.footH + 0.026 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(skirt);
  }
  skirtGeo.dispose();

  // 3. Front Hero Lock Plate, Glowing Rarity Gem & Rear Hinge Knuckles
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.082 * S, 0.056 * S], [0.082 * S, 0.056 * S],
      [0.092 * S, -0.012 * S], [0.058 * S, -0.072 * S],
      [0, -0.096 * S], [-0.058 * S, -0.072 * S], [-0.092 * S, -0.012 * S]
    ],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('lootbox_lock_housing', lockHousingGeo, matTrim));
  lockHousing.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const lockGem = markNamedPart(makeMesh('lootbox_lock_gem', lockGemGeo, matCore, false));
  lockGem.position.set(0, L.lidHingeY - 0.044 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.064 * S, 0.036 * S, 0.012 * S, 2, 2.4));
  for (const [hTag, hx] of [['l', -L.baseW * 0.28], ['r', L.baseW * 0.28]]) {
    const hinge = makeMesh(`lootbox_hinge_${hTag}`, hingeGeo, matDark);
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 4. Front Emblem & Rear Stencil Decals
  const matFrontDecal = makeCanvasDecal('mat_lootbox_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1F2633';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 14, 48);
    ctx2d.lineTo(w * 0.5 + 40, 52);
    ctx2d.lineTo(w * 0.5 + 20, 70);
    ctx2d.lineTo(w * 0.5 + 26, 98);
    ctx2d.lineTo(w * 0.5, 84);
    ctx2d.lineTo(w * 0.5 - 26, 98);
    ctx2d.lineTo(w * 0.5 - 20, 70);
    ctx2d.lineTo(w * 0.5 - 40, 52);
    ctx2d.lineTo(w * 0.5 - 14, 48);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOOT', w * 0.5, 114, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });

  mountSurfaceDecal('lootbox_front_emblem', baseMesh, matFrontDecal, [0.22 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_lootbox_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 36, 0);
      ctx2d.lineTo(i * 36 + 18, 0);
      ctx2d.lineTo(i * 36 - 8, 24);
      ctx2d.lineTo(i * 36 - 26, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 30, w - 16, h - 38);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DROP-01', w * 0.5, 86, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('lootbox_rear_stencil', baseMesh, matRearDecal, [0.24 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Energy Core Pivot & Interior Loot Reward Assembly
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.footH + L.baseH * 0.62, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.9 }
  }));

  if (hasLootCore) {
    const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.028 * S, 0.16 * S, 0.009 * S, 2, 2.4));
    const pedestal = markNamedPart(makeMesh('lootbox_reward_pedestal', pedestalGeo, matTrim));
    pedestal.position.set(0, L.footH + (L.baseH - L.cavityDepth) + padH + 0.010 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0)));
    const mainCrystal = markNamedPart(makeMesh('lootbox_reward_crystal', mainCrystalGeo, matCore, false));
    mainCrystal.scale.set(0.86, 1.32, 0.86);
    mainCrystal.position.set(0, 0.018 * S, 0);
    corePivot.add(mainCrystal);
    mainCrystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [sTag, sx, sz, rz] of [['l', -0.095, 0.032, 0.34], ['r', 0.095, -0.026, -0.34]]) {
      const shard = makeMesh(`lootbox_reward_shard_${sTag}`, shardGeo, matCore, false);
      shard.scale.set(0.75, 1.25, 0.75);
      shard.position.set(sx * S, -0.012 * S, sz * S);
      shard.rotation.set(0.18, 0.45, rz);
      corePivot.add(shard);
    }
    shardGeo.dispose();

    const pileGeo = makeSmoothBlob(L.baseW * 0.15, {
      wSeg: 10, hSeg: 7, amp: 0.09, freq: 3.2, scaleX: 1.15, scaleY: 0.46, scaleZ: 0.85, seed: 19
    });
    for (const [pTag, px, pz] of [['l', -L.baseW * 0.23, 0.03 * S], ['r', L.baseW * 0.23, -0.02 * S]]) {
      const pile = makeMesh(`lootbox_token_pile_${pTag}`, pileGeo, matGold);
      pile.position.set(px, L.footH + L.baseH * 0.46, pz);
      animGroup.add(pile);
    }
    pileGeo.dispose();
  }

  // 6. Articulated Hollow Vaulted Lid (Zeroed Rest Pose + Offset Sink)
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
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('lootbox_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S,
    L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.29], [2, L.baseW * 0.29]]) {
    const band = makeMesh(`lootbox_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.40, 0.028 * S, 0.14 * S, 0.008 * S, 2, 2.4));
  const crestMesh = markNamedPart(makeMesh('lootbox_lid_crest', crestGeo, matDark));
  crestMesh.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(crestMesh);
  crestGeo.dispose();

  const glowBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.26, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const glowBar = makeMesh('lootbox_lid_glow_bar', glowBarGeo, matCore, false);
  glowBar.position.set(0, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
  lidOffset.add(glowBar);
  glowBarGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.094 * S, 0.026 * S, 0.009 * S, 2, 2.5));
  const haspMesh = markNamedPart(makeMesh('lootbox_lid_hasp', haspGeo, matTrim));
  haspMesh.position.set(0, -0.014 * S, L.baseD + 0.018 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.22, L.footH + L.baseH * 0.48, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.22, L.footH + L.baseH * 0.48, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_lootbox_body',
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