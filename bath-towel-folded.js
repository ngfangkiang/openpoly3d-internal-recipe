// Asset: bath_towel_folded | Pack: interior | OpenPoly3D V1.0 Recipe
// Layered vinyl-chibi folded terrycloth bath towel stack with dobby weave borders,
// stitched selvedge hems, optional slatted bamboo spa tray, satin ribbon wrap, and ceramic soap accent.

export const meta = {
  id: 'bath_towel_folded',
  name: 'Folded Bath Towel Stack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'stackable_linen', 'spa_decor', 'customizable_colorway'],
  sceneTags: ['bathroom', 'towel', 'linen', 'spa', 'interior', 'fabric', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the folded towel stack for placing small spa items, soap, or toiletries'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_cream',
      options: ['spa_cream', 'coastal_sage', 'nordic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSpaRibbon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBambooTray: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Boutique Spa Stack',
      values: { colorway: 'spa_cream', accentColor: '', towelWidth: 0.42, stackCount: 3, hasSpaRibbon: true, hasBambooTray: true, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Folded Towel',
      values: { colorway: 'nordic_slate', accentColor: '', towelWidth: 0.34, stackCount: 1, hasSpaRibbon: false, hasBambooTray: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Resort Linen Set',
      values: { colorway: 'coastal_sage', accentColor: '', towelWidth: 0.52, stackCount: 3, hasSpaRibbon: true, hasBambooTray: true, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Gold Guest Duo',
      values: { colorway: 'spa_cream', accentColor: '#D4A24C', towelWidth: 0.44, stackCount: 2, hasSpaRibbon: true, hasBambooTray: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unwrapped Sage Tray',
      values: { colorway: 'coastal_sage', accentColor: '#2F6FD6', towelWidth: 0.46, stackCount: 2, hasSpaRibbon: false, hasBambooTray: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_bathroom_vanity',
    'ceramic_soap_dispenser',
    'rattan_laundry_hamper',
    'round_spa_bath_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_cream', 'coastal_sage', 'nordic_slate'], 'spa_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelWidth = clamp(options.towelWidth, 0.32, 0.54, 0.42);
  const stackCount = clampInt(options.stackCount, 1, 3, 3);
  const hasSpaRibbon = options.hasSpaRibbon !== undefined ? Boolean(options.hasSpaRibbon) : true;
  const hasBambooTray = options.hasBambooTray !== undefined ? Boolean(options.hasBambooTray) : true;
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelWidth, stackCount, hasSpaRibbon, hasBambooTray, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    spa_cream:    { cloth: '#F4EDE1', clothInner: '#DDD2BF', dobby: '#C8B08E', ribbon: '#A6784E', bamboo: '#B98A54', soap: '#F8E3D4', brass: '#D4A24C', label: '#EFE6D5' },
    coastal_sage: { cloth: '#C7D6C8', clothInner: '#9FB3A2', dobby: '#5E8068', ribbon: '#3F634B', bamboo: '#A97C4B', soap: '#F2EFE6', brass: '#D4A24C', label: '#E8ECE6' },
    nordic_slate: { cloth: '#7C8794', clothInner: '#5E6874', dobby: '#B8C4D0', ribbon: '#2F4858', bamboo: '#8D643D', soap: '#EBF0F4', brass: '#C2CDD8', label: '#DDE3EA' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_cream;
  const accentHex = resolveHex(accentColor, pal.ribbon);
  const dobbyHex = resolveHex(accentColor, pal.dobby);

  const towelW = towelWidth * S;
  const towelD = towelWidth * 0.72 * S;
  const layerH = 0.036 * S;
  const foldGapH = 0.004 * S;
  const towelH = layerH * 2 + foldGapH;
  const tierStepY = towelH - 0.004 * S;
  const trayFootH = 0.014 * S;
  const trayRailH = 0.034 * S;
  const traySlatThick = 0.012 * S;
  const trayDeckTopY = trayFootH + 0.006 * S + traySlatThick;
  const trayW = towelW + 0.092 * S;
  const trayD = towelD + 0.088 * S;
  const stackBaseY = hasBambooTray ? (trayDeckTopY - 0.003 * S) : 0;
  const stackTopY = stackBaseY + (stackCount - 1) * tierStepY + towelH;
  const smooth = roleProfile ? Math.min(2.35, roleProfile.smoothness) : 2.25;

  const L = strictLayout({
    S, towelW, towelD, layerH, foldGapH, towelH, tierStepY,
    trayFootH, trayRailH, traySlatThick, trayDeckTopY, trayW, trayD,
    stackBaseY, stackTopY, smooth
  });

  const matCloth = makeMat('mat_towel_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.85, aoMode: 'warm'
  });
  const matClothInner = makeMat('mat_towel_inner', 'cloth_accent', {
    color: pal.clothInner, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.65, aoMode: 'warm'
  });
  const matDobby = makeMat('mat_towel_dobby', 'secondary_trim', {
    color: dobbyHex, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cloth', normalScale: 0.55
  });
  const matRibbon = makeMat('mat_spa_ribbon', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'cloth', normalScale: 0.35
  });
  const matBamboo = makeMat('mat_spa_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.50
  });
  const matBrass = makeMat('mat_spa_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoap = makeMat('mat_spa_soap', 'primary_surface', {
    color: pal.soap, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matLabel = makeMat('mat_towel_label', 'secondary_trim', {
    color: pal.label, roughness: 0.76, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_cream;
    const aHex = rHex(applied.accentColor, p.ribbon);
    const dHex = rHex(applied.accentColor, p.dobby);
    if (matByName.mat_towel_cloth) matByName.mat_towel_cloth.color.set(p.cloth);
    if (matByName.mat_towel_inner) matByName.mat_towel_inner.color.set(p.clothInner);
    if (matByName.mat_towel_dobby) matByName.mat_towel_dobby.color.set(dHex);
    if (matByName.mat_spa_ribbon) matByName.mat_spa_ribbon.color.set(aHex);
    if (matByName.mat_spa_bamboo) matByName.mat_spa_bamboo.color.set(p.bamboo);
    if (matByName.mat_spa_brass) matByName.mat_spa_brass.color.set(p.brass);
    if (matByName.mat_spa_soap) matByName.mat_spa_soap.color.set(p.soap);
    if (matByName.mat_towel_label) matByName.mat_towel_label.color.set(p.label);
  });

  // ---- Secondary Base: Slatted Bamboo Spa Tray ----
  if (hasBambooTray) {
    const trayGroup = markNamedPart(makeGroup('spa_bamboo_tray'));
    animGroup.add(trayGroup);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.trayFootH, 0.038 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBamboo);
        foot.position.set(sx * (L.trayW * 0.5 - 0.032 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.032 * S));
        trayGroup.add(foot);
      }
    }
    footGeo.dispose();

    const railThick = 0.018 * S;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.trayRailH, L.trayD, 0.005 * S, 1, 2.5));
    const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - railThick * 2 - 0.002 * S, L.trayRailH - 0.004 * S, railThick, 0.005 * S, 1, 2.5));
    const handleGeo = makeTaperedTube(
      [
        [0, 0, -0.055 * S],
        [0, 0.018 * S, -0.042 * S],
        [0, 0.022 * S, 0],
        [0, 0.018 * S, 0.042 * S],
        [0, 0, 0.055 * S]
      ],
      0.006 * S, 10, 8
    );

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sRail = makeMesh(`tray_rail_${tag}`, sideRailGeo, matBamboo);
      sRail.position.set(sx * (L.trayW * 0.5 - railThick * 0.5), L.trayFootH + L.trayRailH * 0.5 - 0.004 * S, 0);
      trayGroup.add(sRail);

      const handle = makeMesh(`tray_handle_${tag}`, handleGeo, matBrass);
      handle.position.set(sx * (L.trayW * 0.5 - railThick * 0.5), L.trayFootH + L.trayRailH - 0.006 * S, 0);
      trayGroup.add(handle);
    }
    for (const sz of [-1, 1]) {
      const tag = sz > 0 ? 'f' : 'b';
      const eRail = makeMesh(`tray_rail_${tag}`, endRailGeo, matBamboo);
      eRail.position.set(0, L.trayFootH + (L.trayRailH - 0.004 * S) * 0.5 - 0.004 * S, sz * (L.trayD * 0.5 - railThick * 0.5));
      trayGroup.add(eRail);
    }
    sideRailGeo.dispose();
    endRailGeo.dispose();
    handleGeo.dispose();

    const slatCount = 5;
    const innerW = L.trayW - railThick * 2 - 0.006 * S;
    const innerD = L.trayD - railThick * 2 - 0.016 * S;
    const slatD = (innerD - (slatCount - 1) * 0.010 * S) / slatCount;
    const slatGeo = makeRoundedBox(innerW, L.traySlatThick, slatD, 0.003 * S, 1, 2.5);
    for (let si = 0; si < slatCount; si++) {
      const u = (si / (slatCount - 1)) - 0.5;
      const slat = makeMesh(`tray_slat_${si + 1}`, slatGeo, matBamboo);
      slat.position.set(0, L.trayDeckTopY - L.traySlatThick * 0.5, u * (innerD - slatD));
      trayGroup.add(slat);
    }
    slatGeo.dispose();
  }

  // ---- Primary Massing: Stacked Folded Bath Towels ----
  let topTowelUpperMesh = null;
  let topTowelGroup = null;
  let topTowelW = L.towelW;
  let topTowelD = L.towelD;

  for (let i = 0; i < stackCount; i++) {
    const tierNum = i + 1;
    const shrinkW = 1 - i * 0.028;
    const shrinkD = 1 - i * 0.022;
    const tW = L.towelW * shrinkW;
    const tD = L.towelD * shrinkD;
    const yBase = L.stackBaseY + i * L.tierStepY;
    const yaw = i === 0 ? (rand() - 0.5) * 0.02 : (i % 2 === 1 ? 1 : -1) * (0.026 + rand() * 0.024);

    const tierGroup = markNamedPart(makeGroup(`towel_tier_${tierNum}`));
    tierGroup.position.set(0, yBase, 0);
    tierGroup.rotation.y = yaw;
    animGroup.add(tierGroup);

    const rPill = L.layerH * 0.44;
    const botGeo = makeRoundedBox(tW, L.layerH, tD, rPill, 2, L.smooth);
    const botMesh = markNamedPart(makeMesh(`towel_${tierNum}_bot_layer`, botGeo, matCloth));
    botMesh.position.set(0, L.layerH * 0.5, 0);
    tierGroup.add(botMesh);
    botGeo.dispose();

    const topGeo = makeRoundedBox(tW * 0.986, L.layerH, tD * 0.984, rPill, 2, L.smooth);
    const topMesh = markNamedPart(makeMesh(`towel_${tierNum}_top_layer`, topGeo, matCloth));
    topMesh.position.set(0, L.layerH * 1.5 + L.foldGapH, -0.002 * S);
    tierGroup.add(topMesh);
    topGeo.dispose();

    const gussetGeo = makeRoundedBox(tW * 0.91, L.foldGapH + 0.014 * S, tD * 0.88, 0.004 * S, 1, 2.4);
    const gussetMesh = makeMesh(`towel_${tierNum}_inner_gusset`, gussetGeo, matClothInner);
    gussetMesh.position.set(0, L.layerH + L.foldGapH * 0.5, 0);
    tierGroup.add(gussetMesh);
    gussetGeo.dispose();

    // Rounded U-fold spine bridging lower and upper halves on +Z front
    const rSpine = L.layerH * 0.72;
    const spineHalfX = tW * 0.465;
    const spineGeo = makeTaperedTube(
      [
        [-spineHalfX, 0, 0],
        [-spineHalfX * 0.45, 0.002 * S, 0.003 * S],
        [0, 0.003 * S, 0.004 * S],
        [spineHalfX * 0.45, 0.002 * S, 0.003 * S],
        [spineHalfX, 0, 0]
      ],
      [rSpine * 0.86, rSpine, rSpine * 1.02, rSpine, rSpine * 0.86],
      12, 8, { aspect: 0.76, normalHint: [0, 0, 1] }
    );
    const spineMesh = markNamedPart(makeMesh(`towel_${tierNum}_spine_fold`, spineGeo, matCloth));
    spineMesh.position.set(0, L.layerH + L.foldGapH * 0.5, tD * 0.462);
    tierGroup.add(spineMesh);
    spineGeo.dispose();

    // Twin woven dobby border bands proud of upper cloth face
    const dobbyH = L.layerH * 0.54;
    const dobbyY = L.layerH * 1.5 + L.foldGapH + (L.layerH - dobbyH) * 0.5 + 0.0045 * S;
    const dobby1Geo = makeRoundedBox(tW * 0.996, dobbyH, 0.030 * S, 0.005 * S, 1, 2.5);
    const dobby1 = makeMesh(`towel_${tierNum}_dobby_wide`, dobby1Geo, matDobby);
    dobby1.position.set(0, dobbyY, tD * 0.24);
    tierGroup.add(dobby1);
    dobby1Geo.dispose();

    const dobby2Geo = makeRoundedBox(tW * 0.994, dobbyH, 0.012 * S, 0.004 * S, 1, 2.5);
    const dobby2 = makeMesh(`towel_${tierNum}_dobby_thin`, dobby2Geo, matDobby);
    dobby2.position.set(0, dobbyY, tD * 0.145);
    tierGroup.add(dobby2);
    dobby2Geo.dispose();

    // Back -Z stitched selvedge hems (rich back 3/4 view detail)
    const rHem = 0.0075 * S;
    const backHemGeo = makeTaperedTube(
      [[-tW * 0.46, 0, 0], [0, 0.002 * S, -0.002 * S], [tW * 0.46, 0, 0]],
      rHem, 10, 6
    );
    const hemTopBack = makeMesh(`towel_${tierNum}_hem_top_b`, backHemGeo, matClothInner);
    hemTopBack.position.set(0, L.layerH * 1.5 + L.foldGapH, -tD * 0.486);
    const hemBotBack = makeMesh(`towel_${tierNum}_hem_bot_b`, backHemGeo, matClothInner);
    hemBotBack.position.set(0, L.layerH * 0.5, -tD * 0.492);
    tierGroup.add(hemTopBack, hemBotBack);
    backHemGeo.dispose();

    // Left/Right side selvedge piping on upper and lower halves
    const sideHemGeo = makeTaperedTube(
      [[0, 0, -tD * 0.44], [0, 0.0015 * S, 0], [0, 0, tD * 0.42]],
      0.0065 * S, 8, 6
    );
    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const topSideHem = makeMesh(`towel_${tierNum}_hem_top_${sTag}`, sideHemGeo, matClothInner);
      topSideHem.position.set(sx * (tW * 0.488), L.layerH * 1.5 + L.foldGapH, -0.002 * S);
      const botSideHem = makeMesh(`towel_${tierNum}_hem_bot_${sTag}`, sideHemGeo, matClothInner);
      botSideHem.position.set(sx * (tW * 0.494), L.layerH * 0.5, 0);
      tierGroup.add(topSideHem, botSideHem);
    }
    sideHemGeo.dispose();

    // Woven hanging loop + stitched care label on -Z back corner
    const loopSide = i % 2 === 0 ? 1 : -1;
    const loopGeo = makeTaperedTube(
      [
        [0, 0.003 * S, 0.012 * S],
        [0, 0.004 * S, -0.018 * S],
        [loopSide * 0.014 * S, 0.001 * S, -0.026 * S],
        [loopSide * 0.020 * S, -0.003 * S, -0.014 * S],
        [loopSide * 0.010 * S, -0.002 * S, 0.012 * S]
      ],
      0.0038 * S, 10, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] }
    );
    const loopMesh = makeMesh(`towel_${tierNum}_hang_loop`, loopGeo, matDobby);
    loopMesh.position.set(loopSide * tW * 0.30, L.layerH * 1.5 + L.foldGapH, -tD * 0.472);
    tierGroup.add(loopMesh);
    loopGeo.dispose();

    const careLabelGeo = makeRoundedBox(0.036 * S, 0.004 * S, 0.022 * S, 0.0015 * S, 1, 2.6);
    const careLabel = makeMesh(`towel_${tierNum}_care_label`, careLabelGeo, matLabel);
    careLabel.position.set(-loopSide * tW * 0.24, L.layerH * 0.5 + 0.004 * S, -tD * 0.488);
    careLabel.rotation.y = loopSide * 0.14;
    tierGroup.add(careLabel);
    careLabelGeo.dispose();

    if (i === stackCount - 1) {
      topTowelUpperMesh = topMesh;
      topTowelGroup = tierGroup;
      topTowelW = tW;
      topTowelD = tD;
    }
  }

  // ---- Tertiary Detail on Top Towel: Satin Dobby Piping, Corner Bar-Tacks & Embroidered Crest ----
  if (topTowelGroup && topTowelUpperMesh) {
    const topYLocal = L.layerH * 2 + L.foldGapH;
    const pipingGeo = makeTaperedTube(
      [[-topTowelW * 0.47, 0, 0], [0, 0.001 * S, 0], [topTowelW * 0.47, 0, 0]],
      0.0036 * S, 10, 6
    );
    const pip1 = makeMesh('towel_top_dobby_piping_f', pipingGeo, matRibbon);
    pip1.position.set(0, topYLocal + 0.0045 * S, topTowelD * 0.24 + 0.016 * S);
    const pip2 = makeMesh('towel_top_dobby_piping_b', pipingGeo, matRibbon);
    pip2.position.set(0, topYLocal + 0.0045 * S, topTowelD * 0.24 - 0.016 * S);
    topTowelGroup.add(pip1, pip2);
    pipingGeo.dispose();

    const tackGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tack = makeMesh(`towel_top_bartack_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tackGeo, matRibbon);
        tack.position.set(sx * (topTowelW * 0.445), topYLocal + 0.003 * S, topTowelD * 0.24 + sz * 0.014 * S);
        topTowelGroup.add(tack);
      }
    }
    tackGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_towel_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9E825E';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0.25 * Math.PI, 1.75 * Math.PI);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C8B08E';
      ctx2d.lineWidth = 4;
      for (let wi = -1; wi <= 1; wi++) {
        const wy = h * 0.5 + wi * 16;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, wy);
        ctx2d.quadraticCurveTo(w * 0.42, wy - 9, w * 0.50, wy);
        ctx2d.quadraticCurveTo(w * 0.58, wy + 9, w * 0.70, wy);
        ctx2d.stroke();
      }
    }, { width: 128, height: 128, roughness: 0.78, metalness: 0.02, transparent: true });

    mountSurfaceDecal('towel_top_crest_decal', topTowelUpperMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
      face: '+y',
      offsetUV: [topTowelW * 0.28, topTowelD * 0.14],
      surfaceOffset: 0.0045 * S,
      parent: topTowelGroup
    });
  }

  // ---- Optional Spa Ribbon Wrap, Monogram Tag & Glossy Ceramic Soap Bar ----
  if (hasSpaRibbon) {
    const ribbonGroup = markNamedPart(makeGroup('spa_ribbon_assembly'));
    animGroup.add(ribbonGroup);

    const rBotY = L.stackBaseY + 0.003 * S;
    const rTopY = L.stackTopY + 0.007 * S;
    const rFrontZ = L.towelD * 0.5 + 0.014 * S;
    const rBackZ = -L.towelD * 0.5 - 0.009 * S;
    const rMidY = (rBotY + rTopY) * 0.5;

    const strapGeo = makeTaperedTube(
      [
        [0, rTopY, rFrontZ * 0.65],
        [0, rTopY - 0.004 * S, rFrontZ],
        [0, rMidY, rFrontZ + 0.003 * S],
        [0, rBotY + 0.004 * S, rFrontZ * 0.96],
        [0, rBotY, 0],
        [0, rBotY + 0.004 * S, rBackZ * 0.96],
        [0, rMidY, rBackZ - 0.002 * S],
        [0, rTopY - 0.004 * S, rBackZ],
        [0, rTopY, rBackZ * 0.65],
        [0, rTopY + 0.002 * S, 0]
      ],
      0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.22, widthHint: [1, 0, 0] }
    );
    const strapMesh = markNamedPart(makeMesh('spa_ribbon_band', strapGeo, matRibbon));
    ribbonGroup.add(strapMesh);
    strapGeo.dispose();

    // Sculpted bow knot + twin loops + brass clasp + trailing tails on top center
    const bowZ = 0.012 * S;
    const knotGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.028 * S, 0.009 * S, 2, 2.2);
    const knotMesh = makeMesh('spa_bow_knot', knotGeo, matRibbon);
    knotMesh.position.set(0, rTopY + 0.009 * S, bowZ);
    ribbonGroup.add(knotMesh);
    knotGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.6));
    const claspMesh = makeMesh('spa_ribbon_clasp', claspGeo, matBrass);
    claspMesh.position.set(0, rTopY + 0.010 * S, bowZ);
    ribbonGroup.add(claspMesh);
    claspGeo.dispose();

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const loopGeo = makeTaperedTube(
        [
          [sx * 0.010 * S, rTopY + 0.010 * S, bowZ],
          [sx * 0.044 * S, rTopY + 0.036 * S, bowZ - 0.014 * S],
          [sx * 0.068 * S, rTopY + 0.024 * S, bowZ + 0.004 * S],
          [sx * 0.042 * S, rTopY + 0.006 * S, bowZ + 0.018 * S],
          [sx * 0.010 * S, rTopY + 0.008 * S, bowZ + 0.004 * S]
        ],
        [0.009 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.009 * S],
        12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }
      );
      const bowLoop = makeMesh(`spa_bow_loop_${sTag}`, loopGeo, matRibbon);
      ribbonGroup.add(bowLoop);
      loopGeo.dispose();

      const tailGeo = makeTaperedTube(
        [
          [sx * 0.012 * S, rTopY + 0.007 * S, bowZ + 0.006 * S],
          [sx * 0.032 * S, rTopY + 0.004 * S, bowZ + 0.048 * S],
          [sx * 0.052 * S, rTopY + 0.002 * S, bowZ + 0.088 * S]
        ],
        [0.011 * S, 0.013 * S, 0.010 * S],
        8, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0] }
      );
      const bowTail = makeMesh(`spa_bow_tail_${sTag}`, tailGeo, matRibbon);
      ribbonGroup.add(bowTail);
      tailGeo.dispose();
    }

    // Beveled wooden spa tag + monogram decal beside bow
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.034 * S, -0.018 * S], [0.024 * S, -0.018 * S], [0.036 * S, 0], [0.024 * S, 0.018 * S], [-0.034 * S, 0.018 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const tagMesh = markNamedPart(makeMesh('spa_wood_tag', tagGeo, matBamboo));
    tagMesh.position.set(0.068 * S, L.stackTopY + 0.003 * S, 0.042 * S);
    tagMesh.rotation.y = -0.34;
    ribbonGroup.add(tagMesh);
    tagGeo.dispose();

    const tagRivetGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.008 * S, 8);
    const tagRivet = makeMesh('spa_tag_grommet', tagRivetGeo, matBrass);
    tagRivet.position.set(0.046 * S, L.stackTopY + 0.0045 * S, 0.034 * S);
    ribbonGroup.add(tagRivet);
    tagRivetGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_spa_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#9E7444';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F4EDE1';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PURE SPA', w * 0.5, h * 0.5, w - 32);
    }, { width: 192, height: 96, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal('spa_tag_decal', tagMesh, matTagDecal, [0.050 * S, 0.024 * S], {
      face: '+y',
      surfaceOffset: 0.0035 * S,
      parent: ribbonGroup
    });

    // Asymmetric glossy ceramic soap bar with craft paper belly band
    const soapX = -topTowelW * 0.27;
    const soapZ = -topTowelD * 0.14;
    const soapH = 0.026 * S;
    const soapGroup = markNamedPart(makeGroup('spa_soap_accent'));
    soapGroup.position.set(soapX, L.stackTopY + soapH * 0.5 - 0.002 * S, soapZ);
    soapGroup.rotation.y = 0.28;
    ribbonGroup.add(soapGroup);

    const soapGeo = makeRoundedBox(0.088 * S, soapH, 0.056 * S, 0.011 * S, 2, 2.2);
    const soapMesh = makeMesh('spa_soap_bar', soapGeo, matSoap);
    soapGroup.add(soapMesh);
    soapGeo.dispose();

    const soapBandGeo = makeRoundedBox(0.028 * S, soapH + 0.005 * S, 0.060 * S, 0.004 * S, 1, 2.5);
    const soapBand = makeMesh('spa_soap_band', soapBandGeo, matLabel);
    soapGroup.add(soapBand);
    soapBandGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bath_towel_stack',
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