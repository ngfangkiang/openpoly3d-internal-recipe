// Asset: giant_sugar_cube | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-diorama giant sugar cube monolith with crystalline relief grains,
// wafer plinth, optional glossy frosting drip cap & leaning brass sugar tongs, and rock-candy clusters.

export const meta = {
  id: 'giant_sugar_cube',
  name: 'Giant Sugar Cube',
  pack: 'candy_fairytale',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'night_glow', 'customizable_colorway'],
  sceneTags: ['candy', 'sugar', 'cube', 'fairytale', 'dessert', 'crystal', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach anchor at the base of the giant sugar cube plinth',
    roof_mount: 'Top crystalline plateau for stacking candy props, characters, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'refined_white',
      options: ['refined_white', 'raw_demerara', 'strawberry_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.6,
      min: 1.2,
      max: 2.1,
      step: 0.1
    },
    hasFrostingAndTongs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crystalClusterCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 1,
      max: 6,
      step: 1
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Frosted Sugar Cube',
      values: { colorway: 'refined_white', accentColor: '', cubeSize: 1.6, hasFrostingAndTongs: true, crystalClusterCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Demerara Block',
      values: { colorway: 'raw_demerara', accentColor: '', cubeSize: 1.2, hasFrostingAndTongs: false, crystalClusterCount: 2, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Strawberry Monolith',
      values: { colorway: 'strawberry_frost', accentColor: '', cubeSize: 2.1, hasFrostingAndTongs: true, crystalClusterCount: 6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit Rock-Candy Cube',
      values: { colorway: 'refined_white', accentColor: '#FF3B6B', cubeSize: 1.7, hasFrostingAndTongs: true, crystalClusterCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Unfrosted Cane Cube',
      values: { colorway: 'raw_demerara', accentColor: '#FF9E2C', cubeSize: 1.9, hasFrostingAndTongs: false, crystalClusterCount: 3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'candy_cane_lamppost',
    'gingerbread_cottage',
    'giant_lollipop_tree',
    'wafer_bridge_span'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['refined_white', 'raw_demerara', 'strawberry_frost'], 'refined_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 1.2, 2.1, 1.6);
  const hasFrostingAndTongs = options.hasFrostingAndTongs !== undefined ? Boolean(options.hasFrostingAndTongs) : true;
  const crystalClusterCount = clampInt(options.crystalClusterCount, 1, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasFrostingAndTongs, crystalClusterCount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    refined_white:    { sugar: '#F7F3EC', grain: '#FFFFFF', wafer: '#C78E54', drift: '#EFE8DC', glaze: '#F48FB1', brass: '#D4A24C', crystal: '#00E5FF', sprinkleA: '#FF5C8A', sprinkleB: '#FFD166' },
    raw_demerara:     { sugar: '#D9AE76', grain: '#E8C592', wafer: '#8F5B32', drift: '#C99B62', glaze: '#C97B2B', brass: '#C9963B', crystal: '#FF9E2C', sprinkleA: '#FFF3D6', sprinkleB: '#6E3F24' },
    strawberry_frost: { sugar: '#FBE4EC', grain: '#FFF2F6', wafer: '#B87A4E', drift: '#F5D3DF', glaze: '#E84A7A', brass: '#E2B45A', crystal: '#FF3B6B', sprinkleA: '#7AE7C7', sprinkleB: '#FFE066' }
  };
  const pal = PALETTES[colorway] || PALETTES.refined_white;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const cubeW = cubeSize * S;
  const cubeH = cubeSize * 0.96 * S;
  const cubeD = cubeSize * S;
  const plinthH = 0.16 * S;
  const driftH = 0.07 * S;
  const cubeBotY = plinthH + driftH - 0.025 * S;
  const cubeTopY = cubeBotY + cubeH;
  const L = strictLayout({
    S,
    cubeW,
    cubeH,
    cubeD,
    cubeBevel: Math.min(0.11 * S, cubeW * 0.075),
    cubeTaper: 0.96,
    plinthW: cubeW + 0.98 * S,
    plinthH,
    plinthD: cubeD + 0.98 * S,
    driftW: cubeW + 0.62 * S,
    driftH,
    driftD: cubeD + 0.62 * S,
    cubeBotY,
    cubeTopY,
    rPlaque: Math.min(0.24 * S, cubeW * 0.16),
    frostingH: hasFrostingAndTongs ? 0.14 * S : 0,
    hasFrostingAndTongs,
    crystalClusterCount
  });

  const matSugar = makeMat('mat_sugar_base', 'primary_surface', {
    color: pal.sugar, roughness: 0.84, metalness: 0.02,
    microKind: 'stone', aoBottom: 0.78, weathering: roleProfile.weatheringPreset
  });
  const matGrain = makeMat('mat_sugar_granule', 'secondary_trim', {
    color: pal.grain, roughness: 0.50, metalness: 0.06, aoBottom: 0.84
  });
  const matWafer = makeMat('mat_plinth_wafer', 'wood_natural', {
    color: pal.wafer, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
  });
  const matDrift = makeMat('mat_sugar_drift', 'primary_surface', {
    color: pal.drift, roughness: 0.88, metalness: 0.01, aoBottom: 0.74
  });
  const matGlaze = makeMat('mat_frosting_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matBrass = makeMat('mat_tongs_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSprinkleA = makeMat('mat_sprinkle_a', 'cloth_accent', {
    color: pal.sprinkleA, roughness: 0.34, metalness: 0.04
  });
  const matSprinkleB = makeMat('mat_sprinkle_b', 'cloth_accent', {
    color: pal.sprinkleB, roughness: 0.34, metalness: 0.04
  });
  const matCrystal = makeMat('mat_crystal_glow', 'emissive_core', {
    color: crystalHex, roughness: 0.12, metalness: 0.12,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.16,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.refined_white;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_sugar_base) matByName.mat_sugar_base.color.set(p.sugar);
    if (matByName.mat_sugar_granule) matByName.mat_sugar_granule.color.set(p.grain);
    if (matByName.mat_plinth_wafer) matByName.mat_plinth_wafer.color.set(p.wafer);
    if (matByName.mat_sugar_drift) matByName.mat_sugar_drift.color.set(p.drift);
    if (matByName.mat_frosting_glaze) matByName.mat_frosting_glaze.color.set(p.glaze);
    if (matByName.mat_tongs_brass) matByName.mat_tongs_brass.color.set(p.brass);
    if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprinkleA);
    if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprinkleB);
    if (matByName.mat_crystal_glow) {
      matByName.mat_crystal_glow.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_glow, cHex, 0.16);
      setNightEmissive(matByName.mat_crystal_glow, cHex, 1.35);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('plinth_wafer_base', plinthGeo, matWafer));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const driftGeo = makeRoundedBox(L.driftW, L.driftH, L.driftD, 0.032 * S, 2, 2.25, 0.94);
  const driftMesh = markNamedPart(makeMesh('plinth_sugar_drift', driftGeo, matDrift));
  driftMesh.position.set(0, L.plinthH + L.driftH * 0.5 - 0.012 * S, 0);
  animGroup.add(driftMesh);
  driftGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW, L.cubeH, L.cubeD, L.cubeBevel, 2, 2.35, L.cubeTaper));
  const coreMesh = markNamedPart(makeMesh('sugar_cube_core', coreGeo, matSugar));
  coreMesh.position.set(0, L.cubeBotY + L.cubeH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const halfAtY = (yWorld, fullSpan) => {
    const t = Math.max(0, Math.min(1, (yWorld - L.cubeBotY) / L.cubeH));
    return fullSpan * 0.5 * (1 - (1 - L.cubeTaper) * t);
  };

  const grainGeoA = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.22 * S, 0.09 * S, 0.022 * S, 1, 2.6)));
  const grainGeoB = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.19 * S, 0.08 * S, 0.018 * S, 1, 2.6)));
  const grainSpecs = [
    [1, '+z', -0.26, 0.72, 1.0], [2, '+z', 0.28, 0.28, 0.9], [3, '+z', 0.24, 0.76, 0.85],
    [4, '-z', -0.24, 0.34, 1.05], [5, '-z', 0.22, 0.68, 0.95], [6, '-z', -0.02, 0.22, 0.9],
    [7, '+x', -0.22, 0.62, 1.0], [8, '+x', 0.25, 0.30, 0.92], [9, '+x', 0.04, 0.78, 0.84],
    [10, '-x', -0.24, 0.36, 0.96], [11, '-x', 0.22, 0.68, 0.88], [12, '-x', -0.04, 0.80, 0.82]
  ];
  for (const [gi, face, uFrac, vFrac, sc] of grainSpecs) {
    const gy = L.cubeBotY + L.cubeH * vFrac;
    const gMesh = makeMesh(`sugar_grain_block_${gi}`, gi % 2 === 0 ? grainGeoB : grainGeoA, gi % 3 === 0 ? matGrain : matSugar);
    gMesh.scale.set(sc, sc, sc);
    const tilt = (rand() - 0.5) * 0.09;
    if (face === '+z' || face === '-z') {
      const sgn = face === '+z' ? 1 : -1;
      const zSurf = halfAtY(gy, L.cubeD);
      gMesh.position.set(uFrac * L.cubeW, gy, sgn * (zSurf - 0.018 * S));
      gMesh.rotation.set(tilt * 0.5, (rand() - 0.5) * 0.08, tilt);
    } else {
      const sgn = face === '+x' ? 1 : -1;
      const xSurf = halfAtY(gy, L.cubeW);
      gMesh.position.set(sgn * (xSurf - 0.018 * S), gy, uFrac * L.cubeD);
      gMesh.rotation.set(tilt, Math.PI * 0.5 + (rand() - 0.5) * 0.08, tilt * 0.5);
    }
    animGroup.add(gMesh);
  }
  grainGeoA.dispose();
  grainGeoB.dispose();

  const topGrainGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.28 * S, 0.085 * S, 0.26 * S, 0.02 * S, 1, 2.5)));
  for (const [ti, tx, tz, ry] of [
    [1, -0.26, -0.22, 0.14], [2, 0.24, -0.24, -0.22], [3, -0.22, 0.26, 0.31], [4, 0.28, 0.20, -0.18]
  ]) {
    const tg = makeMesh(`sugar_top_grain_${ti}`, topGrainGeo, ti % 2 === 0 ? matGrain : matSugar);
    tg.position.set(tx * L.cubeW, L.cubeTopY - 0.014 * S, tz * L.cubeD);
    tg.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
    animGroup.add(tg);
  }
  topGrainGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.38 * S, 0.26 * S, 0.36 * S, 0.028 * S, 1, 2.5)));
  const shelfMesh = markNamedPart(makeMesh('sugar_corner_crystal_ledge', shelfGeo, matGrain));
  shelfMesh.position.set(L.cubeW * 0.38, L.cubeTopY - 0.15 * S, L.cubeD * 0.36);
  shelfMesh.rotation.set(0.08, 0.24, -0.06);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const plaquePts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    plaquePts.push([Math.cos(ang) * L.rPlaque, Math.sin(ang) * L.rPlaque]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const plaqueY = L.cubeBotY + L.cubeH * 0.44;
  const plaqueZ = halfAtY(plaqueY, L.cubeD) + 0.006 * S;
  const plaqueMesh = markNamedPart(makeMesh('sugar_stamp_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  plaqueMesh.rotation.x = -Math.atan2(L.cubeD * 0.5 * (1 - L.cubeTaper), L.cubeH);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_sugar_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E6B24';
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 62px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE CANE', w * 0.5, h * 0.39, w * 0.64);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 82px Georgia, serif';
    ctx2d.fillText('NO. 1', w * 0.5, h * 0.62, w * 0.56);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });
  mountSurfaceDecal('sugar_stamp_decal', plaqueMesh, matStampDecal, [L.rPlaque * 1.66, L.rPlaque * 1.66], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (L.hasFrostingAndTongs) {
    const capGeo = makeSmoothBlob(L.cubeW * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.08, scaleY: 0.24, scaleZ: 1.06, seed: 11
    });
    const capMesh = markNamedPart(makeMesh('frosting_cap_main', capGeo, matGlaze));
    capMesh.position.set(0, L.cubeTopY + 0.028 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const dripSpecs = [
      [1, '+z', -0.22, 0.34], [2, '+z', 0.18, 0.48], [3, '-z', -0.14, 0.42],
      [4, '-z', 0.24, 0.30], [5, '+x', 0.12, 0.40], [6, '-x', -0.18, 0.36]
    ];
    for (const [di, face, uFrac, dropLen] of dripSpecs) {
      const yTop = L.cubeTopY + 0.03 * S;
      const yMid = L.cubeTopY - dropLen * 0.52 * S;
      const yBot = L.cubeTopY - dropLen * S;
      let pts;
      if (face === '+z' || face === '-z') {
        const sgn = face === '+z' ? 1 : -1;
        const dx = uFrac * L.cubeW;
        pts = [
          [dx, yTop, sgn * (halfAtY(yTop, L.cubeD) - 0.08 * S)],
          [dx, yTop - 0.02 * S, sgn * (halfAtY(yTop, L.cubeD) + 0.015 * S)],
          [dx, yMid, sgn * (halfAtY(yMid, L.cubeD) + 0.018 * S)],
          [dx, yBot, sgn * (halfAtY(yBot, L.cubeD) + 0.014 * S)]
        ];
      } else {
        const sgn = face === '+x' ? 1 : -1;
        const dz = uFrac * L.cubeD;
        pts = [
          [sgn * (halfAtY(yTop, L.cubeW) - 0.08 * S), yTop, dz],
          [sgn * (halfAtY(yTop, L.cubeW) + 0.015 * S), yTop - 0.02 * S, dz],
          [sgn * (halfAtY(yMid, L.cubeW) + 0.018 * S), yMid, dz],
          [sgn * (halfAtY(yBot, L.cubeW) + 0.014 * S), yBot, dz]
        ];
      }
      const dripGeo = makeTaperedTube(pts, [0.055 * S, 0.048 * S, 0.036 * S, 0.046 * S], 10, 8, { capEnds: true });
      animGroup.add(makeMesh(`frosting_drip_${di}`, dripGeo, matGlaze));
      dripGeo.dispose();
    }

    const sprinkleGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.038 * S, 0.014 * S, 1, 2.2);
    for (const [si, sx, sz, ry] of [
      [1, -0.24, 0.14, 0.4], [2, 0.20, 0.18, -0.6], [3, -0.06, -0.24, 1.1],
      [4, 0.28, -0.10, 0.25], [5, -0.30, -0.08, -0.9], [6, 0.05, 0.28, 0.75]
    ]) {
      const sp = makeMesh(`candy_sprinkle_${si}`, sprinkleGeo, si % 2 === 0 ? matSprinkleB : matSprinkleA);
      sp.position.set(sx * L.cubeW, L.cubeTopY + 0.115 * S, sz * L.cubeD);
      sp.rotation.set(0.08, ry, -0.06);
      animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    const tongTopY = L.cubeBotY + L.cubeH * 0.78;
    const tongBotY = L.plinthH + 0.03 * S;
    const tongTopX = -(halfAtY(tongTopY, L.cubeW) + 0.03 * S);
    const tongBotX = -(L.cubeW * 0.5 + 0.28 * S);
    const tongZ = 0.16 * S;
    const bowPts = [
      [tongTopX - 0.05 * S, tongTopY - 0.06 * S, tongZ - 0.07 * S],
      [tongTopX - 0.02 * S, tongTopY + 0.09 * S, tongZ - 0.05 * S],
      [tongTopX, tongTopY + 0.13 * S, tongZ],
      [tongTopX - 0.02 * S, tongTopY + 0.09 * S, tongZ + 0.05 * S],
      [tongTopX - 0.05 * S, tongTopY - 0.06 * S, tongZ + 0.07 * S]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.026 * S, 0.028 * S, 0.030 * S, 0.028 * S, 0.026 * S], 14, 8, { profile: 'strap', aspect: 0.45, capEnds: true }));
    const bowMesh = markNamedPart(makeMesh('sugar_tongs_bow', bowGeo, matBrass));
    animGroup.add(bowMesh);
    bowGeo.dispose();

    const clawPts = [[-0.065 * S, -0.055 * S], [0.065 * S, -0.055 * S], [0.08 * S, 0.045 * S], [0, 0.085 * S], [-0.08 * S, 0.045 * S]];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
    for (const [ai, dzSign] of [[1, -1], [2, 1]]) {
      const armPts = [
        [tongTopX - 0.05 * S, tongTopY - 0.05 * S, tongZ + dzSign * 0.07 * S],
        [(tongTopX + tongBotX) * 0.5 - 0.04 * S, (tongTopY + tongBotY) * 0.5, tongZ + dzSign * 0.11 * S],
        [tongBotX, tongBotY + 0.05 * S, tongZ + dzSign * 0.14 * S]
      ];
      const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.026 * S, 0.024 * S, 0.022 * S], 12, 8, { profile: 'strap', aspect: 0.42, capEnds: true }));
      animGroup.add(makeMesh(`sugar_tongs_arm_${ai}`, armGeo, matBrass));
      armGeo.dispose();

      const claw = makeMesh(`sugar_tongs_claw_${ai}`, clawGeo, matBrass);
      claw.position.set(tongBotX, tongBotY + 0.035 * S, tongZ + dzSign * 0.14 * S);
      claw.rotation.z = -0.26;
      animGroup.add(claw);
    }
    clawGeo.dispose();
  }

  const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.095 * S, 0.02 * S], [0.11 * S, 0.24 * S], [0.065 * S, 0.44 * S], [0, 0.54 * S]
  ], 6)));
  const clusterSpots = [
    [1, L.cubeW * 0.5 + 0.22 * S, L.cubeD * 0.5 + 0.14 * S, 1.0, 0.14, -0.12],
    [2, -(L.cubeW * 0.5 + 0.18 * S), -(L.cubeD * 0.5 + 0.18 * S), 0.92, -0.15, 0.14],
    [3, L.cubeW * 0.5 + 0.20 * S, -(L.cubeD * 0.5 + 0.14 * S), 0.85, -0.12, -0.15],
    [4, -(L.cubeW * 0.5 + 0.20 * S), L.cubeD * 0.5 + 0.20 * S, 0.88, 0.16, 0.12],
    [5, 0.24 * S, -(L.cubeD * 0.5 + 0.24 * S), 0.78, -0.18, 0.05],
    [6, -(0.26 * S), L.cubeD * 0.5 + 0.24 * S, 0.80, 0.15, -0.06]
  ];
  const maxX = L.plinthW * 0.5 - 0.16 * S;
  const maxZ = L.plinthD * 0.5 - 0.16 * S;
  for (let i = 0; i < L.crystalClusterCount; i++) {
    const [ci, rawX, rawZ, sc, rx, rz] = clusterSpots[i];
    const cx = Math.max(-maxX, Math.min(maxX, rawX));
    const cz = Math.max(-maxZ, Math.min(maxZ, rawZ));
    const crystal = markNamedPart(makeMesh(`rock_candy_crystal_${ci}`, spireGeo, matCrystal, false));
    crystal.position.set(cx, L.plinthH - 0.02 * S, cz);
    crystal.scale.set(sc, sc, sc);
    crystal.rotation.set(rx, ci * 0.85, rz);
    animGroup.add(crystal);
  }
  spireGeo.dispose();

  const miniCubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.024 * S, 1, 2.4));
  for (const [mi, mx, mz, ry, sc] of [
    [1, L.cubeW * 0.5 + 0.24 * S, -0.08 * S, 0.42, 1.0],
    [2, -0.32 * S, L.cubeD * 0.5 + 0.24 * S, -0.35, 0.86],
    [3, -0.18 * S, -(L.cubeD * 0.5 + 0.22 * S), 0.78, 0.92]
  ]) {
    const mc = makeMesh(`mini_sugar_cube_${mi}`, miniCubeGeo, mi === 2 ? matGrain : matSugar);
    const clampedX = Math.max(-maxX, Math.min(maxX, mx));
    const clampedZ = Math.max(-maxZ, Math.min(maxZ, mz));
    mc.position.set(clampedX, L.plinthH + 0.11 * S * sc - 0.012 * S, clampedZ);
    mc.scale.set(sc, sc, sc);
    mc.rotation.y = ry;
    animGroup.add(mc);
  }
  miniCubeGeo.dispose();

  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.cubeTopY + L.frostingH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_sugar_cube',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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