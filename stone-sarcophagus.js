// Asset: stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stone_sarcophagus',
  name: 'Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'tomb', 'sarcophagus', 'stone', 'relic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow sarcophagus cavity for primary relic or quest pickup',
    slot_1: 'Head-end interior cavity slot for funerary offerings or small loot',
    slot_2: 'Foot-end interior cavity slot for scrolls, keys, or artifacts',
    top_stack: 'Top center of sarcophagus lid for candles, incense, or ritual props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_granite',
      options: ['crypt_granite', 'sandstone_tomb', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sarcophagusLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    hasRelicEffigy: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Granite Sarcophagus',
      values: {
        colorway: 'crypt_granite',
        accentColor: '',
        sarcophagusLength: 2.05,
        hasRelicEffigy: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sandstone Reliquary',
      values: {
        colorway: 'sandstone_tomb',
        accentColor: '',
        sarcophagusLength: 1.75,
        hasRelicEffigy: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Obsidian Sovereign Tomb',
      values: {
        colorway: 'obsidian_vault',
        accentColor: '',
        sarcophagusLength: 2.35,
        hasRelicEffigy: true,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Awakened Runic Vault',
      values: {
        colorway: 'obsidian_vault',
        accentColor: '#00E5FF',
        sarcophagusLength: 2.10,
        hasRelicEffigy: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Unsealed Desert Sepulcher',
      values: {
        colorway: 'sandstone_tomb',
        accentColor: '#FF9E2C',
        sarcophagusLength: 1.95,
        hasRelicEffigy: false,
        openAmount: 0.3,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'crypt_stone_brazier',
    'skeleton_reliquary_urn',
    'dungeon_iron_candelabra',
    'carved_tomb_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeDiamondBlade, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_granite', 'sandstone_tomb', 'obsidian_vault'], 'crypt_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sarcophagusLength = clamp(options.sarcophagusLength, 1.75, 2.35, 2.05);
  const hasRelicEffigy = options.hasRelicEffigy !== undefined ? Boolean(options.hasRelicEffigy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    sarcophagusLength,
    hasRelicEffigy,
    openAmount,
    nightMode,
    scale: scaleVal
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
    crypt_granite: {
      stone: '#7A828E',
      stoneDark: '#525964',
      trim: '#C99A49',
      iron: '#3A414A',
      lining: '#6B2430',
      gold: '#E5B248',
      rune: '#00E5FF'
    },
    sandstone_tomb: {
      stone: '#C9AE82',
      stoneDark: '#9A7D56',
      trim: '#D9A74A',
      iron: '#4C3D31',
      lining: '#2E5673',
      gold: '#F2C14E',
      rune: '#FF9E2C'
    },
    obsidian_vault: {
      stone: '#484D59',
      stoneDark: '#2E323B',
      trim: '#B68A4C',
      iron: '#262A32',
      lining: '#4C214A',
      gold: '#DFA63E',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = sarcophagusLength * S;
  const baseH = 0.52 * S;
  const baseD = 0.86 * S;
  const plinthLowH = 0.085 * S;
  const plinthMidH = 0.062 * S;
  const plinthLowW = baseW + 0.18 * S;
  const plinthLowD = baseD + 0.18 * S;
  const plinthMidW = baseW + 0.08 * S;
  const plinthMidD = baseD + 0.08 * S;
  const plinthTopY = plinthLowH + plinthMidH - 0.006 * S;
  const wallThick = 0.095 * S;
  const recessDepth = baseH * 0.74;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const cavityFloorY = plinthTopY + baseH - recessDepth;
  const lidHingeY = plinthTopY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const lidW = baseW + 0.036 * S;
  const lidD = baseD + 0.036 * S;
  const lidH = 0.13 * S;
  const archH = 0.135 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S,
    baseW,
    baseH,
    baseD,
    plinthLowH,
    plinthMidH,
    plinthLowW,
    plinthLowD,
    plinthMidW,
    plinthMidD,
    plinthTopY,
    wallThick,
    recessDepth,
    innerW,
    innerD,
    cavityFloorY,
    lidHingeY,
    lidHingeZ,
    lidW,
    lidD,
    lidH,
    archH,
    smoothness
  });

  const matStone = makeMat('mat_sarcophagus_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_sarcophagus_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sarcophagus_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sarcophagus_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.85
  });
  const matLining = makeMat('mat_sarcophagus_lining', 'cloth_accent', {
    color: pal.lining,
    roughness: 0.82,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_sarcophagus_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_sarcophagus_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_sarcophagus_stone) matByName.mat_sarcophagus_stone.color.set(p.stone);
    if (matByName.mat_sarcophagus_stone_dark) matByName.mat_sarcophagus_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_sarcophagus_trim) matByName.mat_sarcophagus_trim.color.set(p.trim);
    if (matByName.mat_sarcophagus_iron) matByName.mat_sarcophagus_iron.color.set(p.iron);
    if (matByName.mat_sarcophagus_lining) matByName.mat_sarcophagus_lining.color.set(p.lining);
    if (matByName.mat_sarcophagus_gold) matByName.mat_sarcophagus_gold.color.set(p.gold);
    if (matByName.mat_sarcophagus_rune) {
      matByName.mat_sarcophagus_rune.color.set(rColor);
      setDayEmissive(matByName.mat_sarcophagus_rune, rColor, 0.16);
      setNightEmissive(matByName.mat_sarcophagus_rune, rColor, 1.45);
    }
  });

  // --- Primary Base: Stepped Plinth & Hollow Sarcophagus Basin ---
  const plinthLowGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.018 * S, 2, L.smoothness, 0.96)
  );
  const plinthLow = markNamedPart(makeMesh('sarcophagus_plinth_low', plinthLowGeo, matStoneDark));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidD, 0.016 * S, 2, L.smoothness, 0.97)
  );
  const plinthMid = markNamedPart(makeMesh('sarcophagus_plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthLowH + L.plinthMidH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('sarcophagus_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.plinthTopY + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // --- Secondary Architectural Trim: Pilasters, Cornice Rim, End Rings, Hinges & Corner Rune Stones ---
  const cornerBlockGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, L.plinthLowH + L.plinthMidH * 0.55, 0.11 * S, 0.016 * S, 2, L.smoothness, 0.92)
  );
  const pilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, L.baseH - 0.024 * S, 0.088 * S, 0.014 * S, 2, L.smoothness)
  );
  const cornerRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cBlock = makeMesh(`sarcophagus_plinth_corner_${tag}`, cornerBlockGeo, matStoneDark);
      cBlock.position.set(
        sx * (L.plinthLowW * 0.5 - 0.052 * S),
        (L.plinthLowH + L.plinthMidH * 0.55) * 0.5,
        sz * (L.plinthLowD * 0.5 - 0.052 * S)
      );
      cBlock.rotation.y = (rand() - 0.5) * 0.03;
      animGroup.add(cBlock);

      const pilaster = makeMesh(`sarcophagus_pilaster_${tag}`, pilasterGeo, matStoneDark);
      pilaster.position.set(
        sx * (L.baseW * 0.5 - 0.026 * S),
        L.plinthTopY + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.026 * S)
      );
      animGroup.add(pilaster);

      const cRune = makeMesh(`sarcophagus_corner_rune_${tag}`, cornerRuneGeo, matRune, false);
      cRune.position.set(
        sx * (L.baseW * 0.5 + 0.012 * S),
        L.plinthTopY + L.baseH * 0.74,
        sz * (L.baseD * 0.5 + 0.012 * S)
      );
      cRune.rotation.set(0.25, Math.PI * 0.25, 0);
      animGroup.add(cRune);
    }
  }
  cornerBlockGeo.dispose();
  pilasterGeo.dispose();
  cornerRuneGeo.dispose();

  const midPilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.068 * S, L.baseH - 0.036 * S, 0.042 * S, 0.010 * S, 1, L.smoothness)
  );
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const mp = makeMesh(`sarcophagus_mid_pilaster_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, midPilasterGeo, matStoneDark);
      mp.position.set(sx * L.baseW * 0.24, L.plinthTopY + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(mp);
    }
  }
  midPilasterGeo.dispose();

  const corniceLongGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW + 0.048 * S, 0.048 * S, 0.046 * S, 0.010 * S, 1, L.smoothness)
  );
  const corniceShortGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.046 * S, 0.048 * S, L.baseD - 0.02 * S, 0.010 * S, 1, L.smoothness)
  );
  for (const sz of [-1, 1]) {
    const cLong = makeMesh(`sarcophagus_cornice_${sz > 0 ? 'f' : 'b'}`, corniceLongGeo, matStoneDark);
    cLong.position.set(0, L.lidHingeY - 0.028 * S, sz * (L.baseD * 0.5 + 0.004 * S));
    animGroup.add(cLong);
  }
  for (const sx of [-1, 1]) {
    const cShort = makeMesh(`sarcophagus_cornice_${sx > 0 ? 'l' : 'r'}`, corniceShortGeo, matStoneDark);
    cShort.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.lidHingeY - 0.028 * S, 0);
    animGroup.add(cShort);
  }
  corniceLongGeo.dispose();
  corniceShortGeo.dispose();

  // End bronze rosette plates + iron mooring rings
  const endPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.028 * S, 0.16 * S, 0.16 * S, 0.010 * S, 1, 2.8)
  );
  const rEndRing = 0.068 * S;
  const endRingGeo = new THREE.TorusGeometry(rEndRing, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`sarcophagus_end_plate_${side}`, endPlateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.plinthTopY + L.baseH * 0.52, 0);
    animGroup.add(plate);

    const ring = makeMesh(`sarcophagus_end_ring_${side}`, endRingGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = 0.14;
    ring.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.plinthTopY + L.baseH * 0.45, 0);
    animGroup.add(ring);
  }
  endPlateGeo.dispose();
  endRingGeo.dispose();

  // Rear forged iron hinge knuckles for back_34 mechanical detail
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.088 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.8)
  );
  for (const [hIdx, hx] of [-L.baseW * 0.34, 0, L.baseW * 0.34].entries()) {
    const hinge = makeMesh(`sarcophagus_rear_hinge_${hIdx + 1}`, hingeKnuckleGeo, matIron);
    hinge.position.set(hx, L.lidHingeY - 0.055 * S, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeKnuckleGeo.dispose();

  // Front bronze seal escutcheon + glowing focal rune crystal
  const sealPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.095 * S, 0.075 * S],
      [0.095 * S, 0.075 * S],
      [0.076 * S, -0.075 * S],
      [0, -0.118 * S],
      [-0.076 * S, -0.075 * S]
    ],
    0.028 * S,
    0.007 * S,
    { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const sealPlate = markNamedPart(makeMesh('sarcophagus_seal_plate', sealPlateGeo, matTrim));
  sealPlate.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(sealPlate);
  sealPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const sealGem = markNamedPart(makeMesh('sarcophagus_seal_gem', sealGemGeo, matRune, false));
  sealGem.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.036 * S);
  sealGem.scale.set(0.85, 1.22, 0.72);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // Carved stone frieze decals on unobstructed front (+Z) and back (-Z) side bays
  const matFriezeDecal = makeCanvasDecal('mat_sarcophagus_frieze_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#3D424B',
      primaryColor: '#C99A49',
      accentColor: '#E5C687',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.14 });

  for (const [fIdx, face] of ['+z', '-z'].entries()) {
    for (const [sIdx, sideX] of [-L.baseW * 0.36, L.baseW * 0.36].entries()) {
      mountSurfaceDecal(
        `sarcophagus_frieze_${fIdx === 0 ? 'f' : 'b'}_${sIdx === 0 ? 'r' : 'l'}`,
        bodyMesh,
        matFriezeDecal,
        [L.baseW * 0.21, L.baseH * 0.54],
        {
          face,
          offsetUV: [sideX, -0.012 * S],
          surfaceOffset: 0.0045 * S,
          parent: animGroup
        }
      );
    }
  }

  // --- Hollow Interior: Shroud Cushion, Stone Headrest & Optional Ceremonial Relics ---
  const liningGeo = makeRoundedBox(L.innerW - 0.03 * S, 0.048 * S, L.innerD - 0.03 * S, 0.016 * S, 2, 2.4);
  const liningMesh = markNamedPart(makeMesh('sarcophagus_shroud_lining', liningGeo, matLining));
  liningMesh.position.set(0, L.cavityFloorY + 0.024 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const pillowGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, 0.088 * S, L.innerD * 0.56, 0.022 * S, 2, 2.3, 0.88)
  );
  const pillowMesh = makeMesh('sarcophagus_headrest', pillowGeo, matStoneDark);
  pillowMesh.position.set(L.innerW * 0.36, L.cavityFloorY + 0.068 * S, 0);
  animGroup.add(pillowMesh);
  pillowGeo.dispose();

  if (hasRelicEffigy) {
    const relicBladeGeo = makeDiamondBlade(L.innerW * 0.56, 0.048 * S, 0.072 * S, 0.016 * S, 0.22);
    const relicBlade = markNamedPart(makeMesh('relic_sword_blade', relicBladeGeo, matGold));
    relicBlade.rotation.z = Math.PI * 0.5;
    relicBlade.position.set(L.innerW * 0.14, L.cavityFloorY + 0.074 * S, 0);
    animGroup.add(relicBlade);
    relicBladeGeo.dispose();

    const relicGuardGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.034 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.6)
    );
    const relicGuard = makeMesh('relic_sword_guard', relicGuardGeo, matTrim);
    relicGuard.position.set(L.innerW * 0.15, L.cavityFloorY + 0.076 * S, 0);
    animGroup.add(relicGuard);
    relicGuardGeo.dispose();

    const relicGripGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.004 * S],
      [0.016 * S, 0.16 * S],
      [0.028 * S, 0.19 * S],
      [0, 0.21 * S]
    ], 10);
    const relicGrip = makeMesh('relic_sword_grip', relicGripGeo, matIron);
    relicGrip.rotation.z = -Math.PI * 0.5;
    relicGrip.position.set(L.innerW * 0.15, L.cavityFloorY + 0.076 * S, 0);
    animGroup.add(relicGrip);
    relicGripGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.018 * S, 0.045 * S],
      [0.022 * S, 0.095 * S],
      [0.068 * S, 0.135 * S],
      [0.074 * S, 0.185 * S],
      [0.058 * S, 0.185 * S],
      [0.050 * S, 0.142 * S],
      [0, 0.132 * S]
    ], 14);
    const chaliceMesh = markNamedPart(makeMesh('relic_funerary_chalice', chaliceGeo, matGold));
    chaliceMesh.position.set(-L.innerW * 0.26, L.cavityFloorY + 0.044 * S, 0.16 * S);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const soulGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
    const soulGem = makeMesh('relic_soul_gem', soulGemGeo, matRune, false);
    soulGem.position.set(-L.innerW * 0.24, L.cavityFloorY + 0.092 * S, -0.15 * S);
    soulGem.rotation.set(0.35, 0.55, 0.2);
    animGroup.add(soulGem);
    soulGemGeo.dispose();
  }

  // --- Articulated Heavy Stone Lid (`lid_pivot` -> `lid_open_offset`) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.90, L.archH, {
    hollow: true,
    wallThickness: 0.055 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(0.088 * S, 0.092 * S, L.lidH + 0.016 * S, L.lidD + 0.022 * S, L.lidD * 0.90 + 0.022 * S, L.archH + 0.016 * S, {
      hollow: true,
      wallThickness: 0.032 * S
    })
  );
  for (const [bIdx, bx] of [-L.baseW * 0.34, L.baseW * 0.34].entries()) {
    const band = makeMesh(`sarcophagus_lid_band_${bIdx + 1}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Four corner carved acroteria finials on lid
  const acroGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.095 * S, 0.115 * S, 0.095 * S, 0.018 * S, 2, L.smoothness, 0.72)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const acro = makeMesh(`sarcophagus_acroterion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, acroGeo, matStoneDark);
      acro.position.set(
        sx * (L.lidW * 0.5 - 0.048 * S),
        L.lidH + 0.036 * S,
        L.baseD * 0.5 + sz * (L.lidD * 0.5 - 0.048 * S)
      );
      lidOffset.add(acro);
    }
  }
  acroGeo.dispose();

  // Front bronze lid latch hasp
  const haspGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.072 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.8)
  );
  const haspMesh = makeMesh('sarcophagus_lid_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, -0.012 * S, L.baseD + 0.022 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Optional Sculpted Guardian Effigy Relief on top of lid (`hasRelicEffigy`)
  if (hasRelicEffigy) {
    const effigyTopY = L.lidH + L.archH;

    const effigyPlinthGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.baseW * 0.74, 0.044 * S, L.baseD * 0.42, 0.014 * S, 2, L.smoothness, 0.90)
    );
    const effigyPlinth = markNamedPart(makeMesh('effigy_relief_slab', effigyPlinthGeo, matStoneDark));
    effigyPlinth.position.set(0, effigyTopY - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(effigyPlinth);
    effigyPlinthGeo.dispose();

    const effigyHelmGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.22 * S, 0.11 * S, 0.21 * S, 0.038 * S, 2, 2.2, 0.86)
    );
    const effigyHelm = markNamedPart(makeMesh('effigy_knight_helm', effigyHelmGeo, matStone));
    effigyHelm.position.set(L.baseW * 0.24, effigyTopY + 0.048 * S, L.baseD * 0.5);
    lidOffset.add(effigyHelm);
    effigyHelmGeo.dispose();

    const effigyCrownGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.075 * S, 0.042 * S, 0.22 * S, 0.010 * S, 1, 2.8)
    );
    const effigyCrown = makeMesh('effigy_crown_band', effigyCrownGeo, matTrim);
    effigyCrown.position.set(L.baseW * 0.29, effigyTopY + 0.078 * S, L.baseD * 0.5);
    lidOffset.add(effigyCrown);
    effigyCrownGeo.dispose();

    const effigyChestGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.36 * S, 0.088 * S, 0.30 * S, 0.024 * S, 2, 2.3, 0.92)
    );
    const effigyChest = makeMesh('effigy_cuirass_relief', effigyChestGeo, matStone);
    effigyChest.position.set(L.baseW * 0.03, effigyTopY + 0.042 * S, L.baseD * 0.5);
    lidOffset.add(effigyChest);
    effigyChestGeo.dispose();

    const effigySwordGeo = makeDiamondBlade(L.baseW * 0.44, 0.042 * S, 0.064 * S, 0.022 * S, 0.20);
    const effigySword = markNamedPart(makeMesh('effigy_carved_sword', effigySwordGeo, matTrim));
    effigySword.rotation.z = Math.PI * 0.5;
    effigySword.position.set(L.baseW * 0.08, effigyTopY + 0.084 * S, L.baseD * 0.5);
    lidOffset.add(effigySword);
    effigySwordGeo.dispose();

    const effigyGuardGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.036 * S, 0.038 * S, 0.20 * S, 0.008 * S, 1, 2.6)
    );
    const effigyGuard = makeMesh('effigy_sword_guard', effigyGuardGeo, matTrim);
    effigyGuard.position.set(L.baseW * 0.08, effigyTopY + 0.086 * S, L.baseD * 0.5);
    lidOffset.add(effigyGuard);
    effigyGuardGeo.dispose();

    const effigyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    const effigyGem = makeMesh('effigy_hilt_rune', effigyGemGeo, matRune, false);
    effigyGem.position.set(L.baseW * 0.08, effigyTopY + 0.106 * S, L.baseD * 0.5);
    lidOffset.add(effigyGem);
    effigyGemGeo.dispose();
  }

  // --- Strongly-Bound Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerW * 0.24, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + (hasRelicEffigy ? 0.088 * S : 0.008 * S), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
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