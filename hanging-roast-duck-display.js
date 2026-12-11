// Asset: hanging_roast_duck_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Cantonese & Kopitiam Hanging Roast Duck Glass Warmer with Outward Rear Doors & Sliding Drip Drawer

export const meta = {
  id: 'hanging_roast_duck_display',
  name: 'Hanging Roast Duck Display',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['display_case', 'openable_doors', 'food_warmer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['roast_duck', 'cantonese', 'hawker', 'display_case', 'retail', 'shop', 'food', 'vinyl_chibi'],
  region: ['southeast_asia', 'east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top canopy deck center for stacking takeout boxes, chili jars, or menu cards',
    interior_socket: 'Inside lower stainless drip-pan display tray for extra roast meat platters',
    slot_1: 'Side wooden chopping block surface for cleaver or garnish bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cantonese_red',
      options: ['cantonese_red', 'kopitiam_jade', 'brass_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.90,
      max: 1.48,
      step: 0.06
    },
    duckCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 5,
      step: 1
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
      label: 'Cantonese Red Warmer',
      values: { colorway: 'cantonese_red', accentColor: '', widthSpan: 1.18, duckCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Kopitiam Case',
      values: { colorway: 'kopitiam_jade', accentColor: '', widthSpan: 0.90, duckCount: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Heritage Roastery',
      values: { colorway: 'brass_heritage', accentColor: '', widthSpan: 1.48, duckCount: 5, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Heat Glow',
      values: { colorway: 'cantonese_red', accentColor: '#FF9E2C', widthSpan: 1.24, duckCount: 4, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Jade Stall',
      values: { colorway: 'kopitiam_jade', accentColor: '#FF6B35', widthSpan: 1.08, duckCount: 4, openAmount: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'kopitiam_marble_table',
    'bamboo_dim_sum_steamer_stack',
    'hawker_noodle_soup_cart',
    'ceramic_soy_chili_condiment_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cantonese_red', 'kopitiam_jade', 'brass_heritage'], 'cantonese_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.90, 1.48, 1.18);
  const duckCount = clampInt(options.duckCount, 2, 5, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, duckCount, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cantonese_red:  { body: '#A82A32', trim: '#D4A24C', steel: '#C2CDD8', dark: '#343A44', wood: '#9C6B3F', duck: '#9A3F1B', glaze: '#C85A1E', charSiew: '#7A1F1B', lamp: '#FF9E2C' },
    kopitiam_jade:  { body: '#2E6E5E', trim: '#D9B05B', steel: '#C6D1DC', dark: '#2E363B', wood: '#B37E4C', duck: '#A4461E', glaze: '#CF6222', charSiew: '#84231E', lamp: '#FFB347' },
    brass_heritage: { body: '#5A3825', trim: '#E0B24C', steel: '#B8C4D0', dark: '#2B2F36', wood: '#7D4E2A', duck: '#8F3816', glaze: '#C2531C', charSiew: '#701B18', lamp: '#FF9526' }
  };
  const pal = PALETTES[colorway] || PALETTES.cantonese_red;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const cabW = widthSpan * S;
  const cabD = 0.56 * S;
  const footH = 0.055 * S;
  const cabH = 0.665 * S;
  const counterY = footH + cabH;
  const topThick = 0.048 * S;
  const deckTopY = counterY + topThick;
  const vitrineH = 0.68 * S;
  const headerH = 0.11 * S;
  const headerTopY = deckTopY + vitrineH + headerH;
  const postW = 0.040 * S;
  const railY = deckTopY + vitrineH - 0.065 * S;
  const doorH = vitrineH - 0.016 * S;
  const doorW = (cabW - postW * 2 - 0.012 * S) * 0.5;
  const doorHingeX = cabW * 0.5 - postW - 0.004 * S;
  const doorMidY = deckTopY + vitrineH * 0.5;
  const doorZ = -cabD * 0.5 + 0.020 * S;
  const drawerW = cabW * 0.58;
  const drawerH = 0.13 * S;
  const drawerD = cabD * 0.66;
  const drawerStroke = 0.28 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, cabH, counterY, topThick, deckTopY,
    vitrineH, headerH, headerTopY, postW, railY,
    doorH, doorW, doorHingeX, doorMidY, doorZ,
    drawerW, drawerH, drawerD, drawerStroke,
    duckCount, sm: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_cabinet_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06 });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_stainless_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matDark = makeMat('mat_rubber_dark', 'secondary_trim', { color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matWood = makeMat('mat_chopping_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02 });
  const matDuck = makeMat('mat_roast_duck', 'organic_skin', { color: pal.duck, roughness: 0.28, metalness: 0.05 });
  const matDuckGlaze = makeMat('mat_duck_glaze', 'organic_skin', { color: pal.glaze, roughness: 0.20, metalness: 0.06 });
  const matCharSiew = makeMat('mat_char_siew', 'organic_skin', { color: pal.charSiew, roughness: 0.24, metalness: 0.05 });
  const matGarnish = makeMat('mat_garnish_green', 'cloth_accent', { color: '#4E9E45', roughness: 0.62, metalness: 0.02 });
  const matPaper = makeMat('mat_frill_cream', 'cloth_accent', { color: '#FFF4DC', roughness: 0.78, metalness: 0.01 });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.05,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cantonese_red;
    const g = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_cabinet_body) matByName.mat_cabinet_body.color.set(p.body);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_stainless_steel) matByName.mat_stainless_steel.color.set(p.steel);
    if (matByName.mat_rubber_dark) matByName.mat_rubber_dark.color.set(p.dark);
    if (matByName.mat_chopping_wood) matByName.mat_chopping_wood.color.set(p.wood);
    if (matByName.mat_roast_duck) matByName.mat_roast_duck.color.set(p.duck);
    if (matByName.mat_duck_glaze) matByName.mat_duck_glaze.color.set(p.glaze);
    if (matByName.mat_char_siew) matByName.mat_char_siew.color.set(p.charSiew);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(g);
      setDayEmissive(matByName.mat_lamp_bulb, g, 0.28);
      setNightEmissive(matByName.mat_lamp_bulb, g, 1.60);
    }
  });

  // --- 1. Lower Pedestal Cabinet & Feet ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.014 * S], [0.022 * S, 0.024 * S],
    [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footPadGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0, 0.010 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.cabW * 0.5 - 0.075 * S);
      const fz = sz * (L.cabD * 0.5 - 0.075 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matSteel);
      foot.position.set(fx, 0, fz);
      const pad = makeMesh(`cabinet_foot_pad_${tag}`, footPadGeo, matDark);
      pad.position.set(fx, 0, fz);
      animGroup.add(foot, pad);
    }
  }
  footGeo.dispose(); footPadGeo.dispose();

  const cabBodyGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.058 * S, 0.024 * S, 0.014 * S, { upAxis: '+z' });
  const cabBody = markNamedPart(makeMesh('cabinet_lower_body', cabBodyGeo, matBody));
  cabBody.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabBody);
  cabBodyGeo.dispose();

  const lowerCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.cabH + 0.008 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const trim = makeMesh(`cabinet_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lowerCornerGeo, matTrim);
      trim.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.footH + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.010 * S));
      animGroup.add(trim);
    }
  }
  lowerCornerGeo.dispose();

  // Front Heritage Plaque mounted proud of wainscoting + 512px Canvas Decal
  const plaqueW = Math.min(L.cabW * 0.62, 0.72 * S);
  const plaqueH = 0.24 * S;
  const plaqueFrame = markNamedPart(makeMesh('front_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.4)), matTrim));
  mountOnBounds(plaqueFrame, cabBody, '+z', 0.002 * S, [0, 0.03 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_front_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5C1318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFD97D';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#FFE49E';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROAST DUCK', w * 0.5, h * 0.39, w - 76);
    ctx2d.fillStyle = '#F7C65E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CHAR SIEW  ·  SIU YUK', w * 0.5, h * 0.70, w - 84);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18, transparent: false });
  mountSurfaceDecal('front_sign_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Lower Ventilation Louvers & Sliding Stainless Drip/Utensil Drawer (-Z)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.56, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matDark);
    lv.position.set(0, L.footH + 0.11 * S + i * 0.044 * S, -L.cabD * 0.5 - 0.005 * S);
    lv.rotation.x = 0.25;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const drawerY = L.counterY - L.drawerH * 0.5 - 0.055 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, drawerY, -L.cabD * 0.5 + 0.012 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('rear_drip_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matSteel));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFront = makeMesh('rear_drip_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matSteel);
  drawerFront.position.set(0, 0, -0.010 * S);
  const drawerPull = makeMesh('rear_drip_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matTrim);
  drawerPull.position.set(0, 0, -0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Side Asymmetry (+X): Mounted Wooden Chopping Block & Hanging Cleaver
  const shelfW = 0.24 * S;
  const shelfD = 0.34 * S;
  const shelfX = L.cabW * 0.5 + shelfW * 0.5 - 0.010 * S;
  const shelfY = L.counterY - 0.015 * S;
  const chopBoard = markNamedPart(makeMesh('side_chopping_block', makeRoundedBox(shelfW, 0.044 * S, shelfD, 0.012 * S, 2, 2.3), matWood));
  chopBoard.position.set(shelfX, shelfY, 0.02 * S);
  animGroup.add(chopBoard);
  for (const sz of [-0.11 * S, 0.13 * S]) {
    makeStrutBetween(`side_shelf_brace_${sz > 0 ? 'f' : 'b'}`, [L.cabW * 0.5 - 0.01 * S, shelfY - 0.16 * S, sz], [shelfX + shelfW * 0.32, shelfY - 0.015 * S, sz], 0.012 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
  }
  const cleaverBlade = makeMesh('side_cleaver_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.088 * S, 0.175 * S, 0.003 * S, 1, 2.8)), matSteel);
  cleaverBlade.position.set(shelfX + 0.01 * S, shelfY + 0.042 * S, 0.03 * S);
  cleaverBlade.rotation.set(0.18, 0.22, -Math.PI * 0.42);
  const cleaverHandle = makeMesh('side_cleaver_handle', makeLatheProfile([[0, 0], [0.013 * S, 0], [0.016 * S, 0.095 * S], [0, 0.095 * S]], 10), matWood);
  cleaverHandle.position.set(shelfX + 0.01 * S, shelfY + 0.042 * S, 0.03 * S);
  cleaverHandle.rotation.set(Math.PI * 0.5 + 0.18, 0.22, 0);
  cleaverHandle.translateY(0.085 * S);
  animGroup.add(cleaverBlade, cleaverHandle);

  // --- 2. Stainless Countertop, Drip Pan & Roast Platter ---
  const counterDeck = markNamedPart(makeMesh('stainless_counter_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.042 * S, L.topThick, L.cabD + 0.042 * S, 0.014 * S, 2, 2.5)), matSteel));
  counterDeck.position.set(0, L.counterY + L.topThick * 0.5, 0);
  animGroup.add(counterDeck);

  const dripPanW = L.cabW - 0.12 * S;
  const dripPanD = L.cabD - 0.14 * S;
  const dripPan = markNamedPart(makeMesh('drip_tray_pan', makeRecessedPanel(dripPanW, 0.038 * S, dripPanD, 0.022 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matSteel));
  dripPan.position.set(0, L.deckTopY + 0.015 * S, 0);
  animGroup.add(dripPan);

  const grateBars = 5;
  for (let i = 0; i < grateBars; i++) {
    const gz = -dripPanD * 0.34 + (i / (grateBars - 1)) * dripPanD * 0.68;
    makeStrutBetween(`drip_grate_bar_${i + 1}`, [-dripPanW * 0.44, L.deckTopY + 0.020 * S, gz], [dripPanW * 0.44, L.deckTopY + 0.020 * S, gz], 0.0045 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  }

  // Char Siew strips & garnish resting on the lower grate
  const stripCount = Math.max(3, L.duckCount);
  const charGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.62, seed: 19 });
  for (let i = 0; i < stripCount; i++) {
    const t = stripCount > 1 ? i / (stripCount - 1) - 0.5 : 0;
    const strip = makeMesh(`char_siew_strip_${i + 1}`, charGeo, matCharSiew);
    strip.position.set(t * dripPanW * 0.68, L.deckTopY + 0.036 * S, 0.06 * S + (rand() - 0.5) * 0.04 * S);
    strip.rotation.y = (rand() - 0.5) * 0.35;
    animGroup.add(strip);
  }
  charGeo.dispose();

  const garnishGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.4, scaleY: 0.35, scaleZ: 1.2, seed: 31 });
  for (let i = 0; i < 4; i++) {
    const g = makeMesh(`garnish_leaf_${i + 1}`, garnishGeo, matGarnish);
    g.position.set((-0.32 + i * 0.21) * dripPanW, L.deckTopY + 0.028 * S, 0.13 * S);
    g.rotation.y = i * 0.8;
    animGroup.add(g);
  }
  garnishGeo.dispose();

  // --- 3. Upper Glass Vitrine Frame, Header & Heat Lamps ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.vitrineH + 0.016 * S, L.postW, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matSteel);
      post.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.deckTopY + L.vitrineH * 0.5, sz * (L.cabD * 0.5 - L.postW * 0.5));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const topHeader = markNamedPart(makeMesh('vitrine_top_header', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.headerH, L.cabD + 0.036 * S, 0.014 * S, 2, 2.5)), matBody));
  topHeader.position.set(0, L.deckTopY + L.vitrineH + L.headerH * 0.5, 0);
  animGroup.add(topHeader);

  const headerTrim = makeMesh('vitrine_header_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, 0.022 * S, L.cabD + 0.048 * S, 0.006 * S, 1, 2.6)), matTrim);
  headerTrim.position.set(0, L.deckTopY + L.vitrineH + 0.008 * S, 0);
  animGroup.add(headerTrim);

  const matFasciaDecal = makeCanvasDecal('mat_header_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B0E12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8BA4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF2C2';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTHENTIC ROASTERY', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 96, roughness: 0.30, metalness: 0.16, transparent: false });
  mountSurfaceDecal('header_fascia_decal', topHeader, matFasciaDecal, [L.cabW * 0.78, L.headerH * 0.66], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Overhead Heat Lamps (2 or 3 warm infrared domes)
  const lampCount = L.cabW > 1.22 * S ? 3 : 2;
  const shadeGeo = makeLatheProfile([[0, 0.062 * S], [0.024 * S, 0.062 * S], [0.056 * S, 0.012 * S], [0.052 * S, 0], [0.020 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const rBulb = 0.026 * S;
  const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
  for (let i = 0; i < lampCount; i++) {
    const lx = lampCount === 2 ? (i === 0 ? -L.cabW * 0.24 : L.cabW * 0.24) : (-L.cabW * 0.30 + i * L.cabW * 0.30);
    const shade = makeMesh(`heat_lamp_shade_${i + 1}`, shadeGeo, matTrim);
    shade.position.set(lx, L.deckTopY + L.vitrineH - 0.048 * S, 0.06 * S);
    const bulb = makeMesh(`heat_lamp_bulb_${i + 1}`, bulbGeo, matLamp, false);
    bulb.position.set(lx, L.deckTopY + L.vitrineH - 0.036 * S, 0.06 * S);
    animGroup.add(shade, bulb);
  }
  shadeGeo.dispose(); bulbGeo.dispose();

  // Front & Side Tempered Glass Panes (FrontSide, depthWrite: false)
  const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.cabW - L.postW * 1.9, L.vitrineH - 0.018 * S, 0.010 * S, 0.002 * S, 1, 2.8), matGlass, false));
  frontGlass.position.set(0, L.deckTopY + L.vitrineH * 0.5, L.cabD * 0.5 - L.postW * 0.5);
  animGroup.add(frontGlass);
  for (const sgn of [-1, 1]) {
    const sideGlass = makeMesh(`vitrine_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.vitrineH - 0.018 * S, L.cabD - L.postW * 1.9, 0.002 * S, 1, 2.8), matGlass, false);
    sideGlass.position.set(sgn * (L.cabW * 0.5 - L.postW * 0.5), L.deckTopY + L.vitrineH * 0.5, 0);
    animGroup.add(sideGlass);
  }

  // --- 4. Stainless Hanging Rail & Sculpted Hanging Roast Ducks ---
  const rBar = 0.013 * S;
  makeStrutBetween('duck_hanging_rail', [-L.cabW * 0.5 + L.postW * 0.5, L.railY, -0.02 * S], [L.cabW * 0.5 - L.postW * 0.5, L.railY, -0.02 * S], rBar, matSteel, { parent: animGroup, embed: 0.018 * S });

  // Reusable watertight geometries for each hanging roast duck
  const duckBodyGeo = makeLatheProfile([
    [0, -0.135 * S], [0.032 * S, -0.128 * S], [0.072 * S, -0.088 * S], [0.088 * S, -0.025 * S],
    [0.082 * S, 0.045 * S], [0.056 * S, 0.105 * S], [0.028 * S, 0.145 * S], [0, 0.155 * S]
  ], 14, [0.92, 1.0, 1.12]);
  const duckNeckGeo = makeTaperedTube(
    [[0, 0.142 * S, 0], [0, 0.195 * S, 0.012 * S], [0, 0.238 * S, 0.026 * S], [0, 0.262 * S, 0.008 * S]],
    [0.026 * S, 0.021 * S, 0.022 * S, 0.016 * S], 10, 8
  );
  const duckHeadGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.92, scaleY: 1.05, scaleZ: 1.25, seed: 42 });
  const duckBillGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.030 * S], [0, 0.036 * S]], 8, [1.2, 1.0, 0.55]);
  const duckLegGeo = makeLatheProfile([
    [0, -0.058 * S], [0.011 * S, -0.054 * S], [0.015 * S, -0.025 * S],
    [0.030 * S, 0.012 * S], [0.032 * S, 0.042 * S], [0, 0.054 * S]
  ], 10);
  const duckWingGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 0.44, scaleY: 1.38, scaleZ: 0.85, seed: 13 });
  const frillGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.019 * S, 0.024 * S], [0, 0.024 * S]], 8);
  const rHook = 0.0045 * S;
  const hookGeo = makeTaperedTube([
    [0, 0.028 * S, -0.016 * S], [0, 0.036 * S, 0], [0, 0.024 * S, 0.016 * S],
    [0, -0.014 * S, 0.004 * S], [0, -0.052 * S, -0.006 * S], [0, -0.072 * S, 0.008 * S]
  ], rHook, 14, 6);

  const usableSpan = L.cabW - L.postW * 2 - 0.22 * S;
  for (let i = 0; i < L.duckCount; i++) {
    const frac = L.duckCount > 1 ? i / (L.duckCount - 1) - 0.5 : 0;
    const dx = frac * usableSpan;
    const duckGroup = makeGroup(`roast_duck_${i + 1}`);
    duckGroup.position.set(dx, L.railY, -0.02 * S);
    duckGroup.rotation.y = (rand() - 0.5) * 0.26;
    duckGroup.rotation.z = (rand() - 0.5) * 0.06;

    const hook = makeMesh(`duck_hook_${i + 1}`, hookGeo, matSteel);
    hook.position.set(0, -0.014 * S, 0);
    duckGroup.add(hook);

    const bodyY = -0.325 * S;
    const duckMat = i % 2 === 0 ? matDuck : matDuckGlaze;
    const body = markNamedPart(makeMesh(`duck_body_${i + 1}`, duckBodyGeo, duckMat));
    body.position.set(0, bodyY, 0);
    const neck = makeMesh(`duck_neck_${i + 1}`, duckNeckGeo, duckMat);
    neck.position.set(0, bodyY, 0);
    const head = makeMesh(`duck_head_${i + 1}`, duckHeadGeo, duckMat);
    head.position.set(0, bodyY + 0.260 * S, 0.014 * S);
    const bill = makeMesh(`duck_bill_${i + 1}`, duckBillGeo, matTrim);
    bill.position.set(0, bodyY + 0.252 * S, 0.034 * S);
    bill.rotation.x = Math.PI * 0.55;
    duckGroup.add(body, neck, head, bill);

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const leg = makeMesh(`duck_leg_${i + 1}_${sideTag}`, duckLegGeo, duckMat);
      leg.position.set(sgn * 0.058 * S, bodyY - 0.072 * S, 0.024 * S);
      leg.rotation.z = sgn * 0.24;
      const frill = makeMesh(`duck_frill_${i + 1}_${sideTag}`, frillGeo, matPaper);
      frill.position.set(sgn * 0.072 * S, bodyY - 0.132 * S, 0.024 * S);
      frill.rotation.z = sgn * 0.24;
      const wing = makeMesh(`duck_wing_${i + 1}_${sideTag}`, duckWingGeo, duckMat);
      wing.position.set(sgn * 0.074 * S, bodyY + 0.032 * S, -0.012 * S);
      wing.rotation.z = -sgn * 0.16;
      duckGroup.add(leg, frill, wing);
    }
    animGroup.add(duckGroup);
  }
  duckBodyGeo.dispose(); duckNeckGeo.dispose(); duckHeadGeo.dispose(); duckBillGeo.dispose();
  duckLegGeo.dispose(); duckWingGeo.dispose(); frillGeo.dispose(); hookGeo.dispose();

  // --- 5. Rear Articulated Twin Glass Service Doors (-Z, Swing Outward!) ---
  const railThick = 0.026 * S;
  const frameDepth = 0.022 * S;
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const isLeft = sgn > 0;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.doorMidY, L.doorZ], {
      role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: isLeft ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const openRad = isLeft ? openAmount * 1.48 : -openAmount * 1.48;
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openRad, 0] });

    const dirX = -sgn;
    const centerLocalX = dirX * L.doorW * 0.5;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.doorH, frameDepth, 0.005 * S, 1, 2.6));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - railThick * 1.9, railThick, frameDepth - 0.004 * S, 0.005 * S, 1, 2.6));

    const outerStile = makeMesh(`door_${tag}_stile_outer`, stileGeo, matSteel);
    outerStile.position.set(dirX * railThick * 0.5, 0, 0);
    const innerStile = makeMesh(`door_${tag}_stile_inner`, stileGeo, matSteel);
    innerStile.position.set(dirX * (L.doorW - railThick * 0.5), 0, 0);
    const topRail = makeMesh(`door_${tag}_rail_top`, railGeo, matSteel);
    topRail.position.set(centerLocalX, L.doorH * 0.5 - railThick * 0.5, 0);
    const botRail = makeMesh(`door_${tag}_rail_bot`, railGeo, matSteel);
    botRail.position.set(centerLocalX, -L.doorH * 0.5 + railThick * 0.5, 0);
    const doorGlass = makeMesh(`door_${tag}_glass`, makeRoundedBox(L.doorW - railThick * 1.9, L.doorH - railThick * 1.9, 0.008 * S, 0.002 * S, 1, 2.8), matGlass, false);
    doorGlass.position.set(centerLocalX, 0, 0);
    const handle = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.6)), matTrim);
    handle.position.set(dirX * (L.doorW - 0.042 * S), 0, -0.020 * S);

    const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 8);
    for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
      const knuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
      knuckle.position.set(0, hy, -0.008 * S);
      doorOff.add(knuckle);
    }
    doorOff.add(outerStile, innerStile, topRail, botRail, doorGlass, handle);
    stileGeo.dispose(); railGeo.dispose(); hingeGeo.dispose();
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.headerTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [shelfX, shelfY + 0.022 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider([cabBody, counterDeck], {
    name: 'col_cabinet_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frontGlass, topHeader], {
    name: 'col_vitrine_upper',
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