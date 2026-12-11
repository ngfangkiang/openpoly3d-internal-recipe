// Asset: shrine_of_chance | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Shrine of Chance with stepped stone dais, twin steles,
// spinning brass fate wheel, levitating crystal core, offering basin & braziers.

export const meta = {
  id: 'shrine_of_chance',
  name: 'Shrine of Chance',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'gameplay_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'altar', 'chance', 'roguelike', 'fortune', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    offering_slot: 'Center of the front offering basin for coins, relics, or quest items',
    top_stack: 'Crown finial perch at top center of the shrine canopy',
    core_fx: 'Center of the levitating fate crystal for ambient aura or gamble VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_sanctuary',
      options: ['gilded_sanctuary', 'mossy_ruin', 'obsidian_gambler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.55,
      step: 0.05
    },
    hasSideBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOfferings: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Gilded Sanctuary Shrine',
      values: {
        colorway: 'gilded_sanctuary',
        accentColor: '',
        shrineHeight: 2.10,
        hasSideBraziers: true,
        hasOfferings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Weathered Wayside Altar',
      values: {
        colorway: 'mossy_ruin',
        accentColor: '',
        shrineHeight: 1.65,
        hasSideBraziers: false,
        hasOfferings: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Fortune Monolith',
      values: {
        colorway: 'gilded_sanctuary',
        accentColor: '',
        shrineHeight: 2.55,
        hasSideBraziers: true,
        hasOfferings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Gambler Shrine',
      values: {
        colorway: 'obsidian_gambler',
        accentColor: '#00E5FF',
        shrineHeight: 2.15,
        hasSideBraziers: true,
        hasOfferings: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Mossy Relic Shrine',
      values: {
        colorway: 'mossy_ruin',
        accentColor: '#FF9E2C',
        shrineHeight: 1.85,
        hasSideBraziers: false,
        hasOfferings: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dungeon_offering_brazier',
    'arcane_loot_chest',
    'gold_coin_pouch',
    'runic_waystone_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_sanctuary', 'mossy_ruin', 'obsidian_gambler'], 'gilded_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.65, 2.55, 2.10);
  const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
  const hasOfferings = options.hasOfferings !== undefined ? Boolean(options.hasOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, hasSideBraziers, hasOfferings, nightMode, scale: scaleVal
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
    gilded_sanctuary: {
      stone: '#7D8591',
      stoneDark: '#535B67',
      brass: '#D8A64A',
      iron: '#39404A',
      cloth: '#B83948',
      gold: '#F5BE41',
      glow: '#FF9E2C',
      ember: '#FF7A24'
    },
    mossy_ruin: {
      stone: '#737D78',
      stoneDark: '#4D5852',
      brass: '#B89A58',
      iron: '#3B423F',
      cloth: '#3A7D56',
      gold: '#E3B34C',
      glow: '#42E695',
      ember: '#FF9E2C'
    },
    obsidian_gambler: {
      stone: '#484D5B',
      stoneDark: '#2E323D',
      brass: '#D49F4E',
      iron: '#242830',
      cloth: '#7A3264',
      gold: '#F2B83B',
      glow: '#00E5FF',
      ember: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_sanctuary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const plinth1H = 0.14 * S;
  const plinth2H = 0.13 * S;
  const daisTopY = plinth1H + plinth2H;
  const altarH = 0.56 * S;
  const altarW = 0.72 * S;
  const altarD = 0.54 * S;
  const altarTopY = daisTopY + altarH;
  const archSpanH = Math.max(0.62 * S, totalH - altarTopY - 0.34 * S);
  const steleW = 0.17 * S;
  const steleD = 0.22 * S;
  const steleHalfX = 0.35 * S;
  const archTopY = altarTopY + archSpanH;
  const canopyH = 0.19 * S;
  const finialBaseY = archTopY + canopyH;
  const wheelCenterY = altarTopY + archSpanH * 0.52;
  const rPlinth1 = 0.68 * S;
  const rPlinth2 = 0.54 * S;
  const rWheel = Math.min(0.24 * S, archSpanH * 0.34);
  const rCrystal = rWheel * 0.36;
  const rBasin = 0.19 * S;
  const rBrazier = 0.11 * S;
  const rRivet = 0.013 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, totalH, plinth1H, plinth2H, daisTopY,
    altarH, altarW, altarD, altarTopY,
    archSpanH, steleW, steleD, steleHalfX, archTopY, canopyH, finialBaseY,
    wheelCenterY, rPlinth1, rPlinth2, rWheel, rCrystal, rBasin, rBrazier, rRivet,
    smoothVal, hasSideBraziers, hasOfferings
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_shrine_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_shrine_crystal', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_shrine_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.22, metalness: 0.08,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.35 : 0.32,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.35,
    nightUseAccent: false
  });
  const matDice = makeMat('mat_shrine_dice', 'primary_surface', {
    color: '#F4ECDC', roughness: 0.42, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_sanctuary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_gold) matByName.mat_shrine_gold.color.set(p.gold);
    if (matByName.mat_shrine_crystal) {
      matByName.mat_shrine_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_shrine_crystal, gHex, 0.28);
      setNightEmissive(matByName.mat_shrine_crystal, gHex, 1.45);
    }
    if (matByName.mat_shrine_ember) {
      matByName.mat_shrine_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_shrine_ember, p.ember, 0.32);
      setNightEmissive(matByName.mat_shrine_ember, p.ember, 1.35);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Forged Corner Brackets
  const plinthGroup = makeGroup('shrine_plinth_group');
  animGroup.add(plinthGroup);

  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth1, 0],
    [L.rPlinth1, L.plinth1H * 0.72],
    [L.rPlinth1 * 0.94, L.plinth1H],
    [0, L.plinth1H]
  ], 8)));
  const plinth1Mesh = markNamedPart(makeMesh('shrine_plinth_lower', plinth1Geo, matStoneDark));
  plinth1Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth2, 0],
    [L.rPlinth2, L.plinth2H * 0.74],
    [L.rPlinth2 * 0.93, L.plinth2H],
    [0, L.plinth2H]
  ], 8)));
  const plinth2Mesh = markNamedPart(makeMesh('shrine_plinth_upper', plinth2Geo, matStone));
  plinth2Mesh.position.set(0, L.plinth1H - 0.012 * S, 0);
  plinth2Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinth1H * 0.86, 0.075 * S, 0.012 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.sin(ang) * (L.rPlinth1 * 0.88);
    const cz = Math.cos(ang) * (L.rPlinth1 * 0.88);
    const clampMesh = makeMesh(`plinth_bracket_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(cx, L.plinth1H * 0.44, cz);
    clampMesh.rotation.y = ang;
    plinthGroup.add(clampMesh);

    const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(ang) * (L.rPlinth1 * 0.94), L.plinth1H * 0.56, Math.cos(ang) * (L.rPlinth1 * 0.94));
    plinthGroup.add(rv);
  }
  clampGeo.dispose();

  // 2. Central Tapered Altar Pedestal, Velvet Runner & Rear Rune Tablet
  const altarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.altarW, L.altarH, L.altarD, 0.032 * S, 2, L.smoothVal, 0.88
  ));
  const altarMesh = markNamedPart(makeMesh('shrine_altar_pedestal', altarGeo, matStone));
  altarMesh.position.set(0, L.daisTopY + L.altarH * 0.5 - 0.014 * S, 0);
  animGroup.add(altarMesh);
  altarGeo.dispose();

  const altarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.altarW * 1.06, 0.068 * S, L.altarD * 1.08, 0.018 * S, 2, L.smoothVal
  ));
  const altarCapMesh = markNamedPart(makeMesh('shrine_altar_mensa', altarCapGeo, matStoneDark));
  altarCapMesh.position.set(0, L.altarTopY - 0.018 * S, 0);
  animGroup.add(altarCapMesh);
  altarCapGeo.dispose();

  const runnerGeo = makeRoundedBox(0.24 * S, L.altarH * 0.72, 0.022 * S, 0.008 * S, 2, L.smoothVal);
  const runnerMesh = markNamedPart(makeMesh('shrine_altar_runner', runnerGeo, matCloth));
  runnerMesh.position.set(0, L.daisTopY + L.altarH * 0.48, L.altarD * 0.50 + 0.004 * S);
  runnerMesh.rotation.x = -0.055;
  animGroup.add(runnerMesh);
  runnerGeo.dispose();

  const runnerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const runnerTrim = makeMesh('shrine_runner_trim', runnerTrimGeo, matBrass);
  runnerTrim.position.set(0, L.daisTopY + L.altarH * 0.14, L.altarD * 0.51 + 0.016 * S);
  animGroup.add(runnerTrim);
  runnerTrimGeo.dispose();

  // Front Chance Emblem Decal on Altar Runner
  const matChanceCrest = makeCanvasDecal('mat_shrine_chance_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A1D24';
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B44D';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    // Stylized lucky star / fortune diamond
    ctx2d.fillStyle = '#F7C948';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.64, h * 0.44);
    ctx2d.lineTo(w * 0.80, h * 0.50);
    ctx2d.lineTo(w * 0.64, h * 0.56);
    ctx2d.lineTo(w * 0.5, h - 74);
    ctx2d.lineTo(w * 0.36, h * 0.56);
    ctx2d.lineTo(w * 0.20, h * 0.50);
    ctx2d.lineTo(w * 0.36, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4D2';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORTUNA', w * 0.5, h - 42, w - 56);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('shrine_front_emblem', runnerMesh, matChanceCrest, [0.18 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Recessed Rear Rune Tablet & Buttress Fin
  const rearTabletGeo = makeRecessedPanel(0.36 * S, 0.34 * S, 0.055 * S, 0.042 * S, 0.026 * S, 0.008 * S, { face: '-z' });
  const rearTablet = markNamedPart(makeMesh('shrine_rear_rune_tablet', rearTabletGeo, matStoneDark));
  rearTablet.position.set(0, L.daisTopY + L.altarH * 0.50, -L.altarD * 0.50 - 0.010 * S);
  animGroup.add(rearTablet);
  rearTabletGeo.dispose();

  const rearRuneCore = makeMesh('shrine_rear_rune_medallion', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matBrass);
  rearRuneCore.scale.set(1.0, 1.25, 0.45);
  rearRuneCore.position.set(0, L.daisTopY + L.altarH * 0.50, -L.altarD * 0.50 - 0.020 * S);
  animGroup.add(rearRuneCore);

  // 3. Twin Carved Steles, Archway Canopy & Finial Spire
  const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW, L.archSpanH, L.steleD, 0.022 * S, 2, L.smoothVal, 0.90));
  const steleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 1.26, 0.065 * S, L.steleD * 1.24, 0.014 * S, 2, L.smoothVal));
  const steleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 1.32, 0.072 * S, L.steleD * 1.28, 0.015 * S, 2, L.smoothVal));
  const steleBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 1.10, 0.042 * S, L.steleD * 1.12, 0.009 * S, 1, 2.6));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.steleHalfX;

    const sBase = makeMesh(`shrine_stele_base_${tag}`, steleBaseGeo, matStoneDark);
    sBase.position.set(xPos, L.altarTopY + 0.022 * S, -0.02 * S);
    animGroup.add(sBase);

    const stele = markNamedPart(makeMesh(`shrine_stele_${tag}`, steleGeo, matStone));
    stele.position.set(xPos, L.altarTopY + L.archSpanH * 0.5, -0.02 * S);
    stele.rotation.z = sx * (0.012 + rand() * 0.008);
    animGroup.add(stele);

    const sBand = makeMesh(`shrine_stele_band_${tag}`, steleBandGeo, matBrass);
    sBand.position.set(xPos, L.altarTopY + L.archSpanH * 0.52, -0.02 * S);
    animGroup.add(sBand);

    const sCap = makeMesh(`shrine_stele_cap_${tag}`, steleCapGeo, matStoneDark);
    sCap.position.set(xPos, L.archTopY - 0.018 * S, -0.02 * S);
    animGroup.add(sCap);

    const rFront = makeMesh(`shrine_stele_rivet_${tag}_${idx + 1}`, rivetGeo, matGold);
    rFront.position.set(xPos, L.altarTopY + L.archSpanH * 0.52, L.steleD * 0.56 - 0.01 * S);
    animGroup.add(rFront);
  }
  steleGeo.dispose(); steleBaseGeo.dispose(); steleCapGeo.dispose(); steleBandGeo.dispose();

  // Vaulted Arch Lintel & Top-Down Detailed Canopy
  const archW = L.steleHalfX * 2 + L.steleW * 1.85;
  const archPts = [
    [-archW * 0.50, 0],
    [-archW * 0.44, L.canopyH * 0.85],
    [-archW * 0.22, L.canopyH * 1.18],
    [0, L.canopyH * 1.32],
    [archW * 0.22, L.canopyH * 1.18],
    [archW * 0.44, L.canopyH * 0.85],
    [archW * 0.50, 0],
    [archW * 0.34, 0],
    [archW * 0.20, L.canopyH * 0.34],
    [0, L.canopyH * 0.46],
    [-archW * 0.20, L.canopyH * 0.34],
    [-archW * 0.34, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.steleD * 1.48, 0.022 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const archMesh = markNamedPart(makeMesh('shrine_arch_canopy', archGeo, matStoneDark));
  archMesh.position.set(0, L.archTopY - 0.016 * S, -0.02 * S);
  animGroup.add(archMesh);
  archGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(archW * 0.58, 0.056 * S, L.steleD * 1.16, 0.016 * S, 2, L.smoothVal, 0.84));
  const ridgeCap = markNamedPart(makeMesh('shrine_canopy_ridge', ridgeCapGeo, matBrass));
  ridgeCap.position.set(0, L.finialBaseY + 0.032 * S, -0.02 * S);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.062 * S, 0.035 * S],
    [0.036 * S, 0.075 * S],
    [0.052 * S, 0.115 * S],
    [0.026 * S, 0.175 * S],
    [0.008 * S, 0.235 * S],
    [0, 0.255 * S]
  ], 12));
  const finialMesh = markNamedPart(makeMesh('shrine_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.finialBaseY + 0.048 * S, -0.02 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // Hero Asymmetry: Left-side hanging lucky brass bell under the arch eave (+X)
  const bellArm = makeStrutBetween(
    'shrine_bell_bracket',
    [L.steleHalfX + L.steleW * 0.45, L.archTopY - 0.01 * S, 0.02 * S],
    [L.steleHalfX + L.steleW * 0.96, L.archTopY - 0.05 * S, 0.05 * S],
    0.012 * S, matIron, { embed: 0.018 * S, parent: animGroup }
  );
  bellArm.castShadow = true;

  const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.095 * S],
    [0.018 * S, 0.088 * S],
    [0.032 * S, 0.055 * S],
    [0.046 * S, 0.012 * S],
    [0.054 * S, 0],
    [0.038 * S, 0],
    [0, 0.016 * S]
  ], 12));
  const bellMesh = markNamedPart(makeMesh('shrine_lucky_bell', bellGeo, matGold));
  bellMesh.position.set(L.steleHalfX + L.steleW * 0.94, L.archTopY - 0.145 * S, 0.05 * S);
  bellMesh.rotation.z = 0.08;
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // 4. Spinning Brass Fate Wheel & Levitating Chance Crystal Core
  // Mechanical axle struts connecting wheel housing cleanly to both steles
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `wheel_axle_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.steleHalfX, L.wheelCenterY, -0.02 * S],
      [sx * (L.rWheel * 0.88), L.wheelCenterY, -0.02 * S],
      0.016 * S, matIron, { embed: 0.022 * S, parent: animGroup }
    );
  }

  const fateWheelPivot = markNamedPart(mountPivotAtLocal('fate_wheel_pivot', animGroup, [0, L.wheelCenterY, -0.02 * S], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'z' }
  }));
  const wheelOffset = makeOffsetGroup(fateWheelPivot, 'fate_wheel_offset', { rot: [0, 0, Math.PI / 8] });

  const cogPts = makeCogPoints(12, L.rWheel, L.rWheel * 0.84, 0.46);
  const holePts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    holePts.push([Math.cos(a) * (L.rWheel * 0.66), Math.sin(a) * (L.rWheel * 0.66)]);
  }
  const wheelRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.044 * S, 0.008 * S, {
    axis: 'z', bevelSegments: 1, holes: [holePts]
  }));
  const wheelRing = markNamedPart(makeMesh('shrine_fate_wheel_ring', wheelRingGeo, matBrass));
  wheelOffset.add(wheelRing);
  wheelRingGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const pip = makeMesh(`fate_wheel_pip_${i + 1}`, rivetGeo, matCrystal, false);
    pip.position.set(Math.cos(ang) * (L.rWheel * 0.76), Math.sin(ang) * (L.rWheel * 0.76), 0.026 * S);
    wheelOffset.add(pip);

    const pipBack = makeMesh(`fate_wheel_pip_back_${i + 1}`, rivetGeo, matCrystal, false);
    pipBack.position.set(Math.cos(ang) * (L.rWheel * 0.76), Math.sin(ang) * (L.rWheel * 0.76), -0.026 * S);
    wheelOffset.add(pipBack);
  }

  // Energy Core Pivot (Standard Hardware Contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wheelCenterY, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.8 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
  const crystalMesh = markNamedPart(makeMesh('shrine_chance_crystal', crystalGeo, matCrystal, false));
  crystalMesh.scale.set(0.86, 1.48, 0.86);
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // Inner brass core collar ring around crystal
  const coreHaloGeo = new THREE.TorusGeometry(L.rCrystal * 1.18, 0.009 * S, 8, 18);
  const coreHalo = makeMesh('shrine_crystal_collar', coreHaloGeo, matGold, false);
  coreHalo.rotation.x = Math.PI / 2;
  coreHalo.userData.allowFloat = true;
  corePivot.add(coreHalo);
  coreHaloGeo.dispose();

  // 5. Front Sculpted Offering Basin & Lucky Coin/Dice Offerings
  const basinY = L.altarTopY + 0.015 * S;
  const basinZ = L.altarD * 0.24;
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBasin * 0.56, 0],
    [L.rBasin * 0.44, 0.032 * S],
    [L.rBasin * 0.88, 0.068 * S],
    [L.rBasin, 0.115 * S],
    [L.rBasin * 0.84, 0.118 * S],
    [L.rBasin * 0.68, 0.068 * S],
    [0, 0.056 * S]
  ], 16));
  const basinMesh = markNamedPart(makeMesh('shrine_offering_basin', basinGeo, matBrass));
  basinMesh.position.set(0, basinY - 0.012 * S, basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Circular fortune dial inlaid inside empty basin floor (visible when offerings off)
  const matBasinDial = makeCanvasDecal('mat_basin_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B44D';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F7C948';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.30 });

  const basinFloorDisc = makeMesh('shrine_basin_inlay', new THREE.CylinderGeometry(L.rBasin * 0.54, L.rBasin * 0.54, 0.012 * S, 16), matStoneDark);
  basinFloorDisc.position.set(0, basinY + 0.048 * S, basinZ);
  animGroup.add(basinFloorDisc);
  mountSurfaceDecal('shrine_basin_dial', basinFloorDisc, matBasinDial, [L.rBasin * 0.94, L.rBasin * 0.94], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (L.hasOfferings) {
    const coinMoundGeo = makeSmoothBlob(L.rBasin * 0.56, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.02, seed: 19
    });
    const coinMound = markNamedPart(makeMesh('shrine_offering_coins', coinMoundGeo, matGold));
    coinMound.position.set(0, basinY + 0.072 * S, basinZ);
    animGroup.add(coinMound);
    coinMoundGeo.dispose();

    // Two chunky lucky dice resting in the basin & on the front-right plinth step
    const dieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.011 * S, 2, 2.35));
    const die1 = markNamedPart(makeMesh('shrine_lucky_die_basin', dieGeo, matDice));
    die1.position.set(0.048 * S, basinY + 0.105 * S, basinZ + 0.025 * S);
    die1.rotation.set(0.24, 0.62, -0.18);
    animGroup.add(die1);

    // Asymmetrical votive coin pouch & second lucky die on right plinth step (-X)
    const pouchGeo = makeSmoothBlob(0.082 * S, {
      wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.0, scaleY: 0.92, scaleZ: 0.94, seed: 31
    });
    const pouch = markNamedPart(makeMesh('shrine_votive_pouch', pouchGeo, matCloth));
    pouch.position.set(-L.altarW * 0.42, L.daisTopY + 0.058 * S, L.altarD * 0.56);
    animGroup.add(pouch);
    pouchGeo.dispose();

    const pouchTie = makeMesh('shrine_pouch_tie', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 12), matGold);
    pouchTie.rotation.x = Math.PI / 2;
    pouchTie.position.set(-L.altarW * 0.42, L.daisTopY + 0.108 * S, L.altarD * 0.56);
    animGroup.add(pouchTie);

    const die2 = makeMesh('shrine_lucky_die_step', dieGeo, matDice);
    die2.position.set(-L.altarW * 0.24, L.daisTopY + 0.024 * S, L.altarD * 0.68);
    die2.rotation.set(0, 0.45, 0);
    animGroup.add(die2);
    dieGeo.dispose();
  }

  // 6. Optional Twin Cantilevered Side Braziers (Structure Knob)
  if (L.hasSideBraziers) {
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.36, 0],
      [L.rBrazier * 0.54, 0.045 * S],
      [L.rBrazier * 1.04, 0.115 * S],
      [L.rBrazier * 0.92, 0.125 * S],
      [L.rBrazier * 0.62, 0.068 * S],
      [0, 0.062 * S]
    ], 12));
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 43
    });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.steleHalfX + L.steleW * 0.5 + 0.19 * S);
      const by = L.altarTopY + L.archSpanH * 0.46;

      makeStrutBetween(
        `brazier_arm_upper_${tag}`,
        [sx * L.steleHalfX, by + 0.02 * S, -0.01 * S],
        [bx, by, -0.01 * S],
        0.018 * S, matIron, { embed: 0.024 * S, parent: animGroup }
      );
      makeStrutBetween(
        `brazier_arm_brace_${tag}`,
        [sx * L.steleHalfX, by - 0.16 * S, -0.01 * S],
        [bx - sx * 0.03 * S, by - 0.01 * S, -0.01 * S],
        0.014 * S, matIron, { embed: 0.022 * S, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`shrine_brazier_${tag}`, brazierGeo, matIron));
      bowl.position.set(bx, by - 0.01 * S, -0.01 * S);
      animGroup.add(bowl);

      const ember = makeMesh(`shrine_brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.position.set(bx, by + 0.088 * S, -0.01 * S);
      animGroup.add(ember);
    }
    brazierGeo.dispose();
    emberGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('offering_slot', animGroup, [0, basinY + 0.095 * S, basinZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.finialBaseY + 0.30 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([altarMesh, archMesh], {
    name: 'col_shrine_monolith',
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