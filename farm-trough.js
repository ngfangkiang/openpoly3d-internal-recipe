// Asset: farm_trough | Pack: farm | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi livestock watering & feeding trough with trestle frame, iron bands,
// selectable water/hay/empty interior, and asymmetric cast-iron hand pump, lantern & ground bucket.

export const meta = {
  id: 'farm_trough',
  name: 'Farm Watering & Feeding Trough',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'livestock_feeding', 'water_source', 'customizable_colorway'],
  sceneTags: ['farm', 'trough', 'livestock', 'watering', 'wood', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach point for livestock drinking or feeding at the trough',
    trough_basin: 'Center of the trough basin for water ripples, feed props, or status VFX',
    side_mount: 'Side rim anchor for hanging farm tools, buckets, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'galvanized_steel', 'red_barn_timber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    troughLength: {
      type: 'number',
      group: 'proportion',
      default: 1.42,
      min: 1.08,
      max: 1.76,
      step: 0.06
    },
    fillType: {
      type: 'select',
      group: 'structure',
      default: 'water',
      options: ['water', 'hay', 'empty']
    },
    hasPumpAndBucket: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Oak Watering Trough',
      values: { colorway: 'weathered_oak', accentColor: '', troughLength: 1.42, fillType: 'water', hasPumpAndBucket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Steel Trough',
      values: { colorway: 'galvanized_steel', accentColor: '', troughLength: 1.08, fillType: 'empty', hasPumpAndBucket: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barn Hay Feeder',
      values: { colorway: 'red_barn_timber', accentColor: '', troughLength: 1.76, fillType: 'hay', hasPumpAndBucket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Trough',
      values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', troughLength: 1.48, fillType: 'water', hasPumpAndBucket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Galvanized Hay Trough',
      values: { colorway: 'galvanized_steel', accentColor: '#48C4E8', troughLength: 1.32, fillType: 'hay', hasPumpAndBucket: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_barn',
    'farm_hay_bale_stack',
    'farm_windmill_tower',
    'farm_fence_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'galvanized_steel', 'red_barn_timber'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const troughLength = clamp(options.troughLength, 1.08, 1.76, 1.42);
  const fillType = pick(options.fillType, ['water', 'hay', 'empty'], 'water');
  const hasPumpAndBucket = options.hasPumpAndBucket !== undefined ? Boolean(options.hasPumpAndBucket) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, troughLength, fillType, hasPumpAndBucket, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_oak:    { body: '#9C6B3F', timber: '#634022', iron: '#3A414A', brass: '#D4A24C', water: '#42B4D6', hay: '#DEC05A', glow: '#FF9E2C', stone: '#7A828E' },
    galvanized_steel: { body: '#8D9AA8', timber: '#5A4A3A', iron: '#353C45', brass: '#C99A49', water: '#3BB8DC', hay: '#E3C662', glow: '#FFAE38', stone: '#727A86' },
    red_barn_timber:  { body: '#A83E3B', timber: '#5B3422', iron: '#343A42', brass: '#DFAC4E', water: '#46B2D4', hay: '#E2C358', glow: '#FF9E2C', stone: '#7D7A74' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const basinW = troughLength * S;
  const basinH = 0.42 * S;
  const basinD = 0.64 * S;
  const wallThick = 0.058 * S;
  const recessDepth = basinH * 0.78;
  const skidH = 0.068 * S;
  const legLiftH = 0.28 * S;
  const basinCenterY = legLiftH + basinH * 0.5;
  const rimTopY = legLiftH + basinH;
  const cavityFloorY = rimTopY - recessDepth;
  const innerW = basinW - wallThick * 2;
  const innerD = basinD - wallThick * 2;
  const waterY = cavityFloorY + recessDepth * 0.74;
  const rBucketBot = 0.115 * S;
  const rBucketTop = 0.148 * S;
  const bucketH = 0.27 * S;

  const L = strictLayout({
    S,
    basinW, basinH, basinD, wallThick, recessDepth,
    skidH, legLiftH, basinCenterY, rimTopY, cavityFloorY,
    innerW, innerD, waterY,
    rBucketBot, rBucketTop, bucketH,
    smoothness: clamp(roleProfile.smoothness, 2.25, 2.55, 2.40)
  });

  const isSteelBody = colorway === 'galvanized_steel';
  const matBody = makeMat('mat_trough_body', isSteelBody ? 'metal_hardware' : 'wood_natural', {
    color: pal.body,
    roughness: isSteelBody ? 0.34 : 0.76,
    metalness: isSteelBody ? 0.54 : 0.02,
    hdrMetalness: isSteelBody ? 0.84 : undefined,
    weathering: 'subtle'
  });
  const matTimber = makeMat('mat_trough_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_trough_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_trough_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_trough_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, surfaceFinish: 'glossy'
  });
  const matHay = makeMat('mat_trough_hay', 'primary_surface', {
    color: pal.hay, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_trough_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matLanternGlass = makeMat('mat_trough_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_trough_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const g = rHex(applied.accentColor, p.glow);
    const steel = applied.colorway === 'galvanized_steel';
    if (matByName.mat_trough_body) {
      matByName.mat_trough_body.color.set(p.body);
      setBasePbr(matByName.mat_trough_body, {
        roughness: steel ? 0.34 : 0.76,
        metalness: steel ? 0.54 : 0.02,
        hdrMetalness: steel ? 0.84 : 0.02
      });
    }
    if (matByName.mat_trough_timber) matByName.mat_trough_timber.color.set(p.timber);
    if (matByName.mat_trough_iron) matByName.mat_trough_iron.color.set(p.iron);
    if (matByName.mat_trough_brass) matByName.mat_trough_brass.color.set(p.brass);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_trough_hay) matByName.mat_trough_hay.color.set(p.hay);
    if (matByName.mat_trough_stone) matByName.mat_trough_stone.color.set(p.stone);
    if (matByName.mat_trough_lantern_glow) {
      matByName.mat_trough_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_trough_lantern_glow, g, 0.18);
      setNightEmissive(matByName.mat_trough_lantern_glow, g, 1.55);
    }
  });

  // 1. Primary Hollow Trough Basin
  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.recessDepth, 0.022 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('trough_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.basinCenterY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 2. Chunky Overhanging Timber Rim Rails (stepped proud to avoid coplanar overlap)
  const rimH = 0.044 * S;
  const rimW = 0.074 * S;
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW + 0.048 * S, rimH, rimW, 0.014 * S, 2, L.smoothness));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`trough_rim_${sz > 0 ? 'f' : 'b'}`, rimLongGeo, matTimber);
    rail.position.set(0, L.rimTopY + rimH * 0.38, sz * (L.basinD * 0.5 - L.wallThick * 0.42 + 0.012 * S));
    animGroup.add(rail);
  }
  rimLongGeo.dispose();

  const rimShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, rimH - 0.008 * S, L.basinD - rimW * 1.15, 0.012 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`trough_rim_${sx > 0 ? 'l' : 'r'}`, rimShortGeo, matTimber);
    rail.position.set(sx * (L.basinW * 0.5 - L.wallThick * 0.42 + 0.012 * S), L.rimTopY + rimH * 0.34, 0);
    animGroup.add(rail);
  }
  rimShortGeo.dispose();

  // 3. Trestle Skids, Ground Stone Pads, Inclined A-Frame Legs & Longitudinal Tie-Beam
  const trestleX = L.basinW * 0.34;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.skidH, L.basinD + 0.14 * S, 0.018 * S, 2, L.smoothness));
  const cobbleGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.014 * S, 1, 2.25);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`trough_skid_${tag}`, skidGeo, matTimber));
    skid.position.set(sx * trestleX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `trough_leg_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * trestleX, L.skidH * 0.72, sz * (L.basinD * 0.46)],
        [sx * (trestleX - 0.02 * S), L.legLiftH + 0.03 * S, sz * (L.basinD * 0.30)],
        [0.044 * S, 0.040 * S],
        matTimber,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );

      const pad = makeMesh(`trough_stone_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, cobbleGeo, matStone);
      pad.position.set(sx * trestleX, 0.018 * S, sz * (L.basinD * 0.5 + 0.035 * S));
      pad.rotation.y = (rand() - 0.5) * 0.25;
      animGroup.add(pad);
    }

    makeStrutBetween(
      `trough_cross_brace_${tag}`,
      [sx * trestleX, L.legLiftH * 0.56, -L.basinD * 0.38],
      [sx * trestleX, L.legLiftH * 0.56, L.basinD * 0.38],
      0.030 * S,
      matTimber,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose();
  cobbleGeo.dispose();

  makeStrutBetween(
    'trough_tie_beam',
    [-trestleX, L.legLiftH * 0.56, 0],
    [trestleX, L.legLiftH * 0.56, 0],
    0.036 * S,
    matTimber,
    { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Forged Iron Reinforcing Straps, Corner Brackets & Chunky 1.5x Rivets
  const strapW = 0.056 * S;
  const strapThick = 0.018 * S;
  const strapVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, L.basinH - 0.02 * S, strapThick, 0.006 * S, 1, 2.8));
  const strapBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, strapThick, L.basinD + strapThick * 2.2, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const [bIdx, bx] of [[1, -L.basinW * 0.27], [2, L.basinW * 0.27]]) {
    for (const sz of [-1, 1]) {
      const band = makeMesh(`trough_iron_strap_${bIdx}_${sz > 0 ? 'f' : 'b'}`, strapVertGeo, matIron);
      band.position.set(bx, L.basinCenterY, sz * (L.basinD * 0.5 + strapThick * 0.45));
      animGroup.add(band);

      for (const ryOff of [-0.11 * S, 0.11 * S]) {
        const riv = makeMesh(`trough_strap_rivet_${bIdx}_${sz > 0 ? 'f' : 'b'}_${ryOff > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(bx, L.basinCenterY + ryOff, sz * (L.basinD * 0.5 + strapThick * 0.92));
        animGroup.add(riv);
      }
    }
    const underBand = makeMesh(`trough_iron_strap_bot_${bIdx}`, strapBotGeo, matIron);
    underBand.position.set(bx, L.legLiftH - strapThick * 0.35, 0);
    animGroup.add(underBand);
  }
  strapVertGeo.dispose();
  strapBotGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.basinH - 0.03 * S, 0.054 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`trough_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.basinW * 0.5 - 0.012 * S), L.basinCenterY, sz * (L.basinD * 0.5 - 0.012 * S));
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 5. Rear Brass Drain Spout (back_34 storytelling detail)
  const drainFlangeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.024 * S, 0.022 * S],
    [0.022 * S, 0.072 * S], [0.028 * S, 0.076 * S], [0.028 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const rearDrain = makeMesh('trough_rear_drain_spout', drainFlangeGeo, matBrass);
  rearDrain.rotation.x = -Math.PI * 0.5;
  rearDrain.position.set(L.basinW * 0.14, L.cavityFloorY + 0.032 * S, -L.basinD * 0.5 + 0.008 * S);
  animGroup.add(rearDrain);
  drainFlangeGeo.dispose();

  // 6. Front Farm Brand Plaque Decal
  const matFarmPlaque = makeCanvasDecal('mat_trough_farm_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D694';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEADOW FARM', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('FRESH SPRING · EST 1892', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('trough_front_plaque', basinMesh, matFarmPlaque, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.008 * S,
    parent: animGroup
  });

  // 7. Interior Contents (Structure Knob: water | hay | empty)
  if (fillType === 'water') {
    const waterSlabH = 0.048 * S;
    const waterGeo = makeRoundedBox(L.innerW - 0.016 * S, waterSlabH, L.innerD - 0.016 * S, 0.014 * S, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('trough_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY - waterSlabH * 0.5, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const rippleMat = makeMat('mat_trough_water_ripple', 'glass_clear', {
      color: '#BCEEFF', roughness: 0.12, metalness: 0.08,
      transparent: true, opacity: 0.58, depthWrite: false
    });
    const rippleX = -L.innerW * 0.24;
    for (const [ri, rRad] of [[1, 0.055 * S], [2, 0.105 * S]]) {
      const rip = makeMesh(`trough_water_ripple_${ri}`, new THREE.TorusGeometry(rRad, 0.006 * S, 6, 18), rippleMat, false);
      rip.rotation.x = Math.PI * 0.5;
      rip.scale.set(1, 1, 0.35);
      rip.position.set(rippleX, L.waterY + 0.006 * S, 0.02 * S);
      animGroup.add(rip);
    }

    // Floating Wooden Dipper Ladle
    const ladleCupGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0.006 * S], [0.072 * S, 0.058 * S],
      [0.062 * S, 0.058 * S], [0.044 * S, 0.016 * S], [0, 0.014 * S]
    ], 14);
    const ladleCup = markNamedPart(makeMesh('trough_wooden_ladle', ladleCupGeo, matTimber));
    ladleCup.position.set(L.innerW * 0.22, L.waterY - 0.016 * S, -0.02 * S);
    ladleCup.rotation.set(0.08, 0.42, -0.10);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();

    const ladleHandleGeo = makeTaperedTube(
      [[0.058 * S, 0.044 * S, 0], [0.16 * S, 0.078 * S, 0.02 * S], [0.24 * S, 0.095 * S, 0.03 * S]],
      [0.013 * S, 0.011 * S, 0.014 * S],
      8, 8
    );
    const ladleHandle = makeMesh('trough_ladle_handle', ladleHandleGeo, matTimber);
    ladleCup.add(ladleHandle);
    ladleHandleGeo.dispose();
  } else if (fillType === 'hay') {
    const moundSpecs = [
      [1, -L.innerW * 0.25, 0.02 * S, 0.92, 0.62, 0.85, 11],
      [2, 0.02 * S, -0.01 * S, 1.12, 0.72, 0.90, 23],
      [3, L.innerW * 0.26, 0.02 * S, 0.88, 0.58, 0.84, 37]
    ];
    for (const [hi, hx, hz, sx, sy, sz, hSeed] of moundSpecs) {
      const hayGeo = makeSmoothBlob(L.innerD * 0.44, {
        wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: hSeed
      });
      const mound = markNamedPart(makeMesh(`trough_hay_mound_${hi}`, hayGeo, matHay));
      mound.position.set(hx, L.cavityFloorY + L.recessDepth * 0.64, hz);
      animGroup.add(mound);
      hayGeo.dispose();
    }

    for (let wi = 0; wi < 6; wi++) {
      const frac = (wi / 5) - 0.5;
      const sideSign = wi % 2 === 0 ? 1 : -1;
      const wx = frac * (L.innerW * 0.72);
      const wispGeo = makeTaperedTube([
        [wx, L.rimTopY - 0.02 * S, sideSign * (L.innerD * 0.22)],
        [wx + (rand() - 0.5) * 0.06 * S, L.rimTopY + 0.055 * S, sideSign * (L.innerD * 0.46)],
        [wx + (rand() - 0.5) * 0.09 * S, L.rimTopY + 0.015 * S, sideSign * (L.innerD * 0.64)]
      ], [0.014 * S, 0.010 * S, 0.005 * S], 6, 6);
      const wisp = makeMesh(`trough_hay_wisp_${wi + 1}`, wispGeo, matHay);
      animGroup.add(wisp);
      wispGeo.dispose();
    }
  } else {
    const plugGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.052 * S, 0.016 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const plug = markNamedPart(makeMesh('trough_drain_plug', plugGeo, matBrass));
    plug.position.set(L.innerW * 0.14, L.cavityFloorY + 0.004 * S, 0);
    animGroup.add(plug);
    plugGeo.dispose();

    const plugRing = makeMesh('trough_drain_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matIron);
    plugRing.rotation.x = Math.PI * 0.42;
    plugRing.position.set(L.innerW * 0.14, L.cavityFloorY + 0.036 * S, 0.012 * S);
    animGroup.add(plugRing);
  }

  // 8. Hero Asymmetric Focal Accents: Cast-Iron Hand Pump, Hanging Barn Lantern & Ground Bucket
  if (hasPumpAndBucket) {
    const pumpPostX = -(L.basinW * 0.5 + 0.088 * S);
    const pumpPostH = 1.18 * S;
    const pumpPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, pumpPostH, 0.135 * S, 0.020 * S, 2, L.smoothness));
    const pumpPost = markNamedPart(makeMesh('trough_pump_post', pumpPostGeo, matTimber));
    pumpPost.position.set(pumpPostX, pumpPostH * 0.5, 0);
    animGroup.add(pumpPost);
    pumpPostGeo.dispose();

    // Twin iron mounting brackets bridging pump post to trough end wall
    for (const by of [L.legLiftH + 0.10 * S, L.rimTopY - 0.08 * S]) {
      makeStrutBetween(
        `pump_post_bracket_${by > L.basinCenterY ? 'top' : 'bot'}`,
        [pumpPostX + 0.04 * S, by, 0],
        [-L.basinW * 0.5 + 0.02 * S, by, 0],
        0.024 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Cast-iron pitcher pump barrel mounted atop a side shelf on the post
    const pumpBaseY = L.rimTopY + 0.02 * S;
    const pumpBodyGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.052 * S, 0.038 * S],
      [0.058 * S, 0.16 * S], [0.066 * S, 0.24 * S], [0.056 * S, 0.29 * S],
      [0.064 * S, 0.305 * S], [0.048 * S, 0.34 * S], [0, 0.35 * S]
    ], 14);
    const pumpBody = markNamedPart(makeMesh('trough_hand_pump', pumpBodyGeo, matIron));
    pumpBody.position.set(pumpPostX + 0.02 * S, pumpBaseY, 0);
    animGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    const pumpCapGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.038 * S, 0.028 * S], [0.018 * S, 0.046 * S], [0, 0.050 * S]
    ], 12);
    const pumpCap = makeMesh('trough_pump_cap', pumpCapGeo, matBrass);
    pumpCap.position.set(pumpPostX + 0.02 * S, pumpBaseY + 0.342 * S, 0);
    animGroup.add(pumpCap);
    pumpCapGeo.dispose();

    // Curved spout arcing cleanly over the -X rim into the basin
    const spoutGeo = makeTaperedTube([
      [pumpPostX + 0.06 * S, pumpBaseY + 0.18 * S, 0],
      [pumpPostX + 0.16 * S, pumpBaseY + 0.165 * S, 0],
      [pumpPostX + 0.24 * S, pumpBaseY + 0.115 * S, 0]
    ], [0.026 * S, 0.022 * S, 0.018 * S], 10, 10);
    const spoutMesh = makeMesh('trough_pump_spout', spoutGeo, matIron);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    // Curved cast-iron pump lever handle on the outer -X side
    const leverGeo = makeTaperedTube([
      [pumpPostX - 0.03 * S, pumpBaseY + 0.24 * S, 0],
      [pumpPostX - 0.17 * S, pumpBaseY + 0.28 * S, 0.02 * S],
      [pumpPostX - 0.28 * S, pumpBaseY + 0.16 * S, 0.04 * S]
    ], [0.016 * S, 0.014 * S, 0.018 * S], 10, 8);
    const leverMesh = makeMesh('trough_pump_handle', leverGeo, matIron);
    animGroup.add(leverMesh);
    leverGeo.dispose();

    // Hanging Barn Lantern on Wrought-Iron Crook atop Pump Post
    const crookX = pumpPostX;
    const crookTopY = pumpPostH + 0.24 * S;
    const lanternX = pumpPostX + 0.22 * S;
    const crookGeo = makeTaperedTube([
      [crookX, pumpPostH - 0.04 * S, 0],
      [crookX, crookTopY - 0.02 * S, 0],
      [crookX + 0.10 * S, crookTopY + 0.04 * S, 0],
      [lanternX, crookTopY - 0.02 * S, 0]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 8);
    const crookMesh = makeMesh('trough_lantern_crook', crookGeo, matIron);
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const lanternTopY = crookTopY - 0.10 * S;
    makeStrutBetween(
      'trough_lantern_chain',
      [lanternX, crookTopY - 0.02 * S, 0],
      [lanternX, lanternTopY, 0],
      0.008 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.064 * S, 0.024 * S], [0.028 * S, 0.056 * S], [0, 0.062 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('trough_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanternX, lanternTopY - 0.06 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBotY = lanternTopY - 0.20 * S;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.066 * S, 0.026 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const lanBase = makeMesh('trough_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanternX, lanBotY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.054 * S, 0.055 * S], [0.046 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const lanGlass = makeMesh('trough_lantern_glass', lanGlassGeo, matLanternGlass, false);
    lanGlass.position.set(lanternX, lanBotY + 0.032 * S, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 19 });
    const lanCore = makeMesh('trough_lantern_core', lanCoreGeo, matLanternGlow, false);
    lanCore.position.set(lanternX, lanBotY + 0.088 * S, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = ci * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = lanternX + Math.cos(ang) * 0.058 * S;
      const cz = Math.sin(ang) * 0.058 * S;
      makeStrutBetween(
        `trough_lantern_bar_${ci + 1}`,
        [cx, lanBotY + 0.025 * S, cz],
        [cx, lanternTopY - 0.052 * S, cz],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Ground-Seated Farm Bucket (sum-of-radii spaced clear of trough + skid)
    const bucketX = L.basinW * 0.5 + L.rBucketTop + 0.065 * S;
    const bucketZ = L.basinD * 0.30;
    const bWall = 0.016 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0], [L.rBucketBot, 0], [L.rBucketTop, L.bucketH],
      [L.rBucketTop - bWall, L.bucketH], [L.rBucketBot - bWall, bWall], [0, bWall]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('trough_side_bucket', bucketGeo, matTimber));
    bucketMesh.position.set(bucketX, 0, bucketZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    for (const [hi, frac] of [[1, 0.28], [2, 0.78]]) {
      const rHoop = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.006 * S;
      const hoop = makeMesh(`trough_bucket_hoop_${hi}`, new THREE.TorusGeometry(rHoop, 0.008 * S, 6, 16), matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(bucketX, L.bucketH * frac, bucketZ);
      animGroup.add(hoop);
    }

    const bailGeo = makeTaperedTube([
      [bucketX - L.rBucketTop, L.bucketH - 0.02 * S, bucketZ],
      [bucketX - L.rBucketTop * 0.65, L.bucketH + 0.12 * S, bucketZ + 0.04 * S],
      [bucketX, L.bucketH + 0.16 * S, bucketZ + 0.055 * S],
      [bucketX + L.rBucketTop * 0.65, L.bucketH + 0.12 * S, bucketZ + 0.04 * S],
      [bucketX + L.rBucketTop, L.bucketH - 0.02 * S, bucketZ]
    ], 0.008 * S, 12, 6);
    const bailMesh = makeMesh('trough_bucket_handle', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    if (fillType === 'water') {
      const bWaterR = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * 0.76 - bWall - 0.004 * S;
      const bWaterGeo = makeLatheProfile([
        [0, 0], [bWaterR, 0], [bWaterR, 0.018 * S], [0, 0.018 * S]
      ], 14);
      const bWater = makeMesh('trough_bucket_water', bWaterGeo, matWater, false);
      bWater.position.set(bucketX, L.bucketH * 0.74, bucketZ);
      animGroup.add(bWater);
      bWaterGeo.dispose();
    }
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.basinD * 0.5 + 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('trough_basin', animGroup, [0, fillType === 'water' ? L.waterY : L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('side_mount', animGroup, [L.basinW * 0.5 + 0.03 * S, L.rimTopY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_farm_trough_main',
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