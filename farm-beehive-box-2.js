// Asset: farm_beehive_box | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (hinged lid_pivot extension)
// Style: vinyl_chibi miniature Langstroth apiary with hollow honey super & frames

export const meta = {
  id: 'farm_beehive_box',
  name: 'Farm Beehive Box',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'farm_resource', 'customizable_colorway'],
  sceneTags: ['farm', 'beehive', 'apiary', 'honey', 'wood', 'rural', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front landing board entrance where bees land and depart (+Z)',
    roof_mount: 'Top center of the gabled beehive roof for small weathervanes or accents',
    interior_socket: 'Inside the hollow top honey super cavity for honeycomb frames or harvest VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'meadow_cream', 'sage_orchard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    superTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasApiaryAccents: {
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
      label: 'Warm Cedar Apiary',
      values: { colorway: 'warm_cedar', accentColor: '', superTiers: 2, hasApiaryAccents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Starter Single Box',
      values: { colorway: 'meadow_cream', accentColor: '', superTiers: 1, hasApiaryAccents: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Harvest Stack',
      values: { colorway: 'warm_cedar', accentColor: '', superTiers: 3, hasApiaryAccents: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern Lit Orchard',
      values: { colorway: 'sage_orchard', accentColor: '#FF9E2C', superTiers: 2, hasApiaryAccents: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Triple Meadow',
      values: { colorway: 'meadow_cream', accentColor: '#FFD166', superTiers: 3, hasApiaryAccents: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'farm_wooden_well',
    'farm_scarecrow',
    'farm_windmill_tower',
    'farm_hay_wagon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'meadow_cream', 'sage_orchard'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const superTiers = clampInt(options.superTiers, 1, 3, 2);
  const hasApiaryAccents = options.hasApiaryAccents !== undefined ? Boolean(options.hasApiaryAccents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, superTiers, hasApiaryAccents, openAmount, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_cedar:   { wood: '#A87243', darkWood: '#6B4423', roof: '#5B6B76', brass: '#D4A24C', honey: '#F5B027', glow: '#FF9E2C', flower: '#FFF4C2' },
    meadow_cream: { wood: '#EFE2CA', darkWood: '#7F522B', roof: '#4D7368', brass: '#D9A74A', honey: '#F7B928', glow: '#FFB703', flower: '#FF9BB3' },
    sage_orchard: { wood: '#7C9E77', darkWood: '#5A3A22', roof: '#B55B42', brass: '#D4A24C', honey: '#F5B027', glow: '#FF9E2C', flower: '#E8D5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.08 * S;
  const plinthH = 0.08 * S;
  const plinthD = 0.96 * S;
  const standH = 0.24 * S;
  const standTopY = plinthH + standH - 0.015 * S;
  const boxW = 0.56 * S;
  const boxD = 0.52 * S;
  const broodH = 0.26 * S;
  const superH = 0.19 * S;
  const roofW = boxW + 0.16 * S;
  const roofD = boxD + 0.18 * S;
  const roofPitchH = 0.20 * S;
  const roofThick = 0.042 * S;
  const roofSag = 0.024 * S;
  const lidCollarH = 0.056 * S;
  const broodBaseY = standTopY + 0.036 * S;
  const topSuperTopY = broodBaseY + broodH + superTiers * superH;
  const lidHingeY = topSuperTopY;
  const lidHingeZ = -boxD * 0.5;

  const L = strictLayout({
    S, superTiers,
    plinthW, plinthH, plinthD,
    standH, standTopY,
    boxW, boxD, broodH, superH,
    broodBaseY, topSuperTopY,
    roofW, roofD, roofPitchH, roofThick, roofSag, lidCollarH,
    lidHingeY, lidHingeZ,
    rRivet: 0.008 * S,
    rJar: 0.048 * S,
    rSmoker: 0.054 * S
  });

  const matWood = makeMat('mat_hive_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_hive_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_hive_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.56, metalness: 0.12, microKind: 'roof_tiles'
  });
  const matBrass = makeMat('mat_hive_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hive_iron', 'metal_hardware', {
    color: '#3B424C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_hive_leather', 'secondary_trim', {
    color: '#5C3820', roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matHoney = makeMat('mat_hive_honey', 'emissive_core', {
    color: pal.honey, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_hive_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_hive_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGrass = makeMat('mat_hive_grass', 'primary_surface', {
    color: '#56A846', roughness: 0.86, metalness: 0.02
  });
  const matSoil = makeMat('mat_hive_soil', 'stone_mineral', {
    color: '#7A634E', roughness: 0.90, metalness: 0.02
  });
  const matFlower = makeMat('mat_hive_flower', 'cloth_accent', {
    color: pal.flower, roughness: 0.52, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hive_wood) matByName.mat_hive_wood.color.set(p.wood);
    if (matByName.mat_hive_dark_wood) matByName.mat_hive_dark_wood.color.set(p.darkWood);
    if (matByName.mat_hive_roof) matByName.mat_hive_roof.color.set(p.roof);
    if (matByName.mat_hive_brass) matByName.mat_hive_brass.color.set(p.brass);
    if (matByName.mat_hive_flower) matByName.mat_hive_flower.color.set(p.flower);
    if (matByName.mat_hive_honey) {
      matByName.mat_hive_honey.color.set(p.honey);
      setDayEmissive(matByName.mat_hive_honey, gHex, 0.08);
      setNightEmissive(matByName.mat_hive_honey, gHex, 0.55);
    }
    if (matByName.mat_hive_lantern_glow) {
      matByName.mat_hive_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_hive_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_hive_lantern_glow, gHex, 1.50);
    }
  });

  // 1. Miniature Diorama Plinth
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('beehive_plinth', plinthGeo, matSoil));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const turfGeo = makeRoundedBox(L.plinthW - 0.06 * S, 0.026 * S, L.plinthD - 0.06 * S, 0.012 * S, 2, 2.3);
  const turfMesh = makeMesh('beehive_turf_top', turfGeo, matGrass);
  turfMesh.position.set(0, L.plinthH + 0.004 * S, 0);
  animGroup.add(turfMesh);
  turfGeo.dispose();

  // 2. Timber Hive Stand & Landing Board
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, L.standH + 0.02 * S, 0.066 * S, 0.012 * S, 2, 2.5, 0.92));
  const legX = L.boxW * 0.42;
  const legZ = L.boxD * 0.40;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`stand_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matDarkWood);
      leg.position.set(sx * legX, L.plinthH + L.standH * 0.5 - 0.008 * S, sz * legZ);
      animGroup.add(leg);
    }
  }
  legGeo.dispose();

  const railFBGeo = makeRoundedBox(L.boxW * 0.94, 0.044 * S, 0.042 * S, 0.009 * S, 1, 2.5);
  const railLRGeo = makeRoundedBox(0.042 * S, 0.044 * S, L.boxD * 0.88, 0.009 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`stand_rail_${sz > 0 ? 'f' : 'b'}`, railFBGeo, matDarkWood);
    rail.position.set(0, L.standTopY - 0.04 * S, sz * legZ);
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`stand_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matDarkWood);
    rail.position.set(sx * legX, L.standTopY - 0.04 * S, 0);
    animGroup.add(rail);
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  const baseBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.036 * S, 0.044 * S, L.boxD + 0.036 * S, 0.010 * S, 2, 2.5));
  const baseBoard = markNamedPart(makeMesh('hive_bottom_board', baseBoardGeo, matDarkWood));
  baseBoard.position.set(0, L.standTopY + 0.018 * S, 0);
  animGroup.add(baseBoard);
  baseBoardGeo.dispose();

  const landingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, 0.032 * S, 0.14 * S, 0.008 * S, 2, 2.4));
  const landingBoard = markNamedPart(makeMesh('hive_landing_board', landingGeo, matDarkWood));
  landingBoard.position.set(0, L.standTopY + 0.010 * S, L.boxD * 0.5 + 0.062 * S);
  landingBoard.rotation.x = 0.14;
  animGroup.add(landingBoard);
  landingGeo.dispose();

  const slotGeo = makeRoundedBox(L.boxW * 0.54, 0.028 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  const entranceSlot = makeMesh('hive_entrance_slot', slotGeo, matIron);
  entranceSlot.position.set(0, L.broodBaseY + 0.018 * S, L.boxD * 0.5 + 0.004 * S);
  animGroup.add(entranceSlot);
  slotGeo.dispose();

  // 3. Deep Brood Box + Corner Brackets + Front Apiary Crest Decal
  const broodGeo = makeRoundedBox(L.boxW, L.broodH, L.boxD, 0.016 * S, 2, 2.45, 0.985);
  const broodMesh = markNamedPart(makeMesh('hive_brood_box', broodGeo, matWood));
  broodMesh.position.set(0, L.broodBaseY + L.broodH * 0.5, 0);
  animGroup.add(broodMesh);
  broodGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.broodH - 0.028 * S, 0.034 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`brood_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.broodBaseY + L.broodH * 0.5, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(br);

      const rv = makeMesh(`brood_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.broodBaseY + L.broodH * 0.76, sz * (L.boxD * 0.5 + 0.009 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const matApiaryDecal = makeCanvasDecal('mat_hive_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5B027';
    const cx = w * 0.22;
    const cy = h * 0.5;
    const rHex = 24;
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const px = cx + Math.cos(a) * rHex;
      const py = cy + Math.sin(a) * rHex;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HONEY', w * 0.62, h * 0.52, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('hive_front_plaque', broodMesh, matApiaryDecal, [0.24 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Stacked Honey Super Boxes (Topmost Super is True Hollow Cavity)
  const cleatLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.19 * S, 0.008 * S, 1, 2.6));
  const cleatFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.034 * S, 0.030 * S, 0.008 * S, 1, 2.6));
  const seamRimGeo = makeRoundedBox(L.boxW + 0.022 * S, 0.018 * S, L.boxD + 0.022 * S, 0.005 * S, 1, 2.6);

  for (let t = 0; t < L.superTiers; t++) {
    const tierBaseY = L.broodBaseY + L.broodH + t * L.superH;
    const isTop = t === L.superTiers - 1;
    const insetStep = (t % 2) * 0.008 * S;
    const curW = L.boxW - insetStep;
    const curD = L.boxD - insetStep;

    const rim = makeMesh(`hive_tier_rim_${t + 1}`, seamRimGeo, matDarkWood);
    rim.position.set(0, tierBaseY, 0);
    animGroup.add(rim);

    if (isTop) {
      const topGeo = makeRecessedPanel(curW, L.superH, curD, 0.044 * S, L.superH * 0.78, 0.013 * S, { upAxis: '+y' });
      const topSuper = markNamedPart(makeMesh(`hive_super_${t + 1}`, topGeo, matWood));
      topSuper.position.set(0, tierBaseY + L.superH * 0.5, 0);
      animGroup.add(topSuper);
      topGeo.dispose();
    } else {
      const superGeo = makeRoundedBox(curW, L.superH, curD, 0.015 * S, 2, 2.45);
      const superMesh = markNamedPart(makeMesh(`hive_super_${t + 1}`, superGeo, matWood));
      superMesh.position.set(0, tierBaseY + L.superH * 0.5, 0);
      animGroup.add(superMesh);
      superGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      const cleat = makeMesh(`super_${t + 1}_handle_${sx > 0 ? 'l' : 'r'}`, cleatLRGeo, matDarkWood);
      cleat.position.set(sx * (curW * 0.5 + 0.010 * S), tierBaseY + L.superH * 0.62, 0);
      animGroup.add(cleat);
    }
    const backCleat = makeMesh(`super_${t + 1}_handle_b`, cleatFBGeo, matDarkWood);
    backCleat.position.set(0, tierBaseY + L.superH * 0.62, -(curD * 0.5 + 0.009 * S));
    animGroup.add(backCleat);
  }
  cleatLRGeo.dispose();
  cleatFBGeo.dispose();
  seamRimGeo.dispose();

  // 5. Interior Honeycomb Frames inside Hollow Top Super
  const topSuperBaseY = L.broodBaseY + L.broodH + (L.superTiers - 1) * L.superH;
  const frameBarGeo = makeRoundedBox(L.boxW - 0.11 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.6);
  const combGeo = makeRoundedBox(L.boxW - 0.14 * S, L.superH * 0.58, 0.022 * S, 0.006 * S, 1, 2.4);
  for (let fi = 0; fi < 4; fi++) {
    const fz = (-0.15 + fi * 0.10) * S;
    const bar = makeMesh(`hive_frame_bar_${fi + 1}`, frameBarGeo, matDarkWood);
    bar.position.set(0, topSuperBaseY + L.superH * 0.82, fz);
    const comb = makeMesh(`hive_honeycomb_${fi + 1}`, combGeo, matHoney, false);
    comb.position.set(0, topSuperBaseY + L.superH * 0.48, fz);
    animGroup.add(bar, comb);
  }
  frameBarGeo.dispose();
  combGeo.dispose();

  // Golden honey drip beads along front lip
  const dripGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.5, scaleZ: 0.7, seed: 11 });
  for (const [di, dx, dy] of [[1, -0.11 * S, -0.012 * S], [2, 0.14 * S, -0.022 * S]]) {
    const drip = makeMesh(`hive_honey_drip_${di}`, dripGeo, matHoney, false);
    drip.position.set(dx, L.topSuperTopY + dy, L.boxD * 0.5 + 0.008 * S);
    animGroup.add(drip);
  }
  dripGeo.dispose();

  // 6. Hinged Gabled Telescoping Roof (Zeroed Rest Pose + Hollow Collar)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const collarOuterW = L.boxW + 0.064 * S;
  const collarOuterD = L.boxD + 0.064 * S;
  const collarThick = 0.024 * S;
  const collarFBGeo = makeRoundedBox(collarOuterW, L.lidCollarH, collarThick, 0.006 * S, 1, 2.5);
  const collarLRGeo = makeRoundedBox(collarThick, L.lidCollarH, collarOuterD - collarThick * 1.8, 0.006 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`lid_collar_${sz > 0 ? 'f' : 'b'}`, collarFBGeo, matDarkWood);
    rail.position.set(0, L.lidCollarH * 0.25, L.boxD * 0.5 + sz * (collarOuterD * 0.5 - collarThick * 0.5));
    lidOffset.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`lid_collar_${sx > 0 ? 'l' : 'r'}`, collarLRGeo, matDarkWood);
    rail.position.set(sx * (collarOuterW * 0.5 - collarThick * 0.5), L.lidCollarH * 0.25, L.boxD * 0.5);
    lidOffset.add(rail);
  }
  collarFBGeo.dispose();
  collarLRGeo.dispose();

  const roofLocalY = L.lidCollarH * 0.52;
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('hive_gabled_roof', roofGeo, matRoof));
  roofMesh.position.set(0, roofLocalY, L.boxD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.036 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  const ridgeCap = markNamedPart(makeMesh('hive_roof_ridge', ridgeGeo, matDarkWood));
  ridgeCap.position.set(0, roofLocalY + L.roofPitchH + 0.012 * S, L.boxD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeGeo.dispose();

  const gHalfD = L.boxD * 0.49;
  const gablePts = [[-gHalfD, -0.01 * S]];
  for (let k = 0; k <= 6; k++) {
    const gz = -gHalfD + (k / 6) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.boxW * 0.48, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.018 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.01 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  for (const sgn of [-1, 1]) {
    const gable = makeMesh(`hive_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gable.position.set(sgn * (L.boxW * 0.48), roofLocalY, L.boxD * 0.5);
    lidOffset.add(gable);
  }
  gableGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 3.0));
  const frontLatch = makeMesh('lid_front_latch', latchGeo, matBrass);
  frontLatch.position.set(0, -0.004 * S, L.boxD + 0.032 * S);
  lidOffset.add(frontLatch);
  latchGeo.dispose();

  // Rear brass strap hinges (back_34 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.016 * S, 0.004 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const hLeaf = makeMesh(`hive_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    hLeaf.position.set(sx * (L.boxW * 0.28), L.lidHingeY - 0.016 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(hLeaf);
  }
  hingeLeafGeo.dispose();

  // 7. Hero Asymmetric Apiary Accents (Side Shelf + Honey Jar + Smoker + Cozy Lantern + Bees + Flowers)
  if (hasApiaryAccents) {
    const shelfX = -(L.boxW * 0.5 + 0.115 * S);
    const shelfY = L.broodBaseY + 0.06 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.028 * S, 0.26 * S, 0.007 * S, 1, 2.5));
    const sideShelf = markNamedPart(makeMesh('apiary_side_shelf', shelfGeo, matDarkWood));
    sideShelf.position.set(shelfX, shelfY, 0.02 * S);
    animGroup.add(sideShelf);
    shelfGeo.dispose();

    for (const dz of [-0.075 * S, 0.075 * S]) {
      makeStrutBetween(
        `shelf_brace_${dz > 0 ? 'f' : 'b'}`,
        [-L.boxW * 0.5, shelfY - 0.12 * S, 0.02 * S + dz],
        [shelfX - 0.05 * S, shelfY, 0.02 * S + dz],
        0.014 * S, matDarkWood, { parent: animGroup, embed: 0.016 * S }
      );
    }

    // Honey Jar on Side Shelf
    const jarBaseY = shelfY + 0.012 * S;
    const jarCoreGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.80, 0], [L.rJar * 0.86, 0.025 * S], [L.rJar * 0.84, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const jarShellGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.92, 0], [L.rJar, 0.025 * S], [L.rJar * 0.96, 0.098 * S],
      [L.rJar * 0.74, 0.112 * S], [L.rJar * 0.78, 0.128 * S], [0, 0.128 * S]
    ], 14);
    const jarLidGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.86, 0], [L.rJar * 0.88, 0.022 * S], [L.rJar * 0.82, 0.028 * S], [0, 0.028 * S]
    ], 14);

    const jarCore = makeMesh('apiary_honey_jar_core', jarCoreGeo, matHoney, false);
    jarCore.position.set(shelfX, jarBaseY + 0.004 * S, 0.02 * S);
    const jarGlass = markNamedPart(makeMesh('apiary_honey_jar_glass', jarShellGeo, matGlass, false));
    jarGlass.position.set(shelfX, jarBaseY, 0.02 * S);
    const jarLid = makeMesh('apiary_honey_jar_lid', jarLidGeo, matBrass);
    jarLid.position.set(shelfX, jarBaseY + 0.118 * S, 0.02 * S);
    animGroup.add(jarCore, jarGlass, jarLid);
    jarCoreGeo.dispose();
    jarShellGeo.dispose();
    jarLidGeo.dispose();

    // Brass Beekeeper Smoker on Front-Left Plinth
    const smokerX = L.boxW * 0.5 + 0.11 * S;
    const smokerZ = L.boxD * 0.34;
    const smokerY = L.plinthH + 0.008 * S;
    const smokerGeo = makeLatheProfile([
      [0, 0], [L.rSmoker, 0], [L.rSmoker, 0.14 * S], [L.rSmoker * 1.06, 0.148 * S],
      [L.rSmoker * 0.82, 0.21 * S], [L.rSmoker * 0.28, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const smokerMesh = markNamedPart(makeMesh('apiary_brass_smoker', smokerGeo, matBrass));
    smokerMesh.position.set(smokerX, smokerY, smokerZ);
    animGroup.add(smokerMesh);
    smokerGeo.dispose();

    const bellowsGeo = makeRoundedBox(0.068 * S, 0.125 * S, 0.044 * S, 0.012 * S, 1, 2.4);
    const bellows = makeMesh('apiary_smoker_bellows', bellowsGeo, matLeather);
    bellows.position.set(smokerX + L.rSmoker + 0.016 * S, smokerY + 0.072 * S, smokerZ - 0.01 * S);
    bellows.rotation.z = -0.18;
    animGroup.add(bellows);
    bellowsGeo.dispose();

    // Cozy Hanging Lantern on Left Brood Side (Strictly below lidHingeY for 100% hinge clearance)
    const lanX = L.boxW * 0.5 + 0.105 * S;
    const lanBracketY = L.broodBaseY + L.broodH * 0.82;
    makeStrutBetween(
      'apiary_lantern_hook',
      [L.boxW * 0.5 - 0.01 * S, lanBracketY, 0],
      [lanX + 0.01 * S, lanBracketY, 0],
      0.011 * S, matIron, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      'apiary_lantern_chain',
      [lanX, lanBracketY, 0],
      [lanX, lanBracketY - 0.052 * S, 0],
      0.008 * S, matIron, { parent: animGroup, embed: 0.010 * S }
    );
    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.036 * S, 0.026 * S], [0, 0.034 * S]
    ], 10);
    const lanCap = makeMesh('apiary_lantern_cap', lanCapGeo, matIron);
    lanCap.position.set(lanX, lanBracketY - 0.072 * S, 0);
    const lanBase = makeMesh('apiary_lantern_base', makeRoundedBox(0.078 * S, 0.020 * S, 0.078 * S, 0.006 * S, 1, 2.8), matIron);
    lanBase.position.set(lanX, lanBracketY - 0.148 * S, 0);
    const lanCore = markNamedPart(makeMesh('apiary_lantern_core', makeRoundedBox(0.058 * S, 0.076 * S, 0.058 * S, 0.012 * S, 1, 2.4), matLanternGlow, false));
    lanCore.position.set(lanX, lanBracketY - 0.108 * S, 0);
    animGroup.add(lanCap, lanBase, lanCore);
    lanCapGeo.dispose();

    // Two Stylized Worker Bees Perched on the Landing Board
    const beeBodyGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.82, scaleZ: 1.45, seed: 3 });
    const beeWingGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.20, scaleZ: 0.85, seed: 5 });
    for (const [bi, bx, bz, yaw] of [[1, -0.09 * S, L.boxD * 0.5 + 0.072 * S, 0.35], [2, 0.11 * S, L.boxD * 0.5 + 0.058 * S, -0.45]]) {
      const beeY = L.standTopY + 0.028 * S;
      const bee = makeMesh(`apiary_bee_${bi}`, beeBodyGeo, matHoney);
      bee.position.set(bx, beeY, bz);
      bee.rotation.y = yaw;
      const wingL = makeMesh(`apiary_bee_${bi}_wing_l`, beeWingGeo, matGlass, false);
      wingL.position.set(bx + 0.012 * S, beeY + 0.012 * S, bz);
      wingL.rotation.set(0.2, yaw, 0.35);
      const wingR = makeMesh(`apiary_bee_${bi}_wing_r`, beeWingGeo, matGlass, false);
      wingR.position.set(bx - 0.012 * S, beeY + 0.012 * S, bz);
      wingR.rotation.set(0.2, yaw, -0.35);
      animGroup.add(bee, wingL, wingR);
    }
    beeBodyGeo.dispose();
    beeWingGeo.dispose();

    // Wildflower & Clover Clumps Clamped Inside Plinth Bounds
    const tuftGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15, seed: 9 });
    const petalGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1, seed: 12 });
    const clumpPositions = [
      [-L.plinthW * 0.36, L.plinthD * 0.32],
      [L.plinthW * 0.34, -L.plinthD * 0.30],
      [-L.plinthW * 0.34, -L.plinthD * 0.28]
    ];
    for (const [ci, [cx, cz]] of clumpPositions.entries()) {
      const tuft = makeMesh(`apiary_grass_clump_${ci + 1}`, tuftGeo, matGrass);
      tuft.position.set(cx, L.plinthH + 0.024 * S, cz);
      tuft.rotation.y = (rand() - 0.5) * 1.2;
      const blossom = makeMesh(`apiary_flower_${ci + 1}`, petalGeo, matFlower);
      blossom.position.set(cx + 0.015 * S, L.plinthH + 0.062 * S, cz + 0.012 * S);
      animGroup.add(tuft, blossom);
    }
    tuftGeo.dispose();
    petalGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.standTopY + 0.025 * S, L.boxD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('roof_mount', lidOffset, [0, roofLocalY + L.roofPitchH + 0.04 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, topSuperBaseY + L.superH * 0.60, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_beehive_main',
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