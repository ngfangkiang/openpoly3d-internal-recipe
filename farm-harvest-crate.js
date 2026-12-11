// Asset: farm_harvest_crate | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized openable wooden farm harvest crate with slatted timber, iron brackets, rope handles, and packed orchard produce.
// Rig: hinge_mechanism (zeroed lid_pivot + lid_open_offset) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'farm_harvest_crate',
  name: 'Farm Harvest Crate',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['farm', 'crate', 'harvest', 'produce', 'wood', 'storage', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside slatted crate cavity for farm produce, harvest bundles, or pickups',
    top_stack: 'Top center of closed lid for stacking lanterns, jars, or smaller crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_pine',
      options: ['sunlit_pine', 'weathered_barn', 'orchard_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.66,
      max: 1.14,
      step: 0.04
    },
    hasHarvestProduce: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunlit Harvest Crate',
      values: { colorway: 'sunlit_pine', accentColor: '', crateWidth: 0.86, hasHarvestProduce: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'weathered_barn', accentColor: '', crateWidth: 0.66, hasHarvestProduce: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Orchard Crate',
      values: { colorway: 'orchard_cedar', accentColor: '', crateWidth: 1.14, hasHarvestProduce: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Barn Lantern Night Crate',
      values: { colorway: 'weathered_barn', accentColor: '#FF9E2C', crateWidth: 0.90, hasHarvestProduce: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Market Crate',
      values: { colorway: 'orchard_cedar', accentColor: '#56A846', crateWidth: 1.06, hasHarvestProduce: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'farm_wooden_barrel',
    'harvest_hay_bale',
    'orchard_apple_basket',
    'barn_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_pine', 'weathered_barn', 'orchard_cedar'], 'sunlit_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.66, 1.14, 0.86);
  const hasHarvestProduce = options.hasHarvestProduce !== undefined ? Boolean(options.hasHarvestProduce) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasHarvestProduce, openAmount, nightMode, scale: scaleVal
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
    sunlit_pine: {
      woodMain: '#B07B46',
      woodDark: '#7A4F2A',
      straw: '#DFB968',
      iron: '#3A414A',
      brass: '#D4A24C',
      produceA: '#E87A24',
      produceB: '#C93B4B',
      leaf: '#4E9A42',
      glow: '#FF9E2C'
    },
    weathered_barn: {
      woodMain: '#8C6849',
      woodDark: '#5A402B',
      straw: '#CBB074',
      iron: '#343A42',
      brass: '#C49442',
      produceA: '#D96B27',
      produceB: '#B8333E',
      leaf: '#3E8242',
      glow: '#FF9E2C'
    },
    orchard_cedar: {
      woodMain: '#9C5C36',
      woodDark: '#693B20',
      straw: '#E5C675',
      iron: '#3E3834',
      brass: '#E2B04A',
      produceA: '#EE8B2E',
      produceB: '#56A846',
      leaf: '#3B8C5A',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.48 * S;
  const baseD = 0.58 * S;
  const skidH = 0.044 * S;
  const wallT = 0.044 * S;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const floorY = skidH + 0.058 * S;
  const lidThick = 0.044 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const postW = 0.056 * S;
  const slatThick = 0.016 * S;
  const rRope = 0.014 * S;
  const rRivet = 0.010 * S;
  const rPumpkin = 0.112 * S;
  const rApple = 0.064 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, innerW, innerD, floorY,
    lidThick, lidHingeY, lidHingeZ, postW, slatThick,
    rRope, rRivet, rPumpkin, rApple
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matWoodMain = makeMat('mat_crate_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: weatherMode
  });
  const matWoodDark = makeMat('mat_crate_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: weatherMode
  });
  const matStraw = makeMat('mat_crate_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_crate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matProduceA = makeMat('mat_produce_pumpkin', 'organic_skin', {
    color: pal.produceA, roughness: 0.40, metalness: 0.02
  });
  const matProduceB = makeMat('mat_produce_apple', 'organic_skin', {
    color: pal.produceB, roughness: 0.22, metalness: 0.04
  });
  const matLeaf = makeMat('mat_produce_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.62, metalness: 0.0
  });
  const matLatchGlow = makeMat('mat_crate_latch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood_main) matByName.mat_crate_wood_main.color.set(p.woodMain);
    if (matByName.mat_crate_wood_dark) matByName.mat_crate_wood_dark.color.set(p.woodDark);
    if (matByName.mat_crate_straw) matByName.mat_crate_straw.color.set(p.straw);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_produce_pumpkin) matByName.mat_produce_pumpkin.color.set(p.produceA);
    if (matByName.mat_produce_apple) matByName.mat_produce_apple.color.set(p.produceB);
    if (matByName.mat_produce_leaf) matByName.mat_produce_leaf.color.set(p.leaf);
    if (matByName.mat_crate_latch_glow) {
      matByName.mat_crate_latch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_latch_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_crate_latch_glow, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD,
    L.wallT, L.baseH - 0.058 * S, 0.014 * S,
    { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('crate_body_shell', baseGeo, matWoodDark));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = makeRoundedBox(L.baseW * 0.94, L.skidH + 0.010 * S, 0.092 * S, 0.010 * S, 2, smoothVal);
  for (const [sIdx, sz] of [[1, L.baseD * 0.5 - 0.095 * S], [2, -(L.baseD * 0.5 - 0.095 * S)]]) {
    const skid = makeMesh(`crate_skid_${sIdx}`, skidGeo, matWoodDark);
    skid.position.set(0, L.skidH * 0.5 + 0.005 * S, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const slatWFB = L.baseW - L.postW * 1.45;
  const slatH = L.baseH * 0.255;
  const slatGeoFB = makeRoundedBox(slatWFB, slatH, L.slatThick, 0.006 * S, 2, smoothVal);
  let frontMidSlat = null;
  const slatRows = [0.20, 0.50, 0.80];

  for (const [ri, ry] of slatRows.entries()) {
    const yPos = L.skidH + L.baseH * ry;
    for (const [fi, sz] of [['front', 1], ['back', -1]]) {
      const slat = makeMesh(`crate_slat_${fi}_${ri + 1}`, slatGeoFB, matWoodMain);
      slat.position.set(0, yPos, sz * (L.baseD * 0.5 + L.slatThick * 0.5 - 0.004 * S));
      slat.rotation.z = (rand() - 0.5) * 0.014;
      animGroup.add(slat);
      if (fi === 'front' && ri === 1) frontMidSlat = slat;
    }
  }
  slatGeoFB.dispose();

  const slatWLR = L.baseD - L.postW * 1.45;
  const slatGeoLR = makeRoundedBox(L.slatThick, slatH, slatWLR, 0.006 * S, 2, smoothVal);
  for (const [ri, ry] of slatRows.entries()) {
    const yPos = L.skidH + L.baseH * ry;
    for (const [si, sx] of [['l', 1], ['r', -1]]) {
      const slat = makeMesh(`crate_slat_side_${si}_${ri + 1}`, slatGeoLR, matWoodMain);
      slat.position.set(sx * (L.baseW * 0.5 + L.slatThick * 0.5 - 0.004 * S), yPos, 0);
      slat.rotation.x = (rand() - 0.5) * 0.014;
      animGroup.add(slat);
    }
  }
  slatGeoLR.dispose();

  const backZ = -(L.baseD * 0.5 + L.slatThick + 0.004 * S);
  const braceHalfX = L.baseW * 0.5 - L.postW * 0.9;
  const braceBotY = L.skidH + 0.055 * S;
  const braceTopY = L.skidH + L.baseH - 0.055 * S;
  makeStrutBetween('crate_back_brace_a', [-braceHalfX, braceBotY, backZ], [braceHalfX, braceTopY, backZ], 0.018 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.baseH + 0.012 * S, L.postW, 0.010 * S, 2, smoothVal));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.068 * S, L.postW + 0.016 * S, 0.008 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - L.postW * 0.28);
      const pz = sz * (L.baseD * 0.5 - L.postW * 0.28);

      const post = makeMesh(`crate_corner_post_${tag}`, postGeo, matWoodDark);
      post.position.set(px, L.skidH + L.baseH * 0.5, pz);
      animGroup.add(post);

      for (const [bi, by] of [['bot', L.skidH + 0.048 * S], ['top', L.skidH + L.baseH - 0.044 * S]]) {
        const bracket = makeMesh(`crate_iron_bracket_${bi}_${tag}`, bracketGeo, matIron);
        bracket.position.set(px, by, pz);
        animGroup.add(bracket);

        const rF = makeMesh(`crate_rivet_fb_${bi}_${tag}`, rivetGeo, matBrass);
        rF.position.set(px, by, pz + sz * (L.postW * 0.5 + 0.009 * S));
        animGroup.add(rF);

        const rS = makeMesh(`crate_rivet_lr_${bi}_${tag}`, rivetGeo, matBrass);
        rS.position.set(px + sx * (L.postW * 0.5 + 0.009 * S), by, pz);
        animGroup.add(rS);
      }
    }

    const sideTag = sx > 0 ? 'l' : 'r';
    const sideOuterX = sx * (L.baseW * 0.5 + L.slatThick - 0.002 * S);
    const ropeY = L.skidH + L.baseH * 0.54;
    const ropePts = [
      [sideOuterX - sx * 0.012 * S, ropeY, -0.095 * S],
      [sideOuterX + sx * 0.038 * S, ropeY - 0.036 * S, -0.065 * S],
      [sideOuterX + sx * 0.050 * S, ropeY - 0.056 * S, 0],
      [sideOuterX + sx * 0.038 * S, ropeY - 0.036 * S, 0.065 * S],
      [sideOuterX - sx * 0.012 * S, ropeY, 0.095 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 14, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh(`crate_rope_handle_${sideTag}`, ropeGeo, matStraw));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    for (const [ei, ez] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const eye = makeMesh(`crate_handle_eye_${sideTag}_${ei}`, eyeGeo, matIron);
      eye.position.set(sideOuterX + sx * 0.006 * S, ropeY, ez);
      animGroup.add(eye);
    }
    eyeGeo.dispose();
  }
  postGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.044 * S], [0.058 * S, 0.044 * S], [0.048 * S, -0.054 * S], [0, -0.078 * S], [-0.048 * S, -0.054 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('crate_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + L.slatThick + 0.008 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const latchGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const latchGem = makeMesh('crate_latch_gem', latchGemGeo, matLatchGlow, false);
  latchGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + L.slatThick + 0.022 * S);
  animGroup.add(latchGem);
  latchGemGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_farm_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E2614';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#3E2614';
    ctx2d.beginPath();
    ctx2d.ellipse(78, h * 0.5, 22, 10, -0.5, 0, Math.PI * 2);
    ctx2d.ellipse(w - 78, h * 0.5, 22, 10, 0.5, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FARM FRESH', w * 0.5, h * 0.42, w - 190);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HARVEST CO.', w * 0.5, h * 0.72, w - 210);
  }, { width: 512, height: 192, roughness: 0.72, metalness: 0.02 });

  if (frontMidSlat) {
    mountSurfaceDecal('crate_front_stencil', frontMidSlat, matStencilDecal, [Math.min(slatWFB * 0.62, 0.36 * S), slatH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  if (hasHarvestProduce) {
    const strawGeo = makeSmoothBlob(L.innerW * 0.34, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4,
      scaleX: 1.32, scaleY: 0.32, scaleZ: (L.innerD / L.innerW) * 1.24, seed: 11
    });
    const strawBed = markNamedPart(makeMesh('crate_straw_bed', strawGeo, matStraw));
    strawBed.position.set(0, L.floorY + 0.085 * S, 0);
    animGroup.add(strawBed);
    strawGeo.dispose();

    const packedItems = packObjectsInBounds([
      { id: 'pumpkin_1', radius: L.rPumpkin },
      { id: 'pumpkin_2', radius: L.rPumpkin * 0.90 },
      { id: 'apple_1', radius: L.rApple },
      { id: 'apple_2', radius: L.rApple },
      { id: 'apple_3', radius: L.rApple },
      { id: 'apple_4', radius: L.rApple * 0.94 },
      { id: 'apple_5', radius: L.rApple * 0.92 }
    ], L.innerW - 0.04 * S, L.innerD - 0.04 * S, 0.012 * S);

    const pumpkinGeo = makeSmoothBlob(L.rPumpkin, {
      wSeg: 14, hSeg: 10, amp: 0.055, freq: 5.0, scaleX: 1.0, scaleY: 0.80, scaleZ: 1.0, seed: 23
    });
    const appleGeo = makeSmoothBlob(L.rApple, {
      wSeg: 12, hSeg: 8, amp: 0.035, freq: 3.0, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31
    });
    const stemGeo = makeTaperedTube(
      [[0, 0, 0], [0.008 * S, 0.028 * S, 0.006 * S], [0.022 * S, 0.048 * S, 0.012 * S]],
      [0.014 * S, 0.010 * S, 0.007 * S], 6, 6
    );
    const leafGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.020 * S, 0.003 * S, 1, 2.2);

    const maxProduceTopY = L.lidHingeY - 0.016 * S;
    for (const [idx, item] of packedItems.entries()) {
      if (item.overflow) continue;
      const isPumpkin = item.id.startsWith('pumpkin');
      const rItem = item.radius;
      const halfH = isPumpkin ? rItem * 0.80 : rItem * 0.92;
      const yCenter = Math.min(L.floorY + 0.145 * S + halfH * 0.68, maxProduceTopY - halfH - 0.022 * S);

      const pMesh = makeMesh(`harvest_${item.id}`, isPumpkin ? pumpkinGeo : appleGeo, isPumpkin ? matProduceA : matProduceB);
      const itemScale = isPumpkin ? (rItem / L.rPumpkin) : (rItem / L.rApple);
      pMesh.scale.set(itemScale, itemScale, itemScale);
      pMesh.position.set(item.x, yCenter, item.z);
      pMesh.rotation.set((rand() - 0.5) * 0.18, idx * 1.1, (rand() - 0.5) * 0.18);
      animGroup.add(pMesh);

      const stem = makeMesh(`harvest_stem_${item.id}`, stemGeo, matLeaf);
      stem.position.set(item.x, yCenter + halfH * 0.86, item.z);
      stem.rotation.y = idx * 1.4;
      animGroup.add(stem);

      if (isPumpkin || idx % 2 === 0) {
        const leaf = makeMesh(`harvest_leaf_${item.id}`, leafGeo, matLeaf);
        leaf.position.set(item.x + 0.018 * S, yCenter + halfH * 0.94, item.z + 0.010 * S);
        leaf.rotation.set(0.2, idx * 0.9, -0.25);
        animGroup.add(leaf);
      }
    }
    pumpkinGeo.dispose();
    appleGeo.dispose();
    stemGeo.dispose();
    leafGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidFrameW = L.baseW + 0.024 * S;
  const lidFrameD = L.baseD + 0.024 * S;
  const lidFrameGeo = makeRoundedBox(lidFrameW, L.lidThick * 0.64, lidFrameD, 0.010 * S, 2, smoothVal);
  const lidFrame = markNamedPart(makeMesh('crate_lid_frame', lidFrameGeo, matWoodDark));
  lidFrame.position.set(0, L.lidThick * 0.32, L.baseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidPlankCount = 3;
  const lidPlankD = (lidFrameD - 0.056 * S) / lidPlankCount;
  const lidPlankGeo = makeRoundedBox(lidFrameW - 0.024 * S, L.lidThick * 0.52, lidPlankD - 0.012 * S, 0.007 * S, 2, smoothVal);
  for (let pi = 0; pi < lidPlankCount; pi++) {
    const zLocal = 0.028 * S + lidPlankD * (pi + 0.5);
    const plank = makeMesh(`crate_lid_plank_${pi + 1}`, lidPlankGeo, matWoodMain);
    plank.position.set(0, L.lidThick * 0.78, zLocal);
    lidOffset.add(plank);
  }
  lidPlankGeo.dispose();

  const battenGeo = makeRoundedBox(0.058 * S, 0.018 * S, lidFrameD - 0.090 * S, 0.005 * S, 1, 2.6);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, L.baseD * 0.44, 0.005 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.064 * S, 10);
  const lidRivetGeo = new THREE.SphereGeometry(L.rRivet * 0.92, 8, 6);

  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const batten = makeMesh(`crate_lid_batten_${hi}`, battenGeo, matWoodDark);
    batten.position.set(hx, 0.004 * S, L.baseD * 0.5);
    lidOffset.add(batten);

    const strap = makeMesh(`crate_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.lidThick + 0.008 * S, L.baseD * 0.22);
    lidOffset.add(strap);

    const knuckle = makeMesh(`crate_hinge_knuckle_${hi}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.006 * S, 0);
    lidOffset.add(knuckle);

    for (const [ri, rz] of [[1, L.baseD * 0.14], [2, L.baseD * 0.34]]) {
      const lr = makeMesh(`crate_lid_rivet_${hi}_${ri}`, lidRivetGeo, matBrass);
      lr.position.set(hx, L.lidThick + 0.016 * S, rz);
      lidOffset.add(lr);
    }
  }
  battenGeo.dispose();
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();
  lidRivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.006 * S, L.baseD + L.slatThick + 0.012 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_farm_crate_body',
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