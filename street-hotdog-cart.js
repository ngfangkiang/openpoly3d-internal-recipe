// Asset: street_hotdog_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'street_hotdog_cart',
  name: 'Street Hotdog Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'openable_drawer', 'food_vendor_station', 'customizable_colorway'],
  sceneTags: ['hotdog', 'cart', 'street_food', 'vendor', 'retail', 'kiosk', 'umbrella', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Stainless prep counter deck for serving trays, menus, or condiments',
    interior_socket: 'Inside hollow stainless steamer well for hotdogs, sausages, or steam VFX',
    top_stack: 'Top crown of hinged steamer lid for stacking small props when closed',
    cup_slot: 'Front-left counter corner for drink cups or condiment caddies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red_gold',
      options: ['classic_red_gold', 'retro_mint_cream', 'night_market_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.56,
      step: 0.06
    },
    hasUmbrella: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic NYC Red Cart',
      values: { colorway: 'classic_red_gold', accentColor: '', cartWidth: 1.32, hasUmbrella: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Street Cart',
      values: { colorway: 'retro_mint_cream', accentColor: '', cartWidth: 1.10, hasUmbrella: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Open Festival Cart',
      values: { colorway: 'classic_red_gold', accentColor: '', cartWidth: 1.56, hasUmbrella: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Market Lantern Cart',
      values: { colorway: 'night_market_amber', accentColor: '#FF9E2C', cartWidth: 1.38, hasUmbrella: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Retro Mint Cart',
      values: { colorway: 'retro_mint_cream', accentColor: '#00E5FF', cartWidth: 1.44, hasUmbrella: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_pretzel_stand',
    'sidewalk_menu_board',
    'vendor_cooler_chest',
    'striped_cafe_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red_gold', 'retro_mint_cream', 'night_market_amber'], 'classic_red_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.10, 1.56, 1.32);
  const hasUmbrella = options.hasUmbrella !== undefined ? Boolean(options.hasUmbrella) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasUmbrella, openAmount, nightMode, scale: S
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
    classic_red_gold: {
      body: '#C93B4B',
      stripeA: '#C93B4B',
      stripeB: '#FFF6E5',
      trim: '#D4A24C',
      steel: '#B8C4D0',
      iron: '#343B44',
      signBg: '#232832',
      glow: '#FF9E2C'
    },
    retro_mint_cream: {
      body: '#3FA796',
      stripeA: '#3FA796',
      stripeB: '#FFF6E5',
      trim: '#E6B84C',
      steel: '#C2CDD8',
      iron: '#3A434E',
      signBg: '#1F3B3A',
      glow: '#FFE066'
    },
    night_market_amber: {
      body: '#2C3E50',
      stripeA: '#D9534F',
      stripeB: '#F6E2B3',
      trim: '#E0A842',
      steel: '#AAB6C4',
      iron: '#262C34',
      signBg: '#1A202B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cartW = cartWidth * S;
  const cartD = 0.70 * S;
  const counterTopY = 0.82 * S;
  const counterThick = 0.044 * S;
  const bodyBotY = 0.27 * S;
  const bodyH = counterTopY - counterThick - bodyBotY;
  const rWheelBig = 0.24 * S;
  const wheelX = cartW * 0.22;
  const wheelZOff = cartD * 0.5 + 0.052 * S;
  const legX = -cartW * 0.38;
  const legZOff = cartD * 0.36;
  const wellW = cartW * 0.45;
  const wellD = cartD * 0.60;
  const wellX = cartW * 0.16;
  const wellZ = 0.02 * S;
  const wellRimH = 0.068 * S;
  const lidH = 0.064 * S;
  const lidArchH = 0.088 * S;
  const lidHingeY = counterTopY + wellRimH;
  const lidHingeZ = wellZ - wellD * 0.5;
  const prepX = -cartW * 0.26;
  const mastX = -cartW * 0.30;
  const mastZ = -cartD * 0.24;
  const umbrellaTopY = 2.12 * S;
  const rUmbrella = Math.max(0.86, cartWidth * 0.66) * S;
  const drawerW = cartW * 0.34;
  const drawerH = 0.145 * S;
  const drawerD = 0.36 * S;
  const drawerStroke = 0.24 * S;
  const drawerX = cartW * 0.16;
  const drawerY = bodyBotY + bodyH * 0.62;

  const L = strictLayout({
    S, cartW, cartD, counterTopY, counterThick, bodyBotY, bodyH,
    rWheelBig, wheelX, wheelZOff, legX, legZOff,
    wellW, wellD, wellX, wellZ, wellRimH, lidH, lidArchH, lidHingeY, lidHingeZ,
    prepX, mastX, mastZ, umbrellaTopY, rUmbrella,
    drawerW, drawerH, drawerD, drawerStroke, drawerX, drawerY
  });

  const smoothVal = roleProfile.smoothness || 2.45;

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFabricA = makeMat('mat_cart_fabric_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFabricB = makeMat('mat_cart_fabric_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.72, metalness: 0.02
  });
  const matBun = makeMat('mat_cart_bun', 'organic_skin', {
    color: '#E5B26B', roughness: 0.76, metalness: 0.02
  });
  const matSausage = makeMat('mat_cart_sausage', 'organic_skin', {
    color: '#A93A2B', roughness: 0.36, metalness: 0.04
  });
  const matKetchup = makeMat('mat_cart_ketchup', 'secondary_trim', {
    color: '#D62828', roughness: 0.28, metalness: 0.04
  });
  const matMustard = makeMat('mat_cart_mustard', 'secondary_trim', {
    color: '#F4B926', roughness: 0.30, metalness: 0.04
  });
  const matRelish = makeMat('mat_cart_relish', 'secondary_trim', {
    color: '#4B8F3B', roughness: 0.32, metalness: 0.04
  });
  const matCream = makeMat('mat_cart_cream', 'secondary_trim', {
    color: '#FFF6E5', roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#C7ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4B926';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 82px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT DOGS', w * 0.5, h * 0.42, w - 76);

    ctx2d.fillStyle = '#F4B926';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FRESH & GRILLED  •  $3', w * 0.5, h * 0.76, w - 84);
  }, {
    width: 512, height: 224, roughness: 0.34, metalness: 0.12,
    transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFE099', nightEmissiveIntensity: 0.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_fabric_a) matByName.mat_cart_fabric_a.color.set(p.stripeA);
    if (matByName.mat_cart_fabric_b) matByName.mat_cart_fabric_b.color.set(p.stripeB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.trim);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.55);
    }
    if (matByName.mat_cart_sign_decal) {
      setDayEmissive(matByName.mat_cart_sign_decal, '#FFF6E5', 0.05);
      setNightEmissive(matByName.mat_cart_sign_decal, '#FFE099', 0.55);
    }
  });

  const bodyCluster = makeGroup('cart_body_cluster');
  animGroup.add(bodyCluster);

  const underFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.08 * S, 0.046 * S, L.cartD - 0.08 * S, 0.010 * S, 1, 2.6));
  const underFrame = markNamedPart(makeMesh('cart_underframe', underFrameGeo, matIron));
  underFrame.position.set(0, L.bodyBotY - 0.015 * S, 0);
  bodyCluster.add(underFrame);
  underFrameGeo.dispose();

  const bodyGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.024 * S, 2, smoothVal, 1.03);
  const bodyMesh = markNamedPart(makeMesh('cart_body_main', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  bodyCluster.add(bodyMesh);
  bodyGeo.dispose();

  const wainscotGeo = makeRecessedPanel(L.cartW - 0.14 * S, L.bodyH - 0.10 * S, 0.032 * S, 0.042 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const wainscot = markNamedPart(makeMesh('cart_front_wainscot', wainscotGeo, matBody));
  wainscot.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.cartD * 0.5 + 0.006 * S);
  bodyCluster.add(wainscot);
  wainscotGeo.dispose();

  const signW = L.cartW * 0.62;
  const signH = L.bodyH * 0.54;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW + 0.036 * S, signH + 0.036 * S, 0.026 * S, 0.010 * S, 2, 2.5));
  const signFrame = markNamedPart(makeMesh('cart_front_sign_frame', signFrameGeo, matBrass));
  mountOnBounds(signFrame, wainscot, '+z', 0.002 * S, [0, 0.012 * S, 0], bodyCluster);
  signFrameGeo.dispose();

  mountSurfaceDecal('cart_front_sign_face', signFrame, matSignDecal, [signW, signH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyCluster
  });

  const marqueeBarGeo = makeRoundedBox(signW * 0.84, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.5);
  const marqueeBar = makeMesh('cart_marquee_lightbar', marqueeBarGeo, matGlow, false);
  marqueeBar.position.set(0, signFrame.position.y + signH * 0.5 + 0.024 * S, signFrame.position.z + 0.016 * S);
  bodyCluster.add(marqueeBar);
  marqueeBarGeo.dispose();

  const trimBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.028 * S, 0.032 * S, L.cartD + 0.028 * S, 0.010 * S, 1, 2.6));
  const trimBot = makeMesh('cart_trim_bottom', trimBotGeo, matSteel);
  trimBot.position.set(0, L.bodyBotY + 0.016 * S, 0);
  bodyCluster.add(trimBot);
  trimBotGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.056 * S, L.counterThick, L.cartD + 0.056 * S, 0.016 * S, 2, 2.5));
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matSteel));
  counterMesh.position.set(0, L.counterTopY - L.counterThick * 0.5, 0);
  bodyCluster.add(counterMesh);
  counterGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH - 0.02 * S, 0.044 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`cart_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.cartW * 0.5 - 0.008 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.008 * S));
      bodyCluster.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`cart_rivet_${tag}_${ry > 0.5 ? 'top' : 'bot'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.cartW * 0.5 - 0.008 * S), L.bodyBotY + L.bodyH * ry, sz * (L.cartD * 0.5 + 0.014 * S));
        bodyCluster.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear (-Z) vendor details: louvered vent bay, propane canister, and sliding bun drawer
  const rearVentGeo = makeRecessedPanel(L.cartW * 0.34, L.bodyH * 0.56, 0.032 * S, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('cart_rear_vent_bay', rearVentGeo, matIron));
  rearVent.position.set(-L.cartW * 0.24, L.bodyBotY + L.bodyH * 0.50, -L.cartD * 0.5 - 0.004 * S);
  bodyCluster.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(L.cartW * 0.27, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let si = 0; si < 4; si++) {
    const slat = makeMesh(`cart_rear_slat_${si + 1}`, slatGeo, matSteel);
    slat.position.set(-L.cartW * 0.24, L.bodyBotY + L.bodyH * (0.34 + si * 0.11), -L.cartD * 0.5 - 0.010 * S);
    slat.rotation.x = 0.28;
    bodyCluster.add(slat);
  }
  slatGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.095 * S, 0.035 * S], [0.095 * S, 0.24 * S],
    [0.068 * S, 0.29 * S], [0.030 * S, 0.305 * S], [0.030 * S, 0.335 * S], [0, 0.335 * S]
  ], 14);
  const propaneTank = markNamedPart(makeMesh('cart_propane_tank', tankGeo, matCream));
  propaneTank.position.set(-L.cartW * 0.5 - 0.092 * S, L.bodyBotY + 0.04 * S, -L.cartD * 0.16);
  bodyCluster.add(propaneTank);
  tankGeo.dispose();

  const tankShelfGeo = makeRoundedBox(0.20 * S, 0.024 * S, 0.22 * S, 0.006 * S, 1, 2.5);
  const tankShelf = makeMesh('cart_propane_shelf', tankShelfGeo, matIron);
  tankShelf.position.set(-L.cartW * 0.5 - 0.09 * S, L.bodyBotY + 0.03 * S, -L.cartD * 0.16);
  bodyCluster.add(tankShelf);
  tankShelfGeo.dispose();

  const tankValveGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const tankValve = makeMesh('cart_propane_valve', tankValveGeo, matBrass);
  tankValve.position.set(-L.cartW * 0.5 - 0.092 * S, L.bodyBotY + 0.372 * S, -L.cartD * 0.16);
  bodyCluster.add(tankValve);
  tankValveGeo.dispose();

  const tankStrapGeo = makeRoundedBox(0.205 * S, 0.022 * S, 0.205 * S, 0.008 * S, 1, 2.5);
  const tankStrap = makeMesh('cart_propane_strap', tankStrapGeo, matIron);
  tankStrap.position.set(-L.cartW * 0.5 - 0.090 * S, L.bodyBotY + 0.21 * S, -L.cartD * 0.16);
  bodyCluster.add(tankStrap);
  tankStrapGeo.dispose();

  // Rear sliding bun warmer drawer (prismatic_slide outward toward -Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_bun_pivot', animGroup, [L.drawerX, L.drawerY, -L.cartD * 0.5 - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_bun_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_bun_drawer_box', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const drawerFace = makeMesh('cart_bun_drawer_face', drawerFaceGeo, matSteel);
  drawerFace.position.set(0, 0, -0.008 * S);
  drawerOff.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const drawerPull = makeMesh('cart_bun_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerPull);
  drawerPullGeo.dispose();

  const bunGeo = makeRoundedBox(0.068 * S, 0.048 * S, 0.165 * S, 0.022 * S, 2, 2.2);
  for (let bi = -1; bi <= 1; bi++) {
    const storedBun = makeMesh(`cart_stored_bun_${bi + 2}`, bunGeo, matBun);
    storedBun.position.set(bi * 0.088 * S, -0.012 * S, L.drawerD * 0.42);
    drawerOff.add(storedBun);
  }
  bunGeo.dispose();

  // Big vintage spoked cart wheels (on +X side, touching y = 0) + transverse axle
  makeStrutBetween('cart_main_axle', [L.wheelX, L.rWheelBig, -L.wheelZOff], [L.wheelX, L.rWheelBig, L.wheelZOff], 0.018 * S, matIron, {
    parent: bodyCluster, embed: 0.015 * S
  });
  for (const sz of [-1, 1]) {
    const wTag = sz > 0 ? 'front' : 'rear';
    makeStrutBetween(`cart_axle_bracket_${wTag}`, [L.wheelX, L.rWheelBig, sz * (L.cartD * 0.36)], [L.wheelX, L.bodyBotY, sz * (L.cartD * 0.36)], 0.022 * S, matIron, {
      parent: bodyCluster, embed: 0.018 * S
    });

    const wheelGrp = makeGroup(`cart_wheel_${wTag}`);
    wheelGrp.position.set(L.wheelX, L.rWheelBig, sz * L.wheelZOff);
    bodyCluster.add(wheelGrp);

    const tireGeo = new THREE.TorusGeometry(L.rWheelBig - 0.028 * S, 0.028 * S, 10, 22);
    const tireMesh = markNamedPart(makeMesh(`cart_tire_${wTag}`, tireGeo, matRubber));
    wheelGrp.add(tireMesh);
    tireGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheelBig - 0.052 * S, 0.014 * S, 8, 20);
    const rimMesh = makeMesh(`cart_rim_${wTag}`, rimGeo, matBrass);
    wheelGrp.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.032 * S], [0.044 * S, -0.032 * S], [0.048 * S, 0], [0.040 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const hubMesh = makeMesh(`cart_hub_${wTag}`, hubGeo, matSteel);
    hubMesh.rotation.x = Math.PI / 2;
    wheelGrp.add(hubMesh);
    hubGeo.dispose();

    for (let sp = 0; sp < 6; sp++) {
      const ang = (sp / 6) * Math.PI * 2;
      const sxSp = Math.cos(ang) * (L.rWheelBig - 0.052 * S);
      const sySp = Math.sin(ang) * (L.rWheelBig - 0.052 * S);
      makeStrutBetween(`cart_spoke_${wTag}_${sp + 1}`, [0, 0, 0], [sxSp, sySp, 0], 0.008 * S, matIron, {
        parent: wheelGrp, embed: 0.012 * S, radialSeg: 6
      });
    }
  }

  // Opposite (-X) turned support legs + rubber foot pads + cross-stretcher
  const legGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.042 * S],
    [0.026 * S, L.bodyBotY + 0.02 * S], [0, L.bodyBotY + 0.02 * S]
  ], 12);
  const footPadGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.026 * S], [0, 0.026 * S]], 12);
  for (const sz of [-1, 1]) {
    const lTag = sz > 0 ? 'f' : 'b';
    const legMesh = markNamedPart(makeMesh(`cart_support_leg_${lTag}`, legGeo, matIron));
    legMesh.position.set(L.legX, 0, sz * L.legZOff);
    const padMesh = makeMesh(`cart_foot_pad_${lTag}`, footPadGeo, matRubber);
    padMesh.position.set(L.legX, 0, sz * L.legZOff);
    bodyCluster.add(legMesh, padMesh);
  }
  legGeo.dispose();
  footPadGeo.dispose();

  makeStrutBetween('cart_leg_stretcher', [L.legX, 0.11 * S, -L.legZOff], [L.legX, 0.11 * S, L.legZOff], 0.014 * S, matIron, {
    parent: bodyCluster, embed: 0.015 * S
  });

  // Vendor push handle on -X end
  const handleOutX = -L.cartW * 0.5 - 0.17 * S;
  const handleY = L.counterTopY + 0.035 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(`cart_push_arm_${sz > 0 ? 'f' : 'b'}`,
      [-L.cartW * 0.5 + 0.01 * S, L.counterTopY - 0.08 * S, sz * (L.cartD * 0.34)],
      [handleOutX, handleY, sz * (L.cartD * 0.34)],
      0.014 * S, matSteel, { parent: bodyCluster, embed: 0.016 * S }
    );
  }
  const handleGripGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.cartD * 0.72, 0.016 * S, 2, 2.3);
  const handleGrip = markNamedPart(makeMesh('cart_push_handle', handleGripGeo, matRubber));
  handleGrip.position.set(handleOutX, handleY, 0);
  bodyCluster.add(handleGrip);
  handleGripGeo.dispose();

  // Stainless steamer well (+X side of countertop, native +Y hollow cavity)
  const wellGeo = makeRecessedPanel(L.wellW, L.wellRimH, L.wellD, 0.034 * S, L.wellRimH * 0.80, 0.010 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('cart_steamer_well', wellGeo, matSteel));
  wellMesh.position.set(L.wellX, L.counterTopY + L.wellRimH * 0.5 - 0.006 * S, L.wellZ);
  bodyCluster.add(wellMesh);
  wellGeo.dispose();

  // Interior hotdogs & sausages nestled inside hollow steamer well
  const sausageGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.175 * S, 0.017 * S, 2, 2.1);
  const dogBunGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.160 * S, 0.020 * S, 2, 2.2);
  const wellFloorY = L.counterTopY + 0.014 * S;

  for (let di = 0; di < 2; di++) {
    const dx = L.wellX - L.wellW * 0.22 + di * 0.095 * S;
    const hotdogBun = makeMesh(`cart_hotdog_bun_${di + 1}`, dogBunGeo, matBun);
    hotdogBun.position.set(dx, wellFloorY + 0.022 * S, L.wellZ + 0.01 * S);
    const hotdogSausage = makeMesh(`cart_hotdog_sausage_${di + 1}`, sausageGeo, matSausage);
    hotdogSausage.position.set(dx, wellFloorY + 0.044 * S, L.wellZ + 0.01 * S);

    const squigglePts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      squigglePts.push([
        dx + Math.sin(t * Math.PI * 4) * 0.012 * S,
        wellFloorY + 0.062 * S,
        L.wellZ - 0.055 * S + t * 0.13 * S
      ]);
    }
    const mustardGeo = makeTaperedTube(squigglePts, 0.005 * S, 14, 6);
    const mustardLine = makeMesh(`cart_hotdog_mustard_${di + 1}`, mustardGeo, matMustard);
    bodyCluster.add(hotdogBun, hotdogSausage, mustardLine);
    mustardGeo.dispose();
  }

  for (let si = 0; si < 2; si++) {
    const sx = L.wellX + L.wellW * 0.14 + si * 0.062 * S;
    const grillSausage = makeMesh(`cart_grill_sausage_${si + 1}`, sausageGeo, matSausage);
    grillSausage.position.set(sx, wellFloorY + 0.020 * S, L.wellZ - 0.01 * S);
    bodyCluster.add(grillSausage);
  }
  sausageGeo.dispose();
  dogBunGeo.dispose();

  // Hinged vaulted stainless steamer lid (Zeroed Rest Pose + hollow: true)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.wellW + 0.016 * S, L.wellW + 0.020 * S, L.lidH, L.wellD + 0.016 * S, L.wellD + 0.020 * S, L.lidArchH, {
    hollow: true, wallThickness: 0.020 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_steamer_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.wellD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.036 * S, 0.038 * S, L.lidH + 0.010 * S, L.wellD + 0.028 * S, L.wellD + 0.032 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.016 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.wellW * 0.30], [2, L.wellW * 0.30]]) {
    const band = makeMesh(`cart_lid_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.wellD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidHandleGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  const lidHandle = makeMesh('cart_lid_handle', lidHandleGeo, matWood);
  lidHandle.position.set(0, L.lidH * 0.55, L.wellD + 0.034 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  for (const hx of [-0.052 * S, 0.052 * S]) {
    makeStrutBetween(`cart_lid_handle_post_${hx > 0 ? 'l' : 'r'}`,
      [hx, L.lidH * 0.55, L.wellD], [hx, L.lidH * 0.55, L.wellD + 0.034 * S],
      0.008 * S, matBrass, { parent: lidOffset, embed: 0.010 * S, radialSeg: 6 }
    );
  }

  const ventKnobGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.016 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]], 10);
  const ventKnob = makeMesh('cart_lid_vent', ventKnobGeo, matBrass);
  ventKnob.position.set(0, L.lidH + L.lidArchH - 0.006 * S, L.wellD * 0.5);
  lidOffset.add(ventKnob);
  ventKnobGeo.dispose();

  // Left prep deck props: ketchup & mustard squeeze bottles, napkin dispenser, relish jar
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.033 * S, 0.02 * S], [0.033 * S, 0.115 * S],
    [0.025 * S, 0.135 * S], [0.025 * S, 0.152 * S], [0.007 * S, 0.192 * S], [0, 0.192 * S]
  ], 12);
  const ketchupBottle = markNamedPart(makeMesh('cart_bottle_ketchup', bottleGeo, matKetchup));
  ketchupBottle.position.set(L.prepX - 0.055 * S, L.counterTopY - 0.002 * S, L.cartD * 0.18);
  const mustardBottle = markNamedPart(makeMesh('cart_bottle_mustard', bottleGeo, matMustard));
  mustardBottle.position.set(L.prepX + 0.032 * S, L.counterTopY - 0.002 * S, L.cartD * 0.22);
  bodyCluster.add(ketchupBottle, mustardBottle);
  bottleGeo.dispose();

  const relishCoreGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.085 * S], [0, 0.085 * S]], 10);
  const relishGlassGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.105 * S], [0.028 * S, 0.115 * S], [0, 0.115 * S]], 12);
  const relishLidGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const relishX = L.prepX + 0.075 * S;
  const relishZ = L.cartD * 0.02;
  const relishCore = makeMesh('cart_relish_core', relishCoreGeo, matRelish);
  relishCore.position.set(relishX, L.counterTopY + 0.004 * S, relishZ);
  const relishGlass = makeMesh('cart_relish_jar', relishGlassGeo, matGlass, false);
  relishGlass.position.set(relishX, L.counterTopY - 0.002 * S, relishZ);
  const relishLid = makeMesh('cart_relish_lid', relishLidGeo, matBrass);
  relishLid.position.set(relishX, L.counterTopY + 0.110 * S, relishZ);
  bodyCluster.add(relishCore, relishGlass, relishLid);
  relishCoreGeo.dispose(); relishGlassGeo.dispose(); relishLidGeo.dispose();

  const napkinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.095 * S, 0.010 * S, 2, 2.5));
  const napkinBox = markNamedPart(makeMesh('cart_napkin_dispenser', napkinBoxGeo, matSteel));
  napkinBox.position.set(L.prepX - 0.085 * S, L.counterTopY + 0.066 * S, -L.cartD * 0.02);
  const napkinEdgeGeo = makeRoundedBox(0.082 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const napkinEdge = makeMesh('cart_napkin_paper', napkinEdgeGeo, matCream);
  napkinEdge.position.set(L.prepX - 0.085 * S, L.counterTopY + 0.068 * S, -L.cartD * 0.02 + 0.048 * S);
  bodyCluster.add(napkinBox, napkinEdge);
  napkinBoxGeo.dispose(); napkinEdgeGeo.dispose();

  // Structure knob: Vendor Striped Umbrella + Hanging Warm Lantern vs Open-Air Counter Sneeze Guard
  if (hasUmbrella) {
    const umbrellaGrp = makeGroup('cart_umbrella_assembly');
    animGroup.add(umbrellaGrp);

    const collarGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0.036 * S, 0.068 * S], [0, 0.068 * S]], 12);
    const mastCollar = makeMesh('cart_umbrella_collar', collarGeo, matBrass);
    mastCollar.position.set(L.mastX, L.counterTopY - 0.006 * S, L.mastZ);
    umbrellaGrp.add(mastCollar);
    collarGeo.dispose();

    const mastH = L.umbrellaTopY - L.counterTopY;
    const mastGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.022 * S, mastH * 0.92], [0.018 * S, mastH], [0, mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('cart_umbrella_mast', mastGeo, matSteel));
    mastMesh.position.set(L.mastX, L.counterTopY - 0.004 * S, L.mastZ);
    umbrellaGrp.add(mastMesh);
    mastGeo.dispose();

    const canopyHubY = L.umbrellaTopY - 0.24 * S;
    const canopyCenterX = L.mastX + 0.14 * S;
    const canopyCenterZ = L.mastZ + 0.12 * S;
    makeStrutBetween('cart_umbrella_cantilever', [L.mastX, canopyHubY, L.mastZ], [canopyCenterX, L.umbrellaTopY - 0.14 * S, canopyCenterZ], 0.018 * S, matSteel, {
      parent: umbrellaGrp, embed: 0.018 * S
    });

    const panelCount = 8;
    const panelDrop = 0.25 * S;
    const valanceH = 0.11 * S;
    const ribOrigin = [canopyCenterX, L.umbrellaTopY - 0.22 * S, canopyCenterZ];

    for (let pi = 0; pi < panelCount; pi++) {
      const a0 = (pi / panelCount) * Math.PI * 2;
      const a1 = ((pi + 1) / panelCount) * Math.PI * 2;
      const aMid = (a0 + a1) * 0.5;
      const pMat = pi % 2 === 0 ? matFabricA : matFabricB;

      const x0 = Math.cos(a0) * L.rUmbrella;
      const z0 = Math.sin(a0) * L.rUmbrella;
      const x1 = Math.cos(a1) * L.rUmbrella;
      const z1 = Math.sin(a1) * L.rUmbrella;
      const chordW = Math.hypot(x1 - x0, z1 - z0);
      const slopeLen = Math.hypot(L.rUmbrella, panelDrop);

      const wedgeGeo = makeBeveledExtrude(
        [[0, slopeLen * 0.5], [-chordW * 0.51, -slopeLen * 0.5], [chordW * 0.51, -slopeLen * 0.5]],
        0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
      );
      const panelMesh = makeMesh(`cart_umbrella_panel_${pi + 1}`, wedgeGeo, pMat);
      panelMesh.position.set(
        canopyCenterX + Math.cos(aMid) * (L.rUmbrella * 0.5),
        L.umbrellaTopY - panelDrop * 0.5,
        canopyCenterZ + Math.sin(aMid) * (L.rUmbrella * 0.5)
      );
      panelMesh.rotation.order = 'YXZ';
      panelMesh.rotation.y = -aMid + Math.PI * 0.5;
      panelMesh.rotation.x = Math.atan2(L.rUmbrella, panelDrop);
      umbrellaGrp.add(panelMesh);
      wedgeGeo.dispose();

      const valGeo = makeRoundedBox(chordW * 0.96, valanceH, 0.014 * S, 0.005 * S, 1, 2.4);
      const valMesh = makeMesh(`cart_umbrella_valance_${pi + 1}`, valGeo, pMat);
      valMesh.position.set(
        canopyCenterX + Math.cos(aMid) * (L.rUmbrella * 0.94),
        L.umbrellaTopY - panelDrop - valanceH * 0.45,
        canopyCenterZ + Math.sin(aMid) * (L.rUmbrella * 0.94)
      );
      valMesh.rotation.y = -aMid + Math.PI * 0.5;
      umbrellaGrp.add(valMesh);
      valGeo.dispose();

      makeStrutBetween(`cart_umbrella_rib_${pi + 1}`, ribOrigin, [
        canopyCenterX + x0 * 0.92,
        L.umbrellaTopY - panelDrop + 0.01 * S,
        canopyCenterZ + z0 * 0.92
      ], 0.007 * S, matIron, { parent: umbrellaGrp, embed: 0.012 * S, radialSeg: 6 });
    }

    const finialGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.022 * S, 0.045 * S], [0.030 * S, 0.075 * S], [0.012 * S, 0.11 * S], [0, 0.12 * S]
    ], 12);
    const finial = markNamedPart(makeMesh('cart_umbrella_finial', finialGeo, matBrass));
    finial.position.set(canopyCenterX, L.umbrellaTopY - 0.01 * S, canopyCenterZ);
    umbrellaGrp.add(finial);
    finialGeo.dispose();

    // Warm vendor lantern suspended under umbrella canopy
    const lx = canopyCenterX + 0.18 * S;
    const ly = L.umbrellaTopY - panelDrop - 0.08 * S;
    const lz = canopyCenterZ + 0.12 * S;
    makeStrutBetween('cart_lantern_hanger', [lx, L.umbrellaTopY - panelDrop + 0.05 * S, lz], [lx, ly + 0.06 * S, lz], 0.006 * S, matBrass, {
      parent: umbrellaGrp, embed: 0.010 * S, radialSeg: 6
    });
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.042 * S, 0.036 * S], [0, 0.046 * S]], 12);
    const lanternCap = makeMesh('cart_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, ly + 0.032 * S, lz);
    const lanternBulb = makeMesh('cart_lantern_bulb', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    lanternBulb.position.set(lx, ly, lz);
    const lanternGlassGeo = makeLatheProfile([[0, -0.055 * S], [0.044 * S, -0.048 * S], [0.054 * S, 0], [0.044 * S, 0.038 * S], [0, 0.038 * S]], 12);
    const lanternGlass = markNamedPart(makeMesh('cart_lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlass.position.set(lx, ly, lz);
    umbrellaGrp.add(lanternCap, lanternBulb, lanternGlass);
    lanternCapGeo.dispose(); lanternGlassGeo.dispose();

    addAutoCollider(umbrellaGrp, {
      name: 'col_cart_umbrella',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    // Open-air compact configuration: front stainless sneeze-guard glass shield
    const guardW = L.cartW * 0.42;
    const guardH = 0.24 * S;
    const guardZ = L.cartD * 0.44;
    for (const gx of [-guardW * 0.46, guardW * 0.46]) {
      makeStrutBetween(`cart_guard_post_${gx > 0 ? 'l' : 'r'}`,
        [L.wellX + gx, L.counterTopY - 0.005 * S, guardZ],
        [L.wellX + gx, L.counterTopY + guardH, guardZ - 0.04 * S],
        0.010 * S, matSteel, { parent: bodyCluster, embed: 0.012 * S, radialSeg: 8 }
      );
    }
    const guardGlassGeo = makeRoundedBox(guardW, guardH * 0.86, 0.010 * S, 0.004 * S, 1, 2.5);
    const guardGlass = markNamedPart(makeMesh('cart_sneeze_guard', guardGlassGeo, matGlass, false));
    guardGlass.position.set(L.wellX, L.counterTopY + guardH * 0.52, guardZ - 0.02 * S);
    guardGlass.rotation.x = -0.16;
    bodyCluster.add(guardGlass);
    guardGlassGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [L.prepX, L.counterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.wellX, L.counterTopY + 0.032 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cup_slot', animGroup, [-L.cartW * 0.40, L.counterTopY, L.cartD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(bodyCluster, {
    name: 'col_cart_body',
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