// Asset: treasure_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'treasure_chest',
  name: 'Royal Vault Treasure Chest',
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
  sceneTags: ['dungeon', 'chest', 'treasure', 'prop', 'fantasy', 'loot', 'vault'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cavity anchor for hero relics or glowing loot drops',
    slot_1: 'Left interior cavity slot for secondary treasure pickups',
    slot_2: 'Right interior cavity slot for secondary treasure pickups',
    top_stack: 'Top crown of the vaulted lid for stacking candles, maps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_crypt', 'gilded_pirate', 'obsidian_arcane']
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
      min: 0.72,
      max: 1.22,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Vault',
      values: { colorway: 'royal_oak', accentColor: '', chestWidth: 0.94, hasTreasureHoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Crypt Strongbox',
      values: { colorway: 'ironbound_crypt', accentColor: '', chestWidth: 0.72, hasTreasureHoard: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Pirate Coffer',
      values: { colorway: 'gilded_pirate', accentColor: '', chestWidth: 1.22, hasTreasureHoard: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Obsidian Arcane Vault',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', chestWidth: 0.98, hasTreasureHoard: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Reliquary',
      values: { colorway: 'gilded_pirate', accentColor: '#FF9E2C', chestWidth: 1.12, hasTreasureHoard: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_key',
    'gold_coin_pouch',
    'wall_mounted_torch',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_crypt', 'gilded_pirate', 'obsidian_arcane'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.22, 0.94);
  const hasTreasureHoard = options.hasTreasureHoard !== undefined ? Boolean(options.hasTreasureHoard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasTreasureHoard, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_oak:       { wood: '#8E5B32', velvet: '#8C2332', leather: '#5A361E', trim: '#D4A24C', iron: '#3A414A', gold: '#F4BE3C', gem: '#FF3B6B' },
    ironbound_crypt: { wood: '#5A4638', velvet: '#3A2A4D', leather: '#3B2F2A', trim: '#92A0B0', iron: '#2B313B', gold: '#DFB04A', gem: '#00E5FF' },
    gilded_pirate:   { wood: '#6E3E22', velvet: '#9E2A2B', leather: '#4D2C19', trim: '#E8BC4E', iron: '#3E332B', gold: '#FFD042', gem: '#38C172' },
    obsidian_arcane: { wood: '#3A3E4A', velvet: '#2E1F4F', leather: '#282B36', trim: '#C8A45D', iron: '#232730', gold: '#F2C14E', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.56 * S;
  const wallT = 0.052 * S;
  const recessD = baseH * 0.72;
  const footH = 0.042 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const bandX = baseW * 0.30;
  const rRivet = 0.013 * S;
  const rHandle = 0.054 * S;
  const rHingePin = 0.016 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallT, recessD, footH, lidH, archH,
    lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD, bandX,
    rRivet, rHandle, rHingePin
  });

  const matWood = makeMat('mat_chest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_chest_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_chest_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matTrim = makeMat('mat_chest_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGold = makeMat('mat_chest_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGem = makeMat('mat_chest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chest_wood) matByName.mat_chest_wood.color.set(p.wood);
    if (matByName.mat_chest_velvet) matByName.mat_chest_velvet.color.set(p.velvet);
    if (matByName.mat_chest_leather) matByName.mat_chest_leather.color.set(p.leather);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_iron) matByName.mat_chest_iron.color.set(p.iron);
    if (matByName.mat_chest_gold) matByName.mat_chest_gold.color.set(p.gold);
    if (matByName.mat_chest_gem) {
      matByName.mat_chest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chest_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_chest_gem, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chest_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.018 * S, L.innerD - 0.014 * S, 0.006 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('chest_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + 0.010 * S, 0);
  linerMesh.userData.aoOccluder = false;
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 1, 2.6, 0.88));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`chest_foot_${sTag}_${zTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);

      const post = makeMesh(`chest_corner_${sTag}_${zTag}`, cornerPostGeo, matTrim);
      post.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(post);

      for (const [rIdx, ry] of [0.22, 0.80].entries()) {
        const rivet = makeMesh(`chest_rivet_${sTag}_${zTag}_${rIdx + 1}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.092 * S, 0.125 * S, 0.008 * S, 1, 2.4));
    const handlePlate = makeMesh(`chest_handle_plate_${sTag}`, handlePlateGeo, matTrim);
    handlePlate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(handlePlate);
    handlePlateGeo.dispose();

    const handleRingGeo = new THREE.TorusGeometry(L.rHandle, 0.012 * S, 8, 16);
    const handleRing = markNamedPart(makeMesh(`chest_handle_${sTag}`, handleRingGeo, matIron));
    handleRing.rotation.y = Math.PI * 0.5;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(handleRing);
    handleRingGeo.dispose();
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const baseBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH - 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const leatherBeltGeo = makeRoundedBox(L.baseW + 0.018 * S, 0.044 * S, L.baseD + 0.018 * S, 0.008 * S, 1, 2.4);
  const leatherBelt = markNamedPart(makeMesh('chest_lower_belt', leatherBeltGeo, matLeather));
  leatherBelt.position.set(0, L.footH + 0.072 * S, 0);
  animGroup.add(leatherBelt);
  leatherBeltGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(L.rHingePin, L.rHingePin, 0.096 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [bIdx, bx] of [-L.bandX, L.bandX].entries()) {
    const tag = bIdx === 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const band = makeMesh(`chest_base_band_${tag}_${sz > 0 ? 'f' : 'b'}`, baseBandGeo, matTrim);
      band.position.set(bx, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(band);
    }
    const pin = makeMesh(`chest_hinge_pin_${tag}`, hingePinGeo, matIron);
    pin.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  baseBandGeo.dispose();
  hingePinGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.076 * S, 0.058 * S], [0.076 * S, 0.058 * S], [0.060 * S, -0.068 * S], [0, -0.102 * S], [-0.060 * S, -0.068 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('chest_lock_plate', lockPlateGeo, matTrim));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const keyhole = makeMesh('chest_keyhole', keyholeGeo, matIron);
  keyhole.position.set(0, L.lidHingeY - 0.088 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(keyhole);
  keyholeGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('chest_lock_gem', lockGemGeo, matGem, false));
  lockGem.position.set(0, L.lidHingeY - 0.040 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_chest_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4BE3C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 22, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.5 - 22, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('chest_front_crest', baseMesh, matCrestDecal, [0.22 * S, 0.088 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasTreasureHoard) {
    const moundGeo = makeSmoothBlob(Math.min(L.innerW * 0.30, 0.32 * S), {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.32, scaleY: 0.42, scaleZ: 0.72, seed: 11
    });
    const mound = markNamedPart(makeMesh('chest_coin_mound', moundGeo, matGold));
    mound.position.set(0, L.cavityFloorY + 0.125 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.056 * S, 0.006 * S, 1, 2.4, 0.80));
    const ingotCoords = [
      [-L.innerW * 0.22, L.cavityFloorY + 0.165 * S, -0.05 * S, 0.08, 0.35, -0.06],
      [-L.innerW * 0.14, L.cavityFloorY + 0.195 * S, 0.04 * S, -0.06, -0.42, 0.10],
      [L.innerW * 0.04, L.cavityFloorY + 0.198 * S, -0.06 * S, 0.05, 0.18, -0.05]
    ];
    for (const [idx, [ix, iy, iz, rx, ry, rz]] of ingotCoords.entries()) {
      const ingot = makeMesh(`chest_gold_ingot_${idx + 1}`, ingotGeo, matGold);
      ingot.position.set(ix, iy, iz);
      ingot.rotation.set(rx + (rand() - 0.5) * 0.04, ry, rz);
      animGroup.add(ingot);
    }
    ingotGeo.dispose();

    const gobletGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.012 * S], [0.012 * S, 0.022 * S],
      [0.010 * S, 0.065 * S], [0.038 * S, 0.088 * S], [0.044 * S, 0.135 * S],
      [0.036 * S, 0.138 * S], [0.028 * S, 0.098 * S], [0, 0.088 * S]
    ], 14);
    const goblet = markNamedPart(makeMesh('chest_gold_goblet', gobletGeo, matGold));
    goblet.position.set(L.innerW * 0.22, L.cavityFloorY + 0.158 * S, 0.03 * S);
    goblet.rotation.set(0.32, 0.4, -0.45);
    animGroup.add(goblet);
    gobletGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const gemCoords = [
      [-L.innerW * 0.24, 0.205, 0.07],
      [L.innerW * 0.15, 0.215, -0.05],
      [0.0, 0.235, 0.04],
      [-0.06 * S, 0.218, -0.08]
    ];
    for (const [gi, [gx, gy, gz]] of gemCoords.entries()) {
      const gem = makeMesh(`chest_hoard_gem_${gi + 1}`, hoardGemGeo, matGem, false);
      gem.position.set(gx, L.cavityFloorY + gy * S, gz * S);
      gem.rotation.set(0.35 * (gi + 1), 0.72 * (gi + 1), 0.22 * (gi + 1));
      animGroup.add(gem);
    }
    hoardGemGeo.dispose();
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

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.070 * S, 0.074 * S, L.lidH + 0.016 * S, L.baseD + 0.024 * S, L.baseD + 0.028 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  const lidHingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.4));

  for (const [bIdx, bx] of [-L.bandX, L.bandX].entries()) {
    const tag = bIdx === 0 ? 'l' : 'r';
    const band = markNamedPart(makeMesh(`chest_lid_band_${tag}`, lidBandGeo, matTrim));
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    const hingeStrap = makeMesh(`chest_lid_hinge_${tag}`, lidHingeStrapGeo, matIron);
    hingeStrap.position.set(bx, 0.052 * S, -0.010 * S);
    lidOffset.add(hingeStrap);

    const crownRivet = makeMesh(`chest_lid_rivet_${tag}`, rivetGeo, matTrim);
    crownRivet.position.set(bx, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5);
    lidOffset.add(crownRivet);
  }
  lidBandGeo.dispose();
  lidHingeStrapGeo.dispose();
  rivetGeo.dispose();

  const crownCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.026 * S, 0.092 * S, 0.008 * S, 1, 2.6));
  const crownCrest = markNamedPart(makeMesh('chest_lid_crown_crest', crownCrestGeo, matTrim));
  crownCrest.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(crownCrest);
  crownCrestGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.102 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('chest_lid_hasp', haspGeo, matTrim));
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.017 * S, L.baseD * 0.5], [0, 0, 0], {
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