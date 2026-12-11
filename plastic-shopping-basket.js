// Asset: plastic_shopping_basket | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tapered injection-molded retail basket with open lattice ribs, twin hinged carry handles, RFID clip & optional grocery haul.
export const meta = {
  id: 'plastic_shopping_basket',
  name: 'Plastic Shopping Basket',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'carry_handles', 'customizable_colorway'],
  sceneTags: ['retail', 'supermarket', 'basket', 'shopping', 'grocery', 'plastic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor inside the basket cavity for grocery items or pickups',
    slot_1: 'Left interior compartment slot for boxed or bottled retail goods',
    slot_2: 'Right interior compartment slot for produce or packaged items',
    top_stack: 'Upper rim plane for nesting another basket or placing small items when empty'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'supermarket_red',
      options: ['supermarket_red', 'fresh_mart_green', 'ocean_blue', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.49,
      min: 0.40,
      max: 0.58,
      step: 0.03
    },
    hasGroceries: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handleRaise: {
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
      label: 'Classic Red Basket',
      values: { colorway: 'supermarket_red', accentColor: '', basketWidth: 0.49, hasGroceries: true, handleRaise: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basket',
      values: { colorway: 'ocean_blue', accentColor: '', basketWidth: 0.40, hasGroceries: false, handleRaise: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family Haul Carry',
      values: { colorway: 'fresh_mart_green', accentColor: '', basketWidth: 0.58, hasGroceries: true, handleRaise: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Smart-Checkout',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', basketWidth: 0.52, hasGroceries: true, handleRaise: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Carrier',
      values: { colorway: 'supermarket_red', accentColor: '#FF9E2C', basketWidth: 0.55, hasGroceries: false, handleRaise: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'supermarket_shopping_cart',
    'retail_price_scanner',
    'grocery_display_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['supermarket_red', 'fresh_mart_green', 'ocean_blue', 'midnight_slate'], 'supermarket_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.40, 0.58, 0.49);
  const hasGroceries = options.hasGroceries !== undefined ? Boolean(options.hasGroceries) : true;
  const handleRaise = clamp(options.handleRaise, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, basketWidth, hasGroceries, handleRaise, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    supermarket_red:  { body: '#D1343E', trim: '#B3242E', grip: '#2D323A', metal: '#B8C4D0', badge: '#FFF6E5', led: '#00E5FF' },
    fresh_mart_green: { body: '#2F9456', trim: '#227241', grip: '#2B3338', metal: '#B8C4D0', badge: '#FFF6E5', led: '#FF9E2C' },
    ocean_blue:       { body: '#2B6FD6', trim: '#1E54AD', grip: '#2B313B', metal: '#C2CDD8', badge: '#F2F7FC', led: '#00E5FF' },
    midnight_slate:   { body: '#3C4452', trim: '#2A303B', grip: '#1D2129', metal: '#C4CFD9', badge: '#E6EEF7', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.supermarket_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const topW = basketWidth * S;
  const topD = 0.34 * S;
  const botW = topW * 0.80;
  const botD = topD * 0.78;
  const skidH = 0.012 * S;
  const floorH = 0.018 * S;
  const wallH = 0.22 * S;
  const rimH = 0.024 * S;
  const rimOverhang = 0.016 * S;
  const floorTopY = skidH + floorH;
  const rimY = floorTopY + wallH;
  const rimTopY = rimY + rimH * 0.5;
  const wallThick = 0.014 * S;
  const lugZ = 0.036 * S;
  const handleHalfW = topW * 0.5 + rimOverhang + 0.014 * S;
  const armLen = topD * 0.5 + rimOverhang - lugZ + 0.018 * S;
  const rBail = 0.009 * S;
  const rPin = 0.008 * S;

  const L = strictLayout({
    S, topW, topD, botW, botD, skidH, floorH, wallH, rimH, rimOverhang,
    floorTopY, rimY, rimTopY, wallThick, lugZ, handleHalfW, armLen, rBail, rPin,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_basket_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.32
  });
  const matTrim = makeMat('mat_basket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matGrip = makeMat('mat_handle_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_basket_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRfidBody = makeMat('mat_rfid_housing', 'secondary_trim', {
    color: '#2A2F38', roughness: 0.52, metalness: 0.06
  });
  const matLed = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCarton = makeMat('mat_grocery_carton', 'cloth_accent', { color: '#F5EFE2', roughness: 0.72, metalness: 0.02 });
  const matCartonBlue = makeMat('mat_grocery_carton_cap', 'primary_surface', { color: '#2F6FD6', roughness: 0.38, metalness: 0.04 });
  const matBread = makeMat('mat_grocery_bread', 'wood_natural', { color: '#C88946', roughness: 0.84, metalness: 0.02, microKind: 'cork' });
  const matTinWrap = makeMat('mat_grocery_tin_wrap', 'cloth_accent', { color: '#D6453A', roughness: 0.54, metalness: 0.02 });
  const matApple = makeMat('mat_grocery_apple', 'organic_skin', { color: '#C93B4B', roughness: 0.30, metalness: 0.04 });
  const matOrange = makeMat('mat_grocery_orange', 'organic_skin', { color: '#EC8A24', roughness: 0.62, metalness: 0.02 });
  const matLeaf = makeMat('mat_grocery_leaf', 'cloth_accent', { color: '#429B46', roughness: 0.66, metalness: 0.02 });
  const matCereal = makeMat('mat_grocery_cereal', 'secondary_trim', { color: '#E8B838', roughness: 0.76, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.supermarket_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_basket_body) matByName.mat_basket_body.color.set(p.body);
    if (matByName.mat_basket_trim) matByName.mat_basket_trim.color.set(p.trim);
    if (matByName.mat_handle_grip) matByName.mat_handle_grip.color.set(p.grip);
    if (matByName.mat_basket_metal) matByName.mat_basket_metal.color.set(p.metal);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(gHex);
      setDayEmissive(matByName.mat_rfid_led, gHex, 0.22);
      setNightEmissive(matByName.mat_rfid_led, gHex, 1.55);
    }
  });

  // Floor deck, corner skids, and interior drainage slats
  const floorGeo = makeRoundedBox(L.botW, L.floorH, L.botD, 0.016 * S, 2, L.smoothness);
  const floorMesh = markNamedPart(makeMesh('basket_floor', floorGeo, matBody));
  floorMesh.position.set(0, L.skidH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const skidGeo = makeRoundedBox(0.068 * S, L.skidH + 0.006 * S, 0.056 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const skid = makeMesh(`basket_skid_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, skidGeo, matTrim);
      skid.position.set(sx * (L.botW * 0.5 - 0.052 * S), (L.skidH + 0.006 * S) * 0.5, sz * (L.botD * 0.5 - 0.044 * S));
      animGroup.add(skid);
    }
  }
  skidGeo.dispose();

  const floorRibGeo = makeRoundedBox(L.botW - 0.055 * S, 0.006 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (const [ri, rz] of [[-0.065, -0.065], [0, 0], [0.065, 0.065]].entries()) {
    const fRib = makeMesh(`basket_floor_rib_${ri + 1}`, floorRibGeo, matTrim);
    fRib.position.set(0, L.floorTopY + 0.002 * S, rz[0] * S);
    animGroup.add(fRib);
  }
  floorRibGeo.dispose();

  // Helper to evaluate flared wall coordinates along height u in [0, 1]
  const wallX = (u) => (L.botW + (L.topW - L.botW) * u) * 0.5;
  const wallZ = (u) => (L.botD + (L.topD - L.botD) * u) * 0.5;
  const wallY = (u) => L.floorTopY + L.wallH * u;
  const tiltFB = Math.atan2((L.topD - L.botD) * 0.5, L.wallH);
  const tiltLR = Math.atan2((L.topW - L.botW) * 0.5, L.wallH);

  // 4 Tapered Corner Posts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pBot = [sx * (wallX(0) - 0.010 * S), wallY(0) - 0.008 * S, sz * (wallZ(0) - 0.010 * S)];
      const pTop = [sx * (wallX(1) - 0.010 * S), wallY(1) + 0.008 * S, sz * (wallZ(1) - 0.010 * S)];
      const post = markNamedPart(makeStrutBetween(`basket_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, [0.015 * S, 0.017 * S], matBody, {
        embed: 0.008 * S, radialSeg: 10, parent: animGroup
      }));
      post.userData.aoOccluder = false;
    }
  }

  // Lower solid skirt bands + mid horizontal reinforcement rails (front/back & left/right)
  const skirtH = L.wallH * 0.28;
  const skirtU = 0.14;
  const midU = 0.56;
  const fbSkirtGeo = makeRoundedBox(wallX(skirtU) * 2 - 0.014 * S, skirtH, L.wallThick, 0.005 * S, 1, 2.5);
  const fbMidGeo = makeRoundedBox(wallX(midU) * 2 - 0.012 * S, 0.018 * S, L.wallThick + 0.004 * S, 0.005 * S, 1, 2.5);
  const lrSkirtGeo = makeRoundedBox(L.wallThick, skirtH, wallZ(skirtU) * 2 - 0.014 * S, 0.005 * S, 1, 2.5);
  const lrMidGeo = makeRoundedBox(L.wallThick + 0.004 * S, 0.018 * S, wallZ(midU) * 2 - 0.012 * S, 0.005 * S, 1, 2.5);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const skirt = makeMesh(`basket_skirt_${tag}`, fbSkirtGeo, matBody);
    skirt.position.set(0, wallY(skirtU), sz * wallZ(skirtU));
    skirt.rotation.x = sz * tiltFB;
    skirt.userData.aoOccluder = false;
    const midRail = makeMesh(`basket_mid_rail_${tag}`, fbMidGeo, matTrim);
    midRail.position.set(0, wallY(midU), sz * wallZ(midU));
    midRail.rotation.x = sz * tiltFB;
    midRail.userData.aoOccluder = false;
    animGroup.add(skirt, midRail);
  }
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skirt = makeMesh(`basket_skirt_${tag}`, lrSkirtGeo, matBody);
    skirt.position.set(sx * wallX(skirtU), wallY(skirtU), 0);
    skirt.rotation.z = -sx * tiltLR;
    skirt.userData.aoOccluder = false;
    const midRail = makeMesh(`basket_mid_rail_${tag}`, lrMidGeo, matTrim);
    midRail.position.set(sx * wallX(midU), wallY(midU), 0);
    midRail.rotation.z = -sx * tiltLR;
    midRail.userData.aoOccluder = false;
    animGroup.add(skirt, midRail);
  }
  fbSkirtGeo.dispose(); fbMidGeo.dispose(); lrSkirtGeo.dispose(); lrMidGeo.dispose();

  // Open-slat molded vertical ventilation ribs (front/back: 4 each flanking center plaque; left/right: 3 each)
  const fbRibFracs = [-0.72, -0.44, 0.44, 0.72];
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    for (const [idx, xf] of fbRibFracs.entries()) {
      const pA = [xf * (wallX(0.20) - 0.015 * S), wallY(0.20), sz * wallZ(0.20)];
      const pB = [xf * (wallX(0.98) - 0.015 * S), wallY(0.98), sz * wallZ(0.98)];
      const rib = makeStrutBetween(`basket_rib_${tag}_${idx + 1}`, pA, pB, [0.0075 * S, 0.0085 * S], matBody, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
      rib.userData.aoOccluder = false;
    }
  }
  const lrRibFracs = [-0.52, 0.0, 0.52];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [idx, zf] of lrRibFracs.entries()) {
      const pA = [sx * wallX(0.20), wallY(0.20), zf * (wallZ(0.20) - 0.015 * S)];
      const pB = [sx * wallX(0.98), wallY(0.98), zf * (wallZ(0.98) - 0.015 * S)];
      const rib = makeStrutBetween(`basket_rib_${tag}_${idx + 1}`, pA, pB, [0.0075 * S, 0.0085 * S], matBody, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });
      rib.userData.aoOccluder = false;
    }
  }

  // Front & Back solid center brand plaques + crisp 256px retail logo decals
  const plaqueW = L.topW * 0.28;
  const plaqueH = L.wallH * 0.68;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, L.wallThick + 0.006 * S, 0.006 * S, 2, 2.5));
  const matLogoDecal = makeCanvasDecal('mat_basket_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.body;
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MART', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#2D323A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FRESH MARKET', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.04 });

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const plaque = markNamedPart(makeMesh(`basket_plaque_${tag}`, plaqueGeo, matTrim));
    plaque.position.set(0, wallY(0.58), sz * (wallZ(0.58) + 0.002 * S));
    plaque.rotation.x = sz * tiltFB;
    plaque.userData.aoOccluder = false;
    animGroup.add(plaque);
    mountSurfaceDecal(`basket_logo_${tag}`, plaque, matLogoDecal, [plaqueW * 0.80, plaqueH * 0.56], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: plaque
    });
  }
  plaqueGeo.dispose();

  // Continuous G2-rounded rolled top rim (watertight extruded collar with hollow center)
  const rimOutHW = L.topW * 0.5 + L.rimOverhang;
  const rimOutHD = L.topD * 0.5 + L.rimOverhang;
  const rimInHW = L.topW * 0.5 - 0.012 * S;
  const rimInHD = L.topD * 0.5 - 0.012 * S;
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-rimOutHW, -rimOutHD], [rimOutHW, -rimOutHD], [rimOutHW, rimOutHD], [-rimOutHW, rimOutHD]],
    L.rimH, 0.006 * S,
    {
      axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 4, bevelSegments: 2,
      holes: [[[-rimInHW, -rimInHD], [-rimInHW, rimInHD], [rimInHW, rimInHD], [rimInHW, -rimInHD]]]
    }
  ));
  const rimMesh = markNamedPart(makeMesh('basket_top_rim', rimGeo, matBody));
  rimMesh.position.set(0, L.rimY, 0);
  rimMesh.userData.aoOccluder = false;
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Handle pivot lug bosses + stainless steel pivot pins on left (+X) & right (-X) rims
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.026 * S], [0, 0.026 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lug = makeMesh(`basket_handle_lug_${tag}`, lugGeo, matTrim);
      lug.position.set(sx * (rimOutHW + 0.004 * S), L.rimY, sz * L.lugZ);
      const pin = makeMesh(`basket_hinge_pin_${tag}`, pinGeo, matMetal);
      pin.rotation.z = -sx * Math.PI * 0.5;
      pin.position.set(sx * (rimOutHW - 0.002 * S), L.rimY, sz * L.lugZ);
      animGroup.add(lug, pin);
    }
  }
  lugGeo.dispose(); pinGeo.dispose();

  // Asymmetric retail smart-RFID checkout clip on front-right upper rim (focal accent + night LED)
  const rfidX = -L.topW * 0.34;
  const rfidZ = rimOutHD + 0.005 * S;
  const rfidBox = markNamedPart(makeMesh('basket_rfid_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matRfidBody));
  rfidBox.position.set(rfidX, L.rimY - 0.006 * S, rfidZ);
  const rfidStrap = makeMesh('basket_rfid_clamp', makeRoundedBox(0.028 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matMetal);
  rfidStrap.position.set(rfidX, L.rimTopY + 0.002 * S, rimOutHD - 0.006 * S);
  const rfidLed = makeMesh('basket_rfid_led', makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4), matLed, false);
  rfidLed.position.set(rfidX, L.rimY - 0.002 * S, rfidZ + 0.011 * S);
  animGroup.add(rfidBox, rfidStrap, rfidLed);

  // Twin articulated folding carry handles (front +Z and rear -Z)
  const raiseRad = handleRaise * (96 * Math.PI / 180);
  const buildCarryHandle = (isFront) => {
    const dir = isFront ? 1 : -1;
    const tag = isFront ? 'f' : 'b';
    const pivot = markNamedPart(mountPivotAtLocal(`handle_${tag}_pivot`, animGroup, [0, L.rimY, dir * L.lugZ], {
      role: 'handle_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: isFront ? [-96, 0] : [0, 96] },
      defaultOpenRatio: handleRaise
    }));
    const offsetGrp = makeOffsetGroup(pivot, `handle_${tag}_offset`, { rot: [-dir * raiseRad, 0, 0] });

    const hw = L.handleHalfW;
    const al = L.armLen;
    const cr = 0.036 * S;
    const bailPts = [
      [hw, 0, 0],
      [hw, 0, dir * (al - cr)],
      [hw - cr * 0.35, 0, dir * (al - cr * 0.28)],
      [hw - cr, 0, dir * al],
      [0, 0, dir * al],
      [-(hw - cr), 0, dir * al],
      [-(hw - cr * 0.35), 0, dir * (al - cr * 0.28)],
      [-hw, 0, dir * (al - cr)],
      [-hw, 0, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, L.rBail, 28, 10, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh(`basket_handle_bail_${tag}`, bailGeo, matTrim));
    offsetGrp.add(bailMesh);
    bailGeo.dispose();

    const gripW = L.topW * 0.34;
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(gripW, 0.024 * S, 0.026 * S, 0.010 * S, 2, 2.3));
    const gripMesh = markNamedPart(makeMesh(`basket_handle_grip_${tag}`, gripGeo, matGrip));
    gripMesh.position.set(0, 0, dir * al);
    offsetGrp.add(gripMesh);
    gripGeo.dispose();
  };
  buildCarryHandle(true);
  buildCarryHandle(false);

  // Optional stylized grocery haul packed cleanly inside the hollow cavity
  if (hasGroceries) {
    // 1. Fresh Milk Carton (left-back)
    const milkX = -L.botW * 0.24;
    const milkZ = -L.botD * 0.14;
    const milkW = 0.078 * S;
    const milkH = 0.165 * S;
    const milkBody = markNamedPart(makeMesh('grocery_milk_carton', makeRoundedBox(milkW, milkH, milkW, 0.008 * S, 2, 2.5), matCarton));
    milkBody.position.set(milkX, L.floorTopY + milkH * 0.5 + 0.004 * S, milkZ);
    milkBody.rotation.y = 0.14;
    const milkGable = makeMesh('grocery_milk_gable', makeRoundedBox(milkW * 0.94, 0.036 * S, milkW * 0.58, 0.006 * S, 1, 2.6, 0.35), matCartonBlue);
    milkGable.position.set(milkX, L.floorTopY + milkH + 0.018 * S, milkZ);
    milkGable.rotation.y = 0.14;
    const milkCap = makeMesh('grocery_milk_cap', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 10), matCartonBlue);
    milkCap.position.set(milkX + 0.008 * S, L.floorTopY + milkH + 0.024 * S, milkZ + 0.016 * S);
    milkCap.rotation.x = 0.42;
    animGroup.add(milkBody, milkGable, milkCap);

    const matMilkDecal = makeCanvasDecal('mat_milk_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.fillRect(0, 0, w, h * 0.42);
      ctx2d.fillStyle = '#FFF8EC';
      ctx2d.fillRect(0, h * 0.42, w, h * 0.58);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MILK', w * 0.5, h * 0.22, w - 16);
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('FRESH', w * 0.5, h * 0.72, w - 16);
    }, { width: 128, height: 128, roughness: 0.45, metalness: 0.02 });
    mountSurfaceDecal('grocery_milk_decal', milkBody, matMilkDecal, [milkW * 0.80, milkH * 0.58], {
      face: '+z', surfaceOffset: 0.003 * S, parent: milkBody
    });

    // 2. Cereal / Cracker Box (center-back)
    const boxW = 0.105 * S;
    const boxH = 0.178 * S;
    const boxD = 0.056 * S;
    const cerealBox = markNamedPart(makeMesh('grocery_cereal_box', makeRoundedBox(boxW, boxH, boxD, 0.007 * S, 2, 2.5), matCereal));
    cerealBox.position.set(0.032 * S, L.floorTopY + boxH * 0.5 + 0.004 * S, -L.botD * 0.20);
    cerealBox.rotation.set(-0.06, -0.10, 0.04);
    animGroup.add(cerealBox);

    // 3. Artisan Baguette Loaf leaning diagonally on right side (macro asymmetry)
    const baguetteGeo = makeTaperedTube(
      [
        [L.botW * 0.18, L.floorTopY + 0.042 * S, -0.02 * S],
        [L.botW * 0.27, L.floorTopY + 0.145 * S, 0.005 * S],
        [L.botW * 0.35, L.floorTopY + 0.245 * S, 0.028 * S]
      ],
      [0.026 * S, 0.036 * S, 0.022 * S],
      16, 10, { capEnds: true }
    );
    const baguette = markNamedPart(makeMesh('grocery_baguette', baguetteGeo, matBread));
    animGroup.add(baguette);
    baguetteGeo.dispose();

    // 4. Tomato Soup Tin Can (front-left)
    const rCan = 0.036 * S;
    const canH = 0.098 * S;
    const canBodyGeo = makeLatheProfile([[0, 0], [rCan, 0], [rCan, canH], [0, canH]], 14);
    const canRimGeo = makeLatheProfile([[0, 0], [rCan + 0.003 * S, 0], [rCan + 0.003 * S, 0.010 * S], [0, 0.010 * S]], 14);
    const canX = -L.botW * 0.24;
    const canZ = L.botD * 0.20;
    const tinCan = markNamedPart(makeMesh('grocery_soup_can', canBodyGeo, matTinWrap));
    tinCan.position.set(canX, L.floorTopY + 0.005 * S, canZ);
    const tinTopRim = makeMesh('grocery_soup_can_top', canRimGeo, matMetal);
    tinTopRim.position.set(canX, L.floorTopY + canH - 0.003 * S, canZ);
    const tinBotRim = makeMesh('grocery_soup_can_bot', canRimGeo, matMetal);
    tinBotRim.position.set(canX, L.floorTopY + 0.004 * S, canZ);
    animGroup.add(tinCan, tinTopRim, tinBotRim);
    canBodyGeo.dispose(); canRimGeo.dispose();

    // 5. Stylized Apple & Orange (front-center & front-right)
    const rApple = 0.036 * S;
    const appleGeo = makeSmoothBlob(rApple, { wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.4, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.04, seed: 11 });
    const apple = markNamedPart(makeMesh('grocery_apple', appleGeo, matApple));
    apple.position.set(-0.012 * S, L.floorTopY + rApple + 0.003 * S, L.botD * 0.19);
    const appleLeaf = makeMesh('grocery_apple_leaf', makeRoundedBox(0.018 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4), matLeaf);
    appleLeaf.position.set(-0.004 * S, L.floorTopY + rApple * 1.94, L.botD * 0.19);
    appleLeaf.rotation.set(0.2, 0.4, 0.35);
    animGroup.add(apple, appleLeaf);
    appleGeo.dispose();

    const rOrange = 0.038 * S;
    const orangeGeo = makeSmoothBlob(rOrange, { wSeg: 12, hSeg: 8, amp: 0.03, freq: 3.0, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 23 });
    const orange = markNamedPart(makeMesh('grocery_orange', orangeGeo, matOrange));
    orange.position.set(L.botW * 0.18, L.floorTopY + rOrange + 0.003 * S, L.botD * 0.21);
    animGroup.add(orange);
    orangeGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.botW * 0.24, L.floorTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.botW * 0.24, L.floorTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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