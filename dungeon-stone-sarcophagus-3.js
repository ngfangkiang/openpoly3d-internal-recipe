// Asset: dungeon_stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'dungeon_stone_sarcophagus',
  name: 'Dungeon Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'sarcophagus', 'tomb', 'stone', 'crypt', 'prop', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollowed sarcophagus interior for relic pickups or spectral VFX',
    slot_1: 'Head-side interior niche for crown, skull, or quest item pickup',
    slot_2: 'Foot-side interior niche for chalice, scroll, or treasure pickup',
    top_stack: 'Top center of closed stone lid for candles, offerings, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_crypt', 'gilded_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tombLength: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    tombTier: {
      type: 'select',
      group: 'structure',
      default: 'royal_brazier',
      options: ['royal_brazier', 'relic_vault', 'bare_crypt']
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
      label: 'Royal Granite Sarcophagus',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        tombLength: 2.05,
        tombTier: 'royal_brazier',
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Sealed Obsidian Crypt',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        tombLength: 1.75,
        tombTier: 'bare_crypt',
        openAmount: 0.0,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Gilded Tomb',
      values: {
        colorway: 'gilded_sandstone',
        accentColor: '',
        tombLength: 2.35,
        tombTier: 'royal_brazier',
        openAmount: 0.65,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Awakened Arcane Vault',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        tombLength: 2.10,
        tombTier: 'relic_vault',
        openAmount: 0.50,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sandstone Relic Vault',
      values: {
        colorway: 'gilded_sandstone',
        accentColor: '#FF9E2C',
        tombLength: 1.95,
        tombTier: 'relic_vault',
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'dungeon_iron_brazier',
    'crypt_skull_pedestal',
    'ancient_relic_sword',
    'stone_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeLatheProfile, makeDiamondBlade, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_crypt', 'gilded_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tombLength = clamp(options.tombLength, 1.75, 2.35, 2.05);
  const tombTier = pick(options.tombTier, ['royal_brazier', 'relic_vault', 'bare_crypt'], 'royal_brazier');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tombLength, tombTier, openAmount, nightMode, scale: scaleVal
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
    mossy_granite: {
      stone: '#737B84',
      stoneTrim: '#565E68',
      iron: '#363D46',
      brass: '#C99A49',
      velvet: '#6E2634',
      gold: '#E6B84C',
      glow: '#00E5FF',
      ember: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#454B56',
      stoneTrim: '#2E333C',
      iron: '#262B33',
      brass: '#9CA8B8',
      velvet: '#4B245A',
      gold: '#D8AE52',
      glow: '#FF3B6B',
      ember: '#00E5FF'
    },
    gilded_sandstone: {
      stone: '#B99E76',
      stoneTrim: '#8E734E',
      iron: '#4A3E33',
      brass: '#D9A742',
      velvet: '#7A232D',
      gold: '#F5C445',
      glow: '#FF9E2C',
      ember: '#FF7A29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const hasBraziers = tombTier === 'royal_brazier';
  const hasRelics = tombTier !== 'bare_crypt';
  const baseW = tombLength * S;
  const baseD = 0.88 * S;
  const plinthLowerH = 0.10 * S;
  const plinthUpperH = 0.09 * S;
  const plinthLowerW = baseW + (hasBraziers ? 0.48 * S : 0.32 * S);
  const plinthLowerD = baseD + 0.34 * S;
  const plinthUpperW = baseW + 0.16 * S;
  const plinthUpperD = baseD + 0.16 * S;
  const plinthTopY = plinthLowerH + plinthUpperH;
  const basinH = 0.54 * S;
  const wallThick = 0.10 * S;
  const recessDepth = 0.42 * S;
  const basinTopY = plinthTopY + basinH - 0.008 * S;
  const cavityFloorY = basinTopY - recessDepth;
  const lidW = baseW + 0.06 * S;
  const lidD = baseD + 0.06 * S;
  const lidBaseH = 0.11 * S;
  const lidArchH = 0.15 * S;
  const lidHingeY = basinTopY;
  const lidHingeZ = -baseD * 0.5;

  const L = strictLayout({
    S, hasBraziers, hasRelics, baseW, baseD,
    plinthLowerH, plinthUpperH, plinthLowerW, plinthLowerD, plinthUpperW, plinthUpperD, plinthTopY,
    basinH, wallThick, recessDepth, basinTopY, cavityFloorY,
    lidW, lidD, lidBaseH, lidArchH, lidHingeY, lidHingeZ
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.7, 2.45);
  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_tomb_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.05, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_tomb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGold = makeMat('mat_tomb_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_tomb_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRuneGlow = makeMat('mat_tomb_rune', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_tomb_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim) matByName.mat_tomb_trim.color.set(p.stoneTrim);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_brass) matByName.mat_tomb_brass.color.set(p.brass);
    if (matByName.mat_tomb_gold) matByName.mat_tomb_gold.color.set(p.gold);
    if (matByName.mat_tomb_velvet) matByName.mat_tomb_velvet.color.set(p.velvet);
    if (matByName.mat_tomb_rune) {
      matByName.mat_tomb_rune.color.set(gHex);
      setDayEmissive(matByName.mat_tomb_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_tomb_rune, gHex, 1.45);
    }
    if (matByName.mat_tomb_ember) {
      matByName.mat_tomb_ember.color.set(eHex);
      setDayEmissive(matByName.mat_tomb_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_tomb_ember, eHex, 1.55);
    }
  });

  // 1. Stepped Stone Plinth
  const lowerPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.022 * S, 2, smoothVal, 0.98)
  );
  const lowerPlinth = markNamedPart(makeMesh('plinth_lower', lowerPlinthGeo, matStoneTrim));
  lowerPlinth.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthUpperW, L.plinthUpperH + 0.01 * S, L.plinthUpperD, 0.018 * S, 2, smoothVal, 0.97)
  );
  const upperPlinth = markNamedPart(makeMesh('plinth_upper', upperPlinthGeo, matStone));
  upperPlinth.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.005 * S, 0);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  // 2. Hollow Sarcophagus Basin (+Y Recessed Cavity)
  const basinGeo = makeRecessedPanel(L.baseW, L.basinH, L.baseD, L.wallThick, L.recessDepth, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sarcophagus_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.plinthTopY + L.basinH * 0.5 - 0.008 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Velvet Funerary Cushion Inside Cavity
  const innerW = L.baseW - L.wallThick * 2 - 0.024 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.024 * S;
  const cushionGeo = makeRoundedBox(innerW, 0.056 * S, innerD, 0.018 * S, 2, 2.3);
  const cushionMesh = markNamedPart(makeMesh('interior_velvet_cushion', cushionGeo, matVelvet));
  cushionMesh.position.set(0, L.cavityFloorY + 0.028 * S, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  // 3. Corner Pilasters, Iron Brackets, Rivets & Cornice Molding
  const pilasterGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.125 * S, L.basinH + 0.016 * S, 0.125 * S, 0.016 * S, 2, smoothVal)
  );
  const bracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.142 * S, 0.058 * S, 0.142 * S, 0.010 * S, 1, 2.8)
  );
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.baseW * 0.5 - 0.036 * S);
      const pz = sz * (L.baseD * 0.5 - 0.036 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

      const pilaster = makeMesh(`basin_pilaster_${tag}`, pilasterGeo, matStoneTrim);
      pilaster.position.set(px, L.plinthTopY + L.basinH * 0.5 - 0.004 * S, pz);
      animGroup.add(pilaster);

      for (const [bIdx, by] of [[1, L.plinthTopY + 0.075 * S], [2, L.basinTopY - 0.075 * S]]) {
        const bracket = makeMesh(`basin_bracket_${tag}_${bIdx}`, bracketGeo, matIron);
        bracket.position.set(px, by, pz);
        animGroup.add(bracket);

        const rivet = makeMesh(`basin_rivet_${tag}_${bIdx}`, rivetGeo, matBrass);
        rivet.position.set(px + sx * 0.045 * S, by, pz + sz * 0.068 * S);
        animGroup.add(rivet);
      }
    }
  }
  pilasterGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Stepped Cornice Rails (inset cleanly between corner pilasters to avoid Z-fighting)
  const frontRailLen = L.baseW - 0.22 * S;
  const sideRailLen = L.baseD - 0.22 * S;
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontRailLen, 0.048 * S, 0.042 * S, 0.010 * S, 1, 2.6));
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, sideRailLen, 0.010 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`cornice_long_${sz > 0 ? 'f' : 'b'}`, frontRailGeo, matStoneTrim);
    rail.position.set(0, L.basinTopY - 0.030 * S, sz * (L.baseD * 0.5 + 0.012 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cornice_end_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matStoneTrim);
    rail.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.basinTopY - 0.030 * S, 0);
    animGroup.add(rail);
  }
  frontRailGeo.dispose();
  sideRailGeo.dispose();

  // End-Wall Sculpted Bosses & Forged Iron Pull Rings (±X)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.6));
  const rPullRing = 0.068 * S;
  const ringGeo = new THREE.TorusGeometry(rPullRing, 0.014 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`end_ring_boss_${sideTag}`, bossGeo, matBrass);
    boss.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.plinthTopY + L.basinH * 0.54, 0);
    animGroup.add(boss);

    const ring = makeMesh(`end_pull_ring_${sideTag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.baseW * 0.5 + 0.032 * S), L.plinthTopY + L.basinH * 0.45, 0);
    animGroup.add(ring);
  }
  bossGeo.dispose();
  ringGeo.dispose();

  // 4. Front Arcane Seal Plate (+Z) & Rear Forged Strap Hinges (-Z)
  const sealPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.11 * S, 0.09 * S], [0.11 * S, 0.09 * S],
      [0.095 * S, -0.07 * S], [0, -0.14 * S], [-0.095 * S, -0.07 * S]
    ],
    0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const sealPlate = markNamedPart(makeMesh('front_seal_plate', sealPlateGeo, matBrass));
  sealPlate.position.set(0, L.basinTopY - 0.11 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(sealPlate);
  sealPlateGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const sealGem = markNamedPart(makeMesh('front_seal_gem', sealGemGeo, matRuneGlow, false));
  sealGem.position.set(0, L.basinTopY - 0.11 * S, L.baseD * 0.5 + 0.038 * S);
  sealGem.scale.set(0.85, 1.25, 0.65);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  // Rear Strap Hinges (-Z) aligned strictly on hinge axis
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.24 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.11 * S, 8);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strap = makeMesh(`rear_hinge_strap_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.basinTopY - 0.12 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();

  // Carved Stone Rune Decals on Front (+Z) & Back (-Z) Walls
  const matRuneTabletDecal = makeCanvasDecal('mat_tomb_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B4048';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99A49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9EA7B3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 34);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.5);
    ctx2d.lineTo(w * 0.80, h * 0.5);
    ctx2d.moveTo(w * 0.5, 26);
    ctx2d.lineTo(w * 0.5, h - 26);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.18 });

  for (const [dIdx, dx] of [[1, -L.baseW * 0.25], [2, L.baseW * 0.25]]) {
    mountSurfaceDecal(`front_rune_tablet_${dIdx}`, basinMesh, matRuneTabletDecal, [0.46 * S, 0.22 * S], {
      face: '+z',
      offsetUV: [dx, -0.02 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }
  mountSurfaceDecal('rear_mason_crest', basinMesh, matRuneTabletDecal, [0.52 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Interior Ancient Relic Hoard (royal_brazier & relic_vault)
  if (L.hasRelics) {
    const relicBaseY = L.cavityFloorY + 0.056 * S;

    // Relic Broadsword lying across cushion
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.86 * S, 0.072 * S, 0.058 * S, 0.020 * S, 0.22));
    const swordGroup = markNamedPart(makeMesh('relic_sword_blade', bladeGeo, matBrass));
    swordGroup.rotation.set(0, 0, -Math.PI * 0.5);
    swordGroup.position.set(-0.20 * S, relicBaseY + 0.024 * S, 0.02 * S);
    animGroup.add(swordGroup);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.8));
    const guard = makeMesh('relic_sword_guard', guardGeo, matGold);
    guard.position.set(-0.20 * S, relicBaseY + 0.024 * S, 0.02 * S);
    animGroup.add(guard);
    guardGeo.dispose();

    const hiltGeo = makeLatheProfile([
      [0, -0.11 * S], [0.024 * S, -0.10 * S], [0.016 * S, -0.07 * S],
      [0.015 * S, 0.06 * S], [0.022 * S, 0.08 * S], [0, 0.09 * S]
    ], 10);
    const hilt = makeMesh('relic_sword_hilt', hiltGeo, matIron);
    hilt.rotation.z = Math.PI * 0.5;
    hilt.position.set(-0.30 * S, relicBaseY + 0.024 * S, 0.02 * S);
    animGroup.add(hilt);
    hiltGeo.dispose();

    // Royal Funerary Crown at head end (-X)
    const crownGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.105 * S, 0.045 * S], [0.118 * S, 0.085 * S],
      [0.095 * S, 0.090 * S], [0.082 * S, 0.020 * S], [0, 0.018 * S]
    ], 12);
    const crown = markNamedPart(makeMesh('relic_royal_crown', crownGeo, matGold));
    crown.position.set(-L.baseW * 0.28, relicBaseY - 0.004 * S, -0.04 * S);
    crown.rotation.set(0.08, 0.25, -0.06);
    animGroup.add(crown);
    crownGeo.dispose();

    // Funerary Chalice at foot end (+X)
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.018 * S, 0.032 * S],
      [0.016 * S, 0.092 * S], [0.062 * S, 0.132 * S], [0.068 * S, 0.185 * S],
      [0.056 * S, 0.185 * S], [0.046 * S, 0.130 * S], [0, 0.118 * S]
    ], 12);
    const chalice = markNamedPart(makeMesh('relic_chalice', chaliceGeo, matGold));
    chalice.position.set(L.baseW * 0.28, relicBaseY + 0.056 * S, -0.08 * S);
    chalice.rotation.set(0.18, 0.40, 1.38);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // Gold Coin Mound & Arcane Hoard Gems
    const hoardGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.2, scaleX: 1.55, scaleY: 0.34, scaleZ: 0.85, seed: 11
    });
    const hoard = makeMesh('relic_coin_mound', hoardGeo, matGold);
    hoard.position.set(0.16 * S, relicBaseY + 0.012 * S, 0.08 * S);
    animGroup.add(hoard);
    hoardGeo.dispose();

    const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (const [gi, gx, gz] of [[1, -0.10, 0.12], [2, 0.24, 0.10], [3, -0.34, 0.10]]) {
      const gem = makeMesh(`relic_gem_${gi}`, hoardGemGeo, matRuneGlow, false);
      gem.position.set(gx * S, relicBaseY + 0.045 * S, gz * S);
      gem.rotation.set(0.4 * gi, 0.6 * gi, 0.2 * gi);
      animGroup.add(gem);
    }
    hoardGemGeo.dispose();
  }

  // 6. Four Corner Wrought-Iron Braziers (royal_brazier — outside lid sweep width!)
  if (L.hasBraziers) {
    const brazierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.07 * S, 0.15 * S, 0.012 * S, 1, 2.5));
    const brazierStandGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.046 * S, 0.04 * S], [0.024 * S, 0.16 * S],
      [0.036 * S, 0.34 * S], [0.086 * S, 0.40 * S], [0.098 * S, 0.46 * S],
      [0.082 * S, 0.46 * S], [0.068 * S, 0.41 * S], [0, 0.39 * S]
    ], 10);
    const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));

    const bxAbs = L.baseW * 0.5 + 0.165 * S;
    const bzAbs = L.baseD * 0.5 + 0.095 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * bxAbs;
        const bz = sz * bzAbs;

        const collar = makeMesh(`brazier_collar_${tag}`, brazierCollarGeo, matStoneTrim);
        collar.position.set(bx, L.plinthLowerH + 0.025 * S, bz);
        animGroup.add(collar);

        const stand = makeMesh(`brazier_stand_${tag}`, brazierStandGeo, matIron);
        stand.position.set(bx, L.plinthLowerH + 0.052 * S, bz);
        animGroup.add(stand);

        const ember = makeMesh(`brazier_ember_${tag}`, emberCoreGeo, matEmber, false);
        ember.position.set(bx, L.plinthLowerH + 0.48 * S, bz);
        ember.scale.set(1.0, 1.35, 1.0);
        ember.rotation.y = rand() * Math.PI;
        animGroup.add(ember);
      }
    }
    brazierCollarGeo.dispose();
    brazierStandGeo.dispose();
    emberCoreGeo.dispose();
  }

  // 7. Articulated Heavy Stone Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidCenterZ = L.baseD * 0.5;
  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidBaseH, L.lidD, L.lidD * 0.90, L.lidArchH, {
    hollow: true,
    wallThickness: 0.048 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidBaseH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Hollow Iron Lid Straps (zero interior clipping)
  const bandGeo = bakeConvexEdgeHighlight(
    makeVaultedChestBox(
      0.082 * S, 0.086 * S, L.lidBaseH + 0.016 * S,
      L.lidD + 0.022 * S, L.lidD * 0.90 + 0.022 * S, L.lidArchH + 0.016 * S,
      { hollow: true, wallThickness: 0.032 * S }
    )
  );
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`lid_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(bx, L.lidBaseH * 0.5, lidCenterZ);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Front Lid Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const lidHasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  lidHasp.position.set(0, -0.012 * S, L.baseD + 0.032 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Sculpted Lid Ridge / Effigy Top Detail (tier-driven silhouette)
  const ridgeTopY = L.lidBaseH + L.lidArchH;
  const ridgeSlabGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 0.72, 0.046 * S, L.baseD * 0.42, 0.012 * S, 2, smoothVal)
  );
  const ridgeSlab = markNamedPart(makeMesh('lid_ridge_tablet', ridgeSlabGeo, matStoneTrim));
  ridgeSlab.position.set(0, ridgeTopY + 0.006 * S, lidCenterZ);
  lidOffset.add(ridgeSlab);
  ridgeSlabGeo.dispose();

  if (tombTier === 'royal_brazier') {
    // Stylized Carved Guardian Effigy Relief (Helm + Pauldrons + Crossed Sword)
    const helmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.20 * S, 0.042 * S, 2, 2.3, 0.90));
    const effigyHelm = markNamedPart(makeMesh('lid_effigy_helm', helmGeo, matStone));
    effigyHelm.position.set(-L.baseW * 0.22, ridgeTopY + 0.068 * S, lidCenterZ);
    lidOffset.add(effigyHelm);
    helmGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.16 * S, 0.008 * S, 1, 2.6));
    const visor = makeMesh('lid_effigy_visor', visorGeo, matBrass);
    visor.position.set(-L.baseW * 0.22, ridgeTopY + 0.095 * S, lidCenterZ);
    lidOffset.add(visor);
    visorGeo.dispose();

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.16 * S, 0.14 * S], [0.16 * S, 0.14 * S], [0.13 * S, -0.10 * S], [0, -0.20 * S], [-0.13 * S, -0.10 * S]],
      0.048 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
    ));
    const shield = markNamedPart(makeMesh('lid_effigy_shield', shieldGeo, matStone));
    shield.rotation.y = Math.PI * 0.5;
    shield.position.set(0.06 * S, ridgeTopY + 0.042 * S, lidCenterZ);
    lidOffset.add(shield);
    shieldGeo.dispose();

    const effigyBladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.76 * S, 0.068 * S, 0.056 * S, 0.022 * S, 0.20));
    const effigyBlade = makeMesh('lid_effigy_sword', effigyBladeGeo, matBrass);
    effigyBlade.rotation.z = -Math.PI * 0.5;
    effigyBlade.position.set(-0.08 * S, ridgeTopY + 0.072 * S, lidCenterZ);
    lidOffset.add(effigyBlade);
    effigyBladeGeo.dispose();

    const effigyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const effigyGem = makeMesh('lid_effigy_gem', effigyGemGeo, matRuneGlow, false);
    effigyGem.position.set(0.06 * S, ridgeTopY + 0.084 * S, lidCenterZ);
    effigyGem.scale.set(1.0, 0.65, 1.0);
    lidOffset.add(effigyGem);
    effigyGemGeo.dispose();
  } else if (tombTier === 'relic_vault') {
    const lidRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    const lidRune = makeMesh('lid_arcane_core', lidRuneGeo, matRuneGlow, false);
    lidRune.position.set(0, ridgeTopY + 0.048 * S, lidCenterZ);
    lidRune.scale.set(1.6, 0.55, 1.1);
    lidOffset.add(lidRune);
    lidRuneGeo.dispose();

    mountSurfaceDecal('lid_top_rune_decal', ridgeSlab, matRuneTabletDecal, [0.92 * S, 0.28 * S], {
      face: '+y',
      surfaceOffset: 0.005 * S,
      parent: lidOffset
    });
  } else {
    // bare_crypt: heavy diagonal wrought-iron binding chains across the stone slab
    makeStrutBetween(
      'lid_crypt_chain_1',
      [-L.baseW * 0.30, ridgeTopY + 0.024 * S, lidCenterZ - L.baseD * 0.22],
      [L.baseW * 0.30, ridgeTopY + 0.024 * S, lidCenterZ + L.baseD * 0.22],
      0.018 * S, matIron, { parent: lidOffset, embed: 0.012 * S }
    );
    makeStrutBetween(
      'lid_crypt_chain_2',
      [-L.baseW * 0.30, ridgeTopY + 0.024 * S, lidCenterZ + L.baseD * 0.22],
      [L.baseW * 0.30, ridgeTopY + 0.024 * S, lidCenterZ - L.baseD * 0.22],
      0.018 * S, matIron, { parent: lidOffset, embed: 0.012 * S }
    );
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.24, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, ridgeTopY + 0.09 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerPlinth, upperPlinth, basinMesh], {
    name: 'col_sarcophagus_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sarcophagus_lid',
    type: 'box',
    parentNode: lidOffset,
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