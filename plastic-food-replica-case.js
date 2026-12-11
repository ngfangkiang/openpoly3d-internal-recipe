// Asset: plastic_food_replica_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Japanese restaurant sampuru glass display case with wainscoted plinth,
// outward-swinging rear service doors, tiered shelves, LED canopy, and glossy food replicas.

export const meta = {
  id: 'plastic_food_replica_case',
  name: 'Plastic Food Replica Case',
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
  affordances: ['storage_display_case', 'openable_doors', 'retail_showcase', 'customizable_colorway'],
  sceneTags: ['retail', 'restaurant', 'display_case', 'food', 'sampuru', 'vitrine', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Lower velvet display deck center for featured food replica platters',
    interior_socket: 'Middle glass shelf center for additional dish or dessert displays',
    top_stack: 'Top canopy surface for tabletop menu boards or small storefront signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shokudo_walnut',
      options: ['shokudo_walnut', 'retro_chrome', 'matcha_hinoki']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.95,
      max: 1.50,
      step: 0.05
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasFoodSamples: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Shokudo Walnut Showcase',
      values: { colorway: 'shokudo_walnut', accentColor: '', widthSpan: 1.20, shelfTiers: 3, hasFoodSamples: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Empty Compact Vitrine',
      values: { colorway: 'retro_chrome', accentColor: '', widthSpan: 0.95, shelfTiers: 2, hasFoodSamples: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Ramen & Curry Case',
      values: { colorway: 'shokudo_walnut', accentColor: '', widthSpan: 1.50, shelfTiers: 3, hasFoodSamples: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Diner Glow',
      values: { colorway: 'retro_chrome', accentColor: '#FF9E2C', widthSpan: 1.25, shelfTiers: 3, hasFoodSamples: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Hinoki Cafe Dessert Case',
      values: { colorway: 'matcha_hinoki', accentColor: '#FFF2A6', widthSpan: 1.10, shelfTiers: 2, hasFoodSamples: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'storefront_noren_curtain',
    'wooden_menu_a_frame',
    'ramen_counter_stool',
    'ticket_vending_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shokudo_walnut', 'retro_chrome', 'matcha_hinoki'], 'shokudo_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasFoodSamples = options.hasFoodSamples !== undefined ? Boolean(options.hasFoodSamples) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasFoodSamples, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    shokudo_walnut: { wood: '#7B4E2D', frame: '#C8A15A', dark: '#343A44', lining: '#4A2B2B', led: '#FFE4A8', trim: '#D4A24C' },
    retro_chrome:   { wood: '#D8DDE4', frame: '#B8C4D0', dark: '#2E343E', lining: '#2C3E50', led: '#FFF2C8', trim: '#C93B4B' },
    matcha_hinoki:  { wood: '#CFA97A', frame: '#6E7A66', dark: '#3E463B', lining: '#384D3C', led: '#FFF0B8', trim: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.shokudo_walnut;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const caseW = widthSpan * S;
  const caseD = 0.56 * S;
  const footH = 0.042 * S;
  const plinthH = 0.52 * S;
  const vitrineH = 0.92 * S;
  const canopyH = 0.14 * S;
  const postW = 0.036 * S;
  const counterY = footH + plinthH;
  const canopyBotY = counterY + vitrineH;
  const totalH = canopyBotY + canopyH;
  const innerW = caseW - postW * 2 - 0.02 * S;
  const innerD = caseD - postW * 2 - 0.02 * S;
  const shelf1Y = shelfTiers >= 3 ? counterY + vitrineH * 0.36 : counterY + vitrineH * 0.48;
  const shelf2Y = counterY + vitrineH * 0.69;
  const doorW = (caseW - postW * 2 - 0.012 * S) * 0.5;
  const doorH = vitrineH - 0.024 * S;
  const doorHingeX = caseW * 0.5 - postW - 0.004 * S;
  const doorHingeZ = -caseD * 0.5 + postW * 0.5;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, caseW, caseD, footH, plinthH, vitrineH, canopyH, postW,
    counterY, canopyBotY, totalH, innerW, innerD,
    shelf1Y, shelf2Y, doorW, doorH, doorHingeX, doorHingeZ,
    shelfTiers, hasFoodSamples, smooth
  });

  const matCabinet = makeMat('mat_case_cabinet', 'wood_natural', {
    color: pal.wood, roughness: colorway === 'retro_chrome' ? 0.44 : 0.72, metalness: colorway === 'retro_chrome' ? 0.14 : 0.02
  });
  const matFrame = makeMat('mat_case_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_case_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matTrim = makeMat('mat_case_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLining = makeMat('mat_case_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCeramic = makeMat('mat_food_ceramic', 'primary_surface', { color: '#FAF6EE', roughness: 0.22, metalness: 0.04 });
  const matLacquer = makeMat('mat_food_lacquer', 'primary_surface', { color: '#262328', roughness: 0.20, metalness: 0.06 });
  const matBroth = makeMat('mat_food_broth', 'organic_skin', { color: '#C67A2E', roughness: 0.16, metalness: 0.04 });
  const matCurry = makeMat('mat_food_curry', 'organic_skin', { color: '#7D4118', roughness: 0.22, metalness: 0.04 });
  const matKatsu = makeMat('mat_food_katsu', 'secondary_trim', { color: '#D48A34', roughness: 0.68, metalness: 0.02, microKind: 'cork' });
  const matEgg = makeMat('mat_food_egg', 'organic_skin', { color: '#F5C438', roughness: 0.28, metalness: 0.02 });
  const matSalmon = makeMat('mat_food_salmon', 'organic_skin', { color: '#F26B46', roughness: 0.24, metalness: 0.03 });
  const matRed = makeMat('mat_food_red', 'secondary_trim', { color: '#D93848', roughness: 0.24, metalness: 0.04 });
  const matGreen = makeMat('mat_food_green', 'secondary_trim', { color: '#4EA84E', roughness: 0.44, metalness: 0.02 });
  const matCream = makeMat('mat_food_cream', 'primary_surface', { color: '#FFF5E0', roughness: 0.42, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shokudo_walnut;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_cabinet) {
      matByName.mat_case_cabinet.color.set(p.wood);
      setBasePbr(matByName.mat_case_cabinet, {
        roughness: applied.colorway === 'retro_chrome' ? 0.44 : 0.72,
        metalness: applied.colorway === 'retro_chrome' ? 0.14 : 0.02
      });
    }
    if (matByName.mat_case_frame) matByName.mat_case_frame.color.set(p.frame);
    if (matByName.mat_case_dark) matByName.mat_case_dark.color.set(p.dark);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_lining) matByName.mat_case_lining.color.set(p.lining);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.22);
      setNightEmissive(matByName.mat_case_led, lHex, 1.45);
    }
  });

  // 1. Leveling feet + Wainscoted Plinth Base
  const footGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.016 * S], [0.020 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.caseW * 0.5 - 0.08 * S), 0, sz * (L.caseD * 0.5 - 0.08 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.caseW, L.plinthH, L.caseD, 0.068 * S, 0.032 * S, 0.014 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('case_plinth_base', plinthGeo, matCabinet));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickPlate = makeMesh('case_kick_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.03 * S, 0.056 * S, L.caseD - 0.03 * S, 0.008 * S, 1, 2.6)), matDark);
  kickPlate.position.set(0, L.footH + 0.028 * S, 0);
  animGroup.add(kickPlate);

  const counterRim = markNamedPart(makeMesh('case_counter_rim', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.026 * S, 0.038 * S, L.caseD + 0.026 * S, 0.012 * S, 2, L.smooth)), matFrame));
  counterRim.position.set(0, L.counterY - 0.012 * S, 0);
  animGroup.add(counterRim);

  const deckVelvet = markNamedPart(makeMesh('case_velvet_deck', makeRoundedBox(L.innerW, 0.014 * S, L.innerD, 0.005 * S, 1, 2.4), matLining));
  deckVelvet.position.set(0, L.counterY + 0.008 * S, 0);
  animGroup.add(deckVelvet);

  // Rear service vent & electrical panel on -Z for back_34 polish
  const rearPanel = markNamedPart(makeMesh('case_rear_service_panel', makeRecessedPanel(L.caseW * 0.72, L.plinthH * 0.66, 0.028 * S, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }), matDark));
  rearPanel.position.set(0, L.footH + L.plinthH * 0.5, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.caseW * 0.34, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`case_rear_louver_${i + 1}`, louverGeo, matFrame);
    slat.position.set(-L.caseW * 0.14, L.footH + L.plinthH * 0.34 + i * 0.044 * S, -L.caseD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cordGrommet = makeMesh('case_power_grommet', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 10), matDark);
  cordGrommet.rotation.x = -Math.PI * 0.5;
  cordGrommet.position.set(L.caseW * 0.22, L.footH + L.plinthH * 0.34, -L.caseD * 0.5 - 0.008 * S);
  animGroup.add(cordGrommet);

  // Front Menu Plaque mounted proud of wainscoting via mountOnBounds + mountSurfaceDecal
  const plaqueFrame = markNamedPart(makeMesh('case_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.56, 0.20 * S, 0.022 * S, 0.008 * S, 2, 2.5)), matFrame));
  mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);

  const matMenuSign = makeCanvasDecal('mat_case_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF5E0';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAMPLE MENU', w * 0.5, h * 0.38, w - 64);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('RAMEN · CURRY · SUSHI · PARFAIT', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('case_front_menu_decal', plaqueFrame, matMenuSign, [L.caseW * 0.50, 0.16 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Vitrine Corner Stanchions, Canopy Hood & Fixed Glass Panes
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.vitrineH + 0.02 * S, L.postW, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = markNamedPart(makeMesh(`case_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame));
      post.position.set(sx * (L.caseW * 0.5 - L.postW * 0.5), L.counterY + L.vitrineH * 0.5, sz * (L.caseD * 0.5 - L.postW * 0.5));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const canopyCrown = markNamedPart(makeMesh('case_canopy_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.canopyH, L.caseD + 0.036 * S, 0.016 * S, 2, L.smooth)), matCabinet));
  canopyCrown.position.set(0, L.canopyBotY + L.canopyH * 0.5, 0);
  animGroup.add(canopyCrown);

  const canopyTrim = makeMesh('case_canopy_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.046 * S, 0.026 * S, L.caseD + 0.046 * S, 0.008 * S, 1, 2.6)), matTrim);
  canopyTrim.position.set(0, L.canopyBotY + 0.014 * S, 0);
  animGroup.add(canopyTrim);

  // Top-down vent cap detail on canopy roof
  const roofCap = makeMesh('case_roof_vent_cap', makeRecessedPanel(L.caseW * 0.62, 0.024 * S, L.caseD * 0.56, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }), matFrame);
  roofCap.position.set(0, L.totalH + 0.006 * S, 0);
  animGroup.add(roofCap);

  // Localized LED strips (interior ceiling light + slim marquee strip)
  const ledStripMain = markNamedPart(makeMesh('case_interior_led_bar', makeRoundedBox(L.innerW * 0.90, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.4), matLed, false));
  ledStripMain.position.set(0, L.canopyBotY - 0.012 * S, L.innerD * 0.34);
  animGroup.add(ledStripMain);

  const marqueeBar = makeMesh('case_marquee_glow_strip', makeRoundedBox(L.caseW * 0.78, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4), matLed, false);
  marqueeBar.position.set(0, L.canopyBotY + L.canopyH * 0.58, L.caseD * 0.5 + 0.018 * S);
  animGroup.add(marqueeBar);

  // Fixed front (+Z) and side (±X) glass panes
  const frontGlass = markNamedPart(makeMesh('case_glass_front', makeRoundedBox(L.caseW - L.postW * 1.8, L.vitrineH - 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.4), matGlass, false));
  frontGlass.position.set(0, L.counterY + L.vitrineH * 0.5, L.caseD * 0.5 - L.postW * 0.5);
  animGroup.add(frontGlass);

  const sideGlassGeo = makeRoundedBox(0.010 * S, L.vitrineH - 0.016 * S, L.caseD - L.postW * 1.8, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sGlass = makeMesh(`case_glass_side_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * (L.caseW * 0.5 - L.postW * 0.5), L.counterY + L.vitrineH * 0.5, 0);
    animGroup.add(sGlass);
  }
  sideGlassGeo.dispose();

  // 3. Outward-Swinging Rear Service Doors (-Z face: +X hinge opens +Y, -X hinge opens -Y)
  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, L.counterY + L.vitrineH * 0.5, L.doorHingeZ], {
      role: 'rear_service_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 110] } : { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }));
    const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * 1.45, 0] });

    const cx = -sgn * L.doorW * 0.5;
    const railThick = 0.026 * S;
    const doorD = 0.022 * S;
    const topRail = makeMesh(`case_door_${tag}_top`, makeRoundedBox(L.doorW, railThick, doorD, 0.005 * S, 1, 2.5), matFrame);
    topRail.position.set(cx, L.doorH * 0.5 - railThick * 0.5, 0);
    const botRail = makeMesh(`case_door_${tag}_bot`, makeRoundedBox(L.doorW, railThick, doorD, 0.005 * S, 1, 2.5), matFrame);
    botRail.position.set(cx, -L.doorH * 0.5 + railThick * 0.5, 0);
    const outerStile = makeMesh(`case_door_${tag}_stile_out`, makeRoundedBox(railThick, L.doorH - railThick * 1.8, doorD, 0.005 * S, 1, 2.5), matFrame);
    outerStile.position.set(-sgn * railThick * 0.5, 0, 0);
    const innerStile = makeMesh(`case_door_${tag}_stile_in`, makeRoundedBox(railThick, L.doorH - railThick * 1.8, doorD, 0.005 * S, 1, 2.5), matFrame);
    innerStile.position.set(-sgn * (L.doorW - railThick * 0.5), 0, 0);

    const doorGlass = makeMesh(`case_door_${tag}_glass`, makeRoundedBox(L.doorW - railThick * 1.8, L.doorH - railThick * 1.8, 0.008 * S, 0.002 * S, 1, 2.4), matGlass, false);
    doorGlass.position.set(cx, 0, 0);

    const handle = makeMesh(`case_door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
    handle.position.set(-sgn * (L.doorW - 0.036 * S), 0, -0.022 * S);

    for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
      const knuckle = makeMesh(`case_door_${tag}_hinge_${hy > 0 ? 'u' : 'd'}`, makeLatheProfile([[0, -0.018 * S], [0.010 * S, -0.018 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 8), matTrim);
      knuckle.position.set(0, hy, -0.006 * S);
      dOff.add(knuckle);
    }

    dOff.add(topRail, botRail, outerStile, innerStile, doorGlass, handle);
  }

  // 4. Interior Tiered Glass Shelves + Brackets
  const shelfYs = L.shelfTiers >= 3 ? [L.shelf1Y, L.shelf2Y] : [L.shelf1Y];
  const shelfGlassGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.012 * S, L.innerD - 0.024 * S, 0.003 * S, 1, 2.4);
  const shelfLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.010 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5));

  for (const [idx, sy] of shelfYs.entries()) {
    const sGlass = markNamedPart(makeMesh(`case_shelf_glass_${idx + 1}`, shelfGlassGeo, matGlass, false));
    sGlass.position.set(0, sy, 0);
    const sLip = makeMesh(`case_shelf_lip_${idx + 1}`, shelfLipGeo, matFrame);
    sLip.position.set(0, sy, (L.innerD - 0.024 * S) * 0.5 + 0.006 * S);
    animGroup.add(sGlass, sLip);

    for (const sx of [-1, 1]) {
      const bx = sx * (L.caseW * 0.5 - L.postW * 0.65);
      makeStrutBetween(`case_shelf_${idx + 1}_rail_${sx > 0 ? 'l' : 'r'}`, [bx, sy - 0.010 * S, -L.caseD * 0.5 + L.postW * 0.5], [bx, sy - 0.010 * S, L.caseD * 0.5 - L.postW * 0.5], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    }
  }
  shelfGlassGeo.dispose();
  shelfLipGeo.dispose();

  // 5. Glossy Plastic Food Replicas (Sampuru) + Mini Price Tags
  if (hasFoodSamples) {
    const deckTopY = L.counterY + 0.015 * S;
    const tagGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const addPriceTag = (tagName, tx, ty, tz) => {
      const tag = makeMesh(tagName, tagGeo, matCream);
      tag.position.set(tx, ty + 0.015 * S, tz);
      tag.rotation.set(-0.34, (rand() - 0.5) * 0.14, 0);
      animGroup.add(tag);
    };

    // --- Tier 0 Left: Classic Shoyu Ramen Bowl ---
    const rX = -L.innerW * 0.30;
    const ramenGrp = makeGroup('sampuru_ramen_set');
    ramenGrp.position.set(rX, deckTopY, 0.01 * S);
    animGroup.add(ramenGrp);

    const bowlGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S],
      [0.098 * S, 0.064 * S], [0.112 * S, 0.095 * S],
      [0.102 * S, 0.095 * S], [0.088 * S, 0.062 * S], [0, 0.058 * S]
    ], 14);
    const ramenBowl = markNamedPart(makeMesh('food_ramen_bowl', bowlGeo, matLacquer));
    ramenGrp.add(ramenBowl);
    bowlGeo.dispose();

    const brothGeo = makeLatheProfile([[0, 0.068 * S], [0.096 * S, 0.068 * S], [0.096 * S, 0.078 * S], [0, 0.078 * S]], 12);
    ramenGrp.add(makeMesh('food_ramen_broth', brothGeo, matBroth));
    brothGeo.dispose();

    const noodleGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 5.5, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 11 });
    const noodles = makeMesh('food_ramen_noodles', noodleGeo, matEgg);
    noodles.position.set(0, 0.076 * S, 0);
    ramenGrp.add(noodles);
    noodleGeo.dispose();

    const chashu = makeMesh('food_ramen_chashu', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.032 * S, 0.012 * S], [0, 0.012 * S]], 10), matKatsu);
    chashu.position.set(-0.032 * S, 0.082 * S, 0.022 * S);
    chashu.rotation.set(0.18, 0.4, -0.15);
    const naruto = makeMesh('food_ramen_naruto', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.009 * S], [0, 0.009 * S]], 10), matCream);
    naruto.position.set(0.038 * S, 0.084 * S, 0.026 * S);
    naruto.rotation.set(0.24, -0.3, 0.2);
    const ajitama = makeMesh('food_ramen_egg', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.1, scaleY: 0.65, scaleZ: 0.9, seed: 3 }), matEgg);
    ajitama.position.set(0.030 * S, 0.084 * S, -0.028 * S);
    const nori = makeMesh('food_ramen_nori', makeRoundedBox(0.046 * S, 0.052 * S, 0.005 * S, 0.002 * S, 1, 2.4), matGreen);
    nori.position.set(-0.044 * S, 0.104 * S, -0.052 * S);
    nori.rotation.set(-0.28, 0.35, 0.12);
    ramenGrp.add(chashu, naruto, ajitama, nori);
    addPriceTag('tag_ramen', rX, deckTopY, L.innerD * 0.36);

    // --- Tier 0 Center: Katsu Curry Platter ---
    const curryGrp = makeGroup('sampuru_curry_set');
    curryGrp.position.set(0, deckTopY, 0.01 * S);
    animGroup.add(curryGrp);

    const ovalPts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      ovalPts.push([Math.cos(a) * 0.132 * S, Math.sin(a) * 0.092 * S]);
    }
    const curryPlate = markNamedPart(makeMesh('food_curry_plate', makeBeveledExtrude(ovalPts, 0.018 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }), matCeramic));
    curryPlate.position.set(0, 0.009 * S, 0);
    curryGrp.add(curryPlate);

    const riceMound = makeMesh('food_curry_rice', makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 7, amp: 0.07, freq: 3.4, scaleX: 1.05, scaleY: 0.64, scaleZ: 1.12, seed: 21 }), matCream);
    riceMound.position.set(-0.046 * S, 0.028 * S, 0);
    const curryPool = makeMesh('food_curry_sauce', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 6, amp: 0.05, freq: 2.5, scaleX: 1.15, scaleY: 0.24, scaleZ: 0.96, seed: 22 }), matCurry);
    curryPool.position.set(0.036 * S, 0.022 * S, 0);
    curryGrp.add(riceMound, curryPool);

    const stripGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.076 * S, 0.007 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
      const cutlet = makeMesh(`food_katsu_slice_${k + 1}`, stripGeo, matKatsu);
      cutlet.position.set(-0.012 * S + k * 0.025 * S, 0.038 * S, 0.006 * S);
      cutlet.rotation.y = 0.16;
      curryGrp.add(cutlet);
    }
    stripGeo.dispose();

    const pickle = makeMesh('food_curry_fukujinzuke', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.9, seed: 24 }), matRed);
    pickle.position.set(-0.092 * S, 0.026 * S, 0.028 * S);
    curryGrp.add(pickle);
    addPriceTag('tag_curry', 0, deckTopY, L.innerD * 0.36);

    // --- Tier 0 Right: Sushi Geta Platter ---
    const sX = L.innerW * 0.30;
    const sushiGrp = makeGroup('sampuru_sushi_set');
    sushiGrp.position.set(sX, deckTopY, 0.01 * S);
    animGroup.add(sushiGrp);

    const getaTop = markNamedPart(makeMesh('food_sushi_geta', makeRoundedBox(0.21 * S, 0.016 * S, 0.125 * S, 0.005 * S, 1, 2.5), matLacquer));
    getaTop.position.set(0, 0.026 * S, 0);
    sushiGrp.add(getaTop);
    for (const gx of [-0.07 * S, 0.07 * S]) {
      const gFoot = makeMesh(`food_geta_foot_${gx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.020 * S, 0.105 * S, 0.004 * S, 1, 2.5), matLacquer);
      gFoot.position.set(gx, 0.010 * S, 0);
      sushiGrp.add(gFoot);
    }
    const nigiriMats = [matSalmon, matRed, matEgg];
    for (let n = 0; n < 3; n++) {
      const nx = (-0.062 + n * 0.062) * S;
      const shari = makeMesh(`food_sushi_rice_${n + 1}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.056 * S, 0.008 * S, 1, 2.2), matCream);
      shari.position.set(nx, 0.042 * S, 0);
      const neta = makeMesh(`food_sushi_top_${n + 1}`, makeRoundedBox(0.042 * S, 0.012 * S, 0.072 * S, 0.005 * S, 1, 2.2), nigiriMats[n]);
      neta.position.set(nx, 0.054 * S, 0);
      sushiGrp.add(shari, neta);
    }
    addPriceTag('tag_sushi', sX, deckTopY, L.innerD * 0.36);

    // --- Tier 1 (Middle Shelf): Omurice + Strawberry Parfait + Matcha Cake ---
    const s1TopY = L.shelf1Y + 0.006 * S;

    // Omurice (Left)
    const omuX = -L.innerW * 0.28;
    const omuPlate = makeMesh('food_omurice_plate', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.108 * S, 0.016 * S], [0.092 * S, 0.018 * S], [0, 0.014 * S]], 12), matCeramic);
    omuPlate.position.set(omuX, s1TopY, 0);
    const omuBody = makeMesh('food_omurice_egg', makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 7, amp: 0.04, scaleX: 1.45, scaleY: 0.65, scaleZ: 0.82, seed: 31 }), matEgg);
    omuBody.position.set(omuX, s1TopY + 0.034 * S, 0);
    const ketchupGeo = makeTaperedTube([
      [omuX - 0.052 * S, s1TopY + 0.068 * S, -0.012 * S],
      [omuX - 0.024 * S, s1TopY + 0.072 * S, 0.014 * S],
      [omuX, s1TopY + 0.073 * S, -0.014 * S],
      [omuX + 0.026 * S, s1TopY + 0.071 * S, 0.014 * S],
      [omuX + 0.052 * S, s1TopY + 0.066 * S, -0.010 * S]
    ], 0.0055 * S, 12, 6);
    const ketchup = makeMesh('food_omurice_ketchup', ketchupGeo, matRed);
    animGroup.add(omuPlate, omuBody, ketchup);
    ketchupGeo.dispose();
    addPriceTag('tag_omurice', omuX, s1TopY, L.innerD * 0.34);

    // Strawberry Parfait (Center)
    const parfGrp = makeGroup('sampuru_parfait_set');
    parfGrp.position.set(0, s1TopY, 0);
    animGroup.add(parfGrp);

    const parfGlassGeo = makeLatheProfile([
      [0, 0], [0.040 * S, 0], [0.038 * S, 0.010 * S], [0.012 * S, 0.024 * S],
      [0.012 * S, 0.052 * S], [0.044 * S, 0.090 * S], [0.056 * S, 0.165 * S],
      [0.050 * S, 0.165 * S], [0.038 * S, 0.090 * S], [0, 0.060 * S]
    ], 12);
    const parfGlass = markNamedPart(makeMesh('food_parfait_glass', parfGlassGeo, matGlass, false));
    parfGrp.add(parfGlass);
    parfGlassGeo.dispose();

    const parfCore = makeMesh('food_parfait_fill', makeLatheProfile([[0, 0.064 * S], [0.036 * S, 0.092 * S], [0.046 * S, 0.158 * S], [0, 0.158 * S]], 10), matRed);
    const parfCream = makeMesh('food_parfait_cream', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 4.5, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 41 }), matCream);
    parfCream.position.set(0, 0.178 * S, 0);
    const parfBerry = makeMesh('food_parfait_berry', makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.014 * S, 0.024 * S], [0, 0.034 * S]], 8), matRed);
    parfBerry.position.set(0.010 * S, 0.214 * S, 0.008 * S);
    parfBerry.rotation.z = -0.22;
    const waferStick = makeMesh('food_parfait_wafer', makeRoundedBox(0.012 * S, 0.072 * S, 0.007 * S, 0.003 * S, 1, 2.4), matKatsu);
    waferStick.position.set(-0.024 * S, 0.198 * S, -0.008 * S);
    waferStick.rotation.z = 0.34;
    parfGrp.add(parfCore, parfCream, parfBerry, waferStick);
    addPriceTag('tag_parfait', 0, s1TopY, L.innerD * 0.34);

    // Matcha Cake Slice (Right)
    const cakeX = L.innerW * 0.28;
    const cakeSaucer = makeMesh('food_cake_saucer', makeLatheProfile([[0, 0], [0.076 * S, 0], [0.084 * S, 0.012 * S], [0, 0.010 * S]], 12), matCeramic);
    cakeSaucer.position.set(cakeX, s1TopY, 0);
    const wedgePts = [[-0.048 * S, -0.032 * S], [0.056 * S, 0], [-0.048 * S, 0.032 * S]];
    const cakeWedge = makeMesh('food_matcha_cake', makeBeveledExtrude(wedgePts, 0.056 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }), matGreen);
    cakeWedge.position.set(cakeX, s1TopY + 0.038 * S, 0);
    cakeWedge.rotation.y = -0.35;
    const cakeFrost = makeMesh('food_cake_cream', makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0, seed: 51 }), matCream);
    cakeFrost.position.set(cakeX - 0.014 * S, s1TopY + 0.074 * S, 0.006 * S);
    animGroup.add(cakeSaucer, cakeWedge, cakeFrost);
    addPriceTag('tag_cake', cakeX, s1TopY, L.innerD * 0.34);

    // --- Tier 2 (Top Shelf when shelfTiers === 3): Bento Box + Melon Soda Float ---
    if (L.shelfTiers >= 3) {
      const s2TopY = L.shelf2Y + 0.006 * S;
      const bentoX = -L.innerW * 0.22;
      const bentoBox = markNamedPart(makeMesh('food_bento_box', makeRecessedPanel(0.20 * S, 0.048 * S, 0.14 * S, 0.014 * S, 0.036 * S, 0.005 * S, { upAxis: '+y' }), matLacquer));
      bentoBox.position.set(bentoX, s2TopY + 0.024 * S, 0);
      const bentoRice = makeMesh('food_bento_rice', makeRoundedBox(0.082 * S, 0.026 * S, 0.106 * S, 0.007 * S, 1, 2.4), matCream);
      bentoRice.position.set(bentoX - 0.042 * S, s2TopY + 0.032 * S, 0);
      const umeboshi = makeMesh('food_bento_plum', new THREE.SphereGeometry(0.012 * S, 8, 6), matRed);
      umeboshi.position.set(bentoX - 0.042 * S, s2TopY + 0.048 * S, 0);
      const bentoMain = makeMesh('food_bento_katsu', makeRoundedBox(0.076 * S, 0.026 * S, 0.098 * S, 0.007 * S, 1, 2.4), matKatsu);
      bentoMain.position.set(bentoX + 0.044 * S, s2TopY + 0.032 * S, 0);
      animGroup.add(bentoBox, bentoRice, umeboshi, bentoMain);

      const sodaX = L.innerW * 0.22;
      const sodaGlass = makeMesh('food_soda_glass', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.046 * S, 0.15 * S], [0.040 * S, 0.15 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]], 12), matGlass, false);
      sodaGlass.position.set(sodaX, s2TopY, 0);
      const sodaLiquid = makeMesh('food_soda_liquid', makeLatheProfile([[0, 0.014 * S], [0.032 * S, 0.014 * S], [0.039 * S, 0.128 * S], [0, 0.128 * S]], 10), matGreen);
      sodaLiquid.position.set(sodaX, s2TopY, 0);
      const sodaScoop = makeMesh('food_soda_icecream', makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 61 }), matCream);
      sodaScoop.position.set(sodaX, s2TopY + 0.144 * S, 0);
      const sodaCherry = makeMesh('food_soda_cherry', new THREE.SphereGeometry(0.011 * S, 8, 6), matRed);
      sodaCherry.position.set(sodaX + 0.008 * S, s2TopY + 0.172 * S, 0.006 * S);
      animGroup.add(sodaGlass, sodaLiquid, sodaScoop, sodaCherry);
    }

    tagGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_display_case_body',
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