// Asset: sliding_freezer_chest | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (twin prismatic_slide glass lids)
// 4-view commercial display chest freezer with hollow well, baskets, decals, rear louvers & LED night mode

export const meta = {
  id: 'sliding_freezer_chest',
  name: 'Sliding Freezer Chest',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retail_display', 'customizable_colorway'],
  sceneTags: ['retail', 'freezer', 'chest', 'ice_cream', 'shop', 'appliance', 'sliding_door'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow freezer cavity for frozen stock crates or frost VFX',
    slot_1: 'Left interior display bay for ice cream tubs or frozen packs',
    slot_2: 'Right interior display bay for ice cream tubs or frozen packs',
    top_stack: 'Top surface of the right sliding glass lid for small promotional signs or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frost_white',
      options: ['frost_white', 'retro_mint', 'berry_gelato']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.08
    },
    hasStockBaskets: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frost White Display Freezer',
      values: { colorway: 'frost_white', accentColor: '', widthSpan: 1.36, hasStockBaskets: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Mint Chest',
      values: { colorway: 'retro_mint', accentColor: '', widthSpan: 1.04, hasStockBaskets: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gelato Merchandiser',
      values: { colorway: 'berry_gelato', accentColor: '', widthSpan: 1.68, hasStockBaskets: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Glowing Case',
      values: { colorway: 'frost_white', accentColor: '#00E5FF', widthSpan: 1.44, hasStockBaskets: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Defrosted Service Chest',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', widthSpan: 1.52, hasStockBaskets: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'glass_beverage_cooler',
    'supermarket_display_shelf',
    'ice_cream_cone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frost_white', 'retro_mint', 'berry_gelato'], 'frost_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.04, 1.68, 1.36);
  const hasStockBaskets = options.hasStockBaskets !== undefined ? Boolean(options.hasStockBaskets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasStockBaskets, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    frost_white:  { body: '#F2F6FA', accent: '#2F6FD6', bumper: '#3A4452', liner: '#E3EEF8', glow: '#6BEBFF', treatA: '#FF6B8B', treatB: '#7AD98A', treatC: '#FFD166' },
    retro_mint:   { body: '#D9EFE6', accent: '#2D8A74', bumper: '#3E4B49', liner: '#EAF6F2', glow: '#78F5D4', treatA: '#FF7B54', treatB: '#FFF0C2', treatC: '#78A8F0' },
    berry_gelato: { body: '#F8EEF0', accent: '#C93B5B', bumper: '#4A3840', liner: '#F2E7EC', glow: '#FF9E2C', treatA: '#9D6BFF', treatB: '#FF99B8', treatC: '#7FE0B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.frost_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const chestW = widthSpan * S;
  const chestD = 0.70 * S;
  const casterH = 0.082 * S;
  const bodyH = 0.70 * S;
  const wallThick = 0.068 * S;
  const cavityDepth = bodyH * 0.78;
  const rimH = 0.062 * S;
  const rimY = casterH + bodyH;
  const innerW = chestW - wallThick * 2;
  const innerD = chestD - wallThick * 2;
  const doorThick = 0.022 * S;
  const doorW = innerW * 0.50 + 0.018 * S;
  const doorD = innerD + 0.024 * S;
  const slideStroke = Math.max(0.18 * S, innerW * 0.46);
  const doorRearY = rimY + 0.016 * S;
  const doorFrontY = doorRearY + doorThick + 0.008 * S;
  const rCaster = 0.032 * S;

  const L = strictLayout({
    S, chestW, chestD, casterH, bodyH, wallThick, cavityDepth, rimH, rimY,
    innerW, innerD, doorThick, doorW, doorD, slideStroke, doorRearY, doorFrontY, rCaster
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_freezer_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matAccent = makeMat('mat_freezer_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.08
  });
  const matBumper = makeMat('mat_freezer_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAluminum = makeMat('mat_freezer_aluminum', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_freezer_dark_metal', 'metal_hardware', {
    color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLiner = makeMat('mat_freezer_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.58, metalness: 0.10
  });
  const matGlass = makeMat('mat_freezer_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matTreatA = makeMat('mat_freezer_treat_a', 'cloth_accent', { color: pal.treatA, roughness: 0.68, metalness: 0.02 });
  const matTreatB = makeMat('mat_freezer_treat_b', 'cloth_accent', { color: pal.treatB, roughness: 0.68, metalness: 0.02 });
  const matTreatC = makeMat('mat_freezer_treat_c', 'cloth_accent', { color: pal.treatC, roughness: 0.68, metalness: 0.02 });
  const matLidWhite = makeMat('mat_freezer_tub_lid', 'primary_surface', { color: '#FFFDF8', roughness: 0.44, metalness: 0.02 });
  const matGlow = makeMat('mat_freezer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frost_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_freezer_body) matByName.mat_freezer_body.color.set(p.body);
    if (matByName.mat_freezer_accent) matByName.mat_freezer_accent.color.set(p.accent);
    if (matByName.mat_freezer_bumper) matByName.mat_freezer_bumper.color.set(p.bumper);
    if (matByName.mat_freezer_liner) matByName.mat_freezer_liner.color.set(p.liner);
    if (matByName.mat_freezer_treat_a) matByName.mat_freezer_treat_a.color.set(p.treatA);
    if (matByName.mat_freezer_treat_b) matByName.mat_freezer_treat_b.color.set(p.treatB);
    if (matByName.mat_freezer_treat_c) matByName.mat_freezer_treat_c.color.set(p.treatC);
    if (matByName.mat_freezer_led) {
      matByName.mat_freezer_led.color.set(gHex);
      setDayEmissive(matByName.mat_freezer_led, gHex, 0.22);
      setNightEmissive(matByName.mat_freezer_led, gHex, 1.45);
    }
  });

  // 1. Hollow Insulated Cabinet Body + Lower Plinth & 4 Commercial Casters
  const bodyGeo = makeRecessedPanel(L.chestW, L.bodyH, L.chestD, L.wallThick, L.cavityDepth, 0.022 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('freezer_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.casterH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthH = 0.044 * S;
  const plinthGeo = makeRoundedBox(L.chestW - 0.06 * S, plinthH, L.chestD - 0.06 * S, 0.012 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('freezer_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.casterH - plinthH * 0.35, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster * 0.72, -0.014 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.casterH - L.rCaster + 0.016 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.chestW * 0.5 - 0.11 * S);
      const cz = sz * (L.chestD * 0.5 - 0.11 * S);
      const wheel = makeMesh(`freezer_caster_wheel_${tag}`, wheelGeo, matBumper);
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`freezer_caster_fork_${tag}`, forkGeo, matDarkMetal);
      fork.position.set(cx, L.rCaster + (L.casterH - L.rCaster) * 0.55, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose(); forkGeo.dispose();

  // 2. Perimeter Protective Bumper Rail + Accent Stripe + Side Grips + Drain Plug
  const bumperY = L.casterH + L.bodyH * 0.22;
  const bumperH = 0.044 * S;
  const bumperThick = 0.022 * S;
  const bFrontGeo = makeRoundedBox(L.chestW + 0.016 * S, bumperH, bumperThick, 0.010 * S, 2, smooth);
  const bSideGeo = makeRoundedBox(bumperThick, bumperH, L.chestD - 0.012 * S, 0.010 * S, 2, smooth);
  for (const sz of [-1, 1]) {
    const bRail = makeMesh(`freezer_bumper_${sz > 0 ? 'front' : 'back'}`, bFrontGeo, matBumper);
    bRail.position.set(0, bumperY, sz * (L.chestD * 0.5 + bumperThick * 0.36));
    animGroup.add(bRail);
  }
  for (const sx of [-1, 1]) {
    const bSide = makeMesh(`freezer_bumper_${sx > 0 ? 'l' : 'r'}`, bSideGeo, matBumper);
    bSide.position.set(sx * (L.chestW * 0.5 + bumperThick * 0.36), bumperY, 0);
    animGroup.add(bSide);
  }
  bFrontGeo.dispose(); bSideGeo.dispose();

  const stripeGeo = makeRoundedBox(L.chestW + 0.008 * S, 0.048 * S, 0.012 * S, 0.005 * S, 1, 2.8);
  const frontStripe = makeMesh('freezer_accent_stripe_front', stripeGeo, matAccent);
  frontStripe.position.set(0, L.rimY - 0.056 * S, L.chestD * 0.5 + 0.004 * S);
  animGroup.add(frontStripe);
  stripeGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const grip = makeMesh(`freezer_side_grip_${sx > 0 ? 'l' : 'r'}`, gripGeo, matAluminum);
    grip.position.set(sx * (L.chestW * 0.5 + 0.008 * S), L.rimY - 0.12 * S, 0);
    animGroup.add(grip);
  }
  gripGeo.dispose();

  const rPlug = 0.018 * S;
  const drainGeo = makeLatheProfile([[0, 0], [rPlug, 0], [rPlug, 0.016 * S], [rPlug * 0.72, 0.022 * S], [0, 0.022 * S]], 10);
  drainGeo.rotateZ(-Math.PI * 0.5);
  const drainPlug = makeMesh('freezer_drain_plug', drainGeo, matBumper);
  drainPlug.position.set(-L.chestW * 0.5 - 0.004 * S, L.casterH + 0.06 * S, L.chestD * 0.28);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // 3. Top Sliding Track Collar & Dual Aluminum Slide Channels
  const collarH = L.rimH;
  const collarFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW + 0.024 * S, collarH, L.wallThick + 0.014 * S, 0.014 * S, 2, smooth));
  const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.014 * S, collarH, L.innerD + 0.012 * S, 0.014 * S, 2, smooth));
  for (const sz of [-1, 1]) {
    const cRail = markNamedPart(makeMesh(`freezer_rim_${sz > 0 ? 'front' : 'back'}`, collarFrontGeo, matAccent));
    cRail.position.set(0, L.rimY + collarH * 0.42, sz * (L.chestD * 0.5 - L.wallThick * 0.48));
    animGroup.add(cRail);
  }
  for (const sx of [-1, 1]) {
    const cSide = markNamedPart(makeMesh(`freezer_rim_${sx > 0 ? 'l' : 'r'}`, collarSideGeo, matAccent));
    cSide.position.set(sx * (L.chestW * 0.5 - L.wallThick * 0.48), L.rimY + collarH * 0.42, 0);
    animGroup.add(cSide);
  }
  collarFrontGeo.dispose(); collarSideGeo.dispose();

  const trackGeo = makeRoundedBox(L.innerW + 0.02 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const track = makeMesh(`freezer_slide_track_${sz > 0 ? 'front' : 'back'}`, trackGeo, matAluminum);
    track.position.set(0, L.rimY + 0.006 * S, sz * (L.innerD * 0.5 + 0.006 * S));
    animGroup.add(track);
  }
  trackGeo.dispose();

  // 4. Interior Liner Floor, Frost LED Strip & Stock Baskets with Stylized Frozen Treats
  const cavityFloorY = L.rimY - L.cavityDepth;
  const linerFloor = makeMesh('freezer_liner_floor', makeRoundedBox(L.innerW - 0.016 * S, 0.016 * S, L.innerD - 0.016 * S, 0.005 * S, 1, 2.8), matLiner);
  linerFloor.position.set(0, cavityFloorY + 0.008 * S, 0);
  animGroup.add(linerFloor);

  const ledStrip = markNamedPart(makeMesh('freezer_interior_led', makeRoundedBox(L.innerW * 0.84, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.6), matGlow, false));
  ledStrip.position.set(0, L.rimY - 0.048 * S, -L.innerD * 0.5 + 0.014 * S);
  animGroup.add(ledStrip);

  if (hasStockBaskets) {
    const basketCount = widthSpan >= 1.44 ? 3 : 2;
    const gapX = 0.036 * S;
    const basketW = (L.innerW - gapX * (basketCount + 1)) / basketCount;
    const basketH = 0.24 * S;
    const basketD = L.innerD - 0.044 * S;
    const basketTopY = L.rimY - 0.032 * S;
    const basketCenterY = basketTopY - basketH * 0.5;
    const basketGeo = makeRecessedPanel(basketW, basketH, basketD, 0.018 * S, basketH * 0.82, 0.006 * S, { upAxis: '+y' });
    const handleBarGeo = makeRoundedBox(basketW + 0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);

    const rTubBot = 0.042 * S;
    const rTubTop = 0.054 * S;
    const tubH = 0.115 * S;
    const tubGeo = makeLatheProfile([[0, 0], [rTubBot, 0], [rTubTop, tubH], [0, tubH]], 12);
    const tubLidGeo = makeLatheProfile([[0, 0], [rTubTop + 0.005 * S, 0], [rTubTop + 0.004 * S, 0.018 * S], [rTubTop * 0.78, 0.024 * S], [0, 0.024 * S]], 12);
    const cartonGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.15 * S, 0.010 * S, 1, 2.6);
    const treatMats = [matTreatA, matTreatB, matTreatC];

    for (let bi = 0; bi < basketCount; bi++) {
      const bx = -L.innerW * 0.5 + gapX + basketW * 0.5 + bi * (basketW + gapX);
      const basket = markNamedPart(makeMesh(`freezer_basket_${bi + 1}`, basketGeo, matLiner));
      basket.position.set(bx, basketCenterY, 0);
      animGroup.add(basket);

      for (const sz of [-1, 1]) {
        const hanger = makeMesh(`freezer_basket_hanger_${bi + 1}_${sz > 0 ? 'f' : 'b'}`, handleBarGeo, matAluminum);
        hanger.position.set(bx, basketTopY - 0.006 * S, sz * (basketD * 0.5 + 0.008 * S));
        animGroup.add(hanger);
      }

      const itemFloorY = basketCenterY - basketH * 0.34;
      for (const [ti, ox, oz] of [[0, -basketW * 0.22, -basketD * 0.22], [1, basketW * 0.22, -basketD * 0.20]]) {
        const tMat = treatMats[(bi + ti) % treatMats.length];
        const tub = makeMesh(`freezer_tub_${bi + 1}_${ti + 1}`, tubGeo, tMat);
        tub.position.set(bx + ox, itemFloorY, oz);
        tub.rotation.y = (rand() - 0.5) * 0.8;
        const lid = makeMesh(`freezer_tub_lid_${bi + 1}_${ti + 1}`, tubLidGeo, matLidWhite);
        lid.position.set(bx + ox, itemFloorY + tubH - 0.004 * S, oz);
        animGroup.add(tub, lid);
      }

      const carton = makeMesh(`freezer_carton_${bi + 1}`, cartonGeo, treatMats[(bi + 2) % treatMats.length]);
      carton.position.set(bx + (rand() - 0.5) * 0.02 * S, itemFloorY + 0.044 * S, basketD * 0.20);
      carton.rotation.set(0, (rand() - 0.5) * 0.14, 0);
      animGroup.add(carton);
    }
    basketGeo.dispose(); handleBarGeo.dispose(); tubGeo.dispose(); tubLidGeo.dispose(); cartonGeo.dispose();
  }

  // 5. Twin Overlapping Sliding Glass Lids (Zeroed prismatic_slide pivots)
  const buildSlidingDoor = (side, hostOffset, width, depth, thick) => {
    const frameW = 0.028 * S;
    const railFB = bakeConvexEdgeHighlight(makeRoundedBox(width, thick, frameW, 0.006 * S, 1, 2.8));
    const railLR = bakeConvexEdgeHighlight(makeRoundedBox(frameW, thick, depth - frameW * 1.6, 0.006 * S, 1, 2.8));
    for (const sz of [-1, 1]) {
      const rFB = makeMesh(`door_${side}_rail_${sz > 0 ? 'f' : 'b'}`, railFB, matAluminum);
      rFB.position.set(0, 0, sz * (depth * 0.5 - frameW * 0.5));
      hostOffset.add(rFB);
    }
    for (const sx of [-1, 1]) {
      const rLR = makeMesh(`door_${side}_rail_${sx > 0 ? 'l' : 'r'}`, railLR, matAluminum);
      rLR.position.set(sx * (width * 0.5 - frameW * 0.5), 0, 0);
      hostOffset.add(rLR);
    }
    railFB.dispose(); railLR.dispose();

    const glassGeo = makeRoundedBox(width - frameW * 1.8, thick * 0.36, depth - frameW * 1.8, 0.003 * S, 1, 2.8);
    const glassPane = markNamedPart(makeMesh(`door_${side}_glass`, glassGeo, matGlass, false));
    glassPane.position.set(0, 0, 0);
    hostOffset.add(glassPane);
    glassGeo.dispose();

    const handleSgn = side === 'l' ? -1 : 1;
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.18 * S, 0.008 * S, 2, 2.6));
    const handle = makeMesh(`door_${side}_handle`, handleGeo, matBumper);
    handle.position.set(handleSgn * (width * 0.5 - frameW * 0.55), thick * 0.5 + 0.012 * S, 0);
    hostOffset.add(handle);
    handleGeo.dispose();
  };

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.innerW * 0.25 + 0.006 * S, L.doorFrontY, 0], {
    role: 'sliding_door',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_slide_offset', { pos: [openAmount * L.slideStroke, 0, 0] });
  buildSlidingDoor('l', doorLOff, L.doorW, L.doorD, L.doorThick);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.innerW * 0.25 - 0.006 * S, L.doorRearY, 0], {
    role: 'sliding_door',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.slideStroke, 0] },
    defaultOpenRatio: 0
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_slide_offset', { pos: [0, 0, 0] });
  buildSlidingDoor('r', doorROff, L.doorW, L.doorD, L.doorThick);

  // 6. Front Digital Thermostat Panel + Brand Graphic Decal (+Z Face)
  const ctrlW = 0.24 * S;
  const ctrlH = 0.13 * S;
  const ctrlX = L.chestW * 0.5 - ctrlW * 0.5 - 0.075 * S;
  const ctrlY = L.casterH + L.bodyH * 0.44;
  const ctrlPanel = markNamedPart(makeMesh('freezer_control_panel', makeRecessedPanel(ctrlW, ctrlH, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S), matDarkMetal));
  ctrlPanel.position.set(ctrlX, ctrlY, L.chestD * 0.5 + 0.010 * S);
  animGroup.add(ctrlPanel);

  const rKnob = 0.020 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.018 * S], [rKnob * 0.82, 0.022 * S], [0, 0.022 * S]], 12);
  knobGeo.rotateX(Math.PI * 0.5);
  const knobMesh = makeMesh('freezer_thermostat_knob', knobGeo, matAluminum);
  knobMesh.position.set(ctrlX + ctrlW * 0.26, ctrlY, L.chestD * 0.5 + 0.014 * S);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  const powerLed = makeMesh('freezer_power_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matGlow, false);
  powerLed.position.set(ctrlX + ctrlW * 0.26, ctrlY + ctrlH * 0.26, L.chestD * 0.5 + 0.024 * S);
  animGroup.add(powerLed);

  const matTempDecal = makeCanvasDecal('mat_freezer_temp_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#6BEBFF';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('-18°C', w * 0.5, h * 0.52, w - 20);
  }, {
    width: 192, height: 96, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#6BEBFF', nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('freezer_temp_display', ctrlPanel, matTempDecal, [ctrlW * 0.46, ctrlH * 0.58], {
    face: '+z', offsetUV: [-ctrlW * 0.16, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matFrontBanner = makeCanvasDecal('mat_freezer_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#6BEBFF';
    ctx2d.fillRect(0, h * 0.34, w, h * 0.08);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST CHEST', w * 0.5, h * 0.18, w - 36);
    ctx2d.fillStyle = '#1E3A5F';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('ICE CREAM & TREATS', w * 0.5, h * 0.68, w - 36);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 512, height: 224, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('freezer_front_banner', bodyMesh, matFrontBanner, [L.chestW * 0.52, L.bodyH * 0.36], {
    face: '+z', offsetUV: [-L.chestW * 0.12, L.bodyH * 0.04], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 7. Rear Service Panel, Louvered Compressor Vent & Cord Hook (-Z Face)
  const ventW = L.chestW * 0.44;
  const ventH = L.bodyH * 0.48;
  const ventY = L.casterH + L.bodyH * 0.38;
  const rearVentBay = markNamedPart(makeMesh('freezer_rear_vent_bay', makeRecessedPanel(ventW, ventH, 0.028 * S, 0.022 * S, 0.016 * S, 0.006 * S), matDarkMetal));
  rearVentBay.rotation.y = Math.PI;
  rearVentBay.position.set(L.chestW * 0.16, ventY, -L.chestD * 0.5 - 0.008 * S);
  animGroup.add(rearVentBay);

  const louverGeo = makeRoundedBox(ventW - 0.056 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 5; li++) {
    const ly = ventY - ventH * 0.32 + li * (ventH * 0.16);
    const louver = makeMesh(`freezer_rear_louver_${li + 1}`, louverGeo, matAluminum);
    louver.position.set(L.chestW * 0.16, ly, -L.chestD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordHookX = -L.chestW * 0.28;
  makeStrutBetween('freezer_rear_cord_post_top', [cordHookX, ventY + 0.08 * S, -L.chestD * 0.5 + 0.01 * S], [cordHookX, ventY + 0.08 * S, -L.chestD * 0.5 - 0.045 * S], 0.010 * S, matDarkMetal, { parent: animGroup });
  makeStrutBetween('freezer_rear_cord_post_bot', [cordHookX, ventY - 0.08 * S, -L.chestD * 0.5 + 0.01 * S], [cordHookX, ventY - 0.08 * S, -L.chestD * 0.5 - 0.045 * S], 0.010 * S, matDarkMetal, { parent: animGroup });
  const cordCoil = makeMesh('freezer_rear_cord_coil', new THREE.TorusGeometry(0.068 * S, 0.010 * S, 8, 16), matBumper);
  cordCoil.position.set(cordHookX, ventY, -L.chestD * 0.5 - 0.036 * S);
  animGroup.add(cordCoil);

  // 8. Rear Top Price-Card Rail (behind sliding doors, zero slide conflict)
  const priceRail = markNamedPart(makeMesh('freezer_price_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.88, 0.058 * S, 0.016 * S, 0.005 * S, 1, 2.8)), matAluminum));
  priceRail.position.set(0, L.rimY + collarH + 0.018 * S, -L.chestD * 0.5 + 0.026 * S);
  priceRail.rotation.x = -0.22;
  animGroup.add(priceRail);

  const tagGeo = makeRoundedBox(0.14 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const tagMats = [matTreatC, matTreatA, matTreatB];
  for (let ti = 0; ti < 3; ti++) {
    const tx = (ti - 1) * (L.chestW * 0.26);
    const tag = makeMesh(`freezer_price_tag_${ti + 1}`, tagGeo, tagMats[ti]);
    tag.position.set(tx, L.rimY + collarH + 0.019 * S, -L.chestD * 0.5 + 0.035 * S);
    tag.rotation.x = -0.22;
    animGroup.add(tag);
  }
  tagGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.casterH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.casterH + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.casterH + L.bodyH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', doorROff, [0, L.doorThick * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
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