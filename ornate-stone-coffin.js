// Asset: ornate_stone_coffin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ornate_stone_coffin',
  name: 'Ornate Stone Coffin',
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
  sceneTags: ['dungeon', 'coffin', 'sarcophagus', 'stone', 'crypt', 'gothic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stone coffin cavity for relics, loot pickups, or eerie glow VFX',
    top_stack: 'Center of the vaulted stone lid for candles, offerings, or small dungeon props',
    slot_1: 'Front lower plinth step for votive candles, keys, or ritual tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'gilded_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coffinLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.70,
      max: 2.50,
      step: 0.10
    },
    hasOrnateRelief: {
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
      label: 'Weathered Granite Sarcophagus',
      values: { colorway: 'weathered_granite', accentColor: '', coffinLength: 2.10, hasOrnateRelief: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Plain Crypt Ossuary',
      values: { colorway: 'obsidian_crypt', accentColor: '', coffinLength: 1.70, hasOrnateRelief: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Tomb',
      values: { colorway: 'gilded_sandstone', accentColor: '', coffinLength: 2.50, hasOrnateRelief: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Crypt',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', coffinLength: 2.10, hasOrnateRelief: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unsealed Sandstone Casket',
      values: { colorway: 'gilded_sandstone', accentColor: '#FF9E2C', coffinLength: 2.30, hasOrnateRelief: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_crypt_candelabra',
    'carved_gargoyle_pedestal',
    'dungeon_iron_key',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'gilded_sandstone'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coffinLength = clamp(options.coffinLength, 1.70, 2.50, 2.10);
  const hasOrnateRelief = options.hasOrnateRelief !== undefined ? Boolean(options.hasOrnateRelief) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coffinLength, hasOrnateRelief, openAmount, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#7A828E',
      stoneDark: '#525964',
      trim: '#B89452',
      iron: '#3A414A',
      velvet: '#7E2434',
      rune: '#00E5FF'
    },
    obsidian_crypt: {
      stone: '#424752',
      stoneDark: '#2B2F38',
      trim: '#9AA6B5',
      iron: '#262B33',
      velvet: '#4B285E',
      rune: '#FF3B6B'
    },
    gilded_sandstone: {
      stone: '#C9B18A',
      stoneDark: '#967F5C',
      trim: '#D9A74A',
      iron: '#4A3C31',
      velvet: '#8F2D2D',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const baseW = coffinLength * S;
  const baseD = 0.92 * S;
  const plinthLowH = 0.08 * S;
  const plinthUpH = 0.065 * S;
  const plinthH = plinthLowH + plinthUpH - 0.008 * S;
  const baseH = 0.48 * S;
  const wallThick = 0.085 * S;
  const cavityDepth = baseH * 0.76;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const basinCenterY = plinthH + baseH * 0.5 - 0.008 * S;
  const cavityFloorY = basinCenterY + baseH * 0.5 - cavityDepth;
  const lidH = 0.13 * S;
  const archH = 0.11 * S;
  const lidHingeY = basinCenterY + baseH * 0.5;
  const lidHingeZ = -baseD * 0.5;

  const L = strictLayout({
    S, baseW, baseD, plinthLowH, plinthUpH, plinthH, baseH, wallThick,
    cavityDepth, innerW, innerD, basinCenterY, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, hasOrnateRelief
  });

  const matStone = makeMat('mat_coffin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_coffin_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_coffin_bronze', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_coffin_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_coffin_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_coffin_stone) matByName.mat_coffin_stone.color.set(p.stone);
    if (matByName.mat_coffin_stone_dark) matByName.mat_coffin_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_coffin_bronze) matByName.mat_coffin_bronze.color.set(p.trim);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_velvet) matByName.mat_coffin_velvet.color.set(p.velvet);
    if (matByName.mat_coffin_rune) {
      matByName.mat_coffin_rune.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_rune, gHex, 0.16);
      setNightEmissive(matByName.mat_coffin_rune, gHex, 1.35);
    }
  });

  // 1. Stepped 2-tier carved stone plinth
  const plinthLowGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW + 0.26 * S, L.plinthLowH, L.baseD + 0.26 * S, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.96 })
  );
  const plinthLow = markNamedPart(makeMesh('coffin_plinth_lower', plinthLowGeo, matStoneDark));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW + 0.13 * S, L.plinthUpH, L.baseD + 0.13 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.95 })
  );
  const plinthUp = markNamedPart(makeMesh('coffin_plinth_upper', plinthUpGeo, matStone));
  plinthUp.position.set(0, L.plinthLowH + L.plinthUpH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  // 2. Hollow stone sarcophagus basin
  const basinGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('coffin_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Corner pilasters, plinth feet & carry rings
  const pilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.115 * S, L.baseH + 0.018 * S, 0.115 * S, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.94 })
  );
  const clawFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.14 * S, L.plinthLowH + 0.025 * S, 0.14 * S, 0.020 * S, { segments: 2, smoothness: 2.2, taper: 0.84 })
  );
  const rBoss = 0.042 * S;
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rBoss, 0],
    [rBoss * 0.92, 0.014 * S],
    [rBoss * 0.55, 0.026 * S],
    [0, 0.030 * S]
  ], 12));
  const rRing = 0.062 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.013 * S, 8, 16);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pilaster = makeMesh(`coffin_pilaster_${tag}`, pilasterGeo, matStoneDark);
      pilaster.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.basinCenterY + 0.004 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(pilaster);

      const foot = makeMesh(`coffin_claw_foot_${tag}`, clawFootGeo, matStoneDark);
      foot.position.set(sx * (L.baseW * 0.5 + 0.075 * S), (L.plinthLowH + 0.025 * S) * 0.5, sz * (L.baseD * 0.5 + 0.075 * S));
      animGroup.add(foot);
    }

    // End bronze lion-boss escutcheons & carry rings on -X and +X ends
    const endBoss = makeMesh(`coffin_end_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
    endBoss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    endBoss.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.basinCenterY + 0.02 * S, 0);
    animGroup.add(endBoss);

    const endRing = makeMesh(`coffin_end_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    endRing.rotation.y = Math.PI * 0.5;
    endRing.rotation.z = sx * 0.16;
    endRing.position.set(sx * (L.baseW * 0.5 + 0.028 * S), L.basinCenterY - 0.03 * S, 0);
    animGroup.add(endRing);
  }
  pilasterGeo.dispose();
  clawFootGeo.dispose();

  // 4. Front & back carved gothic arches, lock escutcheon, and rear hinges
  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.085 * S, 0.072 * S],
      [0.085 * S, 0.072 * S],
      [0.070 * S, -0.068 * S],
      [0, -0.115 * S],
      [-0.070 * S, -0.068 * S]
    ],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockShield = markNamedPart(makeMesh('coffin_lock_shield', lockShieldGeo, matTrim));
  lockShield.position.set(0, L.lidHingeY - 0.075 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockShield);
  lockShieldGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lockGem = markNamedPart(makeMesh('coffin_lock_gem', lockGemGeo, matRune, false));
  lockGem.position.set(0, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.026 * S, 0.008 * S, 1, 3.0));
  const rKnuckle = 0.020 * S;
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.055 * S],
    [rKnuckle, -0.055 * S],
    [rKnuckle, 0.055 * S],
    [0, 0.055 * S]
  ], 10);
  for (const [hIdx, hx] of [[-L.baseW * 0.30], [L.baseW * 0.30]].map((v, i) => [i + 1, v[0]])) {
    const strap = makeMesh(`coffin_rear_hinge_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidHingeY - 0.11 * S, -L.baseD * 0.5 - 0.010 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`coffin_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  if (L.hasOrnateRelief) {
    const archPts = [
      [-0.14 * S, -0.14 * S],
      [0.14 * S, -0.14 * S],
      [0.14 * S, 0.04 * S],
      [0.08 * S, 0.12 * S],
      [0, 0.155 * S],
      [-0.08 * S, 0.12 * S],
      [-0.14 * S, 0.04 * S]
    ];
    const archHole = [
      [-0.095 * S, -0.10 * S],
      [0.095 * S, -0.10 * S],
      [0.095 * S, 0.03 * S],
      [0.05 * S, 0.085 * S],
      [0, 0.11 * S],
      [-0.05 * S, 0.085 * S],
      [-0.095 * S, 0.03 * S]
    ];
    const archGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(archPts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [archHole] })
    );
    const archXs = [-L.baseW * 0.28, 0, L.baseW * 0.28];
    for (const sz of [1, -1]) {
      for (const [ai, ax] of archXs.entries()) {
        if (sz === 1 && ai === 1) continue;
        const arch = makeMesh(`coffin_arch_${sz > 0 ? 'f' : 'b'}_${ai + 1}`, archGeo, matStoneDark);
        arch.position.set(ax, L.basinCenterY - 0.01 * S, sz * (L.baseD * 0.5 + 0.008 * S));
        animGroup.add(arch);

        if (ai !== 1) {
          const sideBoss = makeMesh(`coffin_side_boss_${sz > 0 ? 'f' : 'b'}_${ai + 1}`, bossGeo, matTrim);
          sideBoss.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
          sideBoss.position.set(ax, L.basinCenterY + 0.01 * S, sz * (L.baseD * 0.5 - 0.002 * S));
          animGroup.add(sideBoss);

          const sideRing = makeMesh(`coffin_side_ring_${sz > 0 ? 'f' : 'b'}_${ai + 1}`, ringGeo, matIron);
          sideRing.rotation.x = sz * 0.14;
          sideRing.position.set(ax, L.basinCenterY - 0.035 * S, sz * (L.baseD * 0.5 + 0.026 * S));
          animGroup.add(sideRing);
        }
      }
    }
    archGeo.dispose();
  }
  bossGeo.dispose();
  ringGeo.dispose();

  // Front gothic rune inscription decal on lower basin apron
  const matFriezeDecal = makeCanvasDecal('mat_coffin_frieze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(26, 28, 34, 0.85)';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C476';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.24 });

  mountSurfaceDecal('coffin_front_inscription', basinMesh, matFriezeDecal, [0.42 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.145 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Interior velvet burial lining & funerary sword/chalice relic
  const bedGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.055 * S, L.innerD - 0.024 * S, 0.016 * S, 2, 2.4);
  const velvetBed = markNamedPart(makeMesh('coffin_velvet_bed', bedGeo, matVelvet));
  velvetBed.position.set(0, L.cavityFloorY + 0.024 * S, 0);
  animGroup.add(velvetBed);
  bedGeo.dispose();

  const pillowGeo = makeRoundedBox(0.26 * S, 0.075 * S, L.innerD * 0.72, 0.028 * S, 2, 2.2);
  const velvetPillow = makeMesh('coffin_velvet_pillow', pillowGeo, matVelvet);
  velvetPillow.position.set(-L.innerW * 0.36, L.cavityFloorY + 0.072 * S, 0);
  velvetPillow.rotation.z = -0.14;
  animGroup.add(velvetPillow);
  pillowGeo.dispose();

  const relicY = L.cavityFloorY + 0.068 * S;
  const bladeLen = L.innerW * 0.52;
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.055 * S, 0.042 * S, 0.016 * S, 0.22));
  const relicBlade = markNamedPart(makeMesh('coffin_relic_blade', bladeGeo, matTrim));
  relicBlade.rotation.z = -Math.PI * 0.5;
  relicBlade.position.set(-0.08 * S, relicY, 0.02 * S);
  animGroup.add(relicBlade);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.22 * S, 0.008 * S, 1, 2.8));
  const relicGuard = makeMesh('coffin_relic_guard', guardGeo, matTrim);
  relicGuard.position.set(-0.08 * S, relicY, 0.02 * S);
  animGroup.add(relicGuard);
  guardGeo.dispose();

  const rGrip = 0.016 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [rGrip * 1.4, 0],
    [rGrip * 1.4, 0.032 * S],
    [rGrip, 0.045 * S],
    [rGrip, 0.19 * S],
    [0, 0.19 * S]
  ], 10);
  const relicGrip = makeMesh('coffin_relic_grip', gripGeo, matIron);
  relicGrip.rotation.z = Math.PI * 0.5;
  relicGrip.position.set(-0.08 * S, relicY, 0.02 * S);
  animGroup.add(relicGrip);
  gripGeo.dispose();

  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const relicGem = makeMesh('coffin_relic_gem', relicGemGeo, matRune, false);
  relicGem.position.set(-0.08 * S, relicY + 0.018 * S, 0.02 * S);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  const rChalice = 0.045 * S;
  const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rChalice * 0.85, 0],
    [rChalice * 0.72, 0.018 * S],
    [rChalice * 0.26, 0.045 * S],
    [rChalice * 0.28, 0.095 * S],
    [rChalice, 0.135 * S],
    [rChalice * 0.96, 0.185 * S],
    [0, 0.185 * S]
  ], 14));
  const relicChalice = makeMesh('coffin_relic_chalice', chaliceGeo, matTrim);
  relicChalice.position.set(L.innerW * 0.26, L.cavityFloorY + 0.052 * S, -L.innerD * 0.22);
  relicChalice.rotation.set(0.06, 0.4, -0.05);
  animGroup.add(relicChalice);
  chaliceGeo.dispose();

  // 6. Hinged vaulted stone lid (Zeroed Rest Pose via lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.baseW + 0.07 * S;
  const lidD = L.baseD + 0.07 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW * 0.94, L.lidH, lidD, lidD * 0.92, L.archH, {
    hollow: true,
    wallThickness: 0.045 * S
  });
  const lidMesh = markNamedPart(makeMesh('coffin_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.082 * S, 0.086 * S, L.lidH + 0.018 * S,
    lidD + 0.026 * S, lidD * 0.92 + 0.026 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.030 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`coffin_lid_band_${bIdx}`, bandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.028 * S, 0.008 * S, 1, 3.0));
  const lidHasp = makeMesh('coffin_lid_hasp', haspGeo, matTrim);
  lidHasp.position.set(0, -0.018 * S, L.baseD + 0.036 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  if (L.hasOrnateRelief) {
    const crownY = L.lidH + L.archH;
    const spineGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.baseW * 0.68, 0.042 * S, 0.125 * S, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.88 })
    );
    const reliefSpine = markNamedPart(makeMesh('coffin_lid_relief_spine', spineGeo, matStoneDark));
    reliefSpine.position.set(0, crownY + 0.012 * S, L.baseD * 0.5);
    lidOffset.add(reliefSpine);
    spineGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.145 * S, 0.048 * S, L.baseD * 0.54, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.88 })
    );
    const reliefCross = markNamedPart(makeMesh('coffin_lid_relief_cross', crossGeo, matStoneDark));
    reliefCross.position.set(-L.baseW * 0.12, crownY + 0.015 * S, L.baseD * 0.5);
    lidOffset.add(reliefCross);
    crossGeo.dispose();

    const rSeal = 0.115 * S;
    const sealDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rSeal, 0],
      [rSeal * 0.94, 0.024 * S],
      [rSeal * 0.80, 0.034 * S],
      [0, 0.034 * S]
    ], 16));
    const sealDisc = markNamedPart(makeMesh('coffin_lid_seal_boss', sealDiscGeo, matTrim));
    sealDisc.position.set(-L.baseW * 0.12, crownY + 0.032 * S, L.baseD * 0.5);
    lidOffset.add(sealDisc);
    sealDiscGeo.dispose();

    const matSealDecal = makeCanvasDecal('mat_coffin_seal_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2B2F38';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
        ctx2d.stroke();
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('coffin_lid_seal_emblem', sealDisc, matSealDecal, [rSeal * 1.48, rSeal * 1.48], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const crownGem = makeMesh('coffin_lid_crown_gem', crownGemGeo, matRune, false);
    crownGem.position.set(-L.baseW * 0.12, crownY + 0.072 * S, L.baseD * 0.5);
    lidOffset.add(crownGem);
    crownGemGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.095 * S, 0.085 * S, 0.095 * S, 0.018 * S, { segments: 2, smoothness: 2.3, taper: 0.72 })
    );
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fin = makeMesh(`coffin_lid_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matStoneDark);
        fin.position.set(
          sx * (lidW * 0.5 - 0.065 * S),
          L.lidH + 0.015 * S,
          L.baseD * 0.5 + sz * (lidD * 0.5 - 0.065 * S)
        );
        fin.rotation.y = (rand() - 0.5) * 0.06;
        lidOffset.add(fin);
      }
    }
    finialGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [L.baseW * 0.14, L.lidH + L.archH + 0.02 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthLowH, L.baseD * 0.5 + 0.085 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffin_body',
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