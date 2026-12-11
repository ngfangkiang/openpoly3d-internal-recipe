// Asset: bamboo_steamer_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bamboo_steamer_stack',
  name: 'Bamboo Steamer Stack',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['food', 'dim_sum', 'bamboo', 'steamer', 'dumpling', 'bao', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup grip center for carrying or placing the steamer stack',
    top_stack: 'Top center of the steamer lid for stacking small garnishes or bowls',
    vfx_origin: 'Top basket steam vent for attaching rising culinary steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_bamboo',
      options: ['golden_bamboo', 'aged_teak', 'jade_teahouse']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSideCondiments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lidPose: {
      type: 'select',
      group: 'state',
      default: 'ajar',
      options: ['ajar', 'closed', 'propped']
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
      label: 'Teahouse Dim Sum Stack',
      values: { colorway: 'golden_bamboo', accentColor: '', tierCount: 2, hasSideCondiments: true, lidPose: 'ajar', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Solo Basket',
      values: { colorway: 'golden_bamboo', accentColor: '', tierCount: 1, hasSideCondiments: false, lidPose: 'closed', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Banquet 3-Tier',
      values: { colorway: 'aged_teak', accentColor: '', tierCount: 3, hasSideCondiments: true, lidPose: 'ajar', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Market Steamer',
      values: { colorway: 'jade_teahouse', accentColor: '#FF9E2C', tierCount: 2, hasSideCondiments: true, lidPose: 'ajar', nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Banquet Trio',
      values: { colorway: 'jade_teahouse', accentColor: '#FF3B6B', tierCount: 3, hasSideCondiments: false, lidPose: 'propped', nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'porcelain_teapot_set',
    'ramen_noodle_bowl',
    'char_siu_bao_plate',
    'lacquered_bento_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_bamboo', 'aged_teak', 'jade_teahouse'], 'golden_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 1, 3, 2);
  const hasSideCondiments = options.hasSideCondiments !== undefined ? Boolean(options.hasSideCondiments) : true;
  const lidPose = pick(options.lidPose, ['ajar', 'closed', 'propped'], 'ajar');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasSideCondiments, lidPose, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_bamboo: {
      bamboo: '#D9A75C', rim: '#A97132', metal: '#D4A24C', tray: '#3E221D',
      ceramic: '#F3EFE6', glaze: '#E86A3B', leaf: '#4E944F', glow: '#FF9E2C'
    },
    aged_teak: {
      bamboo: '#B98245', rim: '#7C4D23', metal: '#C49A52', tray: '#2B1B18',
      ceramic: '#E8DFD1', glaze: '#D95436', leaf: '#3F7D43', glow: '#FFB347'
    },
    jade_teahouse: {
      bamboo: '#CFA465', rim: '#8C6233', metal: '#B8C4D0', tray: '#1F3A36',
      ceramic: '#D9EFE4', glaze: '#E9724C', leaf: '#458F56', glow: '#FF8A4C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = 0.48 * S;
  const trayD = 0.36 * S;
  const trayH = 0.022 * S;
  const trayFootH = 0.008 * S;
  const trayFloorY = hasSideCondiments ? (trayFootH + trayH - 0.008 * S) : 0;
  const stackX = hasSideCondiments ? -0.072 * S : 0;
  const stackZ = 0;
  const rBasket = 0.130 * S;
  const wallThick = 0.012 * S;
  const rInner = rBasket - wallThick;
  const tierH = 0.088 * S;
  const tierStepY = 0.078 * S;
  const lidH = 0.064 * S;
  const rDish = 0.040 * S;
  const rCup = 0.035 * S;
  const dishX = 0.130 * S;
  const dishZ = 0.075 * S;
  const cupX = 0.130 * S;
  const cupZ = -0.075 * S;
  const topTierBaseY = trayFloorY + (tierCount - 1) * tierStepY;
  const topRimY = topTierBaseY + tierH;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayFootH, trayFloorY, stackX, stackZ,
    rBasket, wallThick, rInner, tierH, tierStepY, lidH,
    rDish, rCup, dishX, dishZ, cupX, cupZ, topTierBaseY, topRimY
  });

  const matBamboo = makeMat('mat_steamer_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket',
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_steamer_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matMetal = makeMat('mat_steamer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTray = makeMat('mat_lacquer_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.28, metalness: 0.06, aoMode: 'warm'
  });
  const matCeramic = makeMat('mat_ceramic_ware', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.06
  });
  const matSoy = makeMat('mat_soy_sauce', 'primary_surface', {
    color: '#2A1109', roughness: 0.10, metalness: 0.05
  });
  const matBao = makeMat('mat_bao_dough', 'organic_skin', {
    color: '#FFF5E4', roughness: 0.44, metalness: 0.0, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_dimsum_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.16, metalness: 0.04, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_lotus_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.54, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_ember_glow', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steamer_bamboo) matByName.mat_steamer_bamboo.color.set(p.bamboo);
    if (matByName.mat_steamer_rim) matByName.mat_steamer_rim.color.set(p.rim);
    if (matByName.mat_steamer_metal) matByName.mat_steamer_metal.color.set(p.metal);
    if (matByName.mat_lacquer_tray) matByName.mat_lacquer_tray.color.set(p.tray);
    if (matByName.mat_ceramic_ware) matByName.mat_ceramic_ware.color.set(p.ceramic);
    if (matByName.mat_dimsum_glaze) matByName.mat_dimsum_glaze.color.set(p.glaze);
    if (matByName.mat_lotus_leaf) matByName.mat_lotus_leaf.color.set(p.leaf);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ember_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_ember_glow, gHex, 1.25);
    }
  });

  if (hasSideCondiments) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, 0.008 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lacquer_serving_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.trayFootH + 0.004 * S, 0.056 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRim);
        foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), (L.trayFootH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.048 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.11 * S, 0.004 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const hMesh = makeMesh(`tray_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
      hMesh.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.trayFootH + L.trayH * 0.55, 0);
      animGroup.add(hMesh);
    }
    handleGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.62, 0], [L.rDish * 0.96, 0.012 * S], [L.rDish, 0.022 * S],
      [L.rDish * 0.88, 0.024 * S], [L.rDish * 0.78, 0.008 * S], [0, 0.007 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('ceramic_soy_dish', dishGeo, matCeramic));
    dishMesh.position.set(L.dishX, L.trayFloorY - 0.002 * S, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rDish * 0.78, 0.008 * S], [L.rDish * 0.82, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const soyMesh = makeMesh('soy_dip_liquid', soyGeo, matSoy, false);
    soyMesh.position.set(L.dishX, L.trayFloorY - 0.002 * S, L.dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    const chiliGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const [ci, cx, cz] of [[1, 0.009, 0.006], [2, -0.010, -0.005], [3, 0.002, -0.011]]) {
      const chili = makeMesh(`soy_chili_flake_${ci}`, chiliGeo, matGlaze, false);
      chili.position.set(L.dishX + cx * S, L.trayFloorY + 0.014 * S, L.dishZ + cz * S);
      chili.scale.set(1.2, 0.45, 1.0);
      animGroup.add(chili);
    }
    chiliGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.68, 0], [L.rCup * 0.96, 0.018 * S], [L.rCup, 0.048 * S],
      [L.rCup * 0.86, 0.050 * S], [L.rCup * 0.80, 0.014 * S], [0, 0.012 * S]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('ceramic_tea_cup', cupGeo, matCeramic));
    cupMesh.position.set(L.cupX, L.trayFloorY - 0.002 * S, L.cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const teaGeo = makeLatheProfile([
      [0, 0.015 * S], [L.rCup * 0.80, 0.015 * S], [L.rCup * 0.84, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const teaMesh = makeMesh('warm_oolong_tea', teaGeo, matGlow, false);
    teaMesh.position.set(L.cupX, L.trayFloorY - 0.002 * S, L.cupZ);
    animGroup.add(teaMesh);
    teaGeo.dispose();

    const restGeo = makeRoundedBox(0.030 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.3);
    const restMesh = markNamedPart(makeMesh('chopstick_rest', restGeo, matCeramic));
    restMesh.position.set(0.194 * S, L.trayFloorY + 0.004 * S, 0);
    animGroup.add(restMesh);
    restGeo.dispose();

    for (const [si, sx] of [[1, 0.188 * S], [2, 0.200 * S]]) {
      const stickGeo = makeTaperedTube(
        [[sx, L.trayFloorY + 0.012 * S, -0.128 * S], [sx, L.trayFloorY + 0.014 * S, 0], [sx, L.trayFloorY + 0.011 * S, 0.128 * S]],
        [0.0042 * S, 0.0034 * S, 0.0020 * S], 10, 6
      );
      animGroup.add(makeMesh(`bamboo_chopstick_${si}`, stickGeo, matRim));
      stickGeo.dispose();
    }
  }

  const stackGroup = makeGroup('steamer_stack_group');
  stackGroup.position.set(L.stackX, 0, L.stackZ);
  animGroup.add(stackGroup);

  const wallGeo = makeLatheProfile([
    [L.rInner, 0], [L.rBasket, 0], [L.rBasket, L.tierH], [L.rInner + 0.003 * S, L.tierH],
    [L.rInner + 0.003 * S, L.tierH - 0.012 * S], [L.rInner, L.tierH - 0.012 * S], [L.rInner, 0]
  ], 24);
  const hoopGeo = makeLatheProfile([
    [L.rBasket - 0.002 * S, 0], [L.rBasket + 0.006 * S, 0.003 * S], [L.rBasket + 0.007 * S, 0.010 * S],
    [L.rBasket + 0.006 * S, 0.017 * S], [L.rBasket - 0.002 * S, 0.020 * S], [L.rBasket - 0.002 * S, 0]
  ], 24);
  const tieGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.3);
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  let bottomTierMesh = null;
  for (let t = 0; t < tierCount; t++) {
    const y0 = L.trayFloorY + t * L.tierStepY - (t === 0 && hasSideCondiments ? 0.002 * S : 0);
    const tierMesh = markNamedPart(makeMesh(`steamer_tier_${t + 1}`, wallGeo, matBamboo));
    tierMesh.position.set(0, y0, 0);
    stackGroup.add(tierMesh);
    if (t === 0) bottomTierMesh = tierMesh;

    const botHoop = makeMesh(`tier_${t + 1}_hoop_bot`, hoopGeo, matRim);
    botHoop.position.set(0, y0 + 0.006 * S, 0);
    stackGroup.add(botHoop);

    const topHoop = makeMesh(`tier_${t + 1}_hoop_top`, hoopGeo, matRim);
    topHoop.position.set(0, y0 + L.tierH - 0.024 * S, 0);
    stackGroup.add(topHoop);

    for (let k = 0; k < 4; k++) {
      const ang = (k * 0.5 + 0.25) * Math.PI;
      const tie = makeMesh(`tier_${t + 1}_rattan_tie_${k + 1}`, tieGeo, matRim);
      tie.position.set(Math.sin(ang) * (L.rBasket + 0.005 * S), y0 + L.tierH - 0.014 * S, Math.cos(ang) * (L.rBasket + 0.005 * S));
      tie.rotation.y = ang;
      stackGroup.add(tie);
    }

    if (t === 0) {
      const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBasket - 0.001 * S, 0], [L.rBasket + 0.008 * S, 0.002 * S],
        [L.rBasket + 0.008 * S, 0.011 * S], [L.rBasket - 0.001 * S, 0.013 * S], [L.rBasket - 0.001 * S, 0]
      ], 24));
      const band = makeMesh('steamer_base_metal_band', bandGeo, matMetal);
      band.position.set(0, y0 + 0.036 * S, 0);
      stackGroup.add(band);
      bandGeo.dispose();

      for (let r = 0; r < 4; r++) {
        const ra = r * Math.PI * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`steamer_band_rivet_${r + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.sin(ra) * (L.rBasket + 0.008 * S), y0 + 0.0425 * S, Math.cos(ra) * (L.rBasket + 0.008 * S));
        stackGroup.add(riv);
      }

      const gemBadge = makeMesh('steamer_heat_indicator', bakeConvexEdgeHighlight(new THREE.OctahedronGeometry(0.011 * S, 0)), matGlow, false);
      gemBadge.position.set(0, y0 + 0.0425 * S, L.rBasket + 0.009 * S);
      gemBadge.scale.set(1.1, 0.85, 0.55);
      stackGroup.add(gemBadge);
    }
  }
  wallGeo.dispose(); hoopGeo.dispose(); tieGeo.dispose(); rivetGeo.dispose();

  if (bottomTierMesh) {
    const matStamp = makeCanvasDecal('mat_teahouse_stamp', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#7A241B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F3DFC1';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF5E4';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DIM', w * 0.5, h * 0.39, w * 0.62);
      ctx2d.fillText('SUM', w * 0.5, h * 0.65, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.02 });
    mountSurfaceDecal('steamer_brand_stamp', bottomTierMesh, matStamp, [0.044 * S, 0.044 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0.052 * S, 0.002 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: stackGroup
    });
  }

  const floorY = L.topTierBaseY + 0.018 * S;
  const slatGeo = makeRoundedBox(L.rInner * 1.88, 0.008 * S, 0.024 * S, 0.002 * S, 1, 2.2);
  for (let i = -2; i <= 2; i++) {
    const zOff = i * 0.036 * S;
    const spanScale = Math.max(0.55, Math.sqrt(Math.max(0.1, 1 - (zOff / L.rInner) ** 2)));
    const slat = makeMesh(`top_tier_slat_${i + 3}`, slatGeo, matRim);
    slat.position.set(0, floorY, zOff);
    slat.scale.set(spanScale, 1, 1);
    stackGroup.add(slat);
  }
  slatGeo.dispose();

  const leafGeo = makeSmoothBlob(L.rInner * 0.90, {
    wSeg: 14, hSeg: 8, amp: 0.08, freq: 4.2, scaleX: 1.0, scaleY: 0.08, scaleZ: 1.0, seed: 11
  });
  const leafMesh = markNamedPart(makeMesh('steamer_lotus_liner', leafGeo, matLeaf));
  leafMesh.position.set(0, floorY + 0.008 * S, 0);
  stackGroup.add(leafMesh);
  leafGeo.dispose();

  const baoGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.014 * S], [0.033 * S, 0.030 * S],
    [0.016 * S, 0.042 * S], [0.008 * S, 0.048 * S], [0.011 * S, 0.052 * S], [0, 0.050 * S]
  ], 16);
  const siuCupGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.030 * S, 0.018 * S], [0.033 * S, 0.036 * S],
    [0.027 * S, 0.038 * S], [0.024 * S, 0.024 * S], [0, 0.022 * S]
  ], 14);
  const fillGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 4.5, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 23
  });
  const roeGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  const dimSumLayout = [
    { kind: 'bao', x: -0.042 * S, z: 0.038 * S },
    { kind: 'bao', x: 0.044 * S, z: -0.036 * S },
    { kind: 'siumai', x: 0.040 * S, z: 0.040 * S },
    { kind: 'siumai', x: -0.040 * S, z: -0.040 * S }
  ];

  dimSumLayout.forEach((item, idx) => {
    const tiltX = (rand() - 0.5) * 0.09;
    const tiltZ = (rand() - 0.5) * 0.09;
    const baseFoodY = floorY + 0.010 * S;
    if (item.kind === 'bao') {
      const bao = markNamedPart(makeMesh(`steamed_bao_${idx + 1}`, baoGeo, matBao));
      bao.position.set(item.x, baseFoodY, item.z);
      bao.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
      stackGroup.add(bao);
    } else {
      const cup = markNamedPart(makeMesh(`siumai_wrapper_${idx + 1}`, siuCupGeo, matBao));
      cup.position.set(item.x, baseFoodY, item.z);
      cup.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
      stackGroup.add(cup);

      const filling = makeMesh(`siumai_filling_${idx + 1}`, fillGeo, matGlaze);
      filling.position.set(item.x, baseFoodY + 0.030 * S, item.z);
      stackGroup.add(filling);

      const roe = makeMesh(`siumai_roe_dot_${idx + 1}`, roeGeo, matGlow, false);
      roe.position.set(item.x, baseFoodY + 0.046 * S, item.z);
      stackGroup.add(roe);
    }
  });
  baoGeo.dispose(); siuCupGeo.dispose(); fillGeo.dispose(); roeGeo.dispose();

  if (lidPose !== 'closed') {
    for (const [wi, wx, wz, phase] of [[1, -0.016, 0.010, 0], [2, 0.024, -0.014, 1.4]]) {
      const wispGeo = makeTaperedTube([
        [wx * S, floorY + 0.048 * S, wz * S],
        [(wx + Math.sin(phase) * 0.014) * S, floorY + 0.088 * S, (wz + 0.008) * S],
        [(wx - Math.cos(phase) * 0.016) * S, floorY + 0.128 * S, (wz - 0.006) * S],
        [(wx + 0.010) * S, floorY + 0.162 * S, wz * S]
      ], [0.003 * S, 0.0075 * S, 0.0055 * S, 0.0015 * S], 12, 6, { profile: 'ribbon', aspect: 1.5 });
      const wisp = makeMesh(`steam_wisp_${wi}`, wispGeo, matBao, false);
      wisp.userData.allowFloat = true;
      stackGroup.add(wisp);
      wispGeo.dispose();
    }
  }

  const lidGroup = markNamedPart(makeGroup('steamer_lid_group'));
  stackGroup.add(lidGroup);

  const rLid = L.rBasket + 0.008 * S;
  const lidDomeGeo = makeLatheProfile([
    [L.rInner + 0.002 * S, 0], [rLid, 0], [rLid, 0.022 * S],
    [rLid * 0.92, 0.036 * S], [rLid * 0.62, L.lidH * 0.88], [0, L.lidH],
    [0, L.lidH - 0.012 * S], [rLid * 0.56, L.lidH * 0.74], [L.rInner + 0.002 * S, 0.016 * S], [L.rInner + 0.002 * S, 0]
  ], 24);
  lidGroup.add(makeMesh('steamer_lid_dome', lidDomeGeo, matBamboo));
  lidDomeGeo.dispose();

  const lidRimGeo = makeLatheProfile([
    [rLid - 0.003 * S, 0], [rLid + 0.007 * S, 0.003 * S], [rLid + 0.008 * S, 0.012 * S],
    [rLid + 0.006 * S, 0.021 * S], [rLid - 0.003 * S, 0.024 * S], [rLid - 0.003 * S, 0]
  ], 24);
  lidGroup.add(makeMesh('steamer_lid_rim', lidRimGeo, matRim));
  lidRimGeo.dispose();

  const lidCrownGeo = makeLatheProfile([
    [0, L.lidH - 0.003 * S], [0.044 * S, L.lidH - 0.005 * S],
    [0.038 * S, L.lidH + 0.005 * S], [0, L.lidH + 0.006 * S]
  ], 18);
  lidGroup.add(makeMesh('steamer_lid_crown', lidCrownGeo, matRim));
  lidCrownGeo.dispose();

  const handlePts = [
    [-0.046 * S, L.lidH - 0.008 * S, 0],
    [-0.038 * S, L.lidH + 0.024 * S, 0],
    [0, L.lidH + 0.034 * S, 0],
    [0.038 * S, L.lidH + 0.024 * S, 0],
    [0.046 * S, L.lidH - 0.008 * S, 0]
  ];
  const lidHandleGeo = makeTaperedTube(handlePts, 0.0075 * S, 14, 8, { profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1] });
  lidGroup.add(makeMesh('steamer_lid_handle', lidHandleGeo, matRim));
  lidHandleGeo.dispose();

  const collarGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    const col = makeMesh(`lid_handle_wrap_${sx > 0 ? 'l' : 'r'}`, collarGeo, matMetal);
    col.position.set(sx * 0.042 * S, L.lidH + 0.001 * S, 0);
    lidGroup.add(col);
  }
  collarGeo.dispose();

  if (lidPose === 'closed') {
    lidGroup.position.set(0, L.topRimY - 0.008 * S, 0);
  } else if (lidPose === 'ajar') {
    lidGroup.position.set(-0.048 * S, L.topRimY + 0.022 * S, -0.056 * S);
    lidGroup.rotation.set(-0.48, 0.24, 0.34);
  } else {
    lidGroup.position.set(-0.024 * S, L.topRimY + 0.064 * S, -0.105 * S);
    lidGroup.rotation.set(-1.02, 0.16, 0.14);
  }

  addSocket('pickup_center', animGroup, [L.stackX, L.topRimY * 0.5, L.stackZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', lidGroup, [0, L.lidH + 0.034 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', stackGroup, [0, L.topRimY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bamboo_steamer',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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