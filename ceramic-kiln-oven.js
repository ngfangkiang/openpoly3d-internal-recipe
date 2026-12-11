// Asset: ceramic_kiln_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'ceramic_kiln_oven',
  name: 'Ceramic Kiln Oven',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['kiln', 'ceramic', 'oven', 'pottery', 'crafting', 'artisan', 'brick', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside refractory kiln shelf for firing clay vessels or glowing crafting items',
    top_stack: 'Upper dome terrace next to chimney stack for small drying bowls or tools',
    vfx_exhaust: 'Chimney cowl exhaust anchor for rising heat shimmer or woodsmoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_artisan',
      options: ['terracotta_artisan', 'slate_studio', 'porcelain_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kilnWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.14,
      step: 0.04
    },
    hasSideRack: {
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
      label: 'Terracotta Artisan Kiln',
      values: { colorway: 'terracotta_artisan', accentColor: '', kilnWidth: 0.94, hasSideRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Kiln',
      values: { colorway: 'slate_studio', accentColor: '', kilnWidth: 0.78, hasSideRack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Jade Master Kiln',
      values: { colorway: 'porcelain_jade', accentColor: '', kilnWidth: 1.14, hasSideRack: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night High-Fire Kiln',
      values: { colorway: 'terracotta_artisan', accentColor: '#FF6D1F', kilnWidth: 0.98, hasSideRack: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Solo Firing Oven',
      values: { colorway: 'slate_studio', accentColor: '#00E5FF', kilnWidth: 1.06, hasSideRack: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pottery_kick_wheel',
    'glazed_ceramic_vase_set',
    'artisan_clay_drying_rack',
    'wooden_firewood_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_artisan', 'slate_studio', 'porcelain_jade'], 'terracotta_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kilnWidth = clamp(options.kilnWidth, 0.78, 1.14, 0.94);
  const hasSideRack = options.hasSideRack !== undefined ? Boolean(options.hasSideRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kilnWidth, hasSideRack, openAmount, nightMode, scale: scaleVal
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
    terracotta_artisan: {
      brick: '#B85A3A',
      mortar: '#8E6E58',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#9C6B3F',
      clay: '#C89B7B',
      glaze: '#2F6FD6',
      ember: '#FF8A2B'
    },
    slate_studio: {
      brick: '#68717D',
      mortar: '#4B525C',
      iron: '#2E343D',
      brass: '#C9A255',
      wood: '#7A5434',
      clay: '#BFA48E',
      glaze: '#C93B4B',
      ember: '#FF9E2C'
    },
    porcelain_jade: {
      brick: '#D4C8B4',
      mortar: '#9E9382',
      iron: '#3E4652',
      brass: '#DFB054',
      wood: '#8A5B36',
      clay: '#D7BCA3',
      glaze: '#3B8C5A',
      ember: '#FF7A29'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_artisan;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bodyW = kilnWidth * S;
  const bodyH = 0.68 * S;
  const bodyD = 0.76 * S;
  const plinthH = 0.16 * S;
  const plinthW = bodyW + 0.10 * S;
  const plinthD = bodyD + 0.12 * S;
  const wallThick = 0.095 * S;
  const chamberDepth = bodyD - wallThick;
  const innerW = bodyW - wallThick * 2;
  const innerH = bodyH - wallThick * 2;
  const bodyCenterY = plinthH + bodyH * 0.5;
  const corniceH = 0.068 * S;
  const corniceY = plinthH + bodyH + corniceH * 0.5 - 0.008 * S;
  const corniceTopY = plinthH + bodyH + corniceH - 0.008 * S;
  const domeBaseH = 0.085 * S;
  const domeArchH = 0.16 * S;
  const crownTopY = corniceTopY + domeBaseH + domeArchH - 0.012 * S;
  const doorW = innerW + 0.055 * S;
  const doorH = innerH + 0.055 * S;
  const doorD = 0.048 * S;
  const doorCenterY = bodyCenterY;
  const shelfY = plinthH + wallThick + 0.13 * S;
  const shelfTopY = shelfY + 0.014 * S;
  const chimneyX = -bodyW * 0.24;
  const chimneyZ = -bodyD * 0.16;
  const rChimney = 0.092 * S;
  const chimneyBaseY = crownTopY - 0.09 * S;
  const chimneyH = 0.52 * S;
  const chimneyTopY = chimneyBaseY + chimneyH;
  const damperY = chimneyBaseY + chimneyH * 0.44;
  const rGauge = 0.066 * S;
  const rPeephole = 0.048 * S;
  const rackW = 0.36 * S;
  const rackD = 0.52 * S;
  const rackH = 0.62 * S;
  const rackX = bodyW * 0.5 + rackW * 0.5 + 0.045 * S;
  const rackZ = -0.02 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plinthH, plinthW, plinthD, wallThick, chamberDepth,
    innerW, innerH, bodyCenterY, corniceH, corniceY, corniceTopY, domeBaseH, domeArchH,
    crownTopY, doorW, doorH, doorD, doorCenterY, shelfY, shelfTopY,
    chimneyX, chimneyZ, rChimney, chimneyBaseY, chimneyH, chimneyTopY, damperY,
    rGauge, rPeephole, rackW, rackD, rackH, rackX, rackZ, smooth, hasSideRack
  });

  const matBrick = makeMat('mat_kiln_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matMortar = makeMat('mat_kiln_mortar', 'secondary_trim', {
    color: pal.mortar, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_kiln_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_kiln_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_kiln_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matClay = makeMat('mat_kiln_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.68, metalness: 0.02
  });
  const matGlaze = makeMat('mat_kiln_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matEmber = makeMat('mat_kiln_ember', 'emissive_core', {
    color: emberHex, roughness: 0.28, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.38,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_kiln_glass', 'glass_clear', {
    color: '#FFE6C2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_artisan;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_kiln_brick) matByName.mat_kiln_brick.color.set(p.brick);
    if (matByName.mat_kiln_mortar) matByName.mat_kiln_mortar.color.set(p.mortar);
    if (matByName.mat_kiln_iron) matByName.mat_kiln_iron.color.set(p.iron);
    if (matByName.mat_kiln_brass) matByName.mat_kiln_brass.color.set(p.brass);
    if (matByName.mat_kiln_wood) matByName.mat_kiln_wood.color.set(p.wood);
    if (matByName.mat_kiln_clay) matByName.mat_kiln_clay.color.set(p.clay);
    if (matByName.mat_kiln_glaze) matByName.mat_kiln_glaze.color.set(p.glaze);
    if (matByName.mat_kiln_ember) {
      matByName.mat_kiln_ember.color.set(eHex);
      setDayEmissive(matByName.mat_kiln_ember, eHex, 0.38);
      setNightEmissive(matByName.mat_kiln_ember, eHex, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('kiln_plinth', plinthGeo, matMortar));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.10 * S, 0.048 * S, 0.14 * S, 0.012 * S, 2, L.smooth));
  const apronMesh = makeMesh('kiln_hearth_apron', apronGeo, matMortar);
  apronMesh.position.set(0, L.plinthH - 0.026 * S, L.plinthD * 0.5 + 0.042 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const chamberGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.chamberDepth, 0.020 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('kiln_chamber_body', chamberGeo, matBrick));
  chamberMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.065 * S, L.corniceH, L.bodyD + 0.065 * S, 0.016 * S, 2, L.smooth));
  const corniceMesh = markNamedPart(makeMesh('kiln_cornice', corniceGeo, matMortar));
  corniceMesh.position.set(0, L.corniceY, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const domeGeo = makeVaultedChestBox(L.bodyW * 0.94, L.bodyW * 0.84, L.domeBaseH, L.bodyD * 0.94, L.bodyD * 0.84, L.domeArchH);
  const domeMesh = markNamedPart(makeMesh('kiln_dome_crown', domeGeo, matBrick));
  domeMesh.position.set(0, L.corniceTopY + L.domeBaseH * 0.5 - 0.010 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const domeRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.036 * S, 0.088 * S, 0.010 * S, 1, 2.5));
  const domeRidge = makeMesh('kiln_dome_ridge', domeRidgeGeo, matMortar);
  domeRidge.position.set(0, L.crownTopY - 0.008 * S, 0);
  animGroup.add(domeRidge);
  domeRidgeGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.026 * S, 0.040 * S, L.bodyD + 0.026 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [bIdx, by] of [[1, L.plinthH + 0.06 * S], [2, L.plinthH + L.bodyH - 0.055 * S]]) {
    const band = makeMesh(`kiln_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`kiln_band_rivet_${bIdx}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.bodyW * 0.5 - 0.035 * S), by, sz * (L.bodyD * 0.5 + 0.015 * S));
        animGroup.add(rv);
      }
    }
  }
  bandGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.bodyH - 0.02 * S, 0.054 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`kiln_corner_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const rearLouvreGeo = makeRecessedPanel(L.bodyW * 0.48, 0.22 * S, 0.044 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearLouvre = markNamedPart(makeMesh('kiln_rear_vent_panel', rearLouvreGeo, matIron));
  rearLouvre.position.set(L.bodyW * 0.14, L.bodyCenterY - 0.04 * S, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(rearLouvre);
  rearLouvreGeo.dispose();

  const rearSlatGeo = makeRoundedBox(L.bodyW * 0.40, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  for (const sIdx of [0, 1, 2]) {
    const slat = makeMesh(`kiln_rear_slat_${sIdx + 1}`, rearSlatGeo, matIron);
    slat.position.set(L.bodyW * 0.14, L.bodyCenterY - 0.095 * S + sIdx * 0.052 * S, -L.bodyD * 0.5 - 0.022 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  rearSlatGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.innerW * 0.36, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.12, scaleY: 0.24, scaleZ: 0.92, seed: 11
  });
  const emberBed = markNamedPart(makeMesh('kiln_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.plinthH + L.wallThick + 0.024 * S, 0.02 * S);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.032 * S, 0)));
  for (const [ci, cx, cz] of [[1, -0.11, 0.08], [2, 0.10, 0.05], [3, -0.02, -0.08], [4, 0.08, -0.09]]) {
    const coal = makeMesh(`kiln_ember_chunk_${ci}`, coalGeo, matEmber, false);
    coal.position.set(cx * S, L.plinthH + L.wallThick + 0.046 * S, cz * S);
    coal.rotation.set(0.5 * ci, 0.9 * ci, 0.3 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const shelfGeo = makeRoundedBox(L.innerW - 0.045 * S, 0.028 * S, L.chamberDepth - 0.10 * S, 0.008 * S, 1, 2.5);
  const shelfMesh = markNamedPart(makeMesh('kiln_interior_shelf', shelfGeo, matMortar));
  shelfMesh.position.set(0, L.shelfY, 0.02 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const stiltH = L.shelfY - (L.plinthH + L.wallThick) + 0.010 * S;
  const stiltGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, stiltH, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stilt = makeMesh(`kiln_shelf_stilt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stiltGeo, matMortar);
      stilt.position.set(sx * (L.innerW * 0.34), L.plinthH + L.wallThick + stiltH * 0.5 - 0.005 * S, 0.02 * S + sz * (L.chamberDepth * 0.28));
      animGroup.add(stilt);
    }
  }
  stiltGeo.dispose();

  const vasePts = [
    [0, 0], [0.052 * S, 0], [0.072 * S, 0.045 * S], [0.082 * S, 0.115 * S],
    [0.056 * S, 0.175 * S], [0.040 * S, 0.215 * S], [0.052 * S, 0.245 * S],
    [0.036 * S, 0.245 * S], [0.030 * S, 0.210 * S], [0, 0.195 * S]
  ];
  const vaseGeo = makeLatheProfile(vasePts, lodSeg(16, 10));
  const vaseMesh = markNamedPart(makeMesh('kiln_glazed_vase', vaseGeo, matGlaze));
  vaseMesh.position.set(-0.075 * S, L.shelfTopY - 0.004 * S, -0.01 * S);
  animGroup.add(vaseMesh);
  vaseGeo.dispose();

  const bowlPts = [
    [0, 0], [0.046 * S, 0], [0.074 * S, 0.036 * S], [0.084 * S, 0.076 * S],
    [0.076 * S, 0.092 * S], [0.064 * S, 0.088 * S], [0.046 * S, 0.034 * S], [0, 0.022 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlPts, lodSeg(14, 10));
  const bowlMesh = makeMesh('kiln_firing_bowl', bowlGeo, matClay);
  bowlMesh.position.set(0.095 * S, L.shelfTopY - 0.004 * S, 0.06 * S);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const chimneyPts = [
    [0, 0], [L.rChimney * 1.28, 0], [L.rChimney * 1.18, 0.08 * S],
    [L.rChimney * 0.98, 0.16 * S], [L.rChimney * 0.84, L.chimneyH - 0.05 * S],
    [L.rChimney * 0.96, L.chimneyH - 0.02 * S], [L.rChimney * 0.96, L.chimneyH],
    [L.rChimney * 0.64, L.chimneyH], [L.rChimney * 0.64, L.chimneyH - 0.08 * S],
    [0, L.chimneyH - 0.08 * S]
  ];
  const chimneyGeo = makeLatheProfile(chimneyPts, lodSeg(16, 10));
  const chimneyMesh = markNamedPart(makeMesh('kiln_chimney_stack', chimneyGeo, matIron));
  chimneyMesh.position.set(L.chimneyX, L.chimneyBaseY, L.chimneyZ);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const cowlPts = [
    [0, 0], [L.rChimney * 1.48, 0], [L.rChimney * 1.38, 0.024 * S],
    [L.rChimney * 0.56, 0.072 * S], [0, 0.092 * S]
  ];
  const cowlGeo = makeLatheProfile(cowlPts, lodSeg(14, 10));
  const cowlMesh = markNamedPart(makeMesh('kiln_chimney_cowl', cowlGeo, matIron));
  cowlMesh.position.set(L.chimneyX, L.chimneyTopY + 0.068 * S, L.chimneyZ);
  animGroup.add(cowlMesh);
  cowlGeo.dispose();

  for (const aIdx of [0, 1, 2, 3]) {
    const ang = (aIdx * Math.PI) / 2 + Math.PI / 4;
    const px = L.chimneyX + Math.cos(ang) * L.rChimney * 0.84;
    const pz = L.chimneyZ + Math.sin(ang) * L.rChimney * 0.84;
    makeStrutBetween(
      `kiln_cowl_post_${aIdx + 1}`,
      [px, L.chimneyTopY - 0.012 * S, pz],
      [L.chimneyX + Math.cos(ang) * L.rChimney * 1.05, L.chimneyTopY + 0.082 * S, L.chimneyZ + Math.sin(ang) * L.rChimney * 1.05],
      0.009 * S, matIron, { parent: animGroup, radialSeg: 6 }
    );
  }

  const damperPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.chimneyX + L.rChimney * 0.86, L.damperY, L.chimneyZ], {
    role: 'damper_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const damperRodGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.14 * S, 8);
  const damperRod = makeMesh('kiln_damper_rod', damperRodGeo, matBrass);
  damperRod.rotation.z = -Math.PI / 2;
  damperRod.position.set(0.06 * S, 0, 0);
  damperPivot.add(damperRod);
  damperRodGeo.dispose();

  const damperKnobGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.4);
  const damperKnob = makeMesh('kiln_damper_knob', damperKnobGeo, matWood);
  damperKnob.position.set(0.125 * S, 0.016 * S, 0);
  damperPivot.add(damperKnob);
  damperKnobGeo.dispose();

  const gaugeX = L.bodyW * 0.31;
  const gaugeY = L.corniceTopY + 0.042 * S;
  const gaugeZ = L.bodyD * 0.44;
  makeStrutBetween('kiln_pyrometer_stem', [gaugeX, L.corniceTopY - 0.016 * S, gaugeZ - 0.02 * S], [gaugeX, gaugeY, gaugeZ], 0.014 * S, matBrass, { parent: animGroup, radialSeg: 8 });

  const pyrometerGeo = new THREE.CylinderGeometry(L.rGauge, L.rGauge * 1.04, 0.032 * S, lodSeg(16, 12));
  const pyrometerFace = markNamedPart(makeMesh('kiln_pyrometer_gauge', pyrometerGeo, matBrass));
  pyrometerFace.rotation.x = Math.PI / 2;
  pyrometerFace.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(pyrometerFace);
  pyrometerGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_kiln_pyrometer_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.8, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.35, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1150C', cx, cy + r * 0.52, r * 1.15);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.06 });

  mountSurfaceDecal('kiln_pyrometer_dial_decal', pyrometerFace, matDialDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_kiln_maker_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KILN NO. 04', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('kiln_front_plaque', corniceMesh, matPlaqueDecal, [0.28 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.doorCenterY, L.bodyD * 0.5 + 0.010 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.016 * S, 2, 2.5));
  const doorSlab = markNamedPart(makeMesh('kiln_door_panel', doorSlabGeo, matIron));
  doorSlab.position.set(L.doorW * 0.5, 0, L.doorD * 0.5);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const doorLinerGeo = makeRoundedBox(L.doorW - 0.08 * S, L.doorH - 0.08 * S, 0.022 * S, 0.008 * S, 1, 2.4);
  const doorLiner = makeMesh('kiln_door_brick_liner', doorLinerGeo, matMortar);
  doorLiner.position.set(L.doorW * 0.5, 0, -0.004 * S);
  doorOffset.add(doorLiner);
  doorLinerGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.72, 0.044 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, 8);
  for (const [hIdx, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const strap = makeMesh(`kiln_door_strap_${hIdx}`, strapGeo, matBrass);
    strap.position.set(L.doorW * 0.36, hy, L.doorD + 0.007 * S);
    doorOffset.add(strap);
    const knuckle = makeMesh(`kiln_hinge_knuckle_${hIdx}`, knuckleGeo, matIron);
    knuckle.position.set(0, hy, L.doorD * 0.45);
    doorOffset.add(knuckle);
  }
  strapGeo.dispose();
  knuckleGeo.dispose();

  const peepBezelGeo = new THREE.TorusGeometry(L.rPeephole, 0.013 * S, 8, lodSeg(16, 12));
  const peepBezel = markNamedPart(makeMesh('kiln_peephole_bezel', peepBezelGeo, matBrass));
  peepBezel.position.set(L.doorW * 0.5, L.doorH * 0.14, L.doorD + 0.006 * S);
  doorOffset.add(peepBezel);
  peepBezelGeo.dispose();

  const peepGlowGeo = new THREE.CylinderGeometry(L.rPeephole * 0.82, L.rPeephole * 0.82, 0.012 * S, 12);
  const peepGlow = makeMesh('kiln_peephole_glow', peepGlowGeo, matEmber, false);
  peepGlow.rotation.x = Math.PI / 2;
  peepGlow.position.set(L.doorW * 0.5, L.doorH * 0.14, L.doorD + 0.001 * S);
  doorOffset.add(peepGlow);
  peepGlowGeo.dispose();

  const peepGlassGeo = new THREE.CylinderGeometry(L.rPeephole * 0.86, L.rPeephole * 0.86, 0.008 * S, 12);
  const peepGlass = makeMesh('kiln_peephole_glass', peepGlassGeo, matGlass, false);
  peepGlass.rotation.x = Math.PI / 2;
  peepGlass.position.set(L.doorW * 0.5, L.doorH * 0.14, L.doorD + 0.011 * S);
  doorOffset.add(peepGlass);
  peepGlassGeo.dispose();

  const handleGripGeo = makeRoundedBox(0.028 * S, 0.125 * S, 0.028 * S, 0.009 * S, 1, 2.4);
  const handleGrip = markNamedPart(makeMesh('kiln_door_handle', handleGripGeo, matWood));
  handleGrip.position.set(L.doorW - 0.056 * S, -0.02 * S, L.doorD + 0.044 * S);
  doorOffset.add(handleGrip);
  handleGripGeo.dispose();

  for (const sy of [-0.044 * S, 0.044 * S]) {
    makeStrutBetween(
      `kiln_handle_post_${sy > 0 ? 'top' : 'bot'}`,
      [L.doorW - 0.056 * S, -0.02 * S + sy, L.doorD - 0.008 * S],
      [L.doorW - 0.056 * S, -0.02 * S + sy, L.doorD + 0.042 * S],
      0.009 * S, matBrass, { parent: doorOffset, radialSeg: 6 }
    );
  }

  let sideRackGroup = null;
  if (L.hasSideRack) {
    sideRackGroup = new THREE.Group();
    sideRackGroup.name = 'kiln_side_rack_group';
    animGroup.add(sideRackGroup);

    const postGeo = makeRoundedBox(0.036 * S, L.rackH, 0.036 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`kiln_rack_post_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
        post.position.set(L.rackX + sx * (L.rackW * 0.5 - 0.022 * S), L.rackH * 0.5, L.rackZ + sz * (L.rackD * 0.5 - 0.022 * S));
        sideRackGroup.add(post);
      }
    }
    postGeo.dispose();

    const plankGeo = makeRoundedBox(L.rackW, 0.026 * S, L.rackD, 0.006 * S, 1, 2.4);
    const botShelfY = 0.065 * S;
    const topShelfY = L.rackH - 0.026 * S;
    for (const [pIdx, py] of [[1, botShelfY], [2, topShelfY]]) {
      const plank = makeMesh(`kiln_rack_shelf_${pIdx}`, plankGeo, matWood);
      plank.position.set(L.rackX, py, L.rackZ);
      sideRackGroup.add(plank);
    }
    plankGeo.dispose();

    const rLog = 0.034 * S;
    const logGeo = new THREE.CylinderGeometry(rLog * 0.96, rLog, L.rackW - 0.06 * S, 8);
    const logRows = [
      { y: botShelfY + 0.013 * S + rLog, zs: [-2 * rLog, 0, 2 * rLog] },
      { y: botShelfY + 0.013 * S + rLog + rLog * Math.sqrt(3), zs: [-rLog, rLog] },
      { y: botShelfY + 0.013 * S + rLog + 2 * rLog * Math.sqrt(3), zs: [0] }
    ];
    let logIdx = 1;
    for (const row of logRows) {
      for (const lz of row.zs) {
        const logMesh = makeMesh(`kiln_firewood_log_${logIdx}`, logGeo, matWood);
        logMesh.rotation.z = Math.PI / 2;
        logMesh.rotation.y = (rand() - 0.5) * 0.07;
        logMesh.position.set(L.rackX, row.y, L.rackZ + lz * 1.06);
        sideRackGroup.add(logMesh);
        logIdx += 1;
      }
    }
    logGeo.dispose();

    const rawPotPts = [
      [0, 0], [0.044 * S, 0], [0.066 * S, 0.045 * S], [0.062 * S, 0.110 * S],
      [0.042 * S, 0.145 * S], [0.052 * S, 0.168 * S], [0.038 * S, 0.168 * S], [0, 0.140 * S]
    ];
    const rawPotGeo = makeLatheProfile(rawPotPts, lodSeg(14, 10));
    for (const [rIdx, rz, rotY] of [[1, -0.11 * S, 0.4], [2, 0.10 * S, -0.7]]) {
      const pot = makeMesh(`kiln_raw_clay_pot_${rIdx}`, rawPotGeo, matClay);
      pot.position.set(L.rackX + (rIdx === 1 ? -0.02 * S : 0.025 * S), topShelfY + 0.011 * S, L.rackZ + rz);
      pot.rotation.y = rotY;
      sideRackGroup.add(pot);
    }
    rawPotGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.shelfTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.bodyW * 0.18, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', animGroup, [L.chimneyX, L.chimneyTopY + 0.04 * S, L.chimneyZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, chamberMesh, domeMesh], {
    name: 'col_kiln_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([chimneyMesh, cowlMesh], {
    name: 'col_kiln_chimney',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideRackGroup) {
    addAutoCollider(sideRackGroup, {
      name: 'col_kiln_rack',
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