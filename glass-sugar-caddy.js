// Asset: glass_sugar_caddy | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Molded fluted glass cafe sugar caddy with walnut plinth, brass/chrome frame, arched carry handle, and assorted sugar packets.

export const meta = {
  id: 'glass_sugar_caddy',
  name: 'Glass Sugar Caddy',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tabletop_prop', 'culinary_condiment', 'customizable_colorway'],
  sceneTags: ['cafe', 'sugar', 'caddy', 'glass', 'condiment', 'food', 'tabletop', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the glass sugar caddy on cafe tables and trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cafe_classic',
      options: ['cafe_classic', 'bistro_chrome', 'amber_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caddyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
      step: 0.02
    },
    packetCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 4,
      max: 10,
      step: 1
    },
    hasDividerAndHandle: {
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
      label: 'Classic Brass Cafe Caddy',
      values: { colorway: 'cafe_classic', accentColor: '', caddyWidth: 0.36, packetCount: 7, hasDividerAndHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Open Caddy',
      values: { colorway: 'bistro_chrome', accentColor: '', caddyWidth: 0.30, packetCount: 4, hasDividerAndHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Amber Bistro Caddy',
      values: { colorway: 'amber_vintage', accentColor: '', caddyWidth: 0.46, packetCount: 10, hasDividerAndHandle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow Caddy',
      values: { colorway: 'cafe_classic', accentColor: '#FF9E2C', caddyWidth: 0.38, packetCount: 8, hasDividerAndHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Glass Tray',
      values: { colorway: 'bistro_chrome', accentColor: '#00E5FF', caddyWidth: 0.42, packetCount: 6, hasDividerAndHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_espresso_cup',
    'glass_cream_pitcher',
    'brass_napkin_dispenser',
    'wooden_coffee_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cafe_classic', 'bistro_chrome', 'amber_vintage'], 'cafe_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caddyWidth = clamp(options.caddyWidth, 0.30, 0.46, 0.36);
  const packetCount = clampInt(options.packetCount, 4, 10, 7);
  const hasDividerAndHandle = options.hasDividerAndHandle !== undefined ? Boolean(options.hasDividerAndHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, caddyWidth, packetCount, hasDividerAndHandle, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cafe_classic: {
      glass: '#DCF4FF',
      wood: '#7E4E28',
      metal: '#D4A24C',
      rubber: '#2E3238',
      pktWhite: '#FFF8EE',
      pktRaw: '#D69F63',
      pktSweet: '#FF6F8F',
      pktAlt: '#56B4E9',
      gem: '#FF9E2C'
    },
    bistro_chrome: {
      glass: '#CBEFF7',
      wood: '#4E3524',
      metal: '#C2CDD8',
      rubber: '#262B32',
      pktWhite: '#FAFBFD',
      pktRaw: '#C9965E',
      pktSweet: '#FF5C7C',
      pktAlt: '#43C59E',
      gem: '#00E5FF'
    },
    amber_vintage: {
      glass: '#F5D399',
      wood: '#5E341D',
      metal: '#B9833C',
      rubber: '#332822',
      pktWhite: '#FFF4DE',
      pktRaw: '#C48446',
      pktSweet: '#E86A7A',
      pktAlt: '#6FA88A',
      gem: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cafe_classic;
  const accentHex = resolveHex(accentColor, pal.pktSweet);
  const gemHex = resolveHex(accentColor, pal.gem);

  const caddyW = caddyWidth * S;
  const caddyD = 0.24 * S;
  const footH = 0.014 * S;
  const plinthH = 0.028 * S;
  const collarH = 0.014 * S;
  const glassBaseH = 0.018 * S;
  const wallH = 0.128 * S;
  const wallThick = 0.013 * S;
  const rimH = 0.014 * S;
  const rCorner = 0.012 * S;
  const rFinial = 0.015 * S;
  const rHandle = 0.0085 * S;
  const rGrip = 0.016 * S;
  const plinthTopY = footH + plinthH;
  const glassBaseBotY = plinthTopY + 0.004 * S;
  const glassFloorTopY = glassBaseBotY + glassBaseH;
  const wallTopY = glassFloorTopY + wallH;
  const rimCenterY = wallTopY + rimH * 0.42;
  const innerW = caddyW - 2 * wallThick - 0.020 * S;
  const innerD = caddyD - 2 * wallThick - 0.020 * S;
  const handleArchH = 0.135 * S;
  const pktH = 0.148 * S;
  const pktThick = 0.017 * S;

  const L = strictLayout({
    S,
    caddyW,
    caddyD,
    footH,
    plinthH,
    collarH,
    glassBaseH,
    wallH,
    wallThick,
    rimH,
    rCorner,
    rFinial,
    rHandle,
    rGrip,
    plinthTopY,
    glassBaseBotY,
    glassFloorTopY,
    wallTopY,
    rimCenterY,
    innerW,
    innerD,
    handleArchH,
    pktH,
    pktThick,
    packetCount,
    hasDividerAndHandle,
    weathering: roleProfile.weatheringPreset
  });

  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_caddy_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_caddy_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matPktWhite = makeMat('mat_pkt_white', 'primary_surface', {
    color: pal.pktWhite,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matPktRaw = makeMat('mat_pkt_raw', 'cloth_accent', {
    color: pal.pktRaw,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matPktSweet = makeMat('mat_pkt_sweet', 'cloth_accent', {
    color: accentHex,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matPktAlt = makeMat('mat_pkt_alt', 'cloth_accent', {
    color: pal.pktAlt,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_caddy_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cafe_classic;
    const swHex = rHex(applied.accentColor, p.pktSweet);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_caddy_metal) matByName.mat_caddy_metal.color.set(p.metal);
    if (matByName.mat_caddy_glass) matByName.mat_caddy_glass.color.set(p.glass);
    if (matByName.mat_pkt_white) matByName.mat_pkt_white.color.set(p.pktWhite);
    if (matByName.mat_pkt_raw) matByName.mat_pkt_raw.color.set(p.pktRaw);
    if (matByName.mat_pkt_sweet) matByName.mat_pkt_sweet.color.set(swHex);
    if (matByName.mat_pkt_alt) matByName.mat_pkt_alt.color.set(p.pktAlt);
    if (matByName.mat_caddy_gem) {
      matByName.mat_caddy_gem.color.set(gHex);
      setDayEmissive(matByName.mat_caddy_gem, gHex, 0.12);
      setNightEmissive(matByName.mat_caddy_gem, gHex, 1.35);
    }
  });

  const footGeo = makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.caddyW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.caddyD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.caddyW + 0.022 * S, L.plinthH, L.caddyD + 0.022 * S, 0.010 * S, 2, 2.35, 0.96);
  const plinthMesh = markNamedPart(makeMesh('caddy_wood_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.008 * S, L.collarH, L.caddyD + 0.008 * S, 0.006 * S, 1, 2.6));
  const collarMesh = markNamedPart(makeMesh('caddy_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.35, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const glassBaseGeo = makeRoundedBox(L.caddyW - 0.016 * S, L.glassBaseH, L.caddyD - 0.016 * S, 0.006 * S, 2, 2.4);
  const glassBaseMesh = markNamedPart(makeMesh('caddy_glass_base', glassBaseGeo, matGlass, false));
  glassBaseMesh.position.set(0, L.glassBaseBotY + L.glassBaseH * 0.5, 0);
  animGroup.add(glassBaseMesh);
  glassBaseGeo.dispose();

  const postH = L.wallH + L.rimH + 0.012 * S;
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCorner * 1.18, 0],
    [L.rCorner * 1.18, 0.014 * S],
    [L.rCorner * 0.88, 0.020 * S],
    [L.rCorner * 0.88, postH - 0.014 * S],
    [L.rCorner * 1.15, postH - 0.008 * S],
    [L.rCorner * 1.15, postH],
    [0, postH]
  ], 12));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFinial * 0.65, 0],
    [L.rFinial, L.rFinial * 0.72],
    [L.rFinial * 0.72, L.rFinial * 1.35],
    [0, L.rFinial * 1.55]
  ], 12));

  const cornerX = L.caddyW * 0.5 - L.rCorner * 0.55;
  const cornerZ = L.caddyD * 0.5 - L.rCorner * 0.55;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`caddy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matMetal);
      post.position.set(sx * cornerX, L.plinthTopY, sz * cornerZ);
      animGroup.add(post);

      const finial = makeMesh(`caddy_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matMetal);
      finial.position.set(sx * cornerX, L.plinthTopY + postH - 0.002 * S, sz * cornerZ);
      animGroup.add(finial);
    }
  }
  postGeo.dispose();
  finialGeo.dispose();

  const fbSpanW = Math.max(0.08 * S, L.caddyW - 2 * L.rCorner * 2.1);
  const lrSpanD = Math.max(0.06 * S, L.caddyD - 2 * L.rCorner * 2.1);
  const wallY = L.glassFloorTopY + L.wallH * 0.5;

  const glassWallFBGeo = makeRoundedBox(fbSpanW, L.wallH, L.wallThick, 0.004 * S, 1, 2.5);
  const glassWallLRGeo = makeRoundedBox(L.wallThick, L.wallH, lrSpanD, 0.004 * S, 1, 2.5);

  const frontGlass = markNamedPart(makeMesh('caddy_glass_front', glassWallFBGeo, matGlass, false));
  frontGlass.position.set(0, wallY, L.caddyD * 0.5 - L.wallThick * 0.5 - 0.002 * S);
  animGroup.add(frontGlass);

  const backGlass = markNamedPart(makeMesh('caddy_glass_back', glassWallFBGeo, matGlass, false));
  backGlass.position.set(0, wallY, -(L.caddyD * 0.5 - L.wallThick * 0.5 - 0.002 * S));
  animGroup.add(backGlass);

  const leftGlass = makeMesh('caddy_glass_left', glassWallLRGeo, matGlass, false);
  leftGlass.position.set(L.caddyW * 0.5 - L.wallThick * 0.5 - 0.002 * S, wallY, 0);
  animGroup.add(leftGlass);

  const rightGlass = makeMesh('caddy_glass_right', glassWallLRGeo, matGlass, false);
  rightGlass.position.set(-(L.caddyW * 0.5 - L.wallThick * 0.5 - 0.002 * S), wallY, 0);
  animGroup.add(rightGlass);

  glassWallFBGeo.dispose();
  glassWallLRGeo.dispose();

  const fluteCountFB = Math.max(5, Math.round(fbSpanW / (0.044 * S)));
  const fluteGeo = makeRoundedBox(0.008 * S, L.wallH - 0.016 * S, 0.007 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < fluteCountFB; i++) {
    const t = fluteCountFB > 1 ? i / (fluteCountFB - 1) - 0.5 : 0;
    const fx = t * (fbSpanW - 0.032 * S);
    for (const sz of [-1, 1]) {
      const reed = makeMesh(`caddy_glass_flute_${sz > 0 ? 'f' : 'b'}_${i + 1}`, fluteGeo, matGlass, false);
      reed.position.set(fx, wallY, sz * (L.caddyD * 0.5 + 0.0025 * S));
      animGroup.add(reed);
    }
  }
  fluteGeo.dispose();

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(fbSpanW + 0.012 * S, L.rimH, 0.018 * S, 0.005 * S, 1, 2.8));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rimH, lrSpanD + 0.012 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const railFB = makeMesh(`caddy_top_rail_${sz > 0 ? 'f' : 'b'}`, railFBGeo, matMetal);
    railFB.position.set(0, L.rimCenterY, sz * cornerZ);
    animGroup.add(railFB);
  }
  for (const sx of [-1, 1]) {
    const railLR = makeMesh(`caddy_top_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matMetal);
    railLR.position.set(sx * cornerX, L.rimCenterY, 0);
    animGroup.add(railLR);
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.062 * S, 0.022 * S],
      [0.062 * S, 0.022 * S],
      [0.070 * S, 0.0],
      [0.056 * S, -0.022 * S],
      [-0.056 * S, -0.022 * S],
      [-0.070 * S, 0.0]
    ],
    0.010 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const frontPlaque = markNamedPart(makeMesh('caddy_front_plaque', plaqueGeo, matMetal));
  frontPlaque.position.set(0, L.rimCenterY - 0.006 * S, L.caddyD * 0.5 + 0.008 * S);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('caddy_back_plaque', plaqueGeo, matMetal);
  backPlaque.rotation.y = Math.PI;
  backPlaque.position.set(0, L.rimCenterY - 0.006 * S, -(L.caddyD * 0.5 + 0.008 * S));
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_caddy_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUGAR', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('caddy_front_label_decal', frontPlaque, matPlaqueDecal, [0.098 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const frontGem = markNamedPart(makeMesh('caddy_emblem_gem', gemGeo, matGem, false));
  frontGem.position.set(0, L.rimCenterY + 0.019 * S, L.caddyD * 0.5 + 0.011 * S);
  animGroup.add(frontGem);
  gemGeo.dispose();

  if (L.hasDividerAndHandle) {
    const divGeo = makeRoundedBox(0.008 * S, L.wallH * 0.92, L.innerD - 0.008 * S, 0.003 * S, 1, 2.5);
    const divider = markNamedPart(makeMesh('caddy_center_divider', divGeo, matMetal));
    divider.position.set(0, L.glassFloorTopY + L.wallH * 0.46, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const archTopY = L.rimCenterY + L.handleArchH;
    const handlePts = [
      [-cornerX, L.rimCenterY - 0.004 * S, 0],
      [-cornerX * 0.96, L.rimCenterY + L.handleArchH * 0.58, 0],
      [-cornerX * 0.56, archTopY - 0.008 * S, 0],
      [0, archTopY, 0],
      [cornerX * 0.56, archTopY - 0.008 * S, 0],
      [cornerX * 0.96, L.rimCenterY + L.handleArchH * 0.58, 0],
      [cornerX, L.rimCenterY - 0.004 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 22, 10, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh('caddy_carry_handle', handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripHalfLen = 0.056 * S;
    const gripGeo = makeLatheProfile([
      [0, -gripHalfLen],
      [L.rHandle * 1.15, -gripHalfLen],
      [L.rGrip, -gripHalfLen * 0.55],
      [L.rGrip * 1.06, 0],
      [L.rGrip, gripHalfLen * 0.55],
      [L.rHandle * 1.15, gripHalfLen],
      [0, gripHalfLen]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('caddy_handle_grip', gripGeo, matWood));
    gripMesh.rotation.z = -Math.PI * 0.5;
    gripMesh.position.set(0, archTopY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`caddy_handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
      lug.position.set(sx * cornerX, L.rimCenterY + 0.006 * S, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  const bayCount = L.hasDividerAndHandle ? 2 : 1;
  const baySpanW = bayCount === 2 ? (L.innerW - 0.020 * S) * 0.5 : L.innerW;
  const pktW = Math.min(0.118 * S, baySpanW - 0.016 * S);
  const pktBodyGeo = makeRoundedBox(pktW, L.pktH - 0.014 * S, L.pktThick, 0.006 * S, 1, 2.25);
  const pktCrimpGeo = makeRoundedBox(pktW + 0.004 * S, 0.009 * S, 0.0045 * S, 0.0015 * S, 1, 2.6);

  const matPktWhiteDecal = makeCanvasDecal('mat_pkt_white_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3A281C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE CANE', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SUGAR', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });

  const matPktSweetDecal = makeCanvasDecal('mat_pkt_sweet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF0F3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D94B6A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8C2340';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZERO CAL', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D94B6A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SWEETENER', w * 0.5, h * 0.66, w - 36);
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });

  const pktMats = [matPktWhite, matPktRaw, matPktSweet, matPktAlt];
  const pktBaseY = L.glassFloorTopY + 0.004 * S;

  if (bayCount === 2) {
    const leftCount = Math.ceil(L.packetCount / 2);
    const rightCount = L.packetCount - leftCount;
    const bayConfigs = [
      { bayIdx: 0, count: leftCount, cx: -(baySpanW * 0.5 + 0.010 * S), mats: [matPktWhite, matPktRaw], decal: matPktWhiteDecal },
      { bayIdx: 1, count: rightCount, cx: baySpanW * 0.5 + 0.010 * S, mats: [matPktSweet, matPktAlt], decal: matPktSweetDecal }
    ];

    let globalIdx = 0;
    for (const bay of bayConfigs) {
      const usableD = L.innerD - L.pktThick - 0.016 * S;
      const stepZ = bay.count > 1 ? Math.min(0.032 * S, usableD / (bay.count - 1)) : 0;
      const startZ = -stepZ * (bay.count - 1) * 0.5;

      for (let i = 0; i < bay.count; i++) {
        globalIdx += 1;
        const pMat = bay.mats[i % bay.mats.length];
        const pz = startZ + i * stepZ;
        const hJitter = (rand() - 0.5) * 0.012 * S;
        const tiltZ = (rand() - 0.5) * 0.045;
        const tiltX = (rand() - 0.5) * 0.035;

        const pktGroup = new THREE.Group();
        pktGroup.name = `sugar_packet_grp_${globalIdx}`;
        pktGroup.position.set(bay.cx + (rand() - 0.5) * 0.004 * S, pktBaseY + L.pktH * 0.5 + Math.max(0, hJitter), pz);
        pktGroup.rotation.set(tiltX, (rand() - 0.5) * 0.03, tiltZ);
        animGroup.add(pktGroup);

        const body = makeMesh(`sugar_packet_${globalIdx}`, pktBodyGeo, pMat);
        pktGroup.add(body);

        const topCrimp = makeMesh(`sugar_packet_crimp_t_${globalIdx}`, pktCrimpGeo, pMat);
        topCrimp.position.set(0, L.pktH * 0.5 - 0.004 * S, 0);
        pktGroup.add(topCrimp);

        const botCrimp = makeMesh(`sugar_packet_crimp_b_${globalIdx}`, pktCrimpGeo, pMat);
        botCrimp.position.set(0, -(L.pktH * 0.5 - 0.004 * S), 0);
        pktGroup.add(botCrimp);

        if (i === bay.count - 1) {
          markNamedPart(body);
          mountSurfaceDecal(`sugar_packet_label_${bay.bayIdx + 1}`, body, bay.decal, [pktW * 0.78, (L.pktH - 0.026 * S) * 0.78], {
            face: '+z',
            surfaceOffset: 0.0025 * S,
            parent: pktGroup
          });
        }
      }
    }
  } else {
    const usableW = L.innerW - L.pktThick - 0.018 * S;
    const openPktW = Math.min(0.145 * S, L.innerD - 0.018 * S);
    const openBodyGeo = makeRoundedBox(openPktW, L.pktH - 0.014 * S, L.pktThick, 0.006 * S, 1, 2.25);
    const openCrimpGeo = makeRoundedBox(openPktW + 0.004 * S, 0.009 * S, 0.0045 * S, 0.0015 * S, 1, 2.6);
    const stepX = L.packetCount > 1 ? Math.min(0.038 * S, usableW / (L.packetCount - 1)) : 0;
    const startX = -stepX * (L.packetCount - 1) * 0.5;

    for (let i = 0; i < L.packetCount; i++) {
      const pMat = pktMats[i % pktMats.length];
      const px = startX + i * stepX;
      const hJitter = (rand() - 0.5) * 0.012 * S;

      const pktGroup = new THREE.Group();
      pktGroup.name = `sugar_packet_grp_${i + 1}`;
      pktGroup.position.set(px, pktBaseY + L.pktH * 0.5 + Math.max(0, hJitter), (rand() - 0.5) * 0.008 * S);
      pktGroup.rotation.set((rand() - 0.5) * 0.04, Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
      animGroup.add(pktGroup);

      const body = makeMesh(`sugar_packet_${i + 1}`, openBodyGeo, pMat);
      pktGroup.add(body);

      const topCrimp = makeMesh(`sugar_packet_crimp_t_${i + 1}`, openCrimpGeo, pMat);
      topCrimp.position.set(0, L.pktH * 0.5 - 0.004 * S, 0);
      pktGroup.add(topCrimp);

      const botCrimp = makeMesh(`sugar_packet_crimp_b_${i + 1}`, openCrimpGeo, pMat);
      botCrimp.position.set(0, -(L.pktH * 0.5 - 0.004 * S), 0);
      pktGroup.add(botCrimp);

      if (i === L.packetCount - 1) {
        markNamedPart(body);
        mountSurfaceDecal('sugar_packet_label_open', body, matPktWhiteDecal, [openPktW * 0.78, (L.pktH - 0.026 * S) * 0.78], {
          face: '+z',
          surfaceOffset: 0.0025 * S,
          parent: pktGroup
        });
      }
    }
    openBodyGeo.dispose();
    openCrimpGeo.dispose();
  }

  pktBodyGeo.dispose();
  pktCrimpGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.glassFloorTopY + L.wallH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_sugar_caddy_main',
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