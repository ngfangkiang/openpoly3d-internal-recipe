// Asset: yakitori_charcoal_grill | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'yakitori_charcoal_grill',
  name: 'Yakitori Charcoal Grill',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cooking_station', 'openable_lid', 'customizable_colorway'],
  sceneTags: ['yakitori', 'grill', 'charcoal', 'konro', 'izakaya', 'outdoor', 'cooking', 'prop'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of grill grate above glowing binchotan coals for skewers or cookware',
    top_stack: 'Top center of hinged grill hood for small resting props when closed',
    slot_1: 'Right-hand prep shelf surface for sauce jars, plates, or seasoning shakers',
    slot_2: 'Lower slatted wood shelf for extra charcoal bundles or fuel baskets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'izakaya_classic',
      options: ['izakaya_classic', 'cast_iron_shichirin', 'festive_yatai']
    },
    grillWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.18,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    skewerCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
    },
    hasSideTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Izakaya Konro Hero',
      values: { colorway: 'izakaya_classic', grillWidth: 0.94, scale: 1.0, skewerCount: 4, hasSideTray: true, openAmount: 0.7, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Shichirin',
      values: { colorway: 'cast_iron_shichirin', grillWidth: 0.72, scale: 0.80, skewerCount: 0, hasSideTray: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Yatai Feast Grill',
      values: { colorway: 'festive_yatai', grillWidth: 1.18, scale: 1.25, skewerCount: 6, hasSideTray: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Ember Service',
      values: { colorway: 'izakaya_classic', grillWidth: 0.98, scale: 1.0, skewerCount: 5, hasSideTray: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slim Cast-Iron Hearth',
      values: { colorway: 'cast_iron_shichirin', grillWidth: 1.06, scale: 0.95, skewerCount: 3, hasSideTray: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'yakitori_skewer_platter',
    'izakaya_paper_lantern',
    'binchotan_charcoal_basket',
    'wooden_izakaya_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['izakaya_classic', 'cast_iron_shichirin', 'festive_yatai'], 'izakaya_classic');
  const grillWidth = clamp(options.grillWidth, 0.72, 1.18, 0.94);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);
  const skewerCount = clampInt(options.skewerCount, 0, 6, 4);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, grillWidth, scale: scaleVal, skewerCount, hasSideTray, openAmount, nightMode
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
    izakaya_classic: {
      body: '#B55B3D',
      hood: '#3A414A',
      wood: '#9C6B3F',
      iron: '#363D46',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      pot: '#2E4A62',
      ember: '#FF6B1A',
      plaqueBg: '#3D2618'
    },
    cast_iron_shichirin: {
      body: '#3C424C',
      hood: '#2E333B',
      wood: '#6E4726',
      iron: '#2A2F37',
      steel: '#C4CFD9',
      brass: '#D9954B',
      pot: '#6B3E2E',
      ember: '#FF9E2C',
      plaqueBg: '#262B32'
    },
    festive_yatai: {
      body: '#E8DFCE',
      hood: '#B8343E',
      wood: '#C4955E',
      iron: '#3D3735',
      steel: '#C8D2DC',
      brass: '#E2B44B',
      pot: '#2F6F5B',
      ember: '#FF5511',
      plaqueBg: '#7A1F28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.izakaya_classic;

  const S = scaleVal;
  const boxW = grillWidth * S;
  const boxH = 0.25 * S;
  const boxD = 0.44 * S;
  const wallThick = 0.044 * S;
  const legH = 0.56 * S;
  const legW = 0.056 * S;
  const footH = 0.032 * S;
  const shelfY = 0.18 * S;
  const boxBotY = legH - 0.015 * S;
  const boxTopY = boxBotY + boxH;
  const cavityFloorY = boxBotY + boxH * 0.28;
  const lidH = 0.088 * S;
  const lidArchH = 0.092 * S;
  const lidHingeY = boxTopY;
  const lidHingeZ = -boxD * 0.5;
  const trayW = 0.26 * S;
  const trayD = boxD * 0.88;
  const trayY = boxTopY - 0.065 * S;
  const trayCenterX = boxW * 0.5 + trayW * 0.5 + 0.018 * S;
  const grateY = boxTopY + 0.012 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallThick, legH, legW, footH, shelfY,
    boxBotY, boxTopY, cavityFloorY, lidH, lidArchH, lidHingeY, lidHingeZ,
    trayW, trayD, trayY, trayCenterX, grateY, smooth,
    skewerCount, hasSideTray
  });

  const matBody = makeMat('mat_grill_body', 'stone_mineral', {
    color: pal.body, roughness: 0.82, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matHood = makeMat('mat_grill_hood', 'primary_surface', {
    color: pal.hood, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matWood = makeMat('mat_grill_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_grill_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_grill_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_grill_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCharcoal = makeMat('mat_grill_charcoal', 'stone_mineral', {
    color: '#292C32', roughness: 0.90, metalness: 0.02
  });
  const matEmber = makeMat('mat_grill_ember', 'emissive_core', {
    color: pal.ember, roughness: 0.48, metalness: 0.04,
    emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: pal.ember, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.ember, nightEmissiveIntensity: 1.65
  });
  const matCeramic = makeMat('mat_grill_ceramic', 'secondary_trim', {
    color: pal.pot, roughness: 0.14, metalness: 0.12
  });
  const matMeat = makeMat('mat_yakitori_meat', 'organic_skin', {
    color: '#A95224', roughness: 0.32, metalness: 0.04
  });
  const matScallion = makeMat('mat_yakitori_scallion', 'cloth_accent', {
    color: '#5CA648', roughness: 0.46, metalness: 0.02
  });
  const matBamboo = makeMat('mat_yakitori_bamboo', 'wood_natural', {
    color: '#DFC086', roughness: 0.66, metalness: 0.02
  });
  const matRope = makeMat('mat_grill_rope', 'cloth_accent', {
    color: '#7A5434', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'leather'
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.izakaya_classic;
    if (matByName.mat_grill_body) matByName.mat_grill_body.color.set(p.body);
    if (matByName.mat_grill_hood) matByName.mat_grill_hood.color.set(p.hood);
    if (matByName.mat_grill_wood) matByName.mat_grill_wood.color.set(p.wood);
    if (matByName.mat_grill_iron) matByName.mat_grill_iron.color.set(p.iron);
    if (matByName.mat_grill_steel) matByName.mat_grill_steel.color.set(p.steel);
    if (matByName.mat_grill_brass) matByName.mat_grill_brass.color.set(p.brass);
    if (matByName.mat_grill_ceramic) matByName.mat_grill_ceramic.color.set(p.pot);
    if (matByName.mat_grill_ember) {
      matByName.mat_grill_ember.color.set(p.ember);
      setDayEmissive(matByName.mat_grill_ember, p.ember, 0.48);
      setNightEmissive(matByName.mat_grill_ember, p.ember, 1.65);
    }
    if (matByName.mat_grill_gauge_decal) {
      setDayEmissive(matByName.mat_grill_gauge_decal, '#FFF3D1', 0.05);
      setNightEmissive(matByName.mat_grill_gauge_decal, '#FFBA5A', 0.72);
    }
  });

  // 1. Timber Stand, Iron Foot Caps & Lower Charcoal Shelf
  const legGeo = makeRoundedBox(L.legW, L.legH - L.footH + 0.012 * S, L.legW, 0.011 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.18, L.footH, L.legW * 1.18, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const legX = L.boxW * 0.5 - L.legW * 0.85;
  const legZ = L.boxD * 0.5 - L.legW * 0.85;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      animGroup.add(foot);

      const leg = makeMesh(`stand_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * legX, L.footH + (L.legH - L.footH) * 0.5, sz * legZ);
      animGroup.add(leg);
    }
  }
  legGeo.dispose();
  footGeo.dispose();

  const railLongGeo = makeRoundedBox(legX * 2 - L.legW * 0.3, 0.036 * S, 0.032 * S, 0.007 * S, { segments: 1, smoothness: 2.3 });
  const railShortGeo = makeRoundedBox(0.032 * S, 0.036 * S, legZ * 2 - L.legW * 0.3, 0.007 * S, { segments: 1, smoothness: 2.3 });
  for (const sz of [-1, 1]) {
    const lowerRail = makeMesh(`stand_rail_long_${sz > 0 ? 'f' : 'b'}`, railLongGeo, matWood);
    lowerRail.position.set(0, L.shelfY, sz * legZ);
    animGroup.add(lowerRail);
  }
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`stand_rail_short_${sx > 0 ? 'l' : 'r'}`, railShortGeo, matWood);
    sideRail.position.set(sx * legX, L.shelfY, 0);
    animGroup.add(sideRail);
  }
  railLongGeo.dispose();
  railShortGeo.dispose();

  const slatCount = 5;
  const slatSpanZ = legZ * 2 - L.legW * 1.1;
  const slatD = (slatSpanZ / slatCount) * 0.78;
  const slatH = 0.018 * S;
  const slatGeo = makeRoundedBox(legX * 2 - L.legW * 0.5, slatH, slatD, 0.005 * S, { segments: 1, smoothness: 2.2 });
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const slat = makeMesh(`shelf_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.shelfY + 0.018 * S + slatH * 0.5, t * (slatSpanZ - slatD));
    slat.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Spare Binchotan Charcoal Bundle on Lower Shelf (Analytical Pyramid Stack)
  const shelfTopY = L.shelfY + 0.018 * S + slatH;
  const rSpareLog = 0.024 * S;
  const spareLogLen = 0.24 * S;
  const spareLogGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rSpareLog * 0.92, rSpareLog, spareLogLen, 7, 1)));
  const bundleX = -L.boxW * 0.16;
  const bundleCoords = [
    [-rSpareLog * 1.05, rSpareLog],
    [rSpareLog * 1.05, rSpareLog],
    [0, rSpareLog + rSpareLog * Math.sqrt(3)]
  ];
  bundleCoords.forEach(([bz, by], idx) => {
    const logMesh = makeMesh(`spare_charcoal_${idx + 1}`, spareLogGeo, matCharcoal);
    logMesh.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.03;
    logMesh.position.set(bundleX, shelfTopY + by - 0.002 * S, bz);
    animGroup.add(logMesh);
  });
  spareLogGeo.dispose();

  const strapPts = [
    [0, rSpareLog * 0.15, -rSpareLog * 2.1],
    [0, rSpareLog * 1.6, -rSpareLog * 1.9],
    [0, rSpareLog * 3.85, 0],
    [0, rSpareLog * 1.6, rSpareLog * 1.9],
    [0, rSpareLog * 0.15, rSpareLog * 2.1],
    [0, -0.002 * S, 0]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.007 * S, 18, 6, { closed: true, profile: 'strap', aspect: 1.8 });
  const bundleStrap = makeMesh('spare_charcoal_strap', strapGeo, matRope);
  bundleStrap.position.set(bundleX, shelfTopY, 0);
  animGroup.add(bundleStrap);
  strapGeo.dispose();

  // 2. Hollow Konro Firebox Body, Metal Corner Brackets & Hardware
  const fireboxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.72, 0.015 * S, { upAxis: '+y' });
  const fireboxMesh = markNamedPart(makeMesh('grill_firebox', fireboxGeo, matBody));
  fireboxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
  animGroup.add(fireboxMesh);
  fireboxGeo.dispose();

  // Top stainless steel lip rim (4 separate perimeter bars stepped cleanly above firebox rim)
  const rimH = 0.016 * S;
  const rimT = L.wallThick * 0.96;
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, rimH, rimT, 0.005 * S, { segments: 1, smoothness: 2.6 }));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimT, rimH, L.boxD - rimT * 1.85, 0.005 * S, { segments: 1, smoothness: 2.6 }));
  for (const sz of [-1, 1]) {
    const rimBar = makeMesh(`firebox_rim_${sz > 0 ? 'f' : 'b'}`, rimLongGeo, matSteel);
    rimBar.position.set(0, L.boxTopY + rimH * 0.35, sz * (L.boxD * 0.5 - rimT * 0.45));
    animGroup.add(rimBar);
  }
  for (const sx of [-1, 1]) {
    const rimSide = makeMesh(`firebox_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matSteel);
    rimSide.position.set(sx * (L.boxW * 0.5 - rimT * 0.45), L.boxTopY + rimH * 0.35, 0);
    animGroup.add(rimSide);
  }
  rimLongGeo.dispose();
  rimSideGeo.dispose();

  // Forged Iron Corner Brackets & Domed Brass Rivets (Front & Back 4-View Polish)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boxH + 0.010 * S, 0.056 * S, 0.010 * S, { segments: 1, smoothness: 2.8 }));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`firebox_corner_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.boxW * 0.5 - 0.018 * S), L.boxBotY + L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const [ryIdx, ryOff] of [[-0.32, 'bot'], [0.32, 'top']].map(([v, k]) => [k, v])) {
        const rivet = makeMesh(`firebox_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.boxW * 0.5 - 0.018 * S),
          L.boxBotY + L.boxH * (0.5 + ryOff),
          sz * (L.boxD * 0.5 + 0.012 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Horizontal Forged Band on Front & Rear (cleanly proud by 0.008*S)
  const bandFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.06 * S, 0.024 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  for (const sz of [-1, 1]) {
    const band = makeMesh(`firebox_band_${sz > 0 ? 'f' : 'b'}`, bandFBGeo, matIron);
    band.position.set(0, L.boxBotY + L.boxH * 0.80, sz * (L.boxD * 0.5 + 0.006 * S));
    animGroup.add(band);
  }
  bandFBGeo.dispose();

  // Rear Heat Baffle & Maker Plate (Back 3/4 Polish)
  const rearBaffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.58, L.boxH * 0.42, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const rearBaffle = markNamedPart(makeMesh('rear_heat_baffle', rearBaffleGeo, matIron));
  rearBaffle.position.set(0, L.boxBotY + L.boxH * 0.42, -L.boxD * 0.5 - 0.010 * S);
  animGroup.add(rearBaffle);
  rearBaffleGeo.dispose();

  const makerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.012 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const makerPlate = makeMesh('rear_maker_plate', makerPlateGeo, matBrass);
  makerPlate.position.set(0, L.boxBotY + L.boxH * 0.42, -L.boxD * 0.5 - 0.022 * S);
  animGroup.add(makerPlate);
  makerPlateGeo.dispose();

  // Front Izakaya Crest Decal (Mounted on unobstructed +Z face)
  const matFrontPlaque = makeCanvasDecal('mat_grill_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YAKITORI', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w * 0.25, h * 0.78, w * 0.5, 5);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('grill_front_plaque', fireboxMesh, matFrontPlaque, [0.24 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0048 * S,
    parent: animGroup
  });

  // 3. Prismatic Sliding Ash & Draft Vent Drawer (Front Lower Firebox)
  const drawerW = L.boxW * 0.48;
  const drawerH = 0.064 * S;
  const drawerD = L.boxD * 0.58;
  const drawerSlide = openAmount * 0.11 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.boxBotY + drawerH * 0.62, L.boxD * 0.5 - 0.010 * S], {
    role: 'ash_vent_drawer',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.18 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ash_offset', { rot: [0, 0, 0], pos: [0, 0, drawerSlide] });

  const drawerBoxGeo = makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.68, 0.006 * S, { upAxis: '+y' });
  const drawerBox = makeMesh('ash_drawer_tray', drawerBoxGeo, matIron);
  drawerBox.position.set(0, 0, -drawerD * 0.48);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.024 * S, drawerH + 0.012 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const drawerFace = makeMesh('ash_drawer_face', drawerFaceGeo, matIron);
  drawerFace.position.set(0, 0, 0.012 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerW * 0.36, 0.016 * S, 0.026 * S, 0.005 * S, { segments: 1, smoothness: 2.5 }));
  const drawerPull = makeMesh('ash_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.032 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  // 4. Glowing Binchotan Charcoal Bed inside Hollow Cavity
  const innerW = L.boxW - L.wallThick * 2.2;
  const innerD = L.boxD - L.wallThick * 2.2;
  const ashBedGeo = makeRoundedBox(innerW, 0.032 * S, innerD, 0.008 * S, { segments: 1, smoothness: 2.2 });
  const ashBed = makeMesh('charcoal_ash_bed', ashBedGeo, matCharcoal);
  ashBed.position.set(0, L.cavityFloorY + 0.016 * S, 0);
  animGroup.add(ashBed);
  ashBedGeo.dispose();

  const coalCols = Math.max(4, Math.round(innerW / (0.11 * S)));
  for (let c = 0; c < coalCols; c++) {
    const cx = ((c + 0.5) / coalCols - 0.5) * (innerW - 0.08 * S);
    for (let r = 0; r < 2; r++) {
      const cz = (r === 0 ? -0.24 : 0.24) * innerD + (rand() - 0.5) * 0.035 * S;
      const isEmber = (c + r) % 2 === 0;
      const rCoal = (0.030 + rand() * 0.010) * S;
      const coalGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCoal, {
        wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.6, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.85, seed: 11 + c * 3 + r
      })));
      const coalMesh = makeMesh(`binchotan_coal_${c + 1}_${r + 1}`, coalGeo, isEmber ? matEmber : matCharcoal, !isEmber);
      coalMesh.position.set(cx, L.cavityFloorY + 0.044 * S + (isEmber ? 0.008 * S : 0), cz);
      coalMesh.rotation.set((rand() - 0.5) * 0.28, (rand() - 0.5) * 0.9, (rand() - 0.5) * 0.22);
      animGroup.add(coalMesh);
      coalGeo.dispose();
    }
  }

  // 5. Raised Stainless Steel Skewer Rails & Wire Grill Grate (Stepped Y to avoid Z-fighting)
  const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.025 * S, 0.014 * S, 0.018 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  const railZ = innerD * 0.36;
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`skewer_rail_${sz > 0 ? 'f' : 'b'}`, railBarGeo, matSteel);
    rail.position.set(0, L.grateY + 0.006 * S, sz * railZ);
    animGroup.add(rail);
  }
  railBarGeo.dispose();

  const wireCount = Math.max(6, Math.round(innerW / (0.075 * S)));
  const rWire = 0.0042 * S;
  const wireGeo = new THREE.CylinderGeometry(rWire, rWire, innerD + 0.015 * S, 6, 1);
  for (let i = 0; i < wireCount; i++) {
    const wx = ((i + 0.5) / wireCount - 0.5) * (innerW - 0.04 * S);
    const wire = makeMesh(`grate_wire_${i + 1}`, wireGeo, matSteel);
    wire.rotation.x = Math.PI * 0.5;
    wire.position.set(wx, L.grateY - 0.004 * S, 0);
    animGroup.add(wire);
  }
  wireGeo.dispose();

  // 6. Sizzling Yakitori Skewers (Structure Knob: skewerCount)
  if (L.skewerCount > 0) {
    const skewerLen = L.boxD * 0.96;
    const rStick = 0.0042 * S;
    const stickGeo = makeLatheProfile([
      [0, -skewerLen * 0.5],
      [rStick * 1.35, -skewerLen * 0.48],
      [rStick, skewerLen * 0.42],
      [0, skewerLen * 0.5]
    ], 8);
    const meatGeo = makeSmoothBlob(0.022 * S, { wSeg: 9, hSeg: 7, amp: 0.10, freq: 2.8, scaleX: 1.12, scaleY: 0.88, scaleZ: 1.05, seed: 23 });
    const negiGeo = makeLatheProfile([
      [0, -0.017 * S],
      [0.014 * S, -0.017 * S],
      [0.015 * S, 0],
      [0.014 * S, 0.017 * S],
      [0, 0.017 * S]
    ], 10);

    for (let sIdx = 0; sIdx < L.skewerCount; sIdx++) {
      const u = L.skewerCount > 1 ? sIdx / (L.skewerCount - 1) - 0.5 : 0;
      const sx = u * (innerW - 0.14 * S);
      const skewerGroup = makeGroup(`yakitori_skewer_${sIdx + 1}`);
      skewerGroup.position.set(sx, L.grateY + 0.020 * S, 0.025 * S);
      skewerGroup.rotation.y = (rand() - 0.5) * 0.09;
      animGroup.add(skewerGroup);

      const stick = makeMesh(`skewer_stick_${sIdx + 1}`, stickGeo, matBamboo);
      stick.rotation.x = -Math.PI * 0.5;
      skewerGroup.add(stick);

      for (const [mIdx, mz] of [[-0.085, 1], [0.0, 2], [0.085, 3]]) {
        const piece = makeMesh(`skewer_meat_${sIdx + 1}_${mz}`, meatGeo, matMeat);
        piece.position.set(0, 0.002 * S, mIdx * S);
        piece.rotation.set(rand() * 0.4, rand() * 0.5, rand() * 0.4);
        skewerGroup.add(piece);
      }
      for (const [nIdx, nz] of [[-0.042, 1], [0.042, 2]]) {
        const negi = makeMesh(`skewer_negi_${sIdx + 1}_${nz}`, negiGeo, matScallion);
        negi.rotation.x = Math.PI * 0.5;
        negi.position.set(0, 0.001 * S, nz * S);
        skewerGroup.add(negi);
      }
    }
    stickGeo.dispose();
    meatGeo.dispose();
    negiGeo.dispose();
  }

  // 7. Left-Side Utensil Hook Bar & Hanging Charcoal Tongs (Hero Asymmetry)
  const hookBarX = -L.boxW * 0.5 - 0.036 * S;
  const hookBarGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.boxD * 0.62, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const hookBar = markNamedPart(makeMesh('utensil_hook_bar', hookBarGeo, matSteel));
  hookBar.position.set(hookBarX, L.boxBotY + L.boxH * 0.72, 0);
  animGroup.add(hookBar);
  hookBarGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(`hook_bar_post_${sz > 0 ? 'f' : 'b'}`,
      [-L.boxW * 0.5 + 0.005 * S, L.boxBotY + L.boxH * 0.72, sz * L.boxD * 0.25],
      [hookBarX, L.boxBotY + L.boxH * 0.72, sz * L.boxD * 0.25],
      0.008 * S, matIron, { embed: 0.008 * S, parent: animGroup });
  }

  const tongPts = [
    [0, 0, -0.016 * S],
    [0, -0.14 * S, -0.022 * S],
    [0, -0.24 * S, -0.014 * S],
    [0, -0.14 * S, 0.022 * S],
    [0, 0, 0.016 * S]
  ];
  const tongGeo = makeTaperedTube(tongPts, 0.0065 * S, 18, 6, { profile: 'strap', aspect: 1.5 });
  const tongs = makeMesh('charcoal_tongs', tongGeo, matSteel);
  tongs.position.set(hookBarX - 0.008 * S, L.boxBotY + L.boxH * 0.71, 0.04 * S);
  animGroup.add(tongs);
  tongGeo.dispose();

  // 8. Optional Right-Side Prep Tray, Tare Sauce Pot & Spice Shaker (Structure Knob: hasSideTray)
  let trayGroup = null;
  if (L.hasSideTray) {
    trayGroup = makeGroup('side_prep_tray_group');
    animGroup.add(trayGroup);

    const trayH = 0.028 * S;
    const trayGeo = makeRoundedBox(L.trayW, trayH, L.trayD, 0.008 * S, { segments: 2, smoothness: 2.3 });
    const trayMesh = markNamedPart(makeMesh('side_prep_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayCenterX, L.trayY, 0);
    trayGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`tray_strut_${sz > 0 ? 'f' : 'b'}`,
        [legX, L.boxBotY - 0.14 * S, sz * L.trayD * 0.34],
        [L.trayCenterX + L.trayW * 0.28, L.trayY - trayH * 0.35, sz * L.trayD * 0.34],
        0.011 * S, matIron, { embed: 0.012 * S, parent: trayGroup });
    }

    const trayTopY = L.trayY + trayH * 0.5;
    const rPot = 0.052 * S;
    const potH = 0.11 * S;
    const potGeo = makeLatheProfile([
      [0, 0],
      [rPot * 0.82, 0],
      [rPot, potH * 0.36],
      [rPot * 0.94, potH * 0.72],
      [rPot * 0.76, potH * 0.88],
      [rPot * 0.86, potH],
      [0, potH]
    ], 16);
    const tarePot = markNamedPart(makeMesh('tare_sauce_pot', potGeo, matCeramic));
    tarePot.position.set(L.trayCenterX - 0.01 * S, trayTopY - 0.002 * S, -0.055 * S);
    trayGroup.add(tarePot);
    potGeo.dispose();

    // Bamboo Basting Brush resting diagonally out of Tare Pot
    const brushHandleGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.14 * S], [0, 0.145 * S]], 8);
    const brushHandle = makeMesh('basting_brush_handle', brushHandleGeo, matBamboo);
    brushHandle.position.set(L.trayCenterX - 0.01 * S, trayTopY + potH * 0.72, -0.055 * S);
    brushHandle.rotation.set(0.32, 0.15, -0.28);
    trayGroup.add(brushHandle);
    brushHandleGeo.dispose();

    // Shichimi Spice Shaker beside the Tare Pot
    const rShaker = 0.028 * S;
    const shakerH = 0.088 * S;
    const shakerGeo = makeLatheProfile([
      [0, 0],
      [rShaker, 0],
      [rShaker * 0.96, shakerH * 0.74],
      [rShaker * 0.72, shakerH * 0.84],
      [rShaker * 0.76, shakerH],
      [0, shakerH]
    ], 14);
    const spiceShaker = makeMesh('shichimi_spice_shaker', shakerGeo, matWood);
    spiceShaker.position.set(L.trayCenterX + 0.018 * S, trayTopY - 0.002 * S, 0.082 * S);
    trayGroup.add(spiceShaker);
    shakerGeo.dispose();
  }

  // 9. Hinged Vented Grill Hood (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'grill_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Rear cast-iron barrel hinge knuckles bridging firebox to hood
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, 10, 1);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.boxW * 0.32, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // Hollow Vaulted Hood Shell (clears skewers cleanly even when openAmount === 0)
  const hoodGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const hoodMesh = markNamedPart(makeMesh('grill_hood', hoodGeo, matHood));
  hoodMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Twin Forged Steel Reinforcement Bands on Hood (hollow, stepped cleanly proud)
  const hoodBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.048 * S, 0.050 * S, L.lidH + 0.012 * S, L.boxD + 0.018 * S, L.boxD * 0.96 + 0.018 * S, L.lidArchH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const hBand = makeMesh(`grill_hood_band_${bIdx}`, hoodBandGeo, matSteel);
    hBand.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(hBand);
  }
  hoodBandGeo.dispose();

  // Front Wooden Hood Lift Handle + Twin Curved Iron Standoffs
  const handleW = L.boxW * 0.42;
  const handleZ = L.boxD + 0.055 * S;
  const handleY = L.lidH * 0.45;
  const handleGeo = makeLatheProfile([
    [0, -handleW * 0.5],
    [0.015 * S, -handleW * 0.48],
    [0.019 * S, 0],
    [0.015 * S, handleW * 0.48],
    [0, handleW * 0.5]
  ], 12);
  const lidHandle = markNamedPart(makeMesh('hood_lift_handle', handleGeo, matWood));
  lidHandle.rotation.z = Math.PI * 0.5;
  lidHandle.position.set(0, handleY, handleZ);
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`hood_handle_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleW * 0.40, handleY, L.boxD - 0.008 * S],
      [sx * handleW * 0.40, handleY, handleZ],
      0.009 * S, matIron, { embed: 0.008 * S, parent: lidOffset });
  }

  // Top Brass Chimney Damper Cap (Top-Down Polish)
  const rChimney = 0.052 * S;
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [rChimney, 0],
    [rChimney * 0.88, 0.026 * S],
    [rChimney * 1.08, 0.036 * S],
    [rChimney * 1.04, 0.048 * S],
    [0, 0.052 * S]
  ], 16);
  const chimneyDamper = markNamedPart(makeMesh('hood_chimney_damper', chimneyGeo, matBrass));
  chimneyDamper.position.set(0, L.lidH + L.lidArchH - 0.006 * S, L.boxD * 0.5);
  lidOffset.add(chimneyDamper);
  chimneyGeo.dispose();

  // Front Circular Temperature Gauge Bezel + ClipCircle Decal
  const rGauge = 0.036 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [rGauge, 0],
    [rGauge * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const gaugeBezel = makeMesh('hood_temp_gauge', gaugeBezelGeo, matBrass);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0, L.lidH + L.lidArchH * 0.34, L.boxD - 0.006 * S);
  lidOffset.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_grill_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2A2F37';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.24, cy - h * 0.14);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('280C', cx, cy + h * 0.24, w * 0.65);
  }, {
    size: 256, clipCircle: true, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#FFF3D1', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFBA5A', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('hood_temp_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.grateY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.048 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (L.hasSideTray) {
    addSocket('slot_1', animGroup, [L.trayCenterX, L.trayY + 0.016 * S, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  addSocket('slot_2', animGroup, [L.boxW * 0.16, shelfTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(fireboxMesh, {
    name: 'col_grill_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (trayGroup) {
    addAutoCollider(trayGroup, {
      name: 'col_grill_side_tray',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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