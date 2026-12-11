// Asset: arena_chalice_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'arena_chalice_stand',
  name: 'Arena Chalice Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactable_shrine', 'light_source', 'customizable_colorway'],
  sceneTags: ['arena', 'chalice', 'trophy', 'pedestal', 'dungeon', 'ceremonial', 'brazier'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chalice bowl for champion relics, flames, or pickup items',
    top_stack: 'Above chalice rim for status VFX, floating trophies, or crown emblems'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_marble',
      options: ['imperial_marble', 'obsidian_arena', 'sunforged_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.45,
      step: 0.05
    },
    hasSideBanners: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasEmberCore: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Champion Stand',
      values: { colorway: 'imperial_marble', accentColor: '', pedestalHeight: 1.05, hasSideBanners: true, hasEmberCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Plinth',
      values: { colorway: 'sunforged_sandstone', accentColor: '', pedestalHeight: 0.75, hasSideBanners: false, hasEmberCore: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Colosseum Altar',
      values: { colorway: 'imperial_marble', accentColor: '#FF9E2C', pedestalHeight: 1.40, hasSideBanners: true, hasEmberCore: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Obsidian Night Brazier',
      values: { colorway: 'obsidian_arena', accentColor: '#00E5FF', pedestalHeight: 1.10, hasSideBanners: true, hasEmberCore: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Ceremonial Trophy',
      values: { colorway: 'sunforged_sandstone', accentColor: '#FF3B6B', pedestalHeight: 1.30, hasSideBanners: false, hasEmberCore: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_champion_shield',
    'colosseum_brazier_pillar',
    'gladiator_weapon_rack',
    'arena_victory_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_marble', 'obsidian_arena', 'sunforged_sandstone'], 'imperial_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.45, 1.05);
  const hasSideBanners = options.hasSideBanners !== undefined ? Boolean(options.hasSideBanners) : true;
  const hasEmberCore = options.hasEmberCore !== undefined ? Boolean(options.hasEmberCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasSideBanners, hasEmberCore, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    imperial_marble: {
      stone: '#8C929B',
      stoneDark: '#5E6570',
      gold: '#E5B44B',
      bronze: '#484D57',
      cloth: '#B83242',
      ember: '#FF9E2C'
    },
    obsidian_arena: {
      stone: '#3D424D',
      stoneDark: '#262A33',
      gold: '#C49A48',
      bronze: '#2F3640',
      cloth: '#31579E',
      ember: '#00E5FF'
    },
    sunforged_sandstone: {
      stone: '#C9A878',
      stoneDark: '#8F714A',
      gold: '#F0BC42',
      bronze: '#5A4332',
      cloth: '#2E7850',
      ember: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_marble;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const hPlinth1 = 0.085 * S;
  const hPlinth2 = 0.075 * S;
  const rPlinth1 = 0.36 * S;
  const rPlinth2 = 0.285 * S;
  const hCap = 0.088 * S;
  const rCap = 0.275 * S;
  const hCushion = 0.052 * S;
  const colBotY = hPlinth1 + hPlinth2 - 0.012 * S;
  const colTopY = Math.max(colBotY + 0.28 * S, pedH - hCap - hCushion);
  const colH = colTopY - colBotY;
  const rColBot = 0.195 * S;
  const rColMid = 0.155 * S;
  const rColTop = 0.185 * S;
  const capCenterY = colTopY + hCap * 0.44;
  const cushionY = colTopY + hCap + hCushion * 0.36;
  const chaliceBaseY = cushionY + hCushion * 0.34;
  const chaliceH = 0.45 * S;
  const rBowl = 0.215 * S;
  const chaliceTopY = chaliceBaseY + chaliceH;

  const L = strictLayout({
    S, pedH, hPlinth1, hPlinth2, rPlinth1, rPlinth2,
    hCap, rCap, hCushion, colBotY, colTopY, colH,
    rColBot, rColMid, rColTop, capCenterY, cushionY,
    chaliceBaseY, chaliceH, rBowl, chaliceTopY
  });

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_stand_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matGold = makeMat('mat_chalice_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_stand_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_chalice_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_marble;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_stone_dark) matByName.mat_stand_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_chalice_gold) matByName.mat_chalice_gold.color.set(p.gold);
    if (matByName.mat_stand_bronze) matByName.mat_stand_bronze.color.set(p.bronze);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_chalice_ember) {
      matByName.mat_chalice_ember.color.set(eHex);
      setDayEmissive(matByName.mat_chalice_ember, eHex, 0.26);
      setNightEmissive(matByName.mat_chalice_ember, eHex, 1.45);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth1), L.hPlinth1, 0.012 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const plinth1 = markNamedPart(makeMesh('plinth_base_tier', plinth1Geo, matStoneDark));
  plinth1.position.set(0, L.hPlinth1 * 0.5, 0);
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth2), L.hPlinth2 + 0.010 * S, 0.010 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinth2 = markNamedPart(makeMesh('plinth_upper_tier', plinth2Geo, matStone));
  plinth2.position.set(0, L.hPlinth1 + L.hPlinth2 * 0.5 - 0.005 * S, 0);
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const colPairs = [
    [0, 0],
    [L.rColBot * 1.12, 0],
    [L.rColBot * 1.12, 0.032 * S],
    [L.rColBot * 0.96, 0.068 * S],
    [L.rColMid, L.colH * 0.36],
    [L.rColMid * 0.96, L.colH * 0.62],
    [L.rColTop * 0.94, L.colH * 0.86],
    [L.rColTop * 1.08, L.colH * 0.93],
    [L.rColTop * 1.02, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colPairs, 16);
  const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matStone));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCap), L.hCap, 0.012 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const capMesh = markNamedPart(makeMesh('pedestal_capital', capGeo, matStoneDark));
  capMesh.position.set(0, L.capCenterY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rColTop * 1.06, 0.015 * S, 8, 20);
  const collarRing = makeMesh('capital_bronze_collar', collarRingGeo, matBronze);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.set(0, L.colTopY - 0.015 * S, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.046 * S, 0.010 * S, { segments: 2, smoothness: 2.35, taper: 0.82 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * (Math.PI / 2);
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    makeStrutBetween(
      `pedestal_buttress_${i + 1}`,
      [cx * (L.rPlinth2 * 0.84), L.colBotY + 0.008 * S, cz * (L.rPlinth2 * 0.84)],
      [cx * (L.rCap * 0.78), L.colTopY + 0.012 * S, cz * (L.rCap * 0.78)],
      [0.028 * S, 0.022 * S],
      matBronze,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const stud = makeMesh(`capital_corner_stud_${i + 1}`, studGeo, matGold);
    stud.position.set(cx * (L.rCap * 0.78), L.colTopY + L.hCap * 0.86, cz * (L.rCap * 0.78));
    stud.rotation.y = ang;
    animGroup.add(stud);

    const baseRivet = makeMesh(`plinth_corner_rivet_${i + 1}`, rivetGeo, matGold);
    baseRivet.position.set(cx * (L.rPlinth1 * 0.88), L.hPlinth1 + 0.004 * S, cz * (L.rPlinth1 * 0.88));
    animGroup.add(baseRivet);
  }
  studGeo.dispose();

  const plaqueH = Math.min(0.22 * S, L.colH * 0.52);
  const plaqueW = 0.16 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.032 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B231B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B44B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F0BC42';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.68, h * 0.44);
    ctx2d.lineTo(w * 0.5, h * 0.66);
    ctx2d.lineTo(w * 0.32, h * 0.44);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.80, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });

  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['rear', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`pedestal_plaque_${sideTag}`, plaqueGeo, matBronze));
    plaque.position.set(0, L.colBotY + L.colH * 0.52, sz * (L.rColMid + 0.016 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`arena_crest_${sideTag}`, plaque, matCrestDecal, [plaqueW * 0.80, plaqueH * 0.80], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  const cushionGeo = makeRoundedBox(0.31 * S, L.hCushion, 0.31 * S, 0.020 * S, { segments: 2, smoothness: 2.35, taper: 0.90 });
  const cushion = markNamedPart(makeMesh('chalice_velvet_cushion', cushionGeo, matCloth));
  cushion.position.set(0, L.cushionY, 0);
  animGroup.add(cushion);
  cushionGeo.dispose();

  const chalicePairs = [
    [0, 0],
    [0.125 * S, 0],
    [0.128 * S, 0.022 * S],
    [0.095 * S, 0.044 * S],
    [0.044 * S, 0.075 * S],
    [0.036 * S, 0.112 * S],
    [0.066 * S, 0.145 * S],
    [0.038 * S, 0.178 * S],
    [0.056 * S, 0.205 * S],
    [0.148 * S, 0.265 * S],
    [0.192 * S, 0.355 * S],
    [0.215 * S, 0.432 * S],
    [0.204 * S, 0.450 * S],
    [0.184 * S, 0.442 * S],
    [0.166 * S, 0.360 * S],
    [0.118 * S, 0.275 * S],
    [0.062 * S, 0.245 * S],
    [0, 0.238 * S]
  ];
  const chaliceGeo = makeLatheProfile(chalicePairs, 20);
  const chaliceMesh = markNamedPart(makeMesh('arena_chalice_cup', chaliceGeo, matGold));
  chaliceMesh.position.set(0, L.chaliceBaseY, 0);
  animGroup.add(chaliceMesh);
  chaliceGeo.dispose();

  const bowlBandGeo = new THREE.TorusGeometry(0.186 * S, 0.013 * S, 8, 22);
  const bowlBand = makeMesh('chalice_bowl_band', bowlBandGeo, matBronze);
  bowlBand.rotation.x = Math.PI / 2;
  bowlBand.position.set(0, L.chaliceBaseY + 0.345 * S, 0);
  animGroup.add(bowlBand);
  bowlBandGeo.dispose();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const boss = makeMesh(`chalice_rim_boss_${i + 1}`, rivetGeo, matGold);
    boss.position.set(Math.cos(a) * 0.202 * S, L.chaliceBaseY + 0.345 * S, Math.sin(a) * 0.202 * S);
    animGroup.add(boss);
  }
  rivetGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const handlePts = [
      [sx * 0.180 * S, L.chaliceBaseY + 0.395 * S, 0],
      [sx * 0.285 * S, L.chaliceBaseY + 0.410 * S, 0],
      [sx * 0.305 * S, L.chaliceBaseY + 0.330 * S, 0],
      [sx * 0.245 * S, L.chaliceBaseY + 0.245 * S, 0],
      [sx * 0.112 * S, L.chaliceBaseY + 0.222 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.018 * S, 0.022 * S, 0.020 * S, 0.017 * S, 0.015 * S], 14, 8, {
      profile: 'round', capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`chalice_handle_${sideTag}`, handleGeo, matGold));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  if (hasSideBanners) {
    const bannerH = Math.min(0.42 * S, L.colH * 0.78);
    const bannerW = 0.18 * S;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.010 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
      curveZ: 0.018 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW * 0.92, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6));
    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const barY = L.colTopY + 0.018 * S;
      const barX = sx * (L.rCap + 0.055 * S);
      makeStrutBetween(
        `banner_arm_${sideTag}`,
        [sx * (L.rCap * 0.65), barY, 0],
        [barX, barY, 0],
        [0.015 * S, 0.013 * S],
        matBronze,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `banner_crossbar_${sideTag}`,
        [barX, barY, -bannerW * 0.56],
        [barX, barY, bannerW * 0.56],
        0.012 * S,
        matGold,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );

      const banner = markNamedPart(makeMesh(`arena_side_banner_${sideTag}`, bannerGeo, matCloth));
      banner.position.set(barX, barY - 0.008 * S, 0);
      banner.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
      banner.rotation.z = (rand() - 0.5) * 0.04;
      animGroup.add(banner);

      const hemBar = makeMesh(`arena_banner_hem_${sideTag}`, hemBarGeo, matGold);
      hemBar.position.set(barX + sx * 0.018 * S, barY - bannerH - 0.008 * S, 0);
      hemBar.rotation.y = Math.PI / 2;
      animGroup.add(hemBar);

      for (const [fIdx, fz] of [[1, -bannerW * 0.58], [2, bannerW * 0.58]]) {
        const fin = makeMesh(`banner_finial_${sideTag}_${fIdx}`, finialGeo, matGold);
        fin.position.set(barX, barY, fz);
        animGroup.add(fin);
      }
    }
    bannerGeo.dispose();
    hemBarGeo.dispose();
    finialGeo.dispose();
  }

  if (hasEmberCore) {
    const emberBedGeo = makeLatheProfile([
      [0, 0],
      [0.125 * S, 0.010 * S],
      [0.105 * S, 0.042 * S],
      [0, 0.058 * S]
    ], 12);
    const emberBed = markNamedPart(makeMesh('chalice_ember_bed', emberBedGeo, matEmber, false));
    emberBed.position.set(0, L.chaliceBaseY + 0.240 * S, 0);
    animGroup.add(emberBed);
    emberBedGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chaliceBaseY + 0.375 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.9 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crystal = markNamedPart(makeMesh('chalice_ember_crystal', crystalGeo, matEmber, false));
    crystal.scale.set(0.86, 1.38, 0.86);
    crystal.userData.allowFloat = true;
    corePivot.add(crystal);
    crystalGeo.dispose();

    const orbitRingGeo = new THREE.TorusGeometry(0.112 * S, 0.009 * S, 8, 20);
    const orbitRing = makeMesh('chalice_ember_ring', orbitRingGeo, matGold, false);
    orbitRing.rotation.set(0.42, 0.15, 0.28);
    orbitRing.userData.allowFloat = true;
    corePivot.add(orbitRing);
    orbitRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const wispPts = [
        [Math.cos(a) * 0.065 * S, -0.065 * S, Math.sin(a) * 0.065 * S],
        [Math.cos(a + 0.45) * 0.092 * S, 0.010 * S, Math.sin(a + 0.45) * 0.092 * S],
        [Math.cos(a + 0.95) * 0.042 * S, 0.095 * S, Math.sin(a + 0.95) * 0.042 * S]
      ];
      const wispGeo = makeTaperedTube(wispPts, [0.014 * S, 0.010 * S, 0.002 * S], 10, 6, {
        profile: 'round', capEnds: true
      });
      const wisp = makeMesh(`chalice_flame_wisp_${i + 1}`, wispGeo, matEmber, false);
      wisp.userData.allowFloat = true;
      corePivot.add(wisp);
      wispGeo.dispose();
    }
  }

  addSocket('interior_socket', animGroup, [0, L.chaliceBaseY + 0.285 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chaliceTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_arena_chalice_stand',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}