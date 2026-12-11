// Asset: ice_cream_pushcart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Vintage vinyl-chibi ice cream pushcart with recessed gelato freezer well, hinged insulated lid, sliding vendor drawer, spoked wheels, and striped canopy.
export const meta = {
  id: 'ice_cream_pushcart',
  name: 'Ice Cream Pushcart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retail_vendor_cart', 'customizable_colorway'],
  sceneTags: ['retail', 'ice_cream', 'pushcart', 'food_cart', 'gelato', 'vendor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Stainless serving deck on right side of cart for cones, napkins, or POS prop',
    interior_socket: 'Inside recessed insulated freezer cavity for gelato tubs or ice packs',
    top_stack: 'Top center of hinged freezer lid for stacking menu cards or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_cream',
      options: ['strawberry_cream', 'mint_pistachio', 'sunset_sorbet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.94,
      max: 1.32,
      step: 0.06
    },
    hasCanopy: {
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
      label: 'Strawberry Cream Cart',
      values: { colorway: 'strawberry_cream', accentColor: '', cartWidth: 1.12, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Street Cart',
      values: { colorway: 'mint_pistachio', accentColor: '', cartWidth: 0.94, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Open Sorbet Cart',
      values: { colorway: 'sunset_sorbet', accentColor: '', cartWidth: 1.32, hasCanopy: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Fair Gelato Cart',
      values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', cartWidth: 1.18, hasCanopy: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Gelato Counter',
      values: { colorway: 'mint_pistachio', accentColor: '#00E5FF', cartWidth: 1.24, hasCanopy: false, openAmount: 0.30, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_menu_chalkboard',
    'wooden_bistro_table',
    'park_trash_bin',
    'striped_cafe_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_cream', 'mint_pistachio', 'sunset_sorbet'], 'strawberry_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.94, 1.32, 1.12);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasCanopy, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    strawberry_cream: {
      body: '#FFF6E5', stripeA: '#E0536B', stripeB: '#FFF6E5',
      trim: '#D4A24C', steel: '#C2CDD8', wood: '#9C6B3F',
      tire: '#2E333B', scoopA: '#FF8FA3', scoopB: '#FFF2CC', scoopC: '#8ED6A3',
      glow: '#FF9E2C', plaqueBg: '#4A2330'
    },
    mint_pistachio: {
      body: '#EAF7F1', stripeA: '#3B9E7A', stripeB: '#FFF8EB',
      trim: '#D4A24C', steel: '#B8C4D0', wood: '#8B5E38',
      tire: '#2E333B', scoopA: '#8ED6A3', scoopB: '#FFF4D4', scoopC: '#7B4F35',
      glow: '#FFF2A6', plaqueBg: '#1F4236'
    },
    sunset_sorbet: {
      body: '#FFF4E0', stripeA: '#EB7834', stripeB: '#FFF6E5',
      trim: '#D9A74A', steel: '#B8C4D0', wood: '#9C6B3F',
      tire: '#2E333B', scoopA: '#FFA94D', scoopB: '#FF6B8B', scoopC: '#FFE066',
      glow: '#FF9E2C', plaqueBg: '#4D2B19'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.68 * S;
  const rWheel = 0.25 * S;
  const tireThick = 0.044 * S;
  const chassisBotY = 0.24 * S;
  const lowerH = 0.30 * S;
  const upperH = 0.27 * S;
  const upperBotY = chassisBotY + lowerH - 0.004 * S;
  const counterY = upperBotY + upperH;
  const wellBorderX = 0.068 * S;
  const wellBorderZ = 0.072 * S;
  const wellInnerW = cartW - wellBorderX * 2;
  const wellInnerD = cartD - wellBorderZ * 2;
  const deckSplitX = cartW * 0.16;
  const lidW = (cartW * 0.5 - wellBorderX * 0.65) + deckSplitX;
  const lidCenterX = (-cartW * 0.5 + wellBorderX * 0.65 + deckSplitX) * 0.5;
  const lidD = wellInnerD + 0.044 * S;
  const lidThick = 0.046 * S;
  const lidHingeZ = -lidD * 0.5;
  const wheelX = cartW * 0.5 + 0.078 * S;
  const wheelZ = 0.06 * S;
  const poleX = cartW * 0.455;
  const poleZ = cartD * 0.445;
  const canopyEaveY = counterY + 1.04 * S;
  const canopyRidgeY = canopyEaveY + 0.24 * S;
  const drawerW = cartW * 0.36;
  const drawerH = 0.125 * S;
  const drawerD = 0.28 * S;
  const drawerStroke = 0.22 * S;

  const L = strictLayout({
    S, cartW, cartD, rWheel, tireThick, chassisBotY, lowerH, upperH,
    upperBotY, counterY, wellBorderX, wellBorderZ, wellInnerW, wellInnerD,
    deckSplitX, lidW, lidCenterX, lidD, lidThick, lidHingeZ,
    wheelX, wheelZ, poleX, poleZ, canopyEaveY, canopyRidgeY,
    drawerW, drawerH, drawerD, drawerStroke, hasCanopy
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matStripeA = makeMat('mat_cart_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_cart_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
    color: pal.tire, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matScoopA = makeMat('mat_cart_scoop_a', 'organic_skin', {
    color: pal.scoopA, roughness: 0.48, metalness: 0.02
  });
  const matScoopB = makeMat('mat_cart_scoop_b', 'secondary_trim', {
    color: pal.scoopB, roughness: 0.48, metalness: 0.02
  });
  const matScoopC = makeMat('mat_cart_scoop_c', 'cloth_accent', {
    color: pal.scoopC, roughness: 0.48, metalness: 0.02
  });
  const matCherry = makeMat('mat_cart_cherry', 'secondary_trim', {
    color: '#D62839', roughness: 0.14, metalness: 0.06
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_stripe_a) matByName.mat_cart_stripe_a.color.set(p.stripeA);
    if (matByName.mat_cart_stripe_b) matByName.mat_cart_stripe_b.color.set(p.stripeB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.trim);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_scoop_a) matByName.mat_cart_scoop_a.color.set(p.scoopA);
    if (matByName.mat_cart_scoop_b) matByName.mat_cart_scoop_b.color.set(p.scoopB);
    if (matByName.mat_cart_scoop_c) matByName.mat_cart_scoop_c.color.set(p.scoopC);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(g);
      setDayEmissive(matByName.mat_cart_glow, g, 0.20);
      setNightEmissive(matByName.mat_cart_glow, g, 1.55);
    }
  });

  // 1. Primary Cabinet Hull (Stepped Lower Chassis + True Hollow Upper Freezer Well)
  const lowerBodyGeo = makeRoundedBox(L.cartW - 0.018 * S, L.lowerH, L.cartD - 0.018 * S, 0.022 * S, 2, smoothVal, 1.02);
  const lowerBody = markNamedPart(makeMesh('cart_lower_chassis', lowerBodyGeo, matBody));
  lowerBody.position.set(0, L.chassisBotY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);
  lowerBodyGeo.dispose();

  const upperBodyGeo = makeRecessedPanel(
    L.cartW, L.upperH, L.cartD,
    L.wellBorderX, L.upperH * 0.80, 0.016 * S,
    { upAxis: '+y' }
  );
  const upperBody = markNamedPart(makeMesh('cart_freezer_body', upperBodyGeo, matBody));
  upperBody.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
  animGroup.add(upperBody);
  upperBodyGeo.dispose();

  // Waist belt molding & lower chrome bumper rail
  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.018 * S, 0.036 * S, L.cartD + 0.018 * S, 0.012 * S, 2, 2.5));
  const waistTrim = markNamedPart(makeMesh('cart_waist_trim', waistTrimGeo, matStripeA));
  waistTrim.position.set(0, L.upperBotY + 0.004 * S, 0);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.014 * S, 0.032 * S, L.cartD + 0.014 * S, 0.010 * S, 1, 2.6));
  const baseSkirt = makeMesh('cart_base_skirt', baseSkirtGeo, matBrass);
  baseSkirt.position.set(0, L.chassisBotY + 0.014 * S, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  // Decorative corner pilasters + 1.5x brass rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.lowerH + L.upperH - 0.02 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pil = makeMesh(`cart_corner_trim_${tag}`, pilasterGeo, matBrass);
      pil.position.set(sx * (L.cartW * 0.5 - 0.006 * S), L.chassisBotY + (L.lowerH + L.upperH) * 0.5, sz * (L.cartD * 0.5 - 0.006 * S));
      animGroup.add(pil);

      const riv = makeMesh(`cart_corner_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.cartW * 0.5 - 0.008 * S), L.upperBotY + 0.004 * S, sz * (L.cartD * 0.5 + 0.012 * S));
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Right-side stainless steel serving deck covering right portion of well
  const deckW = (L.cartW * 0.5 - L.deckSplitX) + 0.006 * S;
  const deckCenterX = (L.deckSplitX + L.cartW * 0.5) * 0.5;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, 0.024 * S, L.cartD + 0.012 * S, 0.008 * S, 2, 2.5));
  const servingDeck = markNamedPart(makeMesh('cart_serving_deck', deckGeo, matSteel));
  servingDeck.position.set(deckCenterX, L.counterY + 0.008 * S, 0);
  animGroup.add(servingDeck);
  deckGeo.dispose();

  // Front Menu Plaque (strictly mounted in front of cabinet via mountOnBounds + mountSurfaceDecal)
  const plaqueW = L.cartW * 0.56;
  const plaqueH = 0.21 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('cart_front_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, upperBody, '+z', 0.004 * S, [0, -0.02 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matMenuDecal = makeCanvasDecal('mat_cart_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C068';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GELATO', w * 0.5, h * 0.36, w - 64);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BERRY  •  VANILLA  •  MINT', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

  mountSurfaceDecal('cart_menu_sign', plaqueFrame, matMenuDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const menuGlowStrip = makeMesh('cart_menu_glow_strip', makeRoundedBox(plaqueW * 0.84, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matGlow, false);
  menuGlowStrip.position.set(0, L.upperBotY - 0.022 * S, L.cartD * 0.5 + 0.012 * S);
  animGroup.add(menuGlowStrip);

  // 2. Interior Gelato Pans & Swirled Scoops inside Hollow Freezer Well
  const wellFloorY = L.upperBotY + L.upperH * 0.24;
  const panW = (L.lidW - 0.09 * S) * 0.46;
  const panD = (L.wellInnerD - 0.06 * S) * 0.46;
  const panH = 0.09 * S;
  const panGeo = makeRecessedPanel(panW, panH, panD, 0.014 * S, panH * 0.72, 0.005 * S, { upAxis: '+y' });
  const scoopMats = [matScoopA, matScoopB, matScoopC, matScoopA];
  let panIdx = 0;
  for (const pxSgn of [-1, 1]) {
    for (const pzSgn of [-1, 1]) {
      const px = L.lidCenterX + pxSgn * (panW * 0.54);
      const pz = pzSgn * (panD * 0.54);
      const pan = makeMesh(`cart_gelato_pan_${panIdx + 1}`, panGeo, matSteel);
      pan.position.set(px, wellFloorY + panH * 0.5, pz);
      animGroup.add(pan);

      const swirlGeo = makeSmoothBlob(Math.min(panW, panD) * 0.38, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.12, scaleY: 0.55, scaleZ: 1.02, seed: 11 + panIdx * 7
      });
      const swirl = makeMesh(`cart_gelato_mound_${panIdx + 1}`, swirlGeo, scoopMats[panIdx]);
      swirl.position.set(px, wellFloorY + panH * 0.86, pz);
      animGroup.add(swirl);
      swirlGeo.dispose();
      panIdx++;
    }
  }
  panGeo.dispose();

  // Ice cream scoop resting in pan 1
  const scoopHandle = makeStrutBetween(
    'cart_ice_scoop_handle',
    [L.lidCenterX - panW * 0.54, wellFloorY + panH * 0.90, -panD * 0.54],
    [L.lidCenterX - panW * 0.24, wellFloorY + panH * 1.18, -panD * 0.30],
    0.008 * S, matSteel, { parent: animGroup, embed: 0.006 * S }
  );
  scoopHandle.castShadow = true;

  // 3. Hinged Insulated Freezer Lid (Zeroed Rest Pose + Full-Arc Canopy Clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lidCenterX, L.counterY + 0.006 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.014 * S, 2, 2.4));
  const lidBase = markNamedPart(makeMesh('cart_freezer_lid', lidBaseGeo, matSteel));
  lidBase.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidBase);
  lidBaseGeo.dispose();

  const lidCapGeo = makeRoundedBox(L.lidW - 0.048 * S, 0.014 * S, L.lidD - 0.048 * S, 0.006 * S, 1, 2.5);
  const lidCap = makeMesh('cart_freezer_lid_cap', lidCapGeo, matBody);
  lidCap.position.set(0, L.lidThick + 0.004 * S, L.lidD * 0.5);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  // Chunky vintage lid lift handle + twin rear brass hinges
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.022 * S, 0.008 * S, 1, 2.4));
  const lidHandle = makeMesh('cart_lid_handle', handleBarGeo, matBrass);
  lidHandle.position.set(0, L.lidThick + 0.036 * S, L.lidD - 0.048 * S);
  lidOffset.add(lidHandle);
  handleBarGeo.dispose();
  for (const hx of [-0.062 * S, 0.062 * S]) {
    makeStrutBetween(`cart_lid_handle_post_${hx > 0 ? 'l' : 'r'}`, [hx, L.lidThick - 0.004 * S, L.lidD - 0.048 * S], [hx, L.lidThick + 0.036 * S, L.lidD - 0.048 * S], 0.009 * S, matBrass, { parent: lidOffset, embed: 0.006 * S });
  }
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  for (const [hIdx, hx] of [[-L.lidW * 0.32], [L.lidW * 0.32]].entries()) {
    const hng = makeMesh(`cart_lid_hinge_${hIdx + 1}`, hingeGeo, matBrass);
    hng.position.set(hx[0], 0.006 * S, 0.004 * S);
    lidOffset.add(hng);
  }
  hingeGeo.dispose();

  // 4. Asymmetric Serving Counter Props (+X Deck: Acrylic Cone Dispenser + Waffle Cones + Brass Bell)
  const dispenserX = deckCenterX + 0.015 * S;
  const dispenserZ = -0.06 * S;
  const dispenserBase = makeMesh('cart_cone_base', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.022 * S], [0, 0.022 * S]], 14), matBrass);
  dispenserBase.position.set(dispenserX, L.counterY + 0.020 * S, dispenserZ);
  animGroup.add(dispenserBase);

  const acrylicCyl = makeMesh('cart_cone_shield', new THREE.CylinderGeometry(0.082 * S, 0.082 * S, 0.22 * S, 16, 1, false), matGlass, false);
  acrylicCyl.position.set(dispenserX, L.counterY + 0.142 * S, dispenserZ);
  animGroup.add(acrylicCyl);

  const dispenserLid = makeMesh('cart_cone_lid', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.084 * S, 0.018 * S], [0.020 * S, 0.032 * S], [0, 0.036 * S]], 14), matBrass);
  dispenserLid.position.set(dispenserX, L.counterY + 0.250 * S, dispenserZ);
  animGroup.add(dispenserLid);

  const coneGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.12 * S], [0.032 * S, 0.135 * S], [0, 0.135 * S]], 10);
  for (const [ci, ox, oz] of [[1, -0.024, -0.012], [2, 0.024, 0.016]]) {
    const cMesh = makeMesh(`cart_waffle_cone_${ci}`, coneGeo, matWood);
    cMesh.position.set(dispenserX + ox * S, L.counterY + 0.044 * S, dispenserZ + oz * S);
    cMesh.rotation.set(0.08 * (ci === 1 ? 1 : -1), 0, 0.06 * (ci === 1 ? -1 : 1));
    animGroup.add(cMesh);
  }
  coneGeo.dispose();

  const bellMesh = makeMesh('cart_service_bell', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.038 * S, 0.012 * S], [0.032 * S, 0.032 * S], [0.014 * S, 0.044 * S], [0, 0.052 * S]], 12), matBrass);
  bellMesh.position.set(deckCenterX + 0.02 * S, L.counterY + 0.020 * S, 0.18 * S);
  animGroup.add(bellMesh);

  // 5. Rear Vendor Side (-Z): Sliding Cash Drawer (prismatic_slide) + Compressor Louvers + Push Handle
  const drawerCenterX = -L.cartW * 0.22;
  const drawerY = L.chassisBotY + L.lowerH * 0.58;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerCenterX, drawerY, -L.cartD * 0.5 + 0.018 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('cart_cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFace = makeMesh('cart_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matBody);
  drawerFace.position.set(0, 0, -0.008 * S);
  const drawerPull = makeMesh('cart_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  // Rear refrigeration louver vent panel (right-rear, prevents blank back)
  const ventW = L.cartW * 0.34;
  const ventH = 0.16 * S;
  const ventBay = markNamedPart(makeMesh('cart_rear_vent_bay', makeRecessedPanel(ventW, ventH, 0.032 * S, 0.018 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matSteel));
  ventBay.position.set(L.cartW * 0.24, drawerY, -L.cartD * 0.5 + 0.004 * S);
  animGroup.add(ventBay);
  const slatGeo = makeRoundedBox(ventW - 0.044 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (let si = 0; si < 4; si++) {
    const slat = makeMesh(`cart_rear_vent_slat_${si + 1}`, slatGeo, matBrass);
    slat.position.set(L.cartW * 0.24, drawerY - 0.048 * S + si * 0.032 * S, -L.cartD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear Brass Push-Handle Bar
  const handleY = L.counterY + 0.06 * S;
  const handleZ = -L.cartD * 0.5 - 0.15 * S;
  const handleHalfW = L.cartW * 0.38;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cart_push_arm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * handleHalfW, L.counterY - 0.04 * S, -L.cartD * 0.5 + 0.02 * S],
      [sgn * handleHalfW, handleY, handleZ],
      0.015 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
    );
  }
  const pushBarGeo = makeLatheProfile([
    [0, -handleHalfW - 0.02 * S],
    [0.020 * S, -handleHalfW - 0.02 * S],
    [0.023 * S, 0],
    [0.020 * S, handleHalfW + 0.02 * S],
    [0, handleHalfW + 0.02 * S]
  ], 12);
  const pushBar = markNamedPart(makeMesh('cart_push_handle_bar', pushBarGeo, matWood));
  pushBar.rotation.z = -Math.PI * 0.5;
  pushBar.position.set(0, handleY, handleZ);
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  // 6. Spoked Vintage Pushcart Wheels + Steel Axle + Rear Brass Support Legs
  makeStrutBetween(
    'cart_wheel_axle',
    [-L.wheelX - 0.02 * S, L.rWheel, L.wheelZ],
    [L.wheelX + 0.02 * S, L.rWheel, L.wheelZ],
    0.018 * S, matSteel, { parent: animGroup, embed: 0.01 * S }
  );
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `cart_axle_hanger_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.cartW * 0.40), L.chassisBotY + 0.03 * S, L.wheelZ],
      [sgn * (L.cartW * 0.40), L.rWheel, L.wheelZ],
      0.020 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
    );
  }

  const tireGeo = new THREE.TorusGeometry(L.rWheel - L.tireThick * 0.5, L.tireThick * 0.5, 10, 24);
  tireGeo.rotateY(Math.PI * 0.5);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - L.tireThick * 1.08, 0.013 * S, 8, 22);
  rimGeo.rotateY(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.028 * S], [0.042 * S, -0.028 * S], [0.046 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.036 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matTire);
    const rim = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matBrass);
    const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wheelPivot.add(tire, rim, hub);

    const spokeOuterR = L.rWheel - L.tireThick * 1.05;
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2;
      makeStrutBetween(
        `cart_wheel_spoke_${tag}_${k + 1}`,
        [0, 0, 0],
        [0, Math.cos(ang) * spokeOuterR, Math.sin(ang) * spokeOuterR],
        0.007 * S, matSteel, { parent: wheelPivot, embed: 0.008 * S, radialSeg: 6 }
      );
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();

  // Two Rear Turned Support Legs + Cross Stretcher (touch y = 0 cleanly)
  const legH = L.chassisBotY + 0.024 * S;
  const legZ = -L.cartD * 0.34;
  const legX = L.cartW * 0.36;
  const legGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.017 * S, 0.032 * S], [0.022 * S, legH], [0, legH]
  ], 10);
  for (const sgn of [-1, 1]) {
    const leg = markNamedPart(makeMesh(`cart_support_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matBrass));
    leg.position.set(sgn * legX, 0, legZ);
    animGroup.add(leg);
  }
  legGeo.dispose();
  makeStrutBetween('cart_leg_stretcher', [-legX, 0.11 * S, legZ], [legX, 0.11 * S, legZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.014 * S });

  // 7. Optional Striped Vintage Canopy + Fairy String Bulbs + Rooftop Ice Cream Cone Signifier
  let canopyGroup = null;
  if (hasCanopy) {
    canopyGroup = makeGroup('cart_canopy_assembly');
    animGroup.add(canopyGroup);

    const poleH = L.canopyEaveY - L.counterY + 0.03 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.025 * S], [0.015 * S, 0.035 * S], [0.015 * S, poleH], [0, poleH]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pole = makeMesh(`cart_canopy_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matBrass);
        pole.position.set(sx * L.poleX, L.counterY - 0.015 * S, sz * L.poleZ);
        canopyGroup.add(pole);
      }
    }
    poleGeo.dispose();

    // Pitched striped awning roof panels (6 alternating color stripes across X)
    const canopyW = L.cartW + 0.24 * S;
    const canopyHalfD = L.cartD * 0.5 + 0.16 * S;
    const roofRise = L.canopyRidgeY - L.canopyEaveY;
    const slopeLen = Math.hypot(canopyHalfD, roofRise) + 0.016 * S;
    const slopeAng = Math.atan2(roofRise, canopyHalfD);
    const stripeCount = 6;
    const stripeW = canopyW / stripeCount;
    const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripeW - 0.004 * S, 0.032 * S, slopeLen, 0.008 * S, 1, 2.4));

    for (let i = 0; i < stripeCount; i++) {
      const sx = -canopyW * 0.5 + (i + 0.5) * stripeW;
      const matSt = i % 2 === 0 ? matStripeA : matStripeB;
      for (const sideZ of [-1, 1]) {
        const panel = makeMesh(`cart_awning_stripe_${i + 1}_${sideZ > 0 ? 'f' : 'b'}`, stripeGeo, matSt);
        panel.position.set(sx, (L.canopyEaveY + L.canopyRidgeY) * 0.5, sideZ * canopyHalfD * 0.5);
        panel.rotation.x = sideZ * slopeAng;
        canopyGroup.add(panel);
      }
    }
    stripeGeo.dispose();

    // Ridge beam + gable end-caps
    const ridgeBeam = markNamedPart(makeMesh('cart_canopy_ridge', bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.02 * S, 0.042 * S, 0.052 * S, 0.012 * S, 1, 2.5)), matBrass));
    ridgeBeam.position.set(0, L.canopyRidgeY + 0.010 * S, 0);
    canopyGroup.add(ridgeBeam);

    const gablePts = [[-canopyHalfD + 0.015 * S, 0], [canopyHalfD - 0.015 * S, 0], [0, roofRise - 0.008 * S]];
    const gableGeo = makeBeveledExtrude(gablePts, 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
      const gable = makeMesh(`cart_canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matBody);
      gable.position.set(sgn * (canopyW * 0.5 - 0.028 * S), L.canopyEaveY + 0.006 * S, 0);
      canopyGroup.add(gable);
    }
    gableGeo.dispose();

    // Scalloped front & rear awning valances
    const scallopCount = 6;
    const scallopGeo = makeRoundedBox(stripeW - 0.008 * S, 0.115 * S, 0.020 * S, 0.010 * S, 1, 2.2);
    for (let i = 0; i < scallopCount; i++) {
      const sx = -canopyW * 0.5 + (i + 0.5) * stripeW;
      const matSc = i % 2 === 0 ? matStripeA : matStripeB;
      for (const sideZ of [-1, 1]) {
        const sc = makeMesh(`cart_valance_${i + 1}_${sideZ > 0 ? 'f' : 'b'}`, scallopGeo, matSc);
        sc.position.set(sx, L.canopyEaveY - 0.048 * S, sideZ * (canopyHalfD - 0.008 * S));
        canopyGroup.add(sc);
      }
    }
    scallopGeo.dispose();

    // Localized warm fairy bulbs tucked under front & rear canopy eaves
    const bulbGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    for (let bi = 0; bi < 5; bi++) {
      const bx = -canopyW * 0.38 + (bi / 4) * (canopyW * 0.76);
      for (const sideZ of [-1, 1]) {
        const bulb = makeMesh(`cart_fairy_bulb_${bi + 1}_${sideZ > 0 ? 'f' : 'b'}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.canopyEaveY - 0.032 * S, sideZ * (canopyHalfD - 0.032 * S));
        canopyGroup.add(bulb);
      }
    }
    bulbGeo.dispose();

    // Asymmetric Rooftop Hero Signifier: Giant Sculpted Ice Cream Cone on +X Ridge
    const topperX = L.cartW * 0.24;
    const topperBaseY = L.canopyRidgeY + 0.026 * S;
    const topperPedestal = makeMesh('cart_topper_pedestal', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.028 * S], [0, 0.028 * S]], 12), matBrass);
    topperPedestal.position.set(topperX, topperBaseY, 0);
    canopyGroup.add(topperPedestal);

    const topperConeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.015 * S], [0.088 * S, 0.24 * S], [0.094 * S, 0.26 * S], [0, 0.26 * S]], 14);
    const topperCone = markNamedPart(makeMesh('cart_topper_cone', topperConeGeo, matWood));
    topperCone.position.set(topperX, topperBaseY + 0.018 * S, 0);
    topperCone.rotation.z = -0.14;
    canopyGroup.add(topperCone);
    topperConeGeo.dispose();

    const scoopBotGeo = makeSmoothBlob(0.105 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.2, scaleX: 1.04, scaleY: 0.90, scaleZ: 1.04, seed: 31 });
    const scoopBot = makeMesh('cart_topper_scoop_bot', scoopBotGeo, matScoopA);
    scoopBot.position.set(topperX + 0.036 * S, topperBaseY + 0.30 * S, 0);
    const scoopTopGeo = makeSmoothBlob(0.082 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.5, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 47 });
    const scoopTop = makeMesh('cart_topper_scoop_top', scoopTopGeo, matScoopB);
    scoopTop.position.set(topperX + 0.052 * S, topperBaseY + 0.42 * S, 0);
    const cherry = makeMesh('cart_topper_cherry', new THREE.SphereGeometry(0.028 * S, 10, 8), matCherry);
    cherry.position.set(topperX + 0.064 * S, topperBaseY + 0.505 * S, 0.012 * S);
    canopyGroup.add(scoopBot, scoopTop, cherry);
    scoopBotGeo.dispose();
    scoopTopGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [deckCenterX, L.counterY + 0.020 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.lidCenterX, wellFloorY + panH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([lowerBody, upperBody, servingDeck], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_cart_canopy',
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