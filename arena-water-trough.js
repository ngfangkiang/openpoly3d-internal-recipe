// Asset: arena_water_trough | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted arena stone & iron water trough with hollow basin, aqueduct spout pillar, and dipping bucket.
export const meta = {
  id: 'arena_water_trough',
  name: 'Arena Water Trough',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'water_source', 'arena_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'colosseum', 'dungeon', 'water', 'trough', 'stone', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the trough water surface for floating props or water splash VFX',
    top_stack: 'Flat stone rim ledge for placing mugs, sponges, or small arena props',
    front_entry: 'Front drinking and interaction zone facing the arena floor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_stone',
      options: ['colosseum_stone', 'gladiator_timber', 'obsidian_pit']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.90,
      step: 0.10
    },
    hasSpoutPillar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBucket: {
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
      label: 'Colosseum Stone Trough',
      values: {
        colorway: 'colosseum_stone',
        accentColor: '',
        troughWidth: 1.48,
        hasSpoutPillar: true,
        hasSideBucket: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Timber Basin',
      values: {
        colorway: 'gladiator_timber',
        accentColor: '',
        troughWidth: 1.10,
        hasSpoutPillar: false,
        hasSideBucket: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Aqueduct Trough',
      values: {
        colorway: 'colosseum_stone',
        accentColor: '',
        troughWidth: 1.90,
        hasSpoutPillar: true,
        hasSideBucket: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Obsidian Night Pit',
      values: {
        colorway: 'obsidian_pit',
        accentColor: '#00E5FF',
        troughWidth: 1.50,
        hasSpoutPillar: true,
        hasSideBucket: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Timber Basin With Bucket',
      values: {
        colorway: 'gladiator_timber',
        accentColor: '#FF9E2C',
        troughWidth: 1.30,
        hasSpoutPillar: false,
        hasSideBucket: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'colosseum_brazier_stand',
    'wooden_arena_barricade',
    'gladiator_practice_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_stone', 'gladiator_timber', 'obsidian_pit'], 'colosseum_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughWidth = clamp(options.troughWidth, 1.10, 1.90, 1.48);
  const hasSpoutPillar = options.hasSpoutPillar !== undefined ? Boolean(options.hasSpoutPillar) : true;
  const hasSideBucket = options.hasSideBucket !== undefined ? Boolean(options.hasSideBucket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughWidth, hasSpoutPillar, hasSideBucket, nightMode, scale: scaleVal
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
    colosseum_stone: {
      body: '#B8AD9B',
      plinth: '#8A847A',
      wood: '#8E5E36',
      iron: '#3C434D',
      bronze: '#C99645',
      water: '#3EA8C4',
      glow: '#FF9E2C'
    },
    gladiator_timber: {
      body: '#9C6B3F',
      plinth: '#757B84',
      wood: '#6E4726',
      iron: '#343B44',
      bronze: '#D4A24C',
      water: '#368EB8',
      glow: '#FF9E2C'
    },
    obsidian_pit: {
      body: '#4B505B',
      plinth: '#353942',
      wood: '#5A3A24',
      iron: '#282D35',
      bronze: '#B88944',
      water: '#1F9BB5',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_stone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.085 * S;
  const legH = 0.15 * S;
  const basinW = troughWidth * S;
  const basinH = 0.44 * S;
  const basinD = 0.74 * S;
  const wallThick = 0.095 * S;
  const cavityDepth = basinH * 0.76;
  const basinBotY = plinthH + legH - 0.012 * S;
  const basinCenterY = basinBotY + basinH * 0.5;
  const rimTopY = basinBotY + basinH;
  const plinthW = basinW + 0.18 * S;
  const plinthD = basinD + 0.18 * S;
  const innerW = basinW - wallThick * 2;
  const innerD = basinD - wallThick * 2;
  const waterY = rimTopY - 0.075 * S;
  const pillarW = 0.34 * S;
  const pillarD = 0.28 * S;
  const pillarH = 1.12 * S;
  const pillarZ = -(basinD * 0.5 + pillarD * 0.5 - 0.04 * S);
  const rBucket = 0.165 * S;
  const bucketH = 0.31 * S;
  const bucketX = plinthW * 0.5 + rBucket + 0.045 * S;
  const bucketZ = 0.08 * S;

  const L = strictLayout({
    S, plinthH, legH, basinW, basinH, basinD, wallThick, cavityDepth,
    basinBotY, basinCenterY, rimTopY, plinthW, plinthD, innerW, innerD, waterY,
    pillarW, pillarD, pillarH, pillarZ, rBucket, bucketH, bucketX, bucketZ,
    hasSpoutPillar, hasSideBucket
  });

  const isTimber = colorway === 'gladiator_timber';
  const matBody = makeMat('mat_trough_body', isTimber ? 'wood_natural' : 'stone_mineral', {
    color: pal.body,
    roughness: isTimber ? 0.74 : 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle',
    microTexture: true,
    microKind: isTimber ? 'wood' : 'stone'
  });
  const matPlinth = makeMat('mat_trough_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.90,
    metalness: 0.02,
    weathering: 'subtle',
    microTexture: true,
    microKind: 'stone'
  });
  const matWood = makeMat('mat_trough_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    weathering: 'subtle',
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBronze = makeMat('mat_trough_bronze', 'secondary_trim', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.22 : 0.06,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22
  });
  const matFoam = makeMat('mat_trough_foam', 'primary_surface', {
    color: '#DDF6FF',
    roughness: 0.24,
    metalness: 0.04,
    emissive: '#AEEBFF',
    emissiveIntensity: nightMode ? 0.35 : 0.08,
    dayEmissive: '#AEEBFF',
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.35
  });
  const matEmissive = makeMat('mat_trough_ember', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_stone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trough_body) matByName.mat_trough_body.color.set(p.body);
    if (matByName.mat_trough_plinth) matByName.mat_trough_plinth.color.set(p.plinth);
    if (matByName.mat_trough_wood) matByName.mat_trough_wood.color.set(p.wood);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_bronze) matByName.mat_trough_bronze.color.set(p.bronze);
    if (matByName.mat_trough_water) {
      matByName.mat_trough_water.color.set(p.water);
      setDayEmissive(matByName.mat_trough_water, p.water, 0.06);
      setNightEmissive(matByName.mat_trough_water, gHex, 0.22);
    }
    if (matByName.mat_trough_foam) {
      setDayEmissive(matByName.mat_trough_foam, '#AEEBFF', 0.08);
      setNightEmissive(matByName.mat_trough_foam, gHex, 0.35);
    }
    if (matByName.mat_trough_ember) {
      matByName.mat_trough_ember.color.set(gHex);
      setDayEmissive(matByName.mat_trough_ember, gHex, 0.24);
      setNightEmissive(matByName.mat_trough_ember, gHex, 1.40);
    }
  });

  const troughGroup = makeGroup('trough_assembly');
  animGroup.add(troughGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.96 }));
  const plinthMesh = markNamedPart(makeMesh('trough_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  troughGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.legH + 0.02 * S, L.basinD * 0.84, 0.018 * S, { segments: 2, smoothness: 2.30, taper: 0.90 }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const ped = markNamedPart(makeMesh(`trough_pedestal_${idx === 0 ? 'r' : 'l'}`, pedGeo, matPlinth));
    ped.position.set(sx * (L.basinW * 0.34), L.plinthH + L.legH * 0.5 - 0.006 * S, 0);
    troughGroup.add(ped);
  }
  pedGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.cavityDepth, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.basinCenterY, 0);
  troughGroup.add(basinMesh);
  basinGeo.dispose();

  const rimThick = 0.056 * S;
  const rimEdgeW = L.wallThick + 0.036 * S;
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.044 * S, rimThick, rimEdgeW, 0.014 * S, { segments: 2, smoothness: 2.35 }));
  for (const [idx, sz] of [-1, 1].entries()) {
    const rim = makeMesh(`trough_rim_${idx === 0 ? 'back' : 'front'}`, rimLongGeo, matPlinth);
    rim.position.set(0, L.rimTopY + rimThick * 0.36, sz * (L.basinD * 0.5 - L.wallThick * 0.5 + 0.012 * S));
    troughGroup.add(rim);
  }
  rimLongGeo.dispose();

  const rimSideLen = L.innerD + 0.024 * S;
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimEdgeW, rimThick * 0.92, rimSideLen, 0.014 * S, { segments: 2, smoothness: 2.35 }));
  for (const [idx, sx] of [-1, 1].entries()) {
    const rim = makeMesh(`trough_rim_${idx === 0 ? 'r' : 'l'}`, rimSideGeo, matPlinth);
    rim.position.set(sx * (L.basinW * 0.5 - L.wallThick * 0.5 + 0.012 * S), L.rimTopY + rimThick * 0.32, 0);
    troughGroup.add(rim);
  }
  rimSideGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.basinH - 0.02 * S, L.basinD + 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const strapOffsets = [-L.basinW * 0.36, L.basinW * 0.36];
  for (const [sIdx, sx] of strapOffsets.entries()) {
    const strap = makeMesh(`trough_iron_band_${sIdx + 1}`, strapGeo, matIron);
    strap.position.set(sx, L.basinCenterY, 0);
    troughGroup.add(strap);
    for (const sz of [-1, 1]) {
      for (const ry of [0.10 * S, -0.10 * S]) {
        const riv = makeMesh(`trough_rivet_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBronze);
        riv.position.set(sx, L.basinCenterY + ry, sz * (L.basinD * 0.5 + 0.014 * S));
        troughGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.basinH - 0.03 * S, 0.068 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`trough_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.basinW * 0.5 - 0.018 * S), L.basinCenterY, sz * (L.basinD * 0.5 - 0.018 * S));
      troughGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
  const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 16);
  for (const [zIdx, sz] of [-1, 1].entries()) {
    for (const [xIdx, sx] of [-1, 1].entries()) {
      const bx = sx * (L.basinW * 0.22);
      const by = L.basinCenterY + 0.03 * S;
      const boss = makeMesh(`trough_ring_boss_${zIdx}_${xIdx}`, bossGeo, matBronze);
      boss.position.set(bx, by, sz * (L.basinD * 0.5 + 0.008 * S));
      troughGroup.add(boss);

      const ring = makeMesh(`trough_tether_ring_${zIdx}_${xIdx}`, ringGeo, matIron);
      ring.position.set(bx, by - 0.032 * S, sz * (L.basinD * 0.5 + 0.024 * S));
      ring.rotation.x = sz * 0.24;
      troughGroup.add(ring);
    }
  }
  bossGeo.dispose();
  ringGeo.dispose();

  const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0.075 * S], [0.12 * S, 0.075 * S], [0.105 * S, -0.055 * S], [0, -0.095 * S], [-0.105 * S, -0.055 * S]],
    0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const crestFrame = markNamedPart(makeMesh('trough_front_crest_frame', crestFrameGeo, matBronze));
  crestFrame.position.set(0, L.basinCenterY + 0.01 * S, L.basinD * 0.5 + 0.008 * S);
  troughGroup.add(crestFrame);
  crestFrameGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2C20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B054';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5D487';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IV', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('trough_front_crest_decal', crestFrame, matCrestDecal, [0.16 * S, 0.09 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: troughGroup
  });

  const drainFloorY = L.rimTopY - L.cavityDepth + 0.014 * S;
  const drainRingGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.018 * S], [0.056 * S, 0.018 * S], [0, 0.012 * S]
  ], 14);
  const drainGrate = makeMesh('trough_drain_grate', drainRingGeo, matBronze);
  drainGrate.position.set(0, drainFloorY, 0);
  troughGroup.add(drainGrate);
  drainRingGeo.dispose();

  const waterGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.032 * S, L.innerD - 0.014 * S, 0.008 * S, { segments: 1, smoothness: 2.2 });
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, 0);
  troughGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleOuterGeo = new THREE.TorusGeometry(0.115 * S, 0.009 * S, 6, 18);
  const rippleInnerGeo = new THREE.TorusGeometry(0.058 * S, 0.008 * S, 6, 16);
  const rippleZ = L.hasSpoutPillar ? -L.innerD * 0.16 : 0;
  const rippleOuter = makeMesh('water_ripple_outer', rippleOuterGeo, matFoam, false);
  rippleOuter.rotation.x = Math.PI / 2;
  rippleOuter.scale.set(1, 1, 0.35);
  rippleOuter.position.set(0, L.waterY + 0.017 * S, rippleZ);
  troughGroup.add(rippleOuter);
  const rippleInner = makeMesh('water_ripple_inner', rippleInnerGeo, matFoam, false);
  rippleInner.rotation.x = Math.PI / 2;
  rippleInner.scale.set(1, 1, 0.40);
  rippleInner.position.set(0, L.waterY + 0.019 * S, rippleZ);
  troughGroup.add(rippleInner);
  rippleOuterGeo.dispose();
  rippleInnerGeo.dispose();

  if (L.hasSpoutPillar) {
    const pillarGroup = makeGroup('spout_pillar_assembly');
    animGroup.add(pillarGroup);

    const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, 0.14 * S, L.pillarD + 0.08 * S, 0.016 * S, { segments: 2, smoothness: 2.35 }));
    const pBase = makeMesh('spout_pillar_base', pBaseGeo, matPlinth);
    pBase.position.set(0, 0.07 * S, L.pillarZ);
    pillarGroup.add(pBase);
    pBaseGeo.dispose();

    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.022 * S, { segments: 2, smoothness: 2.35, taper: 0.90 }));
    const pShaft = markNamedPart(makeMesh('spout_pillar_shaft', pShaftGeo, matBody));
    pShaft.position.set(0, 0.12 * S + L.pillarH * 0.5, L.pillarZ);
    pillarGroup.add(pShaft);
    pShaftGeo.dispose();

    const pCapY = 0.12 * S + L.pillarH;
    const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.07 * S, 0.075 * S, L.pillarD + 0.07 * S, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 1.06 }));
    const pCap = makeMesh('spout_pillar_cap', pCapGeo, matPlinth);
    pCap.position.set(0, pCapY + 0.025 * S, L.pillarZ);
    pillarGroup.add(pCap);
    pCapGeo.dispose();

    const rearPipeGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.044 * S, 0.026 * S],
      [0.044 * S, 0.095 * S], [0.056 * S, 0.105 * S], [0.056 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const rearPipe = makeMesh('spout_rear_intake', rearPipeGeo, matIron);
    rearPipe.rotation.x = -Math.PI / 2;
    rearPipe.position.set(0, L.rimTopY + 0.16 * S, L.pillarZ - L.pillarD * 0.44);
    pillarGroup.add(rearPipe);
    rearPipeGeo.dispose();

    const spoutY = L.rimTopY + 0.25 * S;
    const spoutFrontZ = L.pillarZ + L.pillarD * 0.46;
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.09 * S, 0.09 * S], [0.09 * S, 0.09 * S], [0.105 * S, 0], [0.065 * S, -0.095 * S], [0, -0.115 * S], [-0.065 * S, -0.095 * S], [-0.105 * S, 0]],
      0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const spoutShield = markNamedPart(makeMesh('spout_bronze_shield', shieldGeo, matBronze));
    spoutShield.position.set(0, spoutY, spoutFrontZ);
    pillarGroup.add(spoutShield);
    shieldGeo.dispose();

    const spoutPts = [
      [0, spoutY, spoutFrontZ - 0.01 * S],
      [0, spoutY - 0.005 * S, spoutFrontZ + 0.11 * S],
      [0, spoutY - 0.038 * S, spoutFrontZ + 0.20 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.038 * S, 0.032 * S, 0.026 * S], 10, 10);
    const spoutPipe = markNamedPart(makeMesh('spout_nozzle', spoutGeo, matBronze));
    pillarGroup.add(spoutPipe);
    spoutGeo.dispose();

    const streamPts = [
      [0, spoutY - 0.036 * S, spoutFrontZ + 0.19 * S],
      [0, spoutY - 0.13 * S, spoutFrontZ + 0.27 * S],
      [0, L.waterY - 0.01 * S, rippleZ]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.017 * S, 0.022 * S, 0.030 * S], 12, 10);
    const streamMesh = markNamedPart(makeMesh('water_stream', streamGeo, matWater, false));
    pillarGroup.add(streamMesh);
    streamGeo.dispose();

    const rWheel = 0.068 * S;
    const valveX = L.pillarW * 0.48 + 0.042 * S;
    const valveY = spoutY - 0.04 * S;
    const valveStemGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.08 * S, 8);
    const valveStem = makeMesh('spout_valve_stem', valveStemGeo, matIron);
    valveStem.rotation.z = -Math.PI / 2;
    valveStem.position.set(valveX - 0.03 * S, valveY, L.pillarZ);
    pillarGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveWheelGeo = new THREE.TorusGeometry(rWheel, 0.012 * S, 8, 16);
    const valveWheel = markNamedPart(makeMesh('spout_valve_wheel', valveWheelGeo, matBronze));
    valveWheel.rotation.y = Math.PI / 2;
    valveWheel.position.set(valveX + 0.012 * S, valveY, L.pillarZ);
    pillarGroup.add(valveWheel);
    valveWheelGeo.dispose();

    const spokeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, rWheel * 1.9, 6);
    for (let i = 0; i < 2; i++) {
      const spoke = makeMesh(`spout_valve_spoke_${i + 1}`, spokeGeo, matBronze);
      spoke.rotation.x = i * (Math.PI / 2);
      spoke.position.set(valveX + 0.012 * S, valveY, L.pillarZ);
      pillarGroup.add(spoke);
    }
    spokeGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.075 * S, 0], [0.065 * S, 0.032 * S], [0.135 * S, 0.088 * S],
      [0.145 * S, 0.115 * S], [0.118 * S, 0.115 * S], [0.095 * S, 0.072 * S], [0, 0.062 * S]
    ], 16);
    const brazierBowl = markNamedPart(makeMesh('spout_brazier_bowl', bowlGeo, matIron));
    brazierBowl.position.set(0, pCapY + 0.056 * S, L.pillarZ);
    pillarGroup.add(brazierBowl);
    bowlGeo.dispose();

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.068 * S, 1)));
    const emberCore = markNamedPart(makeMesh('spout_ember_core', emberGeo, matEmissive, false));
    emberCore.scale.set(1.15, 0.72, 1.15);
    emberCore.position.set(0, pCapY + 0.155 * S, L.pillarZ);
    pillarGroup.add(emberCore);
    emberGeo.dispose();

    addAutoCollider(pillarGroup, {
      name: 'col_spout_pillar',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (L.hasSideBucket) {
    const bucketGroup = makeGroup('side_bucket_assembly');
    animGroup.add(bucketGroup);

    const rBot = L.rBucket * 0.80;
    const rTop = L.rBucket;
    const bucketBodyGeo = makeLatheProfile([
      [0, 0], [rBot, 0], [rTop, L.bucketH], [rTop - 0.022 * S, L.bucketH],
      [rBot - 0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('side_bucket_body', bucketBodyGeo, matWood));
    bucketMesh.position.set(L.bucketX, 0, L.bucketZ);
    bucketMesh.rotation.y = (rand() - 0.5) * 0.4;
    bucketGroup.add(bucketMesh);
    bucketBodyGeo.dispose();

    for (const [hIdx, hy, hr] of [[1, L.bucketH * 0.28, rBot + (rTop - rBot) * 0.28], [2, L.bucketH * 0.78, rBot + (rTop - rBot) * 0.78]]) {
      const hoopGeo = new THREE.TorusGeometry(hr + 0.006 * S, 0.011 * S, 6, 18);
      const hoop = makeMesh(`side_bucket_hoop_${hIdx}`, hoopGeo, matIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.set(L.bucketX, hy, L.bucketZ);
      bucketGroup.add(hoop);
      hoopGeo.dispose();
    }

    const bWaterGeo = new THREE.CylinderGeometry(rTop - 0.026 * S, rTop - 0.028 * S, 0.020 * S, 16);
    const bWater = makeMesh('side_bucket_water', bWaterGeo, matWater, false);
    bWater.position.set(L.bucketX, L.bucketH - 0.055 * S, L.bucketZ);
    bucketGroup.add(bWater);
    bWaterGeo.dispose();

    const bailPts = [
      [L.bucketX, L.bucketH - 0.02 * S, L.bucketZ - rTop],
      [L.bucketX + 0.04 * S, L.bucketH + 0.12 * S, L.bucketZ - rTop * 0.55],
      [L.bucketX + 0.05 * S, L.bucketH + 0.16 * S, L.bucketZ],
      [L.bucketX + 0.04 * S, L.bucketH + 0.12 * S, L.bucketZ + rTop * 0.55],
      [L.bucketX, L.bucketH - 0.02 * S, L.bucketZ + rTop]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 12, 8);
    const bail = makeMesh('side_bucket_handle', bailGeo, matIron);
    bucketGroup.add(bail);
    bailGeo.dispose();

    const ladleRimX = L.basinW * 0.5 - L.wallThick * 0.5;
    const ladlePts = [
      [ladleRimX - 0.16 * S, L.waterY + 0.03 * S, 0.12 * S],
      [ladleRimX - 0.02 * S, L.rimTopY + 0.058 * S, 0.15 * S],
      [ladleRimX + 0.14 * S, L.rimTopY + 0.088 * S, 0.18 * S]
    ];
    const ladleHandleGeo = makeTaperedTube(ladlePts, [0.011 * S, 0.013 * S, 0.014 * S], 10, 8);
    const ladleHandle = markNamedPart(makeMesh('trough_dipping_ladle', ladleHandleGeo, matWood));
    troughGroup.add(ladleHandle);
    ladleHandleGeo.dispose();

    const rLadle = 0.056 * S;
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [rLadle * 0.72, 0.008 * S], [rLadle, 0.055 * S],
      [rLadle - 0.010 * S, 0.055 * S], [rLadle * 0.62, 0.016 * S], [0, 0.014 * S]
    ], 12);
    const ladleCup = makeMesh('trough_ladle_cup', ladleCupGeo, matBronze);
    ladleCup.position.set(ladleRimX - 0.17 * S, L.waterY + 0.005 * S, 0.115 * S);
    troughGroup.add(ladleCup);
    ladleCupGeo.dispose();

    addAutoCollider(bucketGroup, {
      name: 'col_side_bucket',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.waterY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.basinW * 0.34, L.rimTopY + rimThick * 0.82, L.basinD * 0.5 - L.wallThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_impact']
  });

  addAutoCollider(troughGroup, {
    name: 'col_trough_body',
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