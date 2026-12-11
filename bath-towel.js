// Asset: bath_towel | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Plush folded & rolled spa cotton bath towel set with woven dobby borders, satin ribbon bow, and optional slatted bamboo tray.

export const meta = {
  id: 'bath_towel',
  name: 'Spa Cotton Bath Towel Set',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_surface', 'customizable_colorway'],
  sceneTags: ['bath', 'towel', 'spa', 'cotton', 'bathroom', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product tag anchor above the bath towel stack',
    top_stack: 'Top surface of the folded towel stack for stacking soap bars or spa accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cloud_ivory',
      options: ['cloud_ivory', 'spa_sage', 'coastal_navy', 'terracotta_linen']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelLayers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRolledTowel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpaTray: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cloud Ivory Spa Set',
      values: { colorway: 'cloud_ivory', accentColor: '', towelLayers: 2, hasRolledTowel: true, hasSpaTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Folded Towel',
      values: { colorway: 'coastal_navy', accentColor: '', towelLayers: 1, hasRolledTowel: false, hasSpaTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sage Resort Stack',
      values: { colorway: 'spa_sage', accentColor: '', towelLayers: 3, hasRolledTowel: true, hasSpaTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Spa Glow',
      values: { colorway: 'coastal_navy', accentColor: '#FF9E2C', towelLayers: 2, hasRolledTowel: true, hasSpaTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Terracotta Triple Stack',
      values: { colorway: 'terracotta_linen', accentColor: '#D4A24C', towelLayers: 3, hasRolledTowel: false, hasSpaTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_bath_caddy',
    'ceramic_soap_dispenser',
    'woven_laundry_hamper',
    'aromatherapy_reed_diffuser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cloud_ivory', 'spa_sage', 'coastal_navy', 'terracotta_linen'], 'cloud_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelLayers = clampInt(options.towelLayers, 1, 3, 2);
  const hasRolledTowel = options.hasRolledTowel !== undefined ? Boolean(options.hasRolledTowel) : true;
  const hasSpaTray = options.hasSpaTray !== undefined ? Boolean(options.hasSpaTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelLayers, hasRolledTowel, hasSpaTray, nightMode, scale: scaleVal
  });

  const PALETTES = {
    cloud_ivory:      { towel: '#F4EFE6', dobby: '#DCD3C3', ribbon: '#8C6E54', wood: '#B48352', brass: '#D4A24C', soap: '#E8DFC8', dish: '#F2F4F7', glow: '#FF9E2C' },
    spa_sage:         { towel: '#9EB39C', dobby: '#7A9178', ribbon: '#EFE8D8', wood: '#9C6B3F', brass: '#D4A24C', soap: '#DDE7D5', dish: '#EEF2EC', glow: '#FFE08A' },
    coastal_navy:     { towel: '#354E6E', dobby: '#E6EBF2', ribbon: '#C9A25B', wood: '#875B36', brass: '#C8D2DC', soap: '#D9E8F2', dish: '#F0F4F8', glow: '#00E5FF' },
    terracotta_linen: { towel: '#C97A5B', dobby: '#EBD7C5', ribbon: '#5A3A22', wood: '#7A4F2B', brass: '#E2B45A', soap: '#F2E2CE', dish: '#F7EFE6', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cloud_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const footH = 0.024 * S;
  const railH = 0.056 * S;
  const railThick = 0.032 * S;
  const slatThick = 0.016 * S;
  const trayW = 0.74 * S;
  const trayD = 0.54 * S;
  const towelW = 0.56 * S;
  const towelD = 0.40 * S;
  const slabH = 0.040 * S;
  const seamGap = 0.008 * S;
  const layerH = slabH * 2 + seamGap;
  const towelBaseY = hasSpaTray ? (footH + 0.006 * S + slatThick - 0.003 * S) : 0;
  const rRoll = 0.068 * S;
  const rollLen = 0.34 * S;

  const L = strictLayout({
    S, footH, railH, railThick, slatThick, trayW, trayD,
    towelW, towelD, slabH, seamGap, layerH, towelBaseY,
    rRoll, rollLen, towelLayers, hasRolledTowel, hasSpaTray
  });

  const matTowel = makeMat('mat_towel_primary', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matDobby = makeMat('mat_towel_dobby', 'secondary_trim', {
    color: pal.dobby, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
  });
  const matRibbon = makeMat('mat_towel_ribbon', 'primary_surface', {
    color: pal.ribbon, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
  });
  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matBrass = makeMat('mat_spa_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDish = makeMat('mat_spa_ceramic', 'primary_surface', {
    color: pal.dish, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.75
  });
  const matSoap = makeMat('mat_spa_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.58, metalness: 0.0
  });
  const matGlow = makeMat('mat_spa_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cloud_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_towel_primary) matByName.mat_towel_primary.color.set(p.towel);
    if (matByName.mat_towel_dobby) matByName.mat_towel_dobby.color.set(p.dobby);
    if (matByName.mat_towel_ribbon) matByName.mat_towel_ribbon.color.set(p.ribbon);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_spa_brass) matByName.mat_spa_brass.color.set(p.brass);
    if (matByName.mat_spa_ceramic) matByName.mat_spa_ceramic.color.set(p.dish);
    if (matByName.mat_spa_soap) matByName.mat_spa_soap.color.set(p.soap);
    if (matByName.mat_spa_glow) {
      matByName.mat_spa_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spa_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_spa_glow, gHex, 1.35);
    }
  });

  const matCareDecal = makeCanvasDecal('mat_towel_care_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C8A70';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B3228';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100% COTTON', w * 0.5, h * 0.36, w - 48);
    ctx2d.fillStyle = '#7A6852';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('650 GSM · SPA', w * 0.5, h * 0.68, w - 48);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02 });

  const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER BATH', w * 0.5, h * 0.52, w - 40);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.35 });

  // 1. Optional Slatted Bamboo Spa Tray (Primary Grounding Plinth)
  if (L.hasSpaTray) {
    const trayGroup = makeGroup('spa_tray_group');
    animGroup.add(trayGroup);

    const railY = L.footH + L.railH * 0.5;
    const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.railH, L.railThick, 0.008 * S, 2, roleProfile.smoothness));
    const railFront = markNamedPart(makeMesh('tray_rail_front', frontRailGeo, matWood));
    railFront.position.set(0, railY, L.trayD * 0.5 - L.railThick * 0.5);
    const railBack = makeMesh('tray_rail_back', frontRailGeo, matWood);
    railBack.position.set(0, railY, -L.trayD * 0.5 + L.railThick * 0.5);
    trayGroup.add(railFront, railBack);
    frontRailGeo.dispose();

    const sideLen = L.trayD - L.railThick * 2 + 0.006 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH - 0.004 * S, sideLen, 0.008 * S, 2, roleProfile.smoothness));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sideRail = makeMesh(`tray_rail_${sideTag}`, sideRailGeo, matWood);
      sideRail.position.set(sx * (L.trayW * 0.5 - L.railThick * 0.5), railY, 0);
      trayGroup.add(sideRail);

      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.004 * S), railY + 0.008 * S, -0.095 * S],
        [sx * (L.trayW * 0.5 + 0.032 * S), railY + 0.022 * S, -0.068 * S],
        [sx * (L.trayW * 0.5 + 0.036 * S), railY + 0.024 * S, 0],
        [sx * (L.trayW * 0.5 + 0.032 * S), railY + 0.022 * S, 0.068 * S],
        [sx * (L.trayW * 0.5 - 0.004 * S), railY + 0.008 * S, 0.095 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 14, 8, { profile: 'round' });
      const handle = markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass));
      trayGroup.add(handle);
      handleGeo.dispose();

      const bossGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 8);
      for (const sz of [-1, 1]) {
        const boss = makeMesh(`tray_handle_boss_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matBrass);
        boss.rotation.z = Math.PI * 0.5;
        boss.position.set(sx * (L.trayW * 0.5 + 0.002 * S), railY + 0.008 * S, sz * 0.095 * S);
        trayGroup.add(boss);
      }
      bossGeo.dispose();
    }
    sideRailGeo.dispose();

    const slatCount = 5;
    const innerD = L.trayD - L.railThick * 2 - 0.024 * S;
    const slatD = (innerD / slatCount) * 0.76;
    const slatGeo = makeRoundedBox(L.trayW - L.railThick * 2 + 0.012 * S, L.slatThick, slatD, 0.004 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
      const t = (i / (slatCount - 1)) - 0.5;
      const slat = makeMesh(`tray_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, L.footH + 0.006 * S + L.slatThick * 0.5, t * (innerD - slatD));
      trayGroup.add(slat);
    }
    slatGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.024 * S, L.footH * 0.65], [0.022 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.trayW * 0.5 - 0.055 * S), 0, sz * (L.trayD * 0.5 - 0.055 * S));
        trayGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'tray_brand_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.5)),
      matBrass
    ));
    mountOnBounds(plaqueBezel, railFront, '+z', 0.006 * S, [0, 0, 0], trayGroup);
    mountSurfaceDecal('tray_brand_plaque_face', plaqueBezel, matPlaqueDecal, [0.156 * S, 0.024 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: trayGroup
    });

    const ledStrip = makeMesh(
      'tray_ambient_led_strip',
      makeRoundedBox(L.trayW * 0.58, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4),
      matGlow,
      false
    );
    ledStrip.position.set(0, L.footH + 0.004 * S, L.trayD * 0.5 - 0.002 * S);
    trayGroup.add(ledStrip);
  }

  // 2. Sculpted Folded Bath Towel Layers (Big-Medium-Small Plush Terry Stack)
  let stackTopY = L.towelBaseY;
  const pleatGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const grommetGeo = new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 10);

  for (let idx = 0; idx < L.towelLayers; idx++) {
    const shrink = 1.0 - idx * 0.055;
    const w = L.towelW * shrink;
    const d = L.towelD * shrink;
    const foldSgn = idx % 2 === 0 ? -1 : 1;
    const yawRad = idx === 0 ? 0 : (idx === 1 ? 0.055 : -0.042);

    const layerGroup = markNamedPart(makeGroup(`towel_layer_${idx + 1}`));
    layerGroup.position.set(0, stackTopY, 0);
    layerGroup.rotation.y = yawRad;
    animGroup.add(layerGroup);

    const slabGeo = makeRoundedBox(w, L.slabH, d, 0.018 * S, 2, 2.25);
    const botSlab = makeMesh(`towel_layer_${idx + 1}_bot`, slabGeo, matTowel);
    botSlab.position.set(0, L.slabH * 0.5, 0);
    const topSlab = makeMesh(`towel_layer_${idx + 1}_top`, slabGeo, matTowel);
    topSlab.position.set(0, L.slabH + L.seamGap + L.slabH * 0.5, 0);
    layerGroup.add(botSlab, topSlab);
    slabGeo.dispose();

    const coreGeo = makeRoundedBox(w - 0.036 * S, L.seamGap + 0.014 * S, d - 0.036 * S, 0.006 * S, 1, 2.3);
    const innerCore = makeMesh(`towel_layer_${idx + 1}_fold_core`, coreGeo, matDobby);
    innerCore.position.set(foldSgn * 0.010 * S, L.slabH + L.seamGap * 0.5, 0);
    layerGroup.add(innerCore);
    coreGeo.dispose();

    const rSpine = L.slabH + L.seamGap * 0.45;
    const spineGeo = makeLatheProfile([
      [0, -d * 0.46],
      [rSpine * 0.72, -d * 0.46],
      [rSpine, -d * 0.42],
      [rSpine, d * 0.42],
      [rSpine * 0.72, d * 0.46],
      [0, d * 0.46]
    ], 12);
    const spineMesh = makeMesh(`towel_layer_${idx + 1}_fold_spine`, spineGeo, matTowel);
    spineMesh.rotation.x = Math.PI * 0.5;
    spineMesh.position.set(foldSgn * (w * 0.5 - rSpine * 0.36), L.slabH + L.seamGap * 0.5, 0);
    layerGroup.add(spineMesh);
    spineGeo.dispose();

    const dobbyW = w - 0.048 * S;
    const dobbyGeo = makeRoundedBox(dobbyW, L.slabH + 0.006 * S, 0.056 * S, 0.010 * S, 2, 2.3);
    const stripeGeo = makeRoundedBox(dobbyW - 0.012 * S, L.slabH + 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const zPos = sz * (d * 0.5 - 0.068 * S);
      const dobby = makeMesh(`towel_layer_${idx + 1}_dobby_${zTag}`, dobbyGeo, matDobby);
      dobby.position.set(0, L.slabH + L.seamGap + L.slabH * 0.5, zPos);
      const stripe = makeMesh(`towel_layer_${idx + 1}_stripe_${zTag}`, stripeGeo, matRibbon);
      stripe.position.set(0, L.slabH + L.seamGap + L.slabH * 0.5, zPos);
      layerGroup.add(dobby, stripe);
    }
    dobbyGeo.dispose();
    stripeGeo.dispose();

    const hemEdgeGeo = makeRoundedBox(w - 0.036 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.3);
    for (const sz of [-1, 1]) {
      const hemEdge = makeMesh(`towel_layer_${idx + 1}_hem_${sz > 0 ? 'f' : 'b'}`, hemEdgeGeo, matDobby);
      hemEdge.position.set(0, L.slabH + L.seamGap + L.slabH - 0.004 * S, sz * (d * 0.5 - 0.008 * S));
      layerGroup.add(hemEdge);
    }
    hemEdgeGeo.dispose();

    const openX = -foldSgn * (w * 0.5 - 0.002 * S);
    const pleatCount = idx === 0 ? 6 : 4;
    for (let p = 0; p < pleatCount; p++) {
      const pz = ((p / (pleatCount - 1)) - 0.5) * (d - 0.09 * S);
      const pleat = makeMesh(`towel_layer_${idx + 1}_edge_tuft_${p + 1}`, pleatGeo, matDobby);
      pleat.position.set(openX, L.slabH + L.seamGap * 0.5 + (p % 2 === 0 ? 0.014 * S : -0.014 * S), pz);
      layerGroup.add(pleat);
    }

    if (idx === 0) {
      const loopPts = [
        [w * 0.30, L.layerH - 0.012 * S, -d * 0.5 + 0.014 * S],
        [w * 0.34, L.layerH - 0.006 * S, -d * 0.5 - 0.026 * S],
        [w * 0.30, L.layerH - 0.014 * S, -d * 0.5 - 0.044 * S],
        [w * 0.24, L.layerH - 0.016 * S, -d * 0.5 - 0.024 * S],
        [w * 0.25, L.layerH - 0.012 * S, -d * 0.5 + 0.014 * S]
      ];
      const hangLoopGeo = makeTaperedTube(loopPts, 0.0055 * S, 12, 6, { profile: 'strap', widthHint: [0, 1, 0] });
      const hangLoop = markNamedPart(makeMesh('towel_hang_loop', hangLoopGeo, matRibbon));
      layerGroup.add(hangLoop);
      hangLoopGeo.dispose();

      const loopGrommet = makeMesh('towel_hang_grommet', grommetGeo, matBrass);
      loopGrommet.position.set(w * 0.275, L.layerH - 0.012 * S, -d * 0.5 - 0.004 * S);
      layerGroup.add(loopGrommet);

      const tagMesh = markNamedPart(makeMesh(
        'towel_brand_tag',
        makeRoundedBox(0.088 * S, 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.4),
        matDobby
      ));
      tagMesh.position.set(w * 0.24, L.slabH + L.seamGap + L.slabH * 0.48, d * 0.5 + 0.002 * S);
      layerGroup.add(tagMesh);
      mountSurfaceDecal('towel_brand_tag_face', tagMesh, matCareDecal, [0.076 * S, 0.034 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: layerGroup
      });

      const claspPin = makeMesh('towel_tag_pin', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
      claspPin.position.set(w * 0.24 - 0.036 * S, L.slabH + L.seamGap + L.slabH * 0.48, d * 0.5 + 0.008 * S);
      layerGroup.add(claspPin);
    }

    stackTopY += L.layerH - 0.004 * S;
  }
  pleatGeo.dispose();
  grommetGeo.dispose();

  // 3. Optional Rolled Spa Hand Towel with Satin Ribbon Bow + Ceramic Soap Dish
  if (L.hasRolledTowel) {
    const rollGroup = markNamedPart(makeGroup('towel_rolled_group'));
    rollGroup.position.set(-0.055 * S, stackTopY + L.rRoll - 0.008 * S, 0.010 * S);
    rollGroup.rotation.y = -0.14;
    animGroup.add(rollGroup);

    const halfLen = L.rollLen * 0.5;
    const rollGeo = makeLatheProfile([
      [0, -halfLen + 0.004 * S],
      [L.rRoll * 0.30, -halfLen + 0.006 * S],
      [L.rRoll * 0.36, -halfLen],
      [L.rRoll * 0.62, -halfLen],
      [L.rRoll * 0.68, -halfLen + 0.005 * S],
      [L.rRoll * 0.90, -halfLen],
      [L.rRoll, -halfLen + 0.016 * S],
      [L.rRoll * 1.02, 0],
      [L.rRoll, halfLen - 0.016 * S],
      [L.rRoll * 0.90, halfLen],
      [L.rRoll * 0.68, halfLen - 0.005 * S],
      [L.rRoll * 0.62, halfLen],
      [L.rRoll * 0.36, halfLen],
      [L.rRoll * 0.30, halfLen - 0.006 * S],
      [0, halfLen - 0.004 * S]
    ], 18);
    const rollBody = markNamedPart(makeMesh('towel_roll_body', rollGeo, matTowel));
    rollBody.rotation.z = -Math.PI * 0.5;
    rollGroup.add(rollBody);
    rollGeo.dispose();

    const rollBandGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rRoll + 0.005 * S, -0.022 * S],
      [L.rRoll + 0.007 * S, 0],
      [L.rRoll + 0.005 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 16);
    const rollBand = makeMesh('towel_roll_ribbon_band', rollBandGeo, matRibbon);
    rollBand.rotation.z = -Math.PI * 0.5;
    rollGroup.add(rollBand);
    rollBandGeo.dispose();

    const rollEdgeStripeGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rRoll + 0.003 * S, -0.012 * S],
      [L.rRoll + 0.003 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 16);
    for (const sx of [-1, 1]) {
      const edgeBand = makeMesh(`towel_roll_dobby_${sx > 0 ? 'l' : 'r'}`, rollEdgeStripeGeo, matDobby);
      edgeBand.rotation.z = -Math.PI * 0.5;
      edgeBand.position.set(sx * (halfLen - 0.042 * S), 0, 0);
      rollGroup.add(edgeBand);
    }
    rollEdgeStripeGeo.dispose();

    const knotY = L.rRoll * 0.38;
    const knotZ = L.rRoll + 0.006 * S;
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const loopPts = [
        [0, knotY, knotZ],
        [sx * 0.036 * S, knotY + 0.030 * S, knotZ + 0.020 * S],
        [sx * 0.056 * S, knotY + 0.006 * S, knotZ + 0.014 * S],
        [sx * 0.028 * S, knotY - 0.012 * S, knotZ + 0.006 * S],
        [0, knotY, knotZ]
      ];
      const bowGeo = makeTaperedTube(loopPts, 0.008 * S, 12, 6, { profile: 'ribbon', aspect: 1.5, widthHint: [0, 0, 1] });
      const bowMesh = makeMesh(`towel_ribbon_bow_${sTag}`, bowGeo, matRibbon);
      rollGroup.add(bowMesh);
      bowGeo.dispose();

      const tailPts = [
        [0, knotY, knotZ],
        [sx * 0.024 * S, knotY - 0.024 * S, knotZ + 0.014 * S],
        [sx * 0.042 * S, knotY - 0.050 * S, knotZ + 0.004 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.007 * S, 0.009 * S, 0.006 * S], 8, 6, { profile: 'ribbon', widthHint: [0, 0, 1] });
      const tailMesh = makeMesh(`towel_ribbon_tail_${sTag}`, tailGeo, matRibbon);
      rollGroup.add(tailMesh);
      tailGeo.dispose();
    }

    const knotBead = makeMesh('towel_ribbon_toggle', new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass);
    knotBead.position.set(0, knotY, knotZ + 0.006 * S);
    rollGroup.add(knotBead);

    const dishGroup = makeGroup('spa_soap_group');
    dishGroup.position.set(0.155 * S, stackTopY - 0.002 * S, 0.045 * S);
    dishGroup.rotation.y = 0.24;
    animGroup.add(dishGroup);

    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.062 * S, 0.012 * S],
      [0.060 * S, 0.018 * S],
      [0.048 * S, 0.010 * S],
      [0, 0.008 * S]
    ], 16, [1.22, 1.0, 0.86]);
    const dishMesh = markNamedPart(makeMesh('spa_soap_dish', dishGeo, matDish));
    dishGroup.add(dishMesh);
    dishGeo.dispose();

    const soapBar = markNamedPart(makeMesh(
      'spa_artisan_soap',
      makeRoundedBox(0.088 * S, 0.030 * S, 0.056 * S, 0.012 * S, 2, 2.2),
      matSoap
    ));
    soapBar.position.set(0, 0.021 * S, 0);
    soapBar.rotation.y = -0.18;
    dishGroup.add(soapBar);
  }

  const labelY = stackTopY + (L.hasRolledTowel ? L.rRoll * 2.15 : 0.09 * S);
  addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bath_towel_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}