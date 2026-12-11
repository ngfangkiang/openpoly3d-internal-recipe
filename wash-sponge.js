// Asset: wash_sponge | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-layer contoured cellulose & scouring wash sponge with ceramic drain tray and soap suds.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wash_sponge',
  name: 'Dual-Layer Wash Sponge',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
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
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['sponge', 'wash', 'cleaning', 'kitchen', 'bathroom', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above sponge showcase for product price tag, badge, or status callout',
    pickup_center: 'Geometric center of the wash sponge body for handheld grab alignment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_lemon',
      options: ['classic_lemon', 'ocean_breeze', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasDrainTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSudsBubbles: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lemon & Suds',
      values: { colorway: 'classic_lemon', accentColor: '', spongeLength: 0.92, hasDrainTray: true, hasSudsBubbles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Standalone Travel Sponge',
      values: { colorway: 'ocean_breeze', accentColor: '', spongeLength: 0.72, hasDrainTray: false, hasSudsBubbles: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Charcoal Pro Kit',
      values: { colorway: 'charcoal_pro', accentColor: '', spongeLength: 1.16, hasDrainTray: true, hasSudsBubbles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Spa Glow Showcase',
      values: { colorway: 'ocean_breeze', accentColor: '#00E5FF', spongeLength: 0.96, hasDrainTray: true, hasSudsBubbles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dry Countertop Set',
      values: { colorway: 'classic_lemon', accentColor: '#FF9E2C', spongeLength: 1.04, hasDrainTray: true, hasSudsBubbles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'liquid_dish_soap_bottle',
    'ceramic_soap_dispenser',
    'bamboo_scrub_brush',
    'microfiber_wash_mitt'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_lemon', 'ocean_breeze', 'charcoal_pro'], 'classic_lemon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeLength = clamp(options.spongeLength, 0.72, 1.16, 0.92);
  const hasDrainTray = options.hasDrainTray !== undefined ? Boolean(options.hasDrainTray) : true;
  const hasSudsBubbles = options.hasSudsBubbles !== undefined ? Boolean(options.hasSudsBubbles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeLength, hasDrainTray, hasSudsBubbles, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_lemon: {
      cellulose: '#F4C83D',
      pore: '#C9961A',
      scour: '#2E7D47',
      seam: '#DCE4D6',
      wrapper: '#FFF6E5',
      tray: '#EEF3F7',
      metal: '#B8C4D0',
      rubber: '#3A414A',
      shimmer: '#7CE8FF'
    },
    ocean_breeze: {
      cellulose: '#5CC5D9',
      pore: '#2E8FA3',
      scour: '#234C82',
      seam: '#D8EEF2',
      wrapper: '#F4FAFC',
      tray: '#E5EFF5',
      metal: '#B2C2D4',
      rubber: '#2E3B4A',
      shimmer: '#00E5FF'
    },
    charcoal_pro: {
      cellulose: '#6A727E',
      pore: '#444B55',
      scour: '#2A2F38',
      seam: '#9AA3AE',
      wrapper: '#ECE7DF',
      tray: '#363C46',
      metal: '#D4A24C',
      rubber: '#22262E',
      shimmer: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_lemon;
  const glowHex = resolveHex(accentColor, pal.shimmer);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const spongeL = spongeLength * S;
  const spongeW = 0.52 * S;
  const spongeH = 0.34 * S;
  const cellH = spongeH * 0.72;
  const scourH = spongeH * 0.28;
  const seamH = 0.016 * S;
  const trayFootH = 0.026 * S;
  const trayH = 0.115 * S;
  const trayRecess = 0.064 * S;
  const trayW = spongeL + 0.22 * S;
  const trayD = spongeW + 0.18 * S;
  const slatH = 0.032 * S;
  const cavityFloorY = trayFootH + trayH - trayRecess;
  const spongeBaseY = hasDrainTray ? (cavityFloorY + slatH - 0.006 * S) : 0;
  const spongeTopY = spongeBaseY + cellH + scourH - 0.004 * S;
  const wrapW = 0.21 * S;
  const waistHalfZ = spongeW * 0.5 * 0.78;
  const wrapD = waistHalfZ * 2 + 0.038 * S;
  const wrapH = (spongeTopY - spongeBaseY) + 0.022 * S;

  const L = strictLayout({
    S, spongeL, spongeW, spongeH, cellH, scourH, seamH,
    trayFootH, trayH, trayRecess, trayW, trayD, slatH,
    cavityFloorY, spongeBaseY, spongeTopY, wrapW, waistHalfZ, wrapD, wrapH
  });

  const matCellulose = makeMat('mat_sponge_cellulose', 'primary_surface', {
    color: pal.cellulose, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.85,
    aoMode: 'warm'
  });
  const matPore = makeMat('mat_sponge_pore', 'secondary_trim', {
    color: pal.pore, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.7
  });
  const matScour = makeMat('mat_sponge_scour', 'cloth_accent', {
    color: pal.scour, roughness: 0.92, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.95
  });
  const matSeam = makeMat('mat_sponge_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.72, metalness: 0.0
  });
  const matWrapper = makeMat('mat_sponge_wrapper', 'primary_surface', {
    color: pal.wrapper, roughness: 0.54, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matTray = makeMat('mat_tray_ceramic', 'primary_surface', {
    color: pal.tray, roughness: 0.26, metalness: 0.06,
    hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.14
  });
  const matMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.6
  });
  const matFoam = makeMat('mat_suds_foam', 'primary_surface', {
    color: '#F8FCFF', roughness: 0.22, metalness: 0.02,
    hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.18
  });
  const matBubbleGlass = makeMat('mat_suds_bubble', 'glass_clear', {
    color: '#D8F5FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
  });
  const matShimmer = makeMat('mat_suds_shimmer', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_lemon;
    const gHex = rHex(applied.accentColor, p.shimmer);
    if (matByName.mat_sponge_cellulose) matByName.mat_sponge_cellulose.color.set(p.cellulose);
    if (matByName.mat_sponge_pore) matByName.mat_sponge_pore.color.set(p.pore);
    if (matByName.mat_sponge_scour) matByName.mat_sponge_scour.color.set(p.scour);
    if (matByName.mat_sponge_seam) matByName.mat_sponge_seam.color.set(p.seam);
    if (matByName.mat_sponge_wrapper) matByName.mat_sponge_wrapper.color.set(p.wrapper);
    if (matByName.mat_tray_ceramic) matByName.mat_tray_ceramic.color.set(p.tray);
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_suds_shimmer) {
      matByName.mat_suds_shimmer.color.set(gHex);
      setDayEmissive(matByName.mat_suds_shimmer, gHex, 0.28);
      setNightEmissive(matByName.mat_suds_shimmer, gHex, 1.40);
    }
    if (matByName.mat_tray_plaque_decal) {
      setDayEmissive(matByName.mat_tray_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_tray_plaque_decal, gHex, 1.25);
    }
  });

  if (hasDrainTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.056 * S, L.trayRecess, 0.015 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('tray_ceramic_base', trayGeo, matTray));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.trayFootH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.10 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.09 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const slatCount = 5;
    const slatSpanX = L.trayW - 0.26 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.slatH, L.trayD - 0.15 * S, 0.008 * S, 2, 2.5));
    for (let i = 0; i < slatCount; i++) {
      const frac = slatCount > 1 ? (i / (slatCount - 1) - 0.5) : 0;
      const slat = makeMesh(`tray_drain_slat_${i + 1}`, slatGeo, matMetal);
      slat.position.set(frac * slatSpanX, L.cavityFloorY + L.slatH * 0.5, 0);
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const railGeo = makeRoundedBox(0.034 * S, 0.036 * S, L.trayD * 0.48, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`tray_trim_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
      rail.position.set(sx * (L.trayW * 0.5 + 0.008 * S), L.trayFootH + L.trayH * 0.62, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const spoutGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.052 * S, 0.008 * S, 2, 2.4);
    const spout = makeMesh('tray_drip_spout', spoutGeo, matTray);
    spout.position.set(0, L.trayFootH + L.trayH * 0.72, -L.trayD * 0.5 - 0.016 * S);
    animGroup.add(spout);
    spoutGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'tray_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.072 * S, 0.032 * S, 0.010 * S, 2, 2.6)),
      matMetal
    ));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#18202C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HYDRO-SCRUB', w * 0.5, h * 0.52, w - 64);
    }, {
      width: 512, height: 144, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('tray_plaque_face', plaqueBezel, matPlaqueDecal, [0.255 * S, 0.052 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const hx = L.spongeL * 0.5;
  const hz = L.spongeW * 0.5;
  const wz = L.waistHalfZ;
  const makeContour = (scaleXZ) => [
    [-hx * 0.78 * scaleXZ, -hz * scaleXZ],
    [-hx * 0.28 * scaleXZ, -wz * scaleXZ],
    [ hx * 0.28 * scaleXZ, -wz * scaleXZ],
    [ hx * 0.78 * scaleXZ, -hz * scaleXZ],
    [ hx * scaleXZ,        -hz * 0.52 * scaleXZ],
    [ hx * scaleXZ,         hz * 0.52 * scaleXZ],
    [ hx * 0.78 * scaleXZ,  hz * scaleXZ],
    [ hx * 0.28 * scaleXZ,  wz * scaleXZ],
    [-hx * 0.28 * scaleXZ,  wz * scaleXZ],
    [-hx * 0.78 * scaleXZ,  hz * scaleXZ],
    [-hx * scaleXZ,         hz * 0.52 * scaleXZ],
    [-hx * scaleXZ,        -hz * 0.52 * scaleXZ]
  ];

  const cellGeo = makeBeveledExtrude(makeContour(1.0), L.cellH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.055 * S, cornerSegments: 4, bevelSegments: 3
  });
  const cellMesh = markNamedPart(makeMesh('sponge_cellulose_body', cellGeo, matCellulose));
  cellMesh.position.set(0, L.spongeBaseY + L.cellH * 0.5, 0);
  animGroup.add(cellMesh);
  cellGeo.dispose();

  const seamGeo = makeBeveledExtrude(makeContour(0.985), L.seamH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.052 * S, cornerSegments: 3, bevelSegments: 1
  });
  const seamMesh = makeMesh('sponge_bond_seam', seamGeo, matSeam);
  seamMesh.position.set(0, L.spongeBaseY + L.cellH, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const scourGeo = makeBeveledExtrude(makeContour(1.016), L.scourH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.055 * S, cornerSegments: 4, bevelSegments: 3
  });
  const scourMesh = markNamedPart(makeMesh('sponge_scour_pad', scourGeo, matScour));
  scourMesh.position.set(0, L.spongeBaseY + L.cellH + L.scourH * 0.5 - 0.004 * S, 0);
  animGroup.add(scourMesh);
  scourGeo.dispose();

  const scourRibGeo = makeRoundedBox(0.032 * S, 0.018 * S, L.spongeW * 0.74, 0.007 * S, 2, 2.3);
  for (const [idx, rxFrac] of [-0.41, -0.31, -0.21, 0.21, 0.31, 0.41].entries()) {
    const rib = makeMesh(`sponge_scour_rib_${idx + 1}`, scourRibGeo, matScour);
    const zScale = Math.abs(rxFrac) > 0.36 ? 0.72 : 1.0;
    rib.scale.set(1, 1, zScale);
    rib.position.set(rxFrac * L.spongeL, L.spongeTopY + 0.005 * S, 0);
    animGroup.add(rib);
  }
  scourRibGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4);
  for (const sz of [-1, 1]) {
    for (const [gIdx, gyFrac] of [0.34, 0.62].entries()) {
      const grip = makeMesh(`sponge_grip_rib_${sz > 0 ? 'f' : 'b'}_${gIdx + 1}`, gripRibGeo, matPore);
      grip.position.set(0, L.spongeBaseY + L.cellH * gyFrac, sz * (L.waistHalfZ + 0.004 * S));
      animGroup.add(grip);
    }
  }
  gripRibGeo.dispose();

  const poreSpecs = [
    [-0.36, 0.32,  1, 0.028],
    [-0.24, 0.58,  1, 0.022],
    [ 0.25, 0.40,  1, 0.030],
    [ 0.37, 0.62,  1, 0.020],
    [-0.35, 0.55, -1, 0.026],
    [-0.22, 0.28, -1, 0.022],
    [ 0.24, 0.60, -1, 0.028],
    [ 0.36, 0.34, -1, 0.024]
  ];
  for (const [pIdx, [pxFrac, pyFrac, sz, rPoreBase]] of poreSpecs.entries()) {
    const rPore = rPoreBase * S;
    const poreGeo = makeSmoothBlob(rPore, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.42, seed: 11 + pIdx
    });
    const pore = makeMesh(`sponge_pore_${pIdx + 1}`, poreGeo, matPore, false);
    const localHalfZ = Math.abs(pxFrac) > 0.29 ? (hz * 0.94) : (wz * 1.08);
    pore.position.set(pxFrac * L.spongeL, L.spongeBaseY + L.cellH * pyFrac, sz * (localHalfZ - 0.003 * S));
    pore.rotation.z = (rand() - 0.5) * 0.35;
    animGroup.add(pore);
    poreGeo.dispose();
  }

  for (const [eIdx, [sx, pyFrac, pzFrac, rEndBase]] of [
    [-1, 0.36,  0.16, 0.026],
    [-1, 0.62, -0.14, 0.022],
    [ 1, 0.42, -0.16, 0.028],
    [ 1, 0.64,  0.14, 0.022]
  ].entries()) {
    const rEnd = rEndBase * S;
    const endPoreGeo = makeSmoothBlob(rEnd, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.5, scaleX: 0.42, scaleY: 0.88, scaleZ: 1.12, seed: 31 + eIdx
    });
    const endPore = makeMesh(`sponge_end_pore_${eIdx + 1}`, endPoreGeo, matPore, false);
    endPore.position.set(sx * (hx - 0.003 * S), L.spongeBaseY + L.cellH * pyFrac, pzFrac * L.spongeW);
    animGroup.add(endPore);
    endPoreGeo.dispose();
  }

  const wrapperGeo = makeRoundedBox(L.wrapW, L.wrapH, L.wrapD, 0.016 * S, 2, 2.5);
  const wrapperMesh = markNamedPart(makeMesh('sponge_wrapper_band', wrapperGeo, matWrapper));
  wrapperMesh.position.set(0, L.spongeBaseY + (L.spongeTopY - L.spongeBaseY) * 0.5, 0);
  animGroup.add(wrapperMesh);
  wrapperGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_sponge_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.scour;
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLEAN+', w * 0.5, h * 0.18, w - 32);
    ctx2d.fillStyle = '#24303C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('DUAL SCRUB', w * 0.5, h * 0.56, w - 32);
    ctx2d.fillStyle = pal.cellulose;
    ctx2d.fillRect(w * 0.18, h * 0.76, w * 0.64, h * 0.12);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('sponge_brand_badge', wrapperMesh, matBrandDecal, [L.wrapW * 0.82, L.wrapH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_sponge_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7785';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2B3542';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RINSE & DRY', w * 0.5, h * 0.32, w - 40);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(36 + b * 13, h * 0.52, b % 3 === 0 ? 7 : 4, h * 0.28);
    }
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02 });

  mountSurfaceDecal('sponge_rear_care_label', wrapperMesh, matRearDecal, [L.wrapW * 0.78, L.wrapH * 0.72], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSudsBubbles) {
    const foamSpecs = [
      [-0.28,  0.04, 0.082],
      [-0.19, -0.08, 0.064],
      [-0.35, -0.05, 0.056],
      [ 0.26,  0.06, 0.072],
      [ 0.34, -0.06, 0.052]
    ];
    for (const [fIdx, [fxFrac, fzOff, rFoamBase]] of foamSpecs.entries()) {
      const rFoam = rFoamBase * S;
      const foamGeo = makeSmoothBlob(rFoam, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.18, scaleY: 0.68, scaleZ: 1.08, seed: 51 + fIdx
      });
      const foam = makeMesh(`suds_foam_cluster_${fIdx + 1}`, foamGeo, matFoam);
      foam.position.set(fxFrac * L.spongeL, L.spongeTopY + rFoam * 0.34, fzOff * S);
      animGroup.add(foam);
      foamGeo.dispose();
    }

    const rDrop = 0.024 * S;
    const dropGeo = makeSmoothBlob(rDrop, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.10, seed: 73
    });
    for (const [dIdx, [dx, dy, dz]] of [
      [-0.38 * L.spongeL, L.spongeTopY + 0.006 * S,  0.14 * S],
      [ 0.36 * L.spongeL, L.spongeTopY + 0.006 * S,  0.12 * S],
      [ 0.18 * L.spongeL, L.spongeTopY + 0.006 * S, -0.15 * S]
    ].entries()) {
      const drop = makeMesh(`suds_droplet_${dIdx + 1}`, dropGeo, matBubbleGlass, false);
      drop.position.set(dx, dy, dz);
      animGroup.add(drop);
    }
    dropGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.spongeTopY + 0.20 * S, 0], {
      role: 'energy_core',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));

    const bubbleSpecs = [
      [-0.18,  0.04,  0.08, 0.064],
      [ 0.16,  0.09, -0.05, 0.052],
      [-0.04,  0.14, -0.09, 0.042],
      [ 0.08, -0.02,  0.11, 0.036]
    ];
    for (const [bIdx, [bx, by, bz, rBubBase]] of bubbleSpecs.entries()) {
      const rBub = rBubBase * S;
      const bubGeo = new THREE.SphereGeometry(rBub, 14, 12);
      const bubMesh = makeMesh(`suds_bubble_orb_${bIdx + 1}`, bubGeo, matBubbleGlass, false);
      bubMesh.position.set(bx * S, by * S, bz * S);
      bubMesh.userData.allowFloat = true;
      corePivot.add(bubMesh);
      bubGeo.dispose();
    }

    const shimmerGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const shimmerMesh = makeMesh('suds_shimmer_pearl', shimmerGeo, matShimmer, false);
    shimmerMesh.position.set(-0.18 * S, 0.04 * S, 0.08 * S);
    shimmerMesh.userData.allowFloat = true;
    corePivot.add(shimmerMesh);
    shimmerGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.spongeTopY + (hasSudsBubbles ? 0.38 : 0.16) * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('pickup_center', animGroup, [0, L.spongeBaseY + (L.spongeTopY - L.spongeBaseY) * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_wash_sponge_main',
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