// Asset: market_fish_crate | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy harbor market wooden fish crate with hinged slatted lid, crushed ice, sculpted fish, price sign & clip-on lamp.

export const meta = {
  id: 'market_fish_crate',
  name: 'Market Fish Crate',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'openable_container', 'market_display', 'customizable_colorway'],
  sceneTags: ['market', 'fish', 'crate', 'harbor', 'fishing', 'cozy', 'prop', 'food'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside crate cavity atop the crushed ice bed for extra catch or small pickups',
    top_stack: 'Top center of the slatted wooden lid for stacking additional crates or market props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_cedar',
      options: ['harbor_cedar', 'weathered_pine', 'deep_sea_slate']
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
    },
    hasPriceSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Harbor Cedar Catch',
      values: { colorway: 'harbor_cedar', crateWidth: 0.94, fishCount: 4, hasPriceSign: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Closed Ice Crate',
      values: { colorway: 'weathered_pine', crateWidth: 0.72, fishCount: 0, hasPriceSign: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Market Haul',
      values: { colorway: 'harbor_cedar', crateWidth: 1.18, fishCount: 6, hasPriceSign: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Pier Lantern Crate',
      values: { colorway: 'deep_sea_slate', crateWidth: 0.98, fishCount: 5, hasPriceSign: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Weathered Crate',
      values: { colorway: 'weathered_pine', crateWidth: 1.08, fishCount: 3, hasPriceSign: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'harbor_wooden_barrel',
    'cozy_fishing_rod_rack',
    'market_hanging_scale',
    'dockside_oil_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_cedar', 'weathered_pine', 'deep_sea_slate'], 'harbor_cedar');
  const crateWidth = clamp(options.crateWidth, 0.72, 1.18, 0.94);
  const fishCount = clampInt(options.fishCount, 0, 6, 4);
  const hasPriceSign = options.hasPriceSign !== undefined ? Boolean(options.hasPriceSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, crateWidth, fishCount, hasPriceSign, openAmount, nightMode, scale: scaleVal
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
    harbor_cedar: {
      wood: '#9E6B40',
      woodDark: '#6D4627',
      iron: '#3D444E',
      brass: '#D4A24C',
      rope: '#C9B18A',
      ice: '#D8F2FF',
      fishA: '#5A89B0',
      fishB: '#E0644B',
      fishFin: '#3E5B74',
      lampGlow: '#FF9E2C',
      signBg: '#263038'
    },
    weathered_pine: {
      wood: '#8E7D6A',
      woodDark: '#5E5143',
      iron: '#454C55',
      brass: '#C49A52',
      rope: '#BFA988',
      ice: '#DCF4FF',
      fishA: '#4E82A6',
      fishB: '#D97B48',
      fishFin: '#3A5368',
      lampGlow: '#FFB14A',
      signBg: '#2B3136'
    },
    deep_sea_slate: {
      wood: '#546878',
      woodDark: '#384754',
      iron: '#303740',
      brass: '#DFAA4E',
      rope: '#C7B494',
      ice: '#CFEFFF',
      fishA: '#6298BF',
      fishB: '#E85A50',
      fishFin: '#3B566E',
      lampGlow: '#FF9E2C',
      signBg: '#1E2832'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_cedar;

  const S = scaleVal;
  const crateW = crateWidth * S;
  const crateD = 0.60 * S;
  const crateH = 0.36 * S;
  const skidH = 0.042 * S;
  const wallT = 0.044 * S;
  const cavityDepth = crateH * 0.76;
  const cavityFloorY = skidH + crateH - cavityDepth;
  const lidHingeY = skidH + crateH;
  const lidHingeZ = -crateD * 0.5;
  const lidThick = 0.024 * S;
  const battenH = 0.022 * S;
  const plankThick = 0.015 * S;
  const cornerW = 0.046 * S;
  const innerW = crateW - wallT * 2;
  const innerD = crateD - wallT * 2;
  const iceTopY = cavityFloorY + cavityDepth * 0.42;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, crateW, crateD, crateH, skidH, wallT, cavityDepth, cavityFloorY,
    lidHingeY, lidHingeZ, lidThick, battenH, plankThick, cornerW,
    innerW, innerD, iceTopY, smoothness
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.79, metalness: 0.02, microTexture: true, microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_crate_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matIce = makeMat('mat_crushed_ice', 'stone_mineral', {
    color: pal.ice, roughness: 0.14, metalness: 0.06, aoMode: 'cool'
  });
  const matFishA = makeMat('mat_fish_silver', 'organic_skin', {
    color: pal.fishA, roughness: 0.24, metalness: 0.20, microTexture: true, microKind: 'scales'
  });
  const matFishB = makeMat('mat_fish_coral', 'organic_skin', {
    color: pal.fishB, roughness: 0.28, metalness: 0.12, microTexture: true, microKind: 'scales'
  });
  const matFishFin = makeMat('mat_fish_fin', 'secondary_trim', {
    color: pal.fishFin, roughness: 0.42, metalness: 0.06
  });
  const matEyeWhite = makeMat('mat_fish_eye_white', 'secondary_trim', {
    color: '#F5F7FA', roughness: 0.12, metalness: 0.04
  });
  const matEyePupil = makeMat('mat_fish_eye_pupil', 'secondary_trim', {
    color: '#181E26', roughness: 0.08, metalness: 0.10
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.lampGlow, roughness: 0.14, metalness: 0.06,
    emissive: pal.lampGlow, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: pal.lampGlow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.lampGlow, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_cedar;
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_rope) matByName.mat_crate_rope.color.set(p.rope);
    if (matByName.mat_crushed_ice) matByName.mat_crushed_ice.color.set(p.ice);
    if (matByName.mat_fish_silver) matByName.mat_fish_silver.color.set(p.fishA);
    if (matByName.mat_fish_coral) matByName.mat_fish_coral.color.set(p.fishB);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fishFin);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.lampGlow);
      setDayEmissive(matByName.mat_lantern_core, p.lampGlow, 0.18);
      setNightEmissive(matByName.mat_lantern_core, p.lampGlow, 1.65);
    }
  });

  // 1. Hollow Wooden Crate Shell (Native upward-opening cavity) + Bottom Skids
  const baseGeo = makeRecessedPanel(L.crateW, L.crateH, L.crateD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWoodDark));
  baseMesh.position.set(0, L.skidH + L.crateH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = makeRoundedBox(0.088 * S, L.skidH, L.crateD - 0.036 * S, 0.010 * S, 2, L.smoothness);
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = makeMesh(`crate_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matWoodDark);
    skid.position.set(sx * (L.crateW * 0.5 - 0.095 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Sculpted Slatted Outer Planks (Front, Back, Left, Right)
  const plankH = (L.crateH - 0.044 * S) / 3;
  const frontPlankGeo = makeRoundedBox(L.crateW - L.cornerW * 1.4, plankH, L.plankThick, 0.006 * S, 2, L.smoothness);
  const sidePlankGeo = makeRoundedBox(L.plankThick, plankH, L.crateD - L.cornerW * 1.4, 0.006 * S, 2, L.smoothness);
  let frontMidPlank = null;
  let rearMidPlank = null;

  for (let row = 0; row < 3; row++) {
    const py = L.skidH + 0.022 * S + plankH * 0.5 + row * (plankH + 0.007 * S);
    const tilt = (rand() - 0.5) * 0.014;

    const fPlank = makeMesh(`crate_plank_front_${row + 1}`, frontPlankGeo, matWood);
    fPlank.position.set(0, py, L.crateD * 0.5 + L.plankThick * 0.42);
    fPlank.rotation.z = tilt;
    animGroup.add(fPlank);
    if (row === 1) frontMidPlank = fPlank;

    const bPlank = makeMesh(`crate_plank_back_${row + 1}`, frontPlankGeo, matWood);
    bPlank.position.set(0, py, -(L.crateD * 0.5 + L.plankThick * 0.42));
    bPlank.rotation.z = -tilt;
    animGroup.add(bPlank);
    if (row === 1) rearMidPlank = bPlank;

    for (const sx of [-1, 1]) {
      const sPlank = makeMesh(`crate_plank_${sx > 0 ? 'l' : 'r'}_${row + 1}`, sidePlankGeo, matWood);
      sPlank.position.set(sx * (L.crateW * 0.5 + L.plankThick * 0.42), py, 0);
      sPlank.rotation.x = tilt * sx;
      animGroup.add(sPlank);
    }
  }
  frontPlankGeo.dispose();
  sidePlankGeo.dispose();

  // 3. Corner Cleats, Forged Iron Brackets & 1.5x Domed Brass Rivets
  const cornerPostGeo = makeRoundedBox(L.cornerW, L.crateH + 0.006 * S, L.cornerW, 0.009 * S, 2, L.smoothness);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerW + 0.014 * S, 0.044 * S, L.cornerW + 0.014 * S, 0.006 * S, 1, 3.0));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.crateW * 0.5 - L.cornerW * 0.28);
      const cz = sz * (L.crateD * 0.5 - L.cornerW * 0.28);

      const post = makeMesh(`crate_corner_${tag}`, cornerPostGeo, matWoodDark);
      post.position.set(cx, L.skidH + L.crateH * 0.5, cz);
      animGroup.add(post);

      for (const [bi, by] of [L.skidH + 0.042 * S, L.lidHingeY - 0.042 * S].entries()) {
        const brk = makeMesh(`crate_bracket_${tag}_${bi + 1}`, bracketGeo, matIron);
        brk.position.set(cx, by, cz);
        animGroup.add(brk);

        const riv = makeMesh(`crate_rivet_${tag}_${bi + 1}`, rivetGeo, matBrass);
        riv.position.set(cx, by, cz + sz * (L.cornerW * 0.5 + 0.009 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerPostGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 4. Side Rope Carry Handles & Iron Anchor Loops
  const rRope = 0.013 * S;
  const ropePts = [
    [0, 0.032 * S, -0.072 * S],
    [0.022 * S, -0.012 * S, -0.056 * S],
    [0.032 * S, -0.040 * S, 0],
    [0.022 * S, -0.012 * S, 0.056 * S],
    [0, 0.032 * S, 0.072 * S]
  ];
  const ropeGeoL = makeTaperedTube(ropePts, rRope, 14, 8, { profile: 'round', capEnds: true });
  const ropePtsR = ropePts.map(([x, y, z]) => [-x, y, z]);
  const ropeGeoR = makeTaperedTube(ropePtsR, rRope, 14, 8, { profile: 'round', capEnds: true });
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.042 * S, 0.19 * S, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.crateW * 0.5 + L.plankThick * 0.92);
    const hy = L.skidH + L.crateH * 0.62;

    const plate = makeMesh(`handle_plate_${sideTag}`, anchorPlateGeo, matIron);
    plate.position.set(hx, hy + 0.028 * S, 0);
    animGroup.add(plate);

    const rope = markNamedPart(makeMesh(`rope_handle_${sideTag}`, sx > 0 ? ropeGeoL : ropeGeoR, matRope));
    rope.position.set(hx + sx * 0.004 * S, hy, 0);
    animGroup.add(rope);
  }
  ropeGeoL.dispose();
  ropeGeoR.dispose();
  anchorPlateGeo.dispose();

  // 5. Front & Back Harbor Stencil Decals (Mounted on outer middle planks — zero occlusion)
  const matFrontStencil = makeCanvasDecal('mat_harbor_stencil_front', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B10';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 9 • FRESH FISH', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.72, metalness: 0.02 });

  if (frontMidPlank) {
    mountSurfaceDecal('crate_front_stencil', frontMidPlank, matFrontStencil, [L.crateW * 0.54, plankH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearStencil = makeCanvasDecal('mat_harbor_stencil_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B1B10';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP ON ICE • LOT 04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.74, metalness: 0.02 });

  if (rearMidPlank) {
    mountSurfaceDecal('crate_rear_stencil', rearMidPlank, matRearStencil, [L.crateW * 0.50, plankH * 0.72], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Crushed Ice Bed & Faceted Ice Shards inside the Hollow Cavity
  const iceBedGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.6,
    scaleX: (L.innerW * 0.48) / (0.24 * S),
    scaleY: (L.cavityDepth * 0.34) / (0.24 * S),
    scaleZ: (L.innerD * 0.48) / (0.24 * S),
    seed: 19
  });
  const iceBed = markNamedPart(makeMesh('crushed_ice_bed', iceBedGeo, matIce));
  iceBed.position.set(0, L.cavityFloorY + L.cavityDepth * 0.26, 0);
  animGroup.add(iceBed);
  iceBedGeo.dispose();

  const iceShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.052 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, 2.2)));
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10;
    const ix = (t - 0.5) * (L.innerW * 0.80) + (rand() - 0.5) * 0.03 * S;
    const iz = ((i % 2 === 0 ? -1 : 1) * 0.24 + (rand() - 0.5) * 0.18) * L.innerD;
    const shard = makeMesh(`ice_shard_${i + 1}`, iceShardGeo, matIce);
    shard.position.set(ix, L.iceTopY - 0.006 * S + rand() * 0.010 * S, iz);
    shard.rotation.set(rand() * 0.7, rand() * Math.PI, rand() * 0.7);
    const sc = 0.72 + rand() * 0.52;
    shard.scale.set(sc, sc * 0.85, sc);
    animGroup.add(shard);
  }
  iceShardGeo.dispose();

  // 7. Sculpted Fresh Market Fish (Controlled by fishCount structure knob)
  if (fishCount > 0) {
    const fishLen = Math.min(L.innerD * 0.82, 0.38 * S);
    const rFish = 0.048 * S;
    const fishBodyGeo = makeLatheProfile([
      [0, -fishLen * 0.50],
      [rFish * 0.24, -fishLen * 0.44],
      [rFish * 0.62, -fishLen * 0.22],
      [rFish * 0.96, -fishLen * 0.02],
      [rFish * 1.00, fishLen * 0.16],
      [rFish * 0.84, fishLen * 0.32],
      [rFish * 0.46, fishLen * 0.44],
      [0, fishLen * 0.50]
    ], 12, [0.44, 1.0, 1.0]);

    const tailFinGeo = makeBeveledExtrude([
      [0, 0],
      [-0.046 * S, -0.058 * S],
      [-0.012 * S, -0.040 * S],
      [0, -0.026 * S],
      [0.012 * S, -0.040 * S],
      [0.046 * S, -0.058 * S]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 });

    const dorsalFinGeo = makeBeveledExtrude([
      [0, -fishLen * 0.18],
      [0.036 * S, -fishLen * 0.10],
      [0.042 * S, fishLen * 0.10],
      [0, fishLen * 0.20]
    ], 0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 });

    const pecFinGeo = makeBeveledExtrude([
      [0, 0],
      [0.034 * S, -0.026 * S],
      [0.016 * S, -0.044 * S],
      [0, -0.014 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });

    const eyeWhiteGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const eyePupilGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    const usableW = L.innerW - 0.09 * S;
    for (let fi = 0; fi < fishCount; fi++) {
      const u = fishCount === 1 ? 0 : (fi / (fishCount - 1)) - 0.5;
      const fx = u * usableW;
      const fz = (fi % 2 === 0 ? -0.016 : 0.016) * S;
      const fy = Math.min(L.iceTopY + rFish * 0.36, L.lidHingeY - rFish * 0.62);
      const fishGrp = markNamedPart(makeGroup(`market_fish_${fi + 1}`));
      fishGrp.position.set(fx, fy, fz);
      fishGrp.rotation.set(
        Math.PI * 0.5 + (rand() - 0.5) * 0.08,
        (fi % 2 === 0 ? 0.16 : -0.14) + (rand() - 0.5) * 0.10,
        Math.PI * 0.5 + (rand() - 0.5) * 0.14
      );
      animGroup.add(fishGrp);

      const fishMat = fi % 2 === 0 ? matFishA : matFishB;
      const bodyMesh = makeMesh(`fish_body_${fi + 1}`, fishBodyGeo, fishMat);
      fishGrp.add(bodyMesh);

      const tailMesh = makeMesh(`fish_tail_${fi + 1}`, tailFinGeo, matFishFin);
      tailMesh.position.set(0, -fishLen * 0.45, 0);
      fishGrp.add(tailMesh);

      const dorsalMesh = makeMesh(`fish_dorsal_${fi + 1}`, dorsalFinGeo, matFishFin);
      dorsalMesh.position.set(0, 0, rFish * 0.72);
      dorsalMesh.rotation.y = Math.PI * 0.5;
      fishGrp.add(dorsalMesh);

      const pecMesh = makeMesh(`fish_pectoral_${fi + 1}`, pecFinGeo, matFishFin);
      pecMesh.position.set(rFish * 0.36, fishLen * 0.10, -rFish * 0.16);
      pecMesh.rotation.y = 0.25;
      fishGrp.add(pecMesh);

      const eyeW = makeMesh(`fish_eye_w_${fi + 1}`, eyeWhiteGeo, matEyeWhite, false);
      eyeW.position.set(rFish * 0.34, fishLen * 0.28, rFish * 0.22);
      fishGrp.add(eyeW);

      const eyeP = makeMesh(`fish_eye_p_${fi + 1}`, eyePupilGeo, matEyePupil, false);
      eyeP.position.set(rFish * 0.41, fishLen * 0.29, rFish * 0.24);
      fishGrp.add(eyeP);
    }

    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    pecFinGeo.dispose();
    eyeWhiteGeo.dispose();
    eyePupilGeo.dispose();
  }

  // 8. Rear Hinge Barrels & Hinged Slatted Wooden Lid (Zeroed Rest Pose)
  const rHinge = 0.014 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.068 * S, 10);
  const hingeStrapRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const hingeSpanX = L.crateW * 0.28;

  for (const [hi, sx] of [-1, 1].entries()) {
    const barrel = makeMesh(`hinge_barrel_${hi + 1}`, hingeBarrelGeo, matIron);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sx * hingeSpanX, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(barrel);

    const rearStrap = makeMesh(`hinge_rear_strap_${hi + 1}`, hingeStrapRearGeo, matIron);
    rearStrap.position.set(sx * hingeSpanX, L.lidHingeY - 0.046 * S, L.lidHingeZ - L.plankThick * 0.72);
    animGroup.add(rearStrap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapRearGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const battenGeo = makeRoundedBox(0.056 * S, L.battenH, L.crateD - 0.040 * S, 0.006 * S, 2, L.smoothness);
  for (const [bi, sx] of [-1, 1].entries()) {
    const batten = makeMesh(`lid_batten_${bi + 1}`, battenGeo, matWoodDark);
    batten.position.set(sx * hingeSpanX, L.battenH * 0.5, L.crateD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const slatCount = 4;
  const slatD = (L.crateD - 0.054 * S) / slatCount;
  const slatGeo = makeRoundedBox(L.crateW + 0.012 * S, L.lidThick, slatD, 0.006 * S, 2, L.smoothness);
  for (let si = 0; si < slatCount; si++) {
    const sz = 0.022 * S + slatD * 0.5 + si * (slatD + 0.009 * S);
    const slat = markNamedPart(makeMesh(`lid_slat_${si + 1}`, slatGeo, matWood));
    slat.position.set(0, L.battenH + L.lidThick * 0.5, sz);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.14 * S, 0.004 * S, 1, 2.8));
  for (const [si, sx] of [-1, 1].entries()) {
    const strap = makeMesh(`lid_hinge_strap_${si + 1}`, lidStrapGeo, matIron);
    strap.position.set(sx * hingeSpanX, L.battenH + L.lidThick + 0.005 * S, 0.072 * S);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.078 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('lid_front_hasp', haspGeo, matBrass));
  hasp.position.set(0, L.battenH - 0.016 * S, L.crateD + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 9. Optional Market Price Chalkboard Sign (Front-Right) & Clip-On Brass Harbor Lamp (Front-Left)
  if (hasPriceSign) {
    const signX = L.crateW * 0.5 - 0.075 * S;
    const signZ = L.crateD * 0.5 + L.plankThick + 0.018 * S;
    const signTopY = L.lidHingeY + 0.145 * S;

    const stake = makeStrutBetween(
      'price_sign_stake',
      [signX, L.skidH + 0.06 * S, signZ - 0.010 * S],
      [signX, signTopY - 0.02 * S, signZ + 0.008 * S],
      0.013 * S,
      matWoodDark,
      { embed: 0.015 * S, parent: animGroup }
    );
    markNamedPart(stake);

    const signW = 0.24 * S;
    const signH = 0.145 * S;
    const signD = 0.024 * S;
    const signFrameGeo = makeRecessedPanel(signW, signH, signD, 0.016 * S, 0.008 * S, 0.005 * S, { face: '+z' });
    const signFrame = markNamedPart(makeMesh('market_price_sign', signFrameGeo, matWood));
    signFrame.position.set(signX, signTopY, signZ + 0.014 * S);
    signFrame.rotation.set(-0.10, -0.18, 0.04);
    animGroup.add(signFrame);
    signFrameGeo.dispose();

    const matPriceDecal = makeCanvasDecal('mat_price_chalkboard', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6D7B8';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.36, w - 28);
      ctx2d.fillStyle = '#FFB84D';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('$4 / LB', w * 0.5, h * 0.72, w - 28);
    }, { width: 256, height: 128, roughness: 0.84, metalness: 0.02, transparent: false });

    mountSurfaceDecal('market_price_decal', signFrame, matPriceDecal, [signW * 0.84, signH * 0.78], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Front-Left Clip-On Brass Harbor Lantern (well clear of lid hinge arc)
    const lampX = -(L.crateW * 0.5 + 0.056 * S);
    const lampZ = L.crateD * 0.5 - 0.055 * S;
    const lampBaseY = L.skidH + L.crateH * 0.58;

    makeStrutBetween(
      'lantern_mount_arm',
      [-(L.crateW * 0.5 - 0.012 * S), lampBaseY + 0.135 * S, lampZ],
      [lampX, lampBaseY + 0.148 * S, lampZ],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, parent: animGroup }
    );

    const rLamp = 0.044 * S;
    const lampCapGeo = makeLatheProfile([
      [0, 0],
      [rLamp * 1.05, 0.006 * S],
      [rLamp * 0.92, 0.024 * S],
      [rLamp * 0.42, 0.044 * S],
      [0, 0.052 * S]
    ], 12);
    const lampCap = markNamedPart(makeMesh('harbor_lantern_cap', lampCapGeo, matBrass));
    lampCap.position.set(lampX, lampBaseY + 0.092 * S, lampZ);
    animGroup.add(lampCap);
    lampCapGeo.dispose();

    const lampBaseGeo = makeLatheProfile([
      [0, 0],
      [rLamp * 0.88, 0.004 * S],
      [rLamp * 0.96, 0.018 * S],
      [rLamp * 0.78, 0.030 * S],
      [0, 0.030 * S]
    ], 12);
    const lampBase = makeMesh('harbor_lantern_base', lampBaseGeo, matBrass);
    lampBase.position.set(lampX, lampBaseY, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampGlassGeo = new THREE.CylinderGeometry(rLamp * 0.74, rLamp * 0.68, 0.068 * S, 12);
    const lampGlass = makeMesh('harbor_lantern_glass', lampGlassGeo, matGlass, false);
    lampGlass.position.set(lampX, lampBaseY + 0.062 * S, lampZ);
    animGroup.add(lampGlass);
    lampGlassGeo.dispose();

    const lampCoreGeo = makeLatheProfile([
      [0, 0],
      [rLamp * 0.34, 0.014 * S],
      [rLamp * 0.28, 0.034 * S],
      [0, 0.048 * S]
    ], 10);
    const lampCore = markNamedPart(makeMesh('harbor_lantern_core', lampCoreGeo, matLampCore, false));
    lampCore.position.set(lampX, lampBaseY + 0.034 * S, lampZ);
    animGroup.add(lampCore);
    lampCoreGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.iceTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.battenH + L.lidThick, L.crateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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