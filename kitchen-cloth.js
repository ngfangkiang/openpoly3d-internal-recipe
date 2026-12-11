// Asset: kitchen_cloth | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan folded & draped kitchen cloth with stitched hems, hanging loop, wooden clothespin, and optional oak countertop valet tray.

export const meta = {
  id: 'kitchen_cloth',
  name: 'Kitchen Cloth',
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
  affordances: ['collectible_pickup', 'kitchen_prop', 'countertop_decor', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cloth', 'towel', 'dishcloth', 'linen', 'cozy', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for picking up or placing the kitchen cloth bundle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gingham_red',
      options: ['gingham_red', 'sage_linen', 'coastal_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clothWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    foldLayers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasWoodTray: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gingham Counter Set',
      values: { colorway: 'gingham_red', accentColor: '', clothWidth: 0.38, foldLayers: 2, hasWoodTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Folded Cloth',
      values: { colorway: 'sage_linen', accentColor: '', clothWidth: 0.30, foldLayers: 1, hasWoodTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Coastal Stack',
      values: { colorway: 'coastal_blue', accentColor: '', clothWidth: 0.48, foldLayers: 3, hasWoodTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Kitchen Glow',
      values: { colorway: 'sage_linen', accentColor: '#FF9E2C', clothWidth: 0.40, foldLayers: 2, hasWoodTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Triple Stack',
      values: { colorway: 'coastal_blue', accentColor: '#00E5FF', clothWidth: 0.44, foldLayers: 3, hasWoodTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'ceramic_herb_mug',
    'artisan_bread_basket',
    'copper_kitchen_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gingham_red', 'sage_linen', 'coastal_blue'], 'gingham_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clothWidth = clamp(options.clothWidth, 0.30, 0.48, 0.38);
  const foldLayers = clampInt(options.foldLayers, 1, 3, 2);
  const hasWoodTray = options.hasWoodTray !== undefined ? Boolean(options.hasWoodTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, clothWidth, foldLayers, hasWoodTray, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    gingham_red:  { cloth: '#FFF6E5', stripe: '#C93B4B', wood: '#9C6B3F', brass: '#D4A24C', ceramic: '#F4F7FA', soap: '#E6D6B8', glow: '#FF9E2C' },
    sage_linen:   { cloth: '#F3EFE4', stripe: '#4F7A5A', wood: '#8B5E3C', brass: '#C99A49', ceramic: '#EAE4D7', soap: '#C8D6B9', glow: '#FF9E2C' },
    coastal_blue: { cloth: '#F5F8FC', stripe: '#2F6FD6', wood: '#A4754B', brass: '#B8C4D0', ceramic: '#FFFFFF', soap: '#CFE3F5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.gingham_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const clothW = clothWidth * S;
  const clothD = clothW * 0.68;
  const layerH = 0.036 * S;
  const layerPitch = 0.031 * S;
  const rSpine = layerH * 0.52;
  const footH = 0.012 * S;
  const trayH = 0.036 * S;
  const trayRecess = 0.022 * S;
  const trayBorder = 0.020 * S;
  const soapZoneW = 0.12 * S;
  const trayInnerW = clothW + soapZoneW + 0.044 * S;
  const trayInnerD = clothD + 0.048 * S;
  const trayW = trayInnerW + trayBorder * 2;
  const trayD = trayInnerD + trayBorder * 2;
  const trayFloorY = footH + trayH - trayRecess;
  const stackBaseY = hasWoodTray ? trayFloorY : 0;
  const clothCenterX = hasWoodTray ? (-trayInnerW * 0.5 + 0.016 * S + clothW * 0.5) : 0;
  const topLayerY = stackBaseY + (foldLayers - 1) * layerPitch + layerH;
  const rSoapDish = 0.046 * S;
  const rCandle = 0.026 * S;
  const soapX = trayInnerW * 0.5 - rSoapDish - 0.016 * S;
  const soapZ = -0.044 * S;
  const candleZ = 0.052 * S;
  const rGrommet = 0.011 * S;
  const centerY = stackBaseY + (foldLayers * layerPitch) * 0.5;

  const L = strictLayout({
    S, clothW, clothD, layerH, layerPitch, rSpine,
    footH, trayH, trayRecess, trayBorder, soapZoneW,
    trayInnerW, trayInnerD, trayW, trayD, trayFloorY,
    stackBaseY, clothCenterX, topLayerY, rSoapDish, rCandle,
    soapX, soapZ, candleZ, rGrommet, centerY,
    foldLayers, hasWoodTray
  });

  const matClothMain = makeMat('mat_cloth_main', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matClothStripe = makeMat('mat_cloth_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.84, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
  });
  const matWood = makeMat('mat_cloth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_cloth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCeramic = makeMat('mat_cloth_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matSoap = makeMat('mat_cloth_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.48, metalness: 0.02
  });
  const matRubber = makeMat('mat_cloth_rubber', 'stone_mineral', {
    color: '#3A414A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cloth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gingham_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cloth_main) matByName.mat_cloth_main.color.set(p.cloth);
    if (matByName.mat_cloth_stripe) matByName.mat_cloth_stripe.color.set(p.stripe);
    if (matByName.mat_cloth_wood) matByName.mat_cloth_wood.color.set(p.wood);
    if (matByName.mat_cloth_brass) matByName.mat_cloth_brass.color.set(p.brass);
    if (matByName.mat_cloth_ceramic) matByName.mat_cloth_ceramic.color.set(p.ceramic);
    if (matByName.mat_cloth_soap) matByName.mat_cloth_soap.color.set(p.soap);
    if (matByName.mat_cloth_glow) {
      matByName.mat_cloth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cloth_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_cloth_glow, gHex, 1.35);
    }
  });

  let topClothMesh = null;
  const layerGeo = makeRoundedBox(L.clothW, L.layerH, L.clothD, 0.015 * S, 2, 2.25);
  const spineGeo = makeTaperedTube(
    [[-L.clothW * 0.46, 0, 0], [0, 0.002 * S, -0.003 * S], [L.clothW * 0.46, 0, 0]],
    [L.rSpine * 0.92, L.rSpine, L.rSpine * 0.92],
    14, 10, { profile: 'round' }
  );
  const hemFrontGeo = makeTaperedTube(
    [[-L.clothW * 0.47, 0, 0], [0, 0.0015 * S, 0.002 * S], [L.clothW * 0.47, 0, 0]],
    0.0048 * S, 12, 8, { profile: 'round' }
  );
  const hemSideGeo = makeTaperedTube(
    [[0, 0, -L.clothD * 0.46], [0, 0.0015 * S, 0], [0, 0, L.clothD * 0.46]],
    0.0046 * S, 10, 8, { profile: 'round' }
  );

  for (let i = 0; i < L.foldLayers; i++) {
    const cy = L.stackBaseY + i * L.layerPitch + L.layerH * 0.5;
    const yawJitter = i === 0 ? 0 : (rand() - 0.5) * 0.07;
    const xJitter = i === 0 ? 0 : (rand() - 0.5) * 0.008 * S;
    const layer = markNamedPart(makeMesh(`cloth_layer_${i + 1}`, layerGeo, matClothMain));
    layer.position.set(L.clothCenterX + xJitter, cy, 0);
    layer.rotation.y = yawJitter;
    animGroup.add(layer);
    topClothMesh = layer;

    const spine = makeMesh(`cloth_spine_${i + 1}`, spineGeo, matClothMain);
    spine.position.set(L.clothCenterX + xJitter, cy, -L.clothD * 0.47);
    spine.rotation.y = yawJitter;
    animGroup.add(spine);

    const hemF = makeMesh(`cloth_hem_front_${i + 1}`, hemFrontGeo, matClothStripe);
    hemF.position.set(L.clothCenterX + xJitter, cy + L.layerH * 0.24, L.clothD * 0.485);
    hemF.rotation.y = yawJitter;
    animGroup.add(hemF);

    if (i === L.foldLayers - 1) {
      for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const hemS = makeMesh(`cloth_hem_${sideTag}_${i + 1}`, hemSideGeo, matClothStripe);
        hemS.position.set(L.clothCenterX + xJitter + sx * (L.clothW * 0.488), cy + L.layerH * 0.22, 0);
        hemS.rotation.y = yawJitter;
        animGroup.add(hemS);
      }
    }
  }
  layerGeo.dispose(); spineGeo.dispose(); hemFrontGeo.dispose(); hemSideGeo.dispose();

  const stripeBandGeo = makeRoundedBox(0.026 * S, L.layerH * 0.96 + 0.006 * S, L.clothD + 0.010 * S, 0.006 * S, 2, 2.3);
  for (const [sIdx, xFrac] of [[1, -0.30], [2, 0.30]]) {
    const band = makeMesh(`cloth_stripe_band_${sIdx}`, stripeBandGeo, matClothStripe);
    band.position.set(L.clothCenterX + L.clothW * xFrac, L.topLayerY - L.layerH * 0.5 + 0.001 * S, 0);
    animGroup.add(band);
  }
  stripeBandGeo.dispose();

  const drapeGeo = makeSubdividedSheet(L.clothW * 0.38, L.clothD * 0.44, 0.009 * S, {
    segX: 10, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.06,
    curveZ: 0.026 * S, slopeZ: 0.018 * S, wrapCurvX: 0.85, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
  });
  const drapeFlap = markNamedPart(makeMesh('cloth_drape_flap', drapeGeo, matClothMain));
  drapeFlap.position.set(L.clothCenterX + L.clothW * 0.18, L.topLayerY + 0.004 * S, L.clothD * 0.14);
  drapeFlap.rotation.set(Math.PI * 0.44, 0.10, -0.06);
  animGroup.add(drapeFlap);
  drapeGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0.004 * S], [0.008 * S, 0.018 * S], [0.004 * S, 0.028 * S], [0, 0.030 * S]
  ], 8);
  for (let t = 0; t < 4; t++) {
    const u = -0.36 + (t / 3) * 0.72;
    const tas = makeMesh(`cloth_fringe_tassel_${t + 1}`, tasselGeo, matClothStripe);
    tas.position.set(L.clothCenterX + L.clothW * u, L.stackBaseY + L.layerH * 0.38, L.clothD * 0.485);
    tas.rotation.set(Math.PI * 0.48, (rand() - 0.5) * 0.22, 0);
    animGroup.add(tas);
  }
  tasselGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rGrommet, 0.0038 * S, 8, 14));
  const grommet = markNamedPart(makeMesh('cloth_hang_grommet', grommetGeo, matBrass));
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(L.clothCenterX + L.clothW * 0.36, L.topLayerY + 0.001 * S, -L.clothD * 0.34);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const loopGeo = makeTaperedTube([
    [L.clothCenterX + L.clothW * 0.36, L.topLayerY - 0.004 * S, -L.clothD * 0.34],
    [L.clothCenterX + L.clothW * 0.42, L.topLayerY + 0.014 * S, -L.clothD * 0.46],
    [L.clothCenterX + L.clothW * 0.36, L.topLayerY + 0.022 * S, -L.clothD * 0.56],
    [L.clothCenterX + L.clothW * 0.29, L.topLayerY + 0.012 * S, -L.clothD * 0.45],
    [L.clothCenterX + L.clothW * 0.35, L.topLayerY - 0.004 * S, -L.clothD * 0.34]
  ], 0.0042 * S, 16, 8, { profile: 'strap', aspect: 1.5 });
  animGroup.add(markNamedPart(makeMesh('cloth_hang_loop', loopGeo, matClothStripe)));
  loopGeo.dispose();

  const tagGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.028 * S, 0.0025 * S, 1, 2.4);
  const careTag = markNamedPart(makeMesh('cloth_care_tag', tagGeo, matCeramic));
  careTag.position.set(L.clothCenterX - L.clothW * 0.28, L.topLayerY - L.layerH * 0.42, -L.clothD * 0.49);
  careTag.rotation.set(0.08, -0.14, 0);
  animGroup.add(careTag);
  tagGeo.dispose();

  const pinCenterX = L.clothCenterX - L.clothW * 0.34;
  const pinCenterZ = L.clothD * 0.34;
  const pinJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.072 * S, 0.004 * S, 2, 2.4));
  const pinJawTop = markNamedPart(makeMesh('cloth_clothespin_jaw_top', pinJawGeo, matWood));
  pinJawTop.position.set(pinCenterX, L.topLayerY + 0.009 * S, pinCenterZ);
  pinJawTop.rotation.set(-0.08, 0.28, 0);
  animGroup.add(pinJawTop);

  const pinJawBot = makeMesh('cloth_clothespin_jaw_bot', pinJawGeo, matWood);
  pinJawBot.position.set(pinCenterX, L.topLayerY - 0.004 * S, pinCenterZ + 0.004 * S);
  pinJawBot.rotation.set(0.06, 0.28, 0);
  animGroup.add(pinJawBot);
  pinJawGeo.dispose();

  const pinSpringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.009 * S, 0.003 * S, 8, 12));
  const pinSpring = makeMesh('cloth_clothespin_spring', pinSpringGeo, matBrass);
  pinSpring.position.set(pinCenterX, L.topLayerY + 0.004 * S, pinCenterZ + 0.002 * S);
  pinSpring.rotation.set(0, Math.PI * 0.5 + 0.28, 0);
  animGroup.add(pinSpring);
  pinSpringGeo.dispose();

  const pinDotGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const pinDot = makeMesh('cloth_pin_emblem', pinDotGeo, matGlow, false);
  pinDot.position.set(pinCenterX + 0.004 * S, L.topLayerY + 0.016 * S, pinCenterZ - 0.016 * S);
  animGroup.add(pinDot);
  pinDotGeo.dispose();

  const matWeaveDecal = makeCanvasDecal('mat_cloth_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 96, 66, 0.35)';
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.globalAlpha = 0.20;
    for (let x = 28; x < w - 28; x += 32) ctx2d.fillRect(x, 18, 12, h - 36);
    for (let y = 28; y < h - 28; y += 32) ctx2d.fillRect(18, y, w - 36, 12);
    ctx2d.globalAlpha = 0.88;
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINEN', w * 0.5, h * 0.78, w - 64);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });

  if (topClothMesh) {
    mountSurfaceDecal('cloth_top_weave_decal', topClothMesh, matWeaveDecal, [L.clothW * 0.44, L.clothD * 0.62], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  if (L.hasWoodTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('tray_oak_base', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.019 * S, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ft = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        ft.position.set(sx * (L.trayW * 0.5 - 0.036 * S), 0, sz * (L.trayD * 0.5 - 0.036 * S));
        animGroup.add(ft);
      }

      const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, 0, -0.044 * S],
        [sx * 0.022 * S, 0.008 * S, -0.032 * S],
        [sx * 0.022 * S, 0.008 * S, 0.032 * S],
        [0, 0, 0.044 * S]
      ], 0.0055 * S, 12, 8, { profile: 'round' }));
      const hdl = markNamedPart(makeMesh(`tray_brass_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
      hdl.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.56, 0);
      animGroup.add(hdl);
      handleGeo.dispose();
    }
    footGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rSoapDish * 0.78, 0], [L.rSoapDish, 0.012 * S],
      [L.rSoapDish * 0.94, 0.018 * S], [L.rSoapDish * 0.74, 0.008 * S], [0, 0.007 * S]
    ], 16);
    const dish = markNamedPart(makeMesh('tray_soap_dish', dishGeo, matCeramic));
    dish.position.set(L.soapX, L.trayFloorY, L.soapZ);
    animGroup.add(dish);
    dishGeo.dispose();

    const soapGeo = makeRoundedBox(L.rSoapDish * 1.18, 0.022 * S, L.rSoapDish * 0.88, 0.009 * S, 2, 2.2);
    const soapBar = markNamedPart(makeMesh('tray_artisan_soap', soapGeo, matSoap));
    soapBar.position.set(L.soapX, L.trayFloorY + 0.017 * S, L.soapZ);
    soapBar.rotation.y = 0.16;
    animGroup.add(soapBar);
    soapGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCandle * 0.86, 0], [L.rCandle, 0.026 * S],
      [L.rCandle * 0.84, 0.028 * S], [L.rCandle * 0.78, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const candleCup = markNamedPart(makeMesh('tray_tealight_cup', cupGeo, matCeramic));
    candleCup.position.set(L.soapX, L.trayFloorY, L.candleZ);
    animGroup.add(candleCup);
    cupGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0.005 * S], [0.006 * S, 0.016 * S], [0, 0.024 * S]
    ], 10);
    const candleGlow = markNamedPart(makeMesh('tray_tealight_glow', flameGeo, matGlow, false));
    candleGlow.position.set(L.soapX, L.trayFloorY + 0.016 * S, L.candleZ);
    animGroup.add(candleGlow);
    flameGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_kitchen_cloth', type: 'box', parentNode: animGroup, layer: 'pickup' });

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