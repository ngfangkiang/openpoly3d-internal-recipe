// Asset: woven_wicker_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Tactile braided wicker picnic basket with hollow vaulted lid, leather straps, and packed goods.

export const meta = {
  id: 'woven_wicker_basket',
  name: 'Woven Wicker Basket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'storage_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'picnic', 'wicker', 'basket', 'cozy', 'outdoor', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside woven basket cavity for picnic goods, foraging loot, or small pickups',
    top_stack: 'Top center of hinged wicker lid for stacking lanterns, cups, or folded blankets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_rattan',
      options: ['honey_rattan', 'weathered_willow', 'dark_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.76,
      step: 0.02
    },
    hasLinerAndGoods: {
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
      label: 'Honey Rattan Picnic',
      values: { colorway: 'honey_rattan', accentColor: '', basketWidth: 0.56, hasLinerAndGoods: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Willow',
      values: { colorway: 'weathered_willow', accentColor: '', basketWidth: 0.42, hasLinerAndGoods: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mahogany Hamper',
      values: { colorway: 'dark_mahogany', accentColor: '', basketWidth: 0.76, hasLinerAndGoods: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Glow Forager',
      values: { colorway: 'dark_mahogany', accentColor: '#FF9E2C', basketWidth: 0.60, hasLinerAndGoods: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Harvest Basket',
      values: { colorway: 'weathered_willow', accentColor: '#3B8C5A', basketWidth: 0.68, hasLinerAndGoods: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_brass_lantern',
    'checkered_picnic_blanket',
    'wooden_thermos_flask',
    'forager_mushroom_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_rattan', 'weathered_willow', 'dark_mahogany'], 'honey_rattan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.42, 0.76, 0.56);
  const hasLinerAndGoods = options.hasLinerAndGoods !== undefined ? Boolean(options.hasLinerAndGoods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasLinerAndGoods, openAmount, nightMode, scale: scaleVal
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
    honey_rattan:     { wicker: '#B88346', trim: '#8C5B2B', leather: '#633B20', cloth: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
    weathered_willow: { wicker: '#A6906F', trim: '#78654C', leather: '#524030', cloth: '#3B8C5A', brass: '#C49A52', glow: '#FFB84D' },
    dark_mahogany:    { wicker: '#7A4929', trim: '#543019', leather: '#3D2414', cloth: '#D9822B', brass: '#E0AE52', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_rattan;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = basketWidth * S;
  const baseH = 0.28 * S;
  const baseD = 0.38 * S;
  const footH = 0.024 * S;
  const wallThick = 0.032 * S;
  const cavityDepth = baseH * 0.78;
  const lidH = 0.056 * S;
  const archH = 0.048 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRim = 0.017 * S;
  const rBand = 0.011 * S;
  const rStake = 0.014 * S;
  const rRivet = 0.008 * S;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const cavityFloorY = footH + baseH - cavityDepth;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth,
    lidH, archH, lidHingeY, lidHingeZ, rRim, rBand, rStake, rRivet,
    innerW, innerD, cavityFloorY
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWicker = makeMat('mat_wicker_main', 'wood_natural', {
    color: pal.wicker, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.15, weathering: weather
  });
  const matWickerTrim = makeMat('mat_wicker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 1.0, weathering: weather
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.85, weathering: weather
  });
  const matCloth = makeMat('mat_cloth_liner', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.75
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBread = makeMat('mat_bread_crust', 'primary_surface', {
    color: '#C78A42', roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.7
  });
  const matApple = makeMat('mat_orchard_apple', 'organic_skin', {
    color: '#C93832', roughness: 0.34, metalness: 0.04
  });
  const matHoney = makeMat('mat_honey_core', 'emissive_core', {
    color: '#E89B24', roughness: 0.18, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.45 : 0.08,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.45
  });
  const matJarGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DCEFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: '#A98256', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.9
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_rattan;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wicker_main) matByName.mat_wicker_main.color.set(p.wicker);
    if (matByName.mat_wicker_trim) matByName.mat_wicker_trim.color.set(p.trim);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_cloth_liner) matByName.mat_cloth_liner.color.set(cHex);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_charm_glow) {
      matByName.mat_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_charm_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_charm_glow, gHex, 1.35);
    }
    if (matByName.mat_honey_core) {
      setDayEmissive(matByName.mat_honey_core, '#FF9E2C', 0.08);
      setNightEmissive(matByName.mat_honey_core, '#FF9E2C', 0.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.baseW - 0.044 * S, L.footH + 0.010 * S, L.baseD - 0.044 * S, 0.012 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('basket_base_plinth', plinthGeo, matWickerTrim));
  plinthMesh.position.set(0, L.footH * 0.5 + 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matWicker));
  bodyMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const buildLoopPoints = (hw, hd, yVal, cCut) => [
    [-hw + cCut, yVal, hd], [hw - cCut, yVal, hd],
    [hw, yVal, hd - cCut], [hw, yVal, -hd + cCut],
    [hw - cCut, yVal, -hd], [-hw + cCut, yVal, -hd],
    [-hw, yVal, -hd + cCut], [-hw, yVal, hd - cCut]
  ];

  const rimPts = buildLoopPoints(L.baseW * 0.5 + 0.006 * S, L.baseD * 0.5 + 0.006 * S, L.lidHingeY - 0.006 * S, 0.032 * S);
  const rimGeo = makeTaperedTube(rimPts, L.rRim, 36, 10, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('basket_upper_rim', rimGeo, matWickerTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const bandFracs = [0.22, 0.50, 0.78];
  for (const [bIdx, frac] of bandFracs.entries()) {
    const by = L.footH + L.baseH * frac;
    const bulge = (0.008 + (bIdx === 1 ? 0.003 : 0)) * S;
    const bPts = buildLoopPoints(L.baseW * 0.5 + bulge, L.baseD * 0.5 + bulge, by, 0.028 * S);
    const bGeo = makeTaperedTube(bPts, L.rBand, 32, 8, { closed: true, profile: 'round' });
    const bMesh = makeMesh(`basket_weave_band_${bIdx + 1}`, bGeo, bIdx === 1 ? matWickerTrim : matWicker);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const stakeGeo = makeTaperedTube(
    [[0, -L.baseH * 0.48, 0], [0, 0, 0], [0, L.baseH * 0.48, 0]],
    [L.rStake * 0.88, L.rStake, L.rStake * 1.05],
    6, 8, { capEnds: true }
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stake = makeMesh(`basket_corner_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matWickerTrim);
      stake.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.006 * S));
      animGroup.add(stake);
    }
  }
  stakeGeo.dispose();

  const handleLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.5 - 0.008 * S);
    const hy = L.footH + L.baseH * 0.62;
    const handlePts = [
      [hx, hy, -0.072 * S],
      [hx + sx * 0.044 * S, hy + 0.026 * S, -0.052 * S],
      [hx + sx * 0.056 * S, hy + 0.034 * S, 0],
      [hx + sx * 0.044 * S, hy + 0.026 * S, 0.052 * S],
      [hx, hy, 0.072 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, [0.011 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.011 * S], 16, 8, { capEnds: true });
    const hMesh = markNamedPart(makeMesh(`basket_side_handle_${sideTag}`, hGeo, matWickerTrim));
    animGroup.add(hMesh);
    hGeo.dispose();

    for (const sz of [-1, 1]) {
      const strapLoop = makeMesh(`basket_handle_strap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, handleLoopGeo, matLeather);
      strapLoop.position.set(sx * (L.baseW * 0.5 + 0.004 * S), hy, sz * 0.072 * S);
      animGroup.add(strapLoop);

      const hRiv = makeMesh(`basket_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hRiv.position.set(sx * (L.baseW * 0.5 + 0.016 * S), hy, sz * 0.072 * S);
      animGroup.add(hRiv);
    }
  }
  handleLoopGeo.dispose();

  const claspBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.040 * S], [0.036 * S, 0.040 * S], [0.028 * S, -0.042 * S], [0, -0.058 * S], [-0.028 * S, -0.042 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const claspBase = markNamedPart(makeMesh('basket_front_clasp', claspBaseGeo, matLeather));
  claspBase.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.014 * S, 0.006 * S, 1, 2.8));
  const buckleMesh = makeMesh('basket_front_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('basket_clasp_charm', charmGeo, matGlow, false));
  charmMesh.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_basket_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D5B5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#633B20';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A2B14';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HANDWOVEN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('basket_front_tag', bodyMesh, matMakerDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.014 * S,
    parent: animGroup
  });

  const rearHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const hingeStrap = makeMesh(`basket_rear_hinge_${hIdx}`, rearHingeGeo, matLeather);
    hingeStrap.position.set(hx, L.lidHingeY - 0.022 * S, -L.baseD * 0.5 - 0.010 * S);
    animGroup.add(hingeStrap);

    const rRiv = makeMesh(`basket_rear_rivet_${hIdx}`, rivetGeo, matBrass);
    rRiv.position.set(hx, L.lidHingeY - 0.042 * S, -L.baseD * 0.5 - 0.019 * S);
    animGroup.add(rRiv);
  }
  rearHingeGeo.dispose();

  if (hasLinerAndGoods) {
    const linerFloorGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.018 * S, L.innerD - 0.010 * S, 0.006 * S, 1, 2.2);
    const linerFloor = markNamedPart(makeMesh('basket_liner_floor', linerFloorGeo, matCloth));
    linerFloor.position.set(0, L.cavityFloorY + 0.009 * S, 0);
    animGroup.add(linerFloor);
    linerFloorGeo.dispose();

    const drapeFrontGeo = makeRoundedBox(L.baseW * 0.62, 0.052 * S, 0.018 * S, 0.007 * S, 2, 2.2);
    const drapeFront = makeMesh('basket_liner_drape_f', drapeFrontGeo, matCloth);
    drapeFront.position.set(0, L.lidHingeY - 0.032 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(drapeFront);
    drapeFrontGeo.dispose();

    const breadGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.48, scaleY: 0.68, scaleZ: 0.85, seed: 11
    });
    const breadMesh = markNamedPart(makeMesh('basket_good_bread', breadGeo, matBread));
    breadMesh.position.set(-L.innerW * 0.20, L.cavityFloorY + 0.062 * S, -L.innerD * 0.10);
    breadMesh.rotation.set(0.08, 0.24 + (rand() - 0.5) * 0.08, -0.14);
    animGroup.add(breadMesh);
    breadGeo.dispose();

    const rApple = 0.036 * S;
    const appleGeo = makeSmoothBlob(rApple, {
      wSeg: 10, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 23
    });
    const stemGeo = new THREE.CylinderGeometry(0.003 * S, 0.004 * S, 0.018 * S, 6);
    const appleCoords = [
      [L.innerW * 0.22, L.cavityFloorY + rApple + 0.012 * S, L.innerD * 0.16],
      [L.innerW * 0.06, L.cavityFloorY + rApple + 0.012 * S, L.innerD * 0.20]
    ];
    for (const [aIdx, [ax, ay, az]] of appleCoords.entries()) {
      const apple = makeMesh(`basket_good_apple_${aIdx + 1}`, appleGeo, matApple);
      apple.position.set(ax, ay, az);
      apple.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(apple);

      const stem = makeMesh(`basket_apple_stem_${aIdx + 1}`, stemGeo, matWickerTrim);
      stem.position.set(ax, ay + rApple * 0.92, az);
      animGroup.add(stem);
    }
    appleGeo.dispose();
    stemGeo.dispose();

    const rJar = 0.044 * S;
    const jarH = 0.115 * S;
    const jarOuterGeo = makeLatheProfile([
      [0, 0], [rJar * 0.85, 0], [rJar, jarH * 0.16], [rJar, jarH * 0.72],
      [rJar * 0.72, jarH * 0.84], [rJar * 0.74, jarH], [0, jarH]
    ], 14);
    const jarInnerGeo = makeLatheProfile([
      [0, 0.006 * S], [rJar * 0.78, 0.006 * S], [rJar * 0.88, jarH * 0.18],
      [rJar * 0.86, jarH * 0.66], [0, jarH * 0.66]
    ], 12);
    const corkGeo = makeLatheProfile([
      [0, 0], [rJar * 0.54, 0], [rJar * 0.62, 0.024 * S], [0, 0.024 * S]
    ], 10);

    const jarX = L.innerW * 0.20;
    const jarY = L.cavityFloorY + 0.016 * S;
    const jarZ = -L.innerD * 0.14;
    const honeyCore = makeMesh('basket_good_honey', jarInnerGeo, matHoney, false);
    honeyCore.position.set(jarX, jarY, jarZ);
    animGroup.add(honeyCore);

    const jarGlass = markNamedPart(makeMesh('basket_good_jar', jarOuterGeo, matJarGlass, false));
    jarGlass.position.set(jarX, jarY, jarZ);
    animGroup.add(jarGlass);

    const jarCork = makeMesh('basket_good_jar_cork', corkGeo, matCork);
    jarCork.position.set(jarX, jarY + jarH - 0.008 * S, jarZ);
    animGroup.add(jarCork);

    jarOuterGeo.dispose();
    jarInnerGeo.dispose();
    corkGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidShellGeo = makeVaultedChestBox(L.baseW + 0.012 * S, L.baseW * 0.96, L.lidH, L.baseD + 0.012 * S, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('basket_lid', lidShellGeo, matWicker));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  const lidRimPts = buildLoopPoints(L.baseW * 0.5 + 0.010 * S, L.baseD * 0.5 + 0.010 * S, 0.010 * S, 0.032 * S);
  const lidRimGeo = makeTaperedTube(lidRimPts, L.rRim * 0.88, 32, 8, { closed: true, profile: 'round' });
  const lidRim = makeMesh('basket_lid_rim', lidRimGeo, matWickerTrim);
  lidRim.position.set(0, 0, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.034 * S, 0.034 * S, L.lidH + 0.010 * S,
    L.baseD + 0.024 * S, L.baseD * 0.96 + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [sIdx, sx] of [[1, -L.baseW * 0.26], [2, L.baseW * 0.26]]) {
    const strap = makeMesh(`basket_lid_strap_${sIdx}`, lidStrapGeo, matLeather);
    strap.position.set(sx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(strap);

    const lidRiv = makeMesh(`basket_lid_rivet_${sIdx}`, rivetGeo, matBrass);
    lidRiv.position.set(sx, L.lidH + L.archH * 0.58, L.baseD * 0.88);
    lidOffset.add(lidRiv);
  }
  lidStrapGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const lidHasp = makeMesh('basket_lid_hasp', lidHaspGeo, matLeather);
  lidHasp.position.set(0, -0.012 * S, L.baseD + 0.014 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const topGripPts = [
    [-0.088 * S, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5],
    [-0.056 * S, L.lidH + L.archH + 0.034 * S, L.baseD * 0.5],
    [0, L.lidH + L.archH + 0.044 * S, L.baseD * 0.5],
    [0.056 * S, L.lidH + L.archH + 0.034 * S, L.baseD * 0.5],
    [0.088 * S, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5]
  ];
  const topGripGeo = makeTaperedTube(topGripPts, [0.010 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.010 * S], 16, 8, { capEnds: true });
  const topGrip = markNamedPart(makeMesh('basket_lid_top_grip', topGripGeo, matLeather));
  lidOffset.add(topGrip);
  topGripGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.048 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wicker_basket',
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