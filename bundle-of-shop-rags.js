// Asset: bundle_of_shop_rags | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted folded mechanic shop rags with perimeter leather straps, brass buckles, lot tag, clip light & optional tray/oil can.
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'bundle_of_shop_rags',
  name: 'Bundle of Shop Rags',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['workshop', 'garage', 'rags', 'cloth', 'crafting', 'maintenance', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of folded rag bundle for stacking small tools or parts',
    slot_1: 'Side deck anchor for oil can, wrench, or workshop pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mechanic_red',
      options: ['mechanic_red', 'garage_blue', 'bleached_cotton']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ragCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasShopTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOilCan: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mechanic Red Bundle & Tray',
      values: { colorway: 'mechanic_red', accentColor: '', ragCount: 5, hasShopTray: true, hasOilCan: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cotton Stack',
      values: { colorway: 'bleached_cotton', accentColor: '', ragCount: 3, hasShopTray: false, hasOilCan: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Full Garage Supply Caddy',
      values: { colorway: 'garage_blue', accentColor: '', ragCount: 7, hasShopTray: true, hasOilCan: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Inspection Bundle',
      values: { colorway: 'mechanic_red', accentColor: '#FF9E2C', ragCount: 5, hasShopTray: true, hasOilCan: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Rag Stack & Oiler',
      values: { colorway: 'garage_blue', accentColor: '#00E5FF', ragCount: 6, hasShopTray: false, hasOilCan: true, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'mechanic_tool_box',
    'vintage_oil_can',
    'workshop_workbench',
    'grease_gun_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeSubdividedSheet, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mechanic_red', 'garage_blue', 'bleached_cotton'], 'mechanic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ragCount = clampInt(options.ragCount, 3, 7, 5);
  const hasShopTray = options.hasShopTray !== undefined ? Boolean(options.hasShopTray) : true;
  const hasOilCan = options.hasOilCan !== undefined ? Boolean(options.hasOilCan) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, ragCount, hasShopTray, hasOilCan, nightMode, scale: scaleVal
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
    mechanic_red:    { clothA: '#C84248', clothB: '#B0343B', clothEdge: '#E0686E', strap: '#5C3D24', tray: '#3B434F', brass: '#D4A24C', steel: '#B4C0CC', led: '#FF9E2C' },
    garage_blue:     { clothA: '#3668A8', clothB: '#2A548C', clothEdge: '#5D8CC4', strap: '#4E3826', tray: '#444C57', brass: '#CFA052', steel: '#BCC8D4', led: '#00E5FF' },
    bleached_cotton: { clothA: '#EAE0CE', clothB: '#D9CEB8', clothEdge: '#F5EFE2', strap: '#6E4B2E', tray: '#3E4752', brass: '#D4A24C', steel: '#B8C4D0', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mechanic_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const ragW = 0.42 * S;
  const ragD = 0.30 * S;
  const ragH = 0.046 * S;
  const ragStepY = ragH * 0.88;
  const rStrap = 0.0085 * S;
  const rOilCan = 0.072 * S;
  const oilCanH = 0.145 * S;
  const pairGap = 0.036 * S;
  const totalPairW = hasOilCan ? (ragW + pairGap + rOilCan * 2) : ragW;
  const bundleX = hasOilCan ? (-totalPairW * 0.5 + ragW * 0.5) : 0;
  const oilX = bundleX + ragW * 0.5 + pairGap + rOilCan;

  const footH = 0.018 * S;
  const trayWall = 0.024 * S;
  const trayH = 0.068 * S;
  const trayRecess = 0.044 * S;
  const trayW = totalPairW + 0.088 * S + trayWall * 2;
  const trayD = ragD + 0.084 * S + trayWall * 2;
  const baseY = hasShopTray ? (footH + (trayH - trayRecess) - 0.003 * S) : (rStrap * 0.55);
  const stackH = ragH + (ragCount - 1) * ragStepY;
  const stackTopY = baseY + stackH;

  const L = strictLayout({
    S, ragW, ragD, ragH, ragStepY, rStrap, rOilCan, oilCanH, pairGap,
    totalPairW, bundleX, oilX, footH, trayWall, trayH, trayRecess,
    trayW, trayD, baseY, stackH, stackTopY,
    ragCount, hasShopTray, hasOilCan
  });

  const matClothA = makeMat('mat_rag_cloth_a', 'cloth_accent', {
    color: pal.clothA, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matClothB = makeMat('mat_rag_cloth_b', 'primary_surface', {
    color: pal.clothB, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth', weathering: 'subtle'
  });
  const matClothDrape = makeMat('mat_rag_cloth_drape', 'cloth_accent', {
    color: pal.clothEdge, roughness: 0.87, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matStrap = makeMat('mat_bundle_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matTray = makeMat('mat_shop_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#282D36', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTagPaper = makeMat('mat_lot_tag_paper', 'primary_surface', {
    color: '#EADAC0', roughness: 0.82, metalness: 0.0
  });
  const matLens = makeMat('mat_clip_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_clip_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mechanic_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rag_cloth_a) matByName.mat_rag_cloth_a.color.set(p.clothA);
    if (matByName.mat_rag_cloth_b) matByName.mat_rag_cloth_b.color.set(p.clothB);
    if (matByName.mat_rag_cloth_drape) matByName.mat_rag_cloth_drape.color.set(p.clothEdge);
    if (matByName.mat_bundle_strap) matByName.mat_bundle_strap.color.set(p.strap);
    if (matByName.mat_shop_tray) matByName.mat_shop_tray.color.set(p.tray);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
    if (matByName.mat_clip_led) {
      matByName.mat_clip_led.color.set(lHex);
      setDayEmissive(matByName.mat_clip_led, lHex, 0.22);
      setNightEmissive(matByName.mat_clip_led, lHex, 1.45);
    }
  });

  // 1. Optional Workshop Metal Drip Tray
  if (L.hasShopTray) {
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.trayW, L.trayH, L.trayD, L.trayWall, L.trayRecess, 0.008 * S, { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('shop_tray_body', trayGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.052 * S, L.footH + 0.004 * S, 0.052 * S, 0.008 * S, { segments: 1, smoothness: 2.6 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.044 * S));
        animGroup.add(foot);
      }
      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.62, -0.068 * S],
        [sx * (L.trayW * 0.5 + 0.032 * S), L.footH + L.trayH * 0.68, -0.046 * S],
        [sx * (L.trayW * 0.5 + 0.032 * S), L.footH + L.trayH * 0.68, 0.046 * S],
        [sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.62, 0.068 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 16, 8);
      const handle = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    footGeo.dispose();
  }

  // 2. Primary Stacked & Folded Shop Rags
  const ragMeshes = [];
  for (let i = 0; i < L.ragCount; i++) {
    const jitterW = (rand() - 0.5) * 0.018 * S;
    const jitterD = (rand() - 0.5) * 0.014 * S;
    const wLayer = L.ragW + jitterW;
    const dLayer = L.ragD + jitterD;
    const yawLayer = (rand() - 0.5) * 0.085;
    const offX = (rand() - 0.5) * 0.010 * S;
    const offZ = (rand() - 0.5) * 0.008 * S;
    const yLayer = L.baseY + L.ragH * 0.5 + i * L.ragStepY;
    const matLayer = i % 2 === 0 ? matClothA : matClothB;

    const padGeo = makeRoundedBox(wLayer, L.ragH, dLayer, L.ragH * 0.42, {
      segments: 2, smoothness: 2.35, taper: 0.97
    });
    const padMesh = markNamedPart(makeMesh(`rag_layer_${i + 1}`, padGeo, matLayer));
    padMesh.position.set(L.bundleX + offX, yLayer, offZ);
    padMesh.rotation.y = yawLayer;
    animGroup.add(padMesh);
    ragMeshes.push(padMesh);
    padGeo.dispose();

    // Sculpted folded cloth seam roll alternating front/back edges
    const foldSign = i % 2 === 0 ? 1 : -1;
    const foldZ = foldSign * (dLayer * 0.48);
    const foldPts = [
      [-wLayer * 0.44, 0, foldZ],
      [-wLayer * 0.16, 0.003 * S, foldZ + foldSign * 0.006 * S],
      [wLayer * 0.16, -0.002 * S, foldZ + foldSign * 0.005 * S],
      [wLayer * 0.44, 0, foldZ]
    ];
    const foldGeo = makeTaperedTube(foldPts, [L.ragH * 0.28, L.ragH * 0.34, L.ragH * 0.34, L.ragH * 0.28], 14, 7);
    const foldMesh = makeMesh(`rag_fold_seam_${i + 1}`, foldGeo, i % 2 === 0 ? matClothB : matClothA);
    foldMesh.position.copy(padMesh.position);
    foldMesh.rotation.y = yawLayer;
    animGroup.add(foldMesh);
    foldGeo.dispose();
  }

  // Hero Asymmetric Draped Top Rag Corner
  const drapeW = L.ragW * 0.54;
  const drapeH = L.ragD * 0.62;
  const drapeGeo = makeSubdividedSheet(drapeW, drapeH, 0.011 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
    curveZ: 0.022 * S, wrapCurvX: 0.65, pleatAmp: 0.006 * S, pleatCount: 3, centered: true
  });
  const drapeMesh = markNamedPart(makeMesh('rag_top_drape', drapeGeo, matClothDrape));
  drapeMesh.rotation.set(-Math.PI * 0.46, 0.28, -0.10);
  drapeMesh.position.set(L.bundleX - L.ragW * 0.16, L.stackTopY + 0.006 * S, L.ragD * 0.14);
  animGroup.add(drapeMesh);
  drapeGeo.dispose();

  // 3. Perimeter Leather Binding Straps, Brass Buckles & Rivets
  const strapXs = [L.bundleX - L.ragW * 0.25, L.bundleX + L.ragW * 0.25];
  const yBotLoop = L.baseY + 0.004 * S;
  const yTopLoop = L.stackTopY + 0.005 * S;
  const zHalfLoop = L.ragD * 0.5 + 0.007 * S;

  const bucklePts = [
    [-0.024 * S, -0.020 * S], [0.024 * S, -0.020 * S],
    [0.024 * S, 0.020 * S], [-0.024 * S, 0.020 * S]
  ];
  const buckleHole = [
    [-0.014 * S, -0.010 * S], [0.014 * S, -0.010 * S],
    [0.014 * S, 0.010 * S], [-0.014 * S, 0.010 * S]
  ];
  const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucklePts, 0.011 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1, holes: [buckleHole]
  }));
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const rRivet = 0.0065 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [idx, sx] of strapXs.entries()) {
    const sideTag = idx === 0 ? 'l' : 'r';
    const loopPts = [
      [sx, yBotLoop, -zHalfLoop * 0.82],
      [sx, yBotLoop, zHalfLoop * 0.82],
      [sx, yBotLoop + 0.018 * S, zHalfLoop],
      [sx, yTopLoop - 0.018 * S, zHalfLoop],
      [sx, yTopLoop, zHalfLoop * 0.82],
      [sx, yTopLoop, -zHalfLoop * 0.82],
      [sx, yTopLoop - 0.018 * S, -zHalfLoop],
      [sx, yBotLoop + 0.018 * S, -zHalfLoop]
    ];
    const strapGeo = makeTaperedTube(loopPts, L.rStrap, 32, 8, {
      closed: true, profile: 'strap', aspect: 2.5, widthHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`bundle_strap_${sideTag}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckle = markNamedPart(makeMesh(`strap_buckle_${sideTag}`, buckleGeo, matBrass));
    buckle.position.set(sx, yTopLoop + 0.006 * S, 0.024 * S);
    animGroup.add(buckle);

    const keeper = makeMesh(`strap_keeper_${sideTag}`, keeperGeo, matStrap);
    keeper.position.set(sx, yTopLoop + 0.006 * S, -0.028 * S);
    animGroup.add(keeper);

    for (const [rIdx, rz] of [[-0.064 * S], [0.068 * S]].entries()) {
      const rivet = makeMesh(`strap_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(sx, yTopLoop + 0.009 * S, rz[0]);
      animGroup.add(rivet);
    }
  }
  buckleGeo.dispose();
  keeperGeo.dispose();
  rivetGeo.dispose();

  // 4. Stenciled Workshop Lot Tag (Front Strap)
  const tagCardW = 0.115 * S;
  const tagCardH = 0.064 * S;
  const tagCardD = 0.010 * S;
  const tagPosX = strapXs[0] + 0.016 * S;
  const tagPosY = L.baseY + L.stackH * 0.52;
  const tagPosZ = zHalfLoop + 0.012 * S;

  const tagCardGeo = makeRoundedBox(tagCardW, tagCardH, tagCardD, 0.003 * S, { segments: 1, smoothness: 2.8 });
  const tagCard = markNamedPart(makeMesh('lot_tag_card', tagCardGeo, matTagPaper));
  tagCard.position.set(tagPosX, tagPosY, tagPosZ);
  tagCard.rotation.set(-0.08, 0.06, -0.05);
  animGroup.add(tagCard);
  tagCardGeo.dispose();

  makeStrutBetween(
    'lot_tag_twine',
    [strapXs[0], tagPosY + tagCardH * 0.56, zHalfLoop - 0.002 * S],
    [tagPosX - tagCardW * 0.24, tagPosY + tagCardH * 0.34, tagPosZ],
    0.0032 * S,
    matStrap,
    { embed: 0.006 * S, parent: animGroup }
  );

  const matTagDecal = makeCanvasDecal('mat_lot_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3CA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B434F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B0343B';
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHOP RAGS', w * 0.5, 37, w - 48);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('GRADE A · COTTON', w * 0.5, h * 0.62, w - 44);
    ctx2d.fillStyle = '#5C3D24';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LOT #042-W', w * 0.5, h * 0.83, w - 44);
  }, { width: 256, height: 144, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('lot_tag_decal', tagCard, matTagDecal, [tagCardW * 0.88, tagCardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // 5. Clip-On Magnetic Inspection Light (Night-Ready Localized Emissive Accent)
  const clipX = L.hasShopTray ? (L.trayW * 0.5 - L.trayWall * 0.5) : (strapXs[1]);
  const clipY = L.hasShopTray ? (L.footH + L.trayH + 0.012 * S) : (yTopLoop + 0.018 * S);
  const clipZ = L.hasShopTray ? (L.trayD * 0.24) : (-0.082 * S);

  const clipBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.048 * S, 0.007 * S, { segments: 1, smoothness: 2.5 }));
  const clipBody = markNamedPart(makeMesh('work_clip_body', clipBodyGeo, matSteel));
  clipBody.position.set(clipX, clipY, clipZ);
  animGroup.add(clipBody);
  clipBodyGeo.dispose();

  const rLed = 0.011 * S;
  const ledGeo = new THREE.CylinderGeometry(rLed, rLed * 1.06, 0.010 * S, 12);
  const ledMesh = markNamedPart(makeMesh('work_clip_led', ledGeo, matLed, false));
  ledMesh.rotation.x = Math.PI * 0.5;
  ledMesh.position.set(clipX, clipY, clipZ + 0.023 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(rLed * 1.12, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const lensMesh = makeMesh('work_clip_lens', lensGeo, matLens, false);
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(clipX, clipY, clipZ + 0.025 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 6. Optional Companion Thumb-Pump Oil Can (Sum-of-Radii Spaced)
  if (L.hasOilCan) {
    const oilY0 = L.hasShopTray ? L.baseY : 0;
    const canPts = [
      [0, 0],
      [L.rOilCan * 0.96, 0],
      [L.rOilCan, 0.010 * S],
      [L.rOilCan * 0.98, L.oilCanH * 0.42],
      [L.rOilCan * 0.72, L.oilCanH * 0.78],
      [L.rOilCan * 0.34, L.oilCanH * 0.92],
      [L.rOilCan * 0.34, L.oilCanH],
      [0, L.oilCanH]
    ];
    const canGeo = makeLatheProfile(canPts, 18);
    const canBody = markNamedPart(makeMesh('oil_can_body', canGeo, matBrass));
    canBody.position.set(L.oilX, oilY0, 0.012 * S);
    animGroup.add(canBody);
    canGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rOilCan * 0.42, 0], [L.rOilCan * 0.42, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const collarMesh = makeMesh('oil_can_collar', collarGeo, matSteel);
    collarMesh.position.set(L.oilX, oilY0 + L.oilCanH - 0.008 * S, 0.012 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const spoutPts = [
      [L.oilX, oilY0 + L.oilCanH + 0.006 * S, 0.012 * S],
      [L.oilX + 0.008 * S, oilY0 + L.oilCanH + 0.068 * S, 0.026 * S],
      [L.oilX + 0.016 * S, oilY0 + L.oilCanH + 0.118 * S, 0.048 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.012 * S, 0.0075 * S, 0.0042 * S], 14, 8);
    const spoutMesh = markNamedPart(makeMesh('oil_can_spout', spoutGeo, matSteel));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const handlePts = [
      [L.oilX + L.rOilCan * 0.68, oilY0 + L.oilCanH * 0.72, 0.012 * S],
      [L.oilX + L.rOilCan + 0.042 * S, oilY0 + L.oilCanH * 0.66, 0.012 * S],
      [L.oilX + L.rOilCan + 0.044 * S, oilY0 + L.oilCanH * 0.24, 0.012 * S],
      [L.oilX + L.rOilCan * 0.88, oilY0 + L.oilCanH * 0.18, 0.012 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0072 * S, 16, 7);
    const handleMesh = markNamedPart(makeMesh('oil_can_handle', handleGeo, matBrass));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.010 * S, 0.016 * S, 0.003 * S, { segments: 1, smoothness: 2.5 }));
    const leverMesh = makeMesh('oil_can_thumb_lever', leverGeo, matSteel);
    leverMesh.position.set(L.oilX + L.rOilCan * 0.56, oilY0 + L.oilCanH * 0.86, 0.012 * S);
    leverMesh.rotation.z = 0.28;
    animGroup.add(leverMesh);
    leverGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [L.bundleX, L.stackTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.oilX, L.hasShopTray ? L.baseY : 0, 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_shop_rags_bundle',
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