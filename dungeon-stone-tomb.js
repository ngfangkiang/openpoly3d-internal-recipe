// Asset: dungeon_stone_tomb | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_stone_tomb',
  name: 'Dungeon Stone Tomb',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'tomb', 'sarcophagus', 'crypt', 'stone', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stone sarcophagus cavity for relics, weapons, or loot pickups',
    top_stack: 'Top center of vaulted stone lid for candles, scrolls, or small offerings',
    slot_1: 'Rear-left dais corner for candles, skulls, or small crypt props',
    slot_2: 'Rear-right dais corner for candles, skulls, or small crypt props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_granite',
      options: ['ancient_granite', 'obsidian_crypt', 'mossy_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tombWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.80,
      step: 0.05
    },
    hasInteriorRelic: {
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
      label: 'Ancient Granite Sarcophagus',
      values: { colorway: 'ancient_granite', accentColor: '', tombWidth: 1.45, hasInteriorRelic: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ossuary',
      values: { colorway: 'mossy_limestone', accentColor: '', tombWidth: 1.10, hasInteriorRelic: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Royal Tomb',
      values: { colorway: 'obsidian_crypt', accentColor: '', tombWidth: 1.80, hasInteriorRelic: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Arcane Crypt',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', tombWidth: 1.50, hasInteriorRelic: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Limestone Reliquary',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', tombWidth: 1.65, hasInteriorRelic: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'crypt_iron_gate',
    'ancient_stone_altar',
    'skeletal_relic_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_granite', 'obsidian_crypt', 'mossy_limestone'], 'ancient_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tombWidth = clamp(options.tombWidth, 1.10, 1.80, 1.45);
  const hasInteriorRelic = options.hasInteriorRelic !== undefined ? Boolean(options.hasInteriorRelic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tombWidth, hasInteriorRelic, openAmount, nightMode, scale: scaleVal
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
    ancient_granite: { stone: '#7A828E', trim: '#525964', iron: '#3A414A', brass: '#D4A24C', velvet: '#7A2332', rune: '#FF9E2C' },
    obsidian_crypt:  { stone: '#464C59', trim: '#2E333B', iron: '#2A2F38', brass: '#C99A49', velvet: '#4A2559', rune: '#00E5FF' },
    mossy_limestone: { stone: '#8E9284', trim: '#5D6659', iron: '#3E4540', brass: '#C8A055', velvet: '#2E5942', rune: '#6BFF8A' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = tombWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.78 * S;
  const wallThick = 0.085 * S;
  const plinthLowW = baseW + 0.34 * S;
  const plinthLowH = 0.068 * S;
  const plinthLowD = baseD + 0.28 * S;
  const plinthHighW = baseW + 0.14 * S;
  const plinthHighH = 0.056 * S;
  const plinthHighD = baseD + 0.12 * S;
  const plinthTopY = plinthLowH + plinthHighH;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = plinthTopY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = lidHingeY - cavityDepth;
  const innerW = baseW - wallThick * 2.1;
  const innerD = baseD - wallThick * 2.1;
  const hasCornerBraziers = tombWidth >= 1.30;

  const L = strictLayout({
    S, baseW, baseH, baseD, wallThick,
    plinthLowW, plinthLowH, plinthLowD,
    plinthHighW, plinthHighH, plinthHighD, plinthTopY,
    lidH, archH, lidHingeY, lidHingeZ,
    cavityDepth, cavityFloorY, innerW, innerD,
    hasCornerBraziers
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_tomb_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tomb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_tomb_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_tomb_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim) matByName.mat_tomb_trim.color.set(p.trim);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_brass) matByName.mat_tomb_brass.color.set(p.brass);
    if (matByName.mat_tomb_velvet) matByName.mat_tomb_velvet.color.set(p.velvet);
    if (matByName.mat_tomb_rune) {
      matByName.mat_tomb_rune.color.set(rColor);
      setDayEmissive(matByName.mat_tomb_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_tomb_rune, rColor, 1.45);
    }
  });

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.016 * S, 2, smoothVal, 0.97));
  const plinthLow = markNamedPart(makeMesh('tomb_plinth_low', plinthLowGeo, matTrim));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthHighW, L.plinthHighH, L.plinthHighD, 0.014 * S, 2, smoothVal, 0.97));
  const plinthHigh = markNamedPart(makeMesh('tomb_plinth_high', plinthHighGeo, matStone));
  plinthHigh.position.set(0, L.plinthLowH + L.plinthHighH * 0.5, 0);
  animGroup.add(plinthHigh);
  plinthHighGeo.dispose();

  const baseGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' })
  );
  const baseMesh = markNamedPart(makeMesh('tomb_basin', baseGeo, matStone));
  baseMesh.position.set(0, L.plinthTopY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const velvetGeo = makeRoundedBox(L.innerW - 0.025 * S, 0.044 * S, L.innerD - 0.025 * S, 0.014 * S, 2, 2.2);
  const velvetPad = markNamedPart(makeMesh('tomb_velvet_pad', velvetGeo, matVelvet));
  velvetPad.position.set(0, L.cavityFloorY + 0.022 * S, 0);
  animGroup.add(velvetPad);
  velvetGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.baseH - 0.016 * S, 0.095 * S, 0.014 * S, 2, 2.4, 0.90));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.052 * S, 0.112 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pilaster = makeMesh(`tomb_corner_${tag}`, cornerGeo, matTrim);
      pilaster.position.set(
        sx * (L.baseW * 0.5 - 0.018 * S),
        L.plinthTopY + (L.baseH - 0.016 * S) * 0.5,
        sz * (L.baseD * 0.5 - 0.018 * S)
      );
      pilaster.rotation.y = (rand() - 0.5) * 0.04;
      animGroup.add(pilaster);

      const ironClamp = makeMesh(`tomb_clamp_${tag}`, clampGeo, matIron);
      ironClamp.position.set(
        sx * (L.baseW * 0.5 - 0.018 * S),
        L.plinthTopY + 0.032 * S,
        sz * (L.baseD * 0.5 - 0.018 * S)
      );
      animGroup.add(ironClamp);

      const rivetTop = makeMesh(`tomb_rivet_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(
        sx * (L.baseW * 0.5 - 0.018 * S),
        L.plinthTopY + L.baseH * 0.78,
        sz * (L.baseD * 0.5 + 0.032 * S)
      );
      animGroup.add(rivetTop);
    }

    const rosetteGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.014 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const rosette = makeMesh(`tomb_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matIron);
    rosette.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rosette.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.plinthTopY + L.baseH * 0.54, 0);
    animGroup.add(rosette);
    rosetteGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.062 * S, 0.013 * S, 8, 14);
    const ring = makeMesh(`tomb_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.plinthTopY + L.baseH * 0.46, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  cornerGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.11 * S, 10);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hinge = makeMesh(`tomb_rear_hinge_${hIdx}`, hingeBarrelGeo, matIron);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();

  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.062 * S], [0.088 * S, 0.062 * S], [0.072 * S, -0.058 * S], [0, -0.105 * S], [-0.072 * S, -0.058 * S]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const frontSeal = markNamedPart(makeMesh('tomb_front_seal', escutcheonGeo, matIron));
  frontSeal.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(frontSeal);
  escutcheonGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const sealGem = markNamedPart(makeMesh('tomb_seal_gem', sealGemGeo, matRune, false));
  sealGem.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const matCryptDecal = makeCanvasDecal('mat_tomb_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383E47';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#7A828E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 26);
    ctx2d.lineTo(w * 0.5 + 24, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 26);
    ctx2d.lineTo(w * 0.5 - 24, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    for (const dx of [-58, 58]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + dx, h * 0.5, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.18 });

  mountSurfaceDecal('tomb_front_crest', baseMesh, matCryptDecal, [0.34 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('tomb_back_crest', baseMesh, matCryptDecal, [0.38 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasInteriorRelic) {
    const relicY = L.cavityFloorY + 0.056 * S;
    const swordLen = Math.min(L.innerW * 0.56, 0.68 * S);
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(swordLen * 0.72, 0.036 * S, 0.026 * S, 0.012 * S, 0.16));
    const relicBlade = markNamedPart(makeMesh('tomb_relic_blade', bladeGeo, matBrass));
    relicBlade.rotation.set(0, 0, -Math.PI * 0.5);
    relicBlade.position.set(-swordLen * 0.16, relicY, 0.02 * S);
    animGroup.add(relicBlade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.16 * S, 0.007 * S, 1, 2.8));
    const relicGuard = makeMesh('tomb_relic_guard', guardGeo, matIron);
    relicGuard.position.set(-swordLen * 0.18, relicY, 0.02 * S);
    animGroup.add(relicGuard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, swordLen * 0.24], [0.024 * S, swordLen * 0.28], [0, swordLen * 0.30]], 10);
    const relicGrip = makeMesh('tomb_relic_grip', gripGeo, matBrass);
    relicGrip.rotation.set(0, 0, Math.PI * 0.5);
    relicGrip.position.set(-swordLen * 0.19, relicY, 0.02 * S);
    animGroup.add(relicGrip);
    gripGeo.dispose();

    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.036 * S, 0.016 * S], [0.014 * S, 0.028 * S],
      [0.014 * S, 0.068 * S], [0.050 * S, 0.095 * S], [0.054 * S, 0.135 * S],
      [0.042 * S, 0.135 * S], [0.036 * S, 0.096 * S], [0, 0.092 * S]
    ], 12);
    const chalice = markNamedPart(makeMesh('tomb_relic_chalice', chaliceGeo, matBrass));
    chalice.position.set(-L.innerW * 0.34, L.cavityFloorY + 0.040 * S, -L.innerD * 0.18);
    chalice.rotation.z = 0.08;
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.innerW * 0.32, L.cavityFloorY + 0.115 * S, -0.02 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    const coreMesh = makeMesh('tomb_soul_crystal', coreGeo, matRune, false);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const cradleGeo = new THREE.TorusGeometry(0.068 * S, 0.010 * S, 8, 16);
    const cradle = makeMesh('tomb_crystal_cradle', cradleGeo, matBrass);
    cradle.rotation.x = Math.PI * 0.5;
    cradle.position.set(L.innerW * 0.32, L.cavityFloorY + 0.052 * S, -0.02 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    L.baseW + 0.024 * S, L.baseW * 0.94, L.lidH,
    L.baseD + 0.024 * S, L.baseD * 0.90, L.archH,
    { hollow: true, wallThickness: 0.046 * S }
  ));
  const lidMesh = markNamedPart(makeMesh('tomb_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.078 * S, 0.082 * S, L.lidH + 0.016 * S,
    L.baseD + 0.044 * S, L.baseD * 0.92 + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.032 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`tomb_lid_band_${bIdx}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const ridgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.62, 0.036 * S, 0.14 * S, 0.010 * S, 2, 2.5));
  const ridgeBar = markNamedPart(makeMesh('tomb_lid_effigy_slab', ridgeBarGeo, matTrim));
  ridgeBar.position.set(0, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(ridgeBar);
  ridgeBarGeo.dispose();

  const effigyBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.026 * S, 0.048 * S, 0.007 * S, 1, 2.6));
  const effigyBlade = makeMesh('tomb_lid_sword_relief', effigyBladeGeo, matBrass);
  effigyBlade.position.set(0.04 * S, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5);
  lidOffset.add(effigyBlade);
  effigyBladeGeo.dispose();

  const effigyGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.18 * S, 0.008 * S, 1, 2.6));
  const effigyGuard = makeMesh('tomb_lid_guard_relief', effigyGuardGeo, matBrass);
  effigyGuard.position.set(-L.baseW * 0.11, L.lidH + L.archH + 0.014 * S, L.baseD * 0.5);
  lidOffset.add(effigyGuard);
  effigyGuardGeo.dispose();

  const lidRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lidRune = makeMesh('tomb_lid_rune_gem', lidRuneGeo, matRune, false);
  lidRune.scale.set(1.2, 0.6, 1.2);
  lidRune.position.set(-L.baseW * 0.11, L.lidH + L.archH + 0.030 * S, L.baseD * 0.5);
  lidOffset.add(lidRune);
  lidRuneGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('tomb_lid_hasp', haspGeo, matIron);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  if (L.hasCornerBraziers) {
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.048 * S, 0.018 * S], [0.024 * S, 0.034 * S],
      [0.022 * S, 0.095 * S], [0.068 * S, 0.125 * S], [0.074 * S, 0.165 * S],
      [0.058 * S, 0.165 * S], [0.048 * S, 0.128 * S], [0, 0.122 * S]
    ], 12);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.042 * S, 0)));
    for (const sx of [-1, 1]) {
      const bx = sx * (L.plinthLowW * 0.5 - 0.088 * S);
      const bz = L.plinthLowD * 0.5 - 0.088 * S;
      const bowl = markNamedPart(makeMesh(`tomb_brazier_${sx > 0 ? 'l' : 'r'}`, bowlGeo, matIron));
      bowl.position.set(bx, L.plinthLowH - 0.006 * S, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`tomb_brazier_ember_${sx > 0 ? 'l' : 'r'}`, emberGeo, matRune, false);
      ember.scale.set(1.05, 0.72, 1.05);
      ember.position.set(bx, L.plinthLowH + 0.132 * S, bz);
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.032 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.plinthLowW * 0.5 - 0.088 * S), L.plinthLowH, -(L.plinthLowD * 0.5 - 0.088 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.plinthLowW * 0.5 - 0.088 * S, L.plinthLowH, -(L.plinthLowD * 0.5 - 0.088 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tomb_body',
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