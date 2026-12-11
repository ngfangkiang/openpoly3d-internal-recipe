// Asset: wooden_coin_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_coin_chest',
  name: 'Wooden Coin Chest',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'chest', 'wood', 'coin', 'loot', 'fantasy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chest cavity for overflowing coin cascades and treasure loot drops',
    top_stack: 'Top center of closed vaulted lid for secondary stacking'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'worn_oak',
      options: ['worn_oak', 'cozy_pine', 'weathered_driftwood']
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
      min: 0.70,
      max: 1.20,
      step: 0.05
    },
    hasTreasureHoard: {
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
      label: 'Worn Oak Coin Chest',
      values: { colorway: 'worn_oak', accentColor: '', chestWidth: 0.90, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Coin Strongbox',
      values: { colorway: 'cozy_pine', accentColor: '', chestWidth: 0.70, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hoard Coffer',
      values: { colorway: 'weathered_driftwood', accentColor: '', chestWidth: 1.20, hasTreasureHoard: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Luminous Vault',
      values: { colorway: 'worn_oak', accentColor: '#00E5FF', chestWidth: 0.95, hasTreasureHoard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Weathered Reliquary',
      values: { colorway: 'weathered_driftwood', accentColor: '#FF9E2C', chestWidth: 1.10, hasTreasureHoard: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gold_coin_pouch',
    'dungeon_iron_key',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['worn_oak', 'cozy_pine', 'weathered_driftwood'], 'worn_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.70, 1.20, 0.90);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    worn_oak:           { wood: '#8B5A32', trim: '#D4A24C', iron: '#3E4652', gold: '#F2B83B', gem: '#FF3B6B' },
    cozy_pine:          { wood: '#A67C52', trim: '#C59B27', iron: '#4A505A', gold: '#E8B923', gem: '#FF9E2C' },
    weathered_driftwood:{ wood: '#5A544F', trim: '#9EABB8', iron: '#2E333C', gold: '#E5C158', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.worn_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.56 * S;
  const footH = 0.036 * S;
  const lidH = 0.14 * S;
  const archH = 0.12 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const L = strictLayout({ S, baseW, baseH, baseD, footH, lidH, archH, lidHingeY, lidHingeZ });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', { color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.worn_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.055 * S, L.baseH * 0.72, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 1, 3.2));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.baseH + 0.012 * S, 0.052 * S, 0.010 * S, 1, 3.2));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chest_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      const rivet = makeMesh(`chest_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }

    const handleRing = makeMesh(`chest_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 14), matIron);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(handleRing);
  }
  footGeo.dispose(); cornerPostGeo.dispose(); rivetGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.07 * S, 0.055 * S], [0.07 * S, 0.055 * S], [0.055 * S, -0.065 * S], [0, -0.095 * S], [-0.055 * S, -0.065 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.045 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGem = makeMesh('chest_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false);
  lockGem.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockGem);

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.085 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(L.baseW * 0.28, {
      wSeg: 12, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.78, seed: 7
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.footH + L.baseH * 0.62, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    for (const [gi, gx, gy, gz] of [[1, -0.14, 0.05, 0.05], [2, 0.12, 0.06, -0.04], [3, 0.01, 0.08, 0.02]]) {
      const g = makeMesh(`chest_hoard_gem_${gi}`, gemGeo, matGem, false);
      g.position.set(gx * S, L.footH + L.baseH * 0.72 + gy * S, gz * S);
      g.rotation.set(0.3 * gi, 0.7 * gi, 0.2 * gi);
      animGroup.add(g);
    }
    gemGeo.dispose();
  }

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
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.068 * S, 0.072 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.014 * S, { hollow: true, wallThickness: 0.026 * S }));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`chest_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 3.0));
  const hasp = makeMesh('chest_lid_hasp', haspGeo, matTrim);
  hasp.position.set(0, -0.012 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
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