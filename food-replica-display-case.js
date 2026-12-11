// Asset: food_replica_display_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Japanese shokuhin sampuru glass vitrine with tiered food replicas, sliding rear service doors, and pull-out supply drawer.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'food_replica_display_case',
  name: 'Food Replica Display Case',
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
  affordances: ['placeable_floor', 'storage_display_case', 'openable_drawer', 'sliding_doors', 'illuminated_signage'],
  sceneTags: ['retail', 'restaurant', 'display_case', 'food_replica', 'vitrine', 'japanese', 'shop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the crown or menu canopy for signage, lanterns, or small decor',
    interior_socket: 'Center of the lower vitrine display deck for featured dish replicas',
    slot_1: 'Center of the first glass shelf for secondary food replica platters',
    slot_2: 'Inside the lower front supply drawer for spare price tags or trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_diner',
      options: ['hinoki_diner', 'retro_chrome', 'lacquer_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.92,
      max: 1.56,
      step: 0.08
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasMenuCanopy: {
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
      label: 'Hinoki Diner Vitrine',
      values: { colorway: 'hinoki_diner', accentColor: '', widthSpan: 1.24, shelfTiers: 2, hasMenuCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Case',
      values: { colorway: 'retro_chrome', accentColor: '', widthSpan: 0.92, shelfTiers: 1, hasMenuCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Banquet Showcase',
      values: { colorway: 'lacquer_bistro', accentColor: '', widthSpan: 1.56, shelfTiers: 3, hasMenuCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Late-Night Izakaya Glow',
      values: { colorway: 'hinoki_diner', accentColor: '#FF9E2C', widthSpan: 1.32, shelfTiers: 3, hasMenuCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Retro Case',
      values: { colorway: 'retro_chrome', accentColor: '#00E5FF', widthSpan: 1.40, shelfTiers: 2, hasMenuCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ramen_shop_ticket_machine',
    'wooden_restaurant_menu_stand',
    'japanese_noren_counter_bar',
    'retro_cafe_pastry_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_diner', 'retro_chrome', 'lacquer_bistro'], 'hinoki_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.92, 1.56, 1.24);
  const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
  const hasMenuCanopy = options.hasMenuCanopy !== undefined ? Boolean(options.hasMenuCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, shelfTiers, hasMenuCanopy, openAmount, nightMode, scale: S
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
    hinoki_diner: {
      wood: '#B47E4A', trim: '#C2CCD6', dark: '#39404A', interior: '#F7EFE0',
      accent: '#C93B4B', led: '#FFBE64', bannerBg: '#2C231D', bannerFg: '#FFF4DF'
    },
    retro_chrome: {
      wood: '#4B8E87', trim: '#CCD6DF', dark: '#2F3640', interior: '#F5F2E8',
      accent: '#D64550', led: '#C4F0FF', bannerBg: '#1F3A3D', bannerFg: '#F4F9F9'
    },
    lacquer_bistro: {
      wood: '#4A3124', trim: '#D4A24C', dark: '#292320', interior: '#EFE5D4',
      accent: '#3B6F57', led: '#FFB347', bannerBg: '#231814', bannerFg: '#FCEFD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_diner;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const caseW = widthSpan * S;
  const caseD = 0.56 * S;
  const footH = 0.065 * S;
  const baseBodyH = 0.52 * S;
  const baseTopY = footH + baseBodyH;
  const vitrineH = 0.92 * S;
  const crownH = 0.068 * S;
  const crownTopY = baseTopY + vitrineH + crownH;
  const canopyH = 0.22 * S;
  const topSurfaceY = hasMenuCanopy ? crownTopY + canopyH + 0.025 * S : crownTopY;
  const postW = 0.044 * S;
  const innerW = caseW - postW * 2 - 0.02 * S;
  const innerD = caseD - postW * 2 - 0.02 * S;
  const deckY = baseTopY + 0.018 * S;
  const slotCount = shelfTiers + 1;
  const tierH = (vitrineH - 0.09 * S) / slotCount;
  const dishScale = (shelfTiers >= 3 ? 0.80 : 0.96) * S * clamp(widthSpan / 1.24, 0.82, 1.12, 1.0);
  const drawerW = caseW * 0.62;
  const drawerH = 0.165 * S;
  const drawerD = caseD * 0.68;
  const drawerStroke = 0.22 * S;
  const doorW = innerW * 0.51;
  const doorH = vitrineH - 0.04 * S;
  const doorSlide = innerW * 0.34;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, caseW, caseD, footH, baseBodyH, baseTopY, vitrineH, crownH, crownTopY,
    canopyH, topSurfaceY, postW, innerW, innerD, deckY, slotCount, tierH, dishScale,
    drawerW, drawerH, drawerD, drawerStroke, doorW, doorH, doorSlide, smooth,
    shelfTiers, hasMenuCanopy
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matTrim = makeMat('mat_case_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_case_dark', 'metal_hardware', { color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
  const matInterior = makeMat('mat_case_interior', 'primary_surface', { color: pal.interior, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
  const matAccent = makeMat('mat_case_accent', 'secondary_trim', { color: accentHex, roughness: 0.42, metalness: 0.06 });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#B8E4F7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCeramic = makeMat('mat_food_ceramic', 'primary_surface', { color: '#FAF5EC', roughness: 0.22, metalness: 0.04 });
  const matNoodle = makeMat('mat_food_noodle', 'organic_skin', { color: '#E8B858', roughness: 0.40, metalness: 0.02 });
  const matBroth = makeMat('mat_food_broth', 'secondary_trim', { color: '#B85A28', roughness: 0.16, metalness: 0.06 });
  const matSalmon = makeMat('mat_food_salmon', 'cloth_accent', { color: '#F06449', roughness: 0.32, metalness: 0.04 });
  const matGreens = makeMat('mat_food_greens', 'cloth_accent', { color: '#4B9B4E', roughness: 0.48, metalness: 0.02 });
  const matNori = makeMat('mat_food_nori', 'secondary_trim', { color: '#242B26', roughness: 0.64, metalness: 0.02 });
  const matRice = makeMat('mat_food_rice', 'primary_surface', { color: '#FFFBF2', roughness: 0.46, metalness: 0.02 });
  const matTagPaper = makeMat('mat_price_tag', 'decal_ui', { color: '#FFFDF7', roughness: 0.68, metalness: 0.02 });

  const matPlaqueDecal = makeCanvasDecal('mat_case_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.bannerFg;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAMPLE MENU', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = pal.led;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FRESH DAILY · EST. 1968', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.18, transparent: false });

  const matCanopyDecal = makeCanvasDecal('mat_case_canopy_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(10, 10, w - 20, 10);
    ctx2d.fillRect(10, h - 20, w - 20, 10);
    ctx2d.fillStyle = pal.bannerFg;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHOKUHIN DINER', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = pal.led;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('RAMEN · SUSHI · CURRY · PARFAIT', w * 0.5, h * 0.74, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.10,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_diner;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_case_dark) matByName.mat_case_dark.color.set(p.dark);
    if (matByName.mat_case_interior) matByName.mat_case_interior.color.set(p.interior);
    if (matByName.mat_case_accent) matByName.mat_case_accent.color.set(aHex);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.24);
      setNightEmissive(matByName.mat_case_led, lHex, 1.55);
    }
    if (matByName.mat_case_canopy_decal) {
      setDayEmissive(matByName.mat_case_canopy_decal, '#FFF5DC', 0.10);
      setNightEmissive(matByName.mat_case_canopy_decal, lHex, 0.85);
    }
  });

  // 1. Turned Feet & Lower Base Cabinet
  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.018 * S],
    [0.024 * S, 0.036 * S], [0.038 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.029 * S, 0], [0.033 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.caseW * 0.5 - 0.08 * S);
      const fz = sz * (L.caseD * 0.5 - 0.08 * S);
      const foot = makeMesh(`case_foot_${tag}`, footGeo, matDark);
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`case_ferrule_${tag}`, ferruleGeo, matTrim);
      fer.position.set(fx, 0, fz);
      animGroup.add(foot, fer);
    }
  }
  footGeo.dispose(); ferruleGeo.dispose();

  const basePlinth = markNamedPart(makeMesh('case_base_cabinet', makeRoundedBox(L.caseW, L.baseBodyH, L.caseD, 0.016 * S, 2, L.smooth), matWood));
  basePlinth.position.set(0, L.footH + L.baseBodyH * 0.5, 0);
  animGroup.add(basePlinth);

  const counterLip = markNamedPart(makeMesh('case_counter_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.028 * S, 0.036 * S, L.caseD + 0.028 * S, 0.012 * S, 2, L.smooth)), matTrim));
  counterLip.position.set(0, L.baseTopY, 0);
  animGroup.add(counterLip);

  const deckFloor = markNamedPart(makeMesh('case_display_deck', makeRoundedBox(L.innerW + 0.02 * S, 0.016 * S, L.innerD + 0.02 * S, 0.006 * S, 1, 2.5), matInterior));
  deckFloor.position.set(0, L.baseTopY + 0.014 * S, 0);
  animGroup.add(deckFloor);

  // Recessed side wainscoting panels
  for (const sgn of [-1, 1]) {
    const sideWainscot = makeMesh(`case_side_panel_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.026 * S, L.baseBodyH - 0.09 * S, L.caseD - 0.12 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
    sideWainscot.position.set(sgn * (L.caseW * 0.5 + 0.008 * S), L.footH + L.baseBodyH * 0.5, 0);
    animGroup.add(sideWainscot);
  }

  // Front brass menu plaque on upper base apron (strictly proud via mountOnBounds)
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.46 * S, L.caseW * 0.44), 0.15 * S, 0.022 * S, 0.008 * S, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('case_front_plaque', plaqueFrameGeo, matTrim));
  mountOnBounds(plaqueFrame, basePlinth, '+z', 0.002 * S, [0, 0.125 * S, 0], animGroup);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('case_front_plaque_decal', plaqueFrame, matPlaqueDecal, [Math.min(0.42 * S, L.caseW * 0.40), 0.12 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower front pull-out supply drawer (prismatic_slide + recessed cavity)
  const drawerY = L.footH + 0.145 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerY, L.caseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = makeMesh('case_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }), matInterior);
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.01 * S);
  const drawerFront = markNamedPart(makeMesh('case_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, L.smooth)), matWood));
  drawerFront.position.set(0, 0, 0.012 * S);
  const drawerPull = makeMesh('case_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.6)), matTrim);
  drawerPull.position.set(0, 0.005 * S, 0.032 * S);
  const spareTray = makeMesh('case_drawer_spare_tray', makeRoundedBox(L.drawerW * 0.48, 0.016 * S, L.drawerD * 0.42, 0.005 * S, 1, 2.5), matNori);
  spareTray.position.set(-L.drawerW * 0.14, -L.drawerH * 0.22, -L.drawerD * 0.42);
  const spareCards = makeMesh('case_drawer_price_cards', makeRoundedBox(0.08 * S, 0.024 * S, 0.11 * S, 0.004 * S, 1, 2.5), matTagPaper);
  spareCards.position.set(L.drawerW * 0.22, -L.drawerH * 0.20, -L.drawerD * 0.36);
  drawerOff.add(drawerBox, drawerFront, drawerPull, spareTray, spareCards);

  // Rear base service panel, ventilation louvers & power grommet (back_34 detail)
  const rearServicePanel = markNamedPart(makeMesh('case_rear_service_panel', makeRecessedPanel(L.caseW * 0.74, L.baseBodyH - 0.10 * S, 0.028 * S, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matDark));
  rearServicePanel.position.set(0, L.footH + L.baseBodyH * 0.5, -L.caseD * 0.5 - 0.008 * S);
  animGroup.add(rearServicePanel);
  const louverGeo = makeRoundedBox(L.caseW * 0.54, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`case_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.footH + 0.14 * S + li * 0.052 * S, -L.caseD * 0.5 - 0.016 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();
  const powerBox = makeMesh('case_rear_power_box', makeRoundedBox(0.085 * S, 0.065 * S, 0.026 * S, 0.006 * S, 1, 2.6), matAccent);
  powerBox.position.set(L.caseW * 0.32, L.footH + 0.12 * S, -L.caseD * 0.5 - 0.016 * S);
  animGroup.add(powerBox);

  // 2. Vitrine Corner Mullions, Glass Enclosure & Rear Sliding Service Doors
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.vitrineH + 0.02 * S, L.postW, 0.010 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.caseW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.caseD * 0.5 - L.postW * 0.5);
      const post = markNamedPart(makeMesh(`case_mullion_${tag}`, postGeo, matTrim));
      post.position.set(px, L.baseTopY + L.vitrineH * 0.5, pz);
      animGroup.add(post);

      for (const ry of [L.baseTopY + 0.045 * S, L.baseTopY + L.vitrineH - 0.045 * S]) {
        const riv = makeMesh(`case_mullion_rivet_${tag}_${ry > L.baseTopY + 0.4 * S ? 't' : 'b'}`, rivetGeo, matDark);
        riv.position.set(px, ry, pz + sz * (L.postW * 0.5 + 0.004 * S));
        animGroup.add(riv);
      }
    }
  }
  postGeo.dispose(); rivetGeo.dispose();

  const frontGlass = markNamedPart(makeMesh('case_glass_front', makeRoundedBox(L.innerW + 0.012 * S, L.vitrineH - 0.024 * S, 0.010 * S, 0.002 * S, 1, 2.5), matGlass, false));
  frontGlass.position.set(0, L.baseTopY + L.vitrineH * 0.5, L.caseD * 0.5 - L.postW * 0.5);
  animGroup.add(frontGlass);

  for (const sgn of [-1, 1]) {
    const sideGlass = makeMesh(`case_glass_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.vitrineH - 0.024 * S, L.innerD + 0.012 * S, 0.002 * S, 1, 2.5), matGlass, false);
    sideGlass.position.set(sgn * (L.caseW * 0.5 - L.postW * 0.5), L.baseTopY + L.vitrineH * 0.5, 0);
    animGroup.add(sideGlass);
  }

  // Rear aluminum sliding tracks & twin stepped sliding glass service doors (-Z)
  for (const [tTag, ty] of [['bot', L.baseTopY + 0.016 * S], ['top', L.baseTopY + L.vitrineH - 0.016 * S]]) {
    const track = makeMesh(`case_rear_track_${tTag}`, makeRoundedBox(L.innerW + 0.02 * S, 0.022 * S, 0.046 * S, 0.004 * S, 1, 2.6), matDark);
    track.position.set(0, ty, -L.caseD * 0.5 + L.postW * 0.55);
    animGroup.add(track);
  }

  function buildSlidingRearDoor(side, zPos, slideDir) {
    const isLeft = side === 'l';
    const xClosed = (isLeft ? 1 : -1) * (L.innerW * 0.25);
    const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
    const limMin = slideDir < 0 ? -L.doorSlide : 0;
    const limMax = slideDir > 0 ? L.doorSlide : 0;
    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [xClosed, L.baseTopY + L.vitrineH * 0.5, zPos], {
      role: 'sliding_door',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [limMin, limMax] },
      defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [slideDir * openAmount * L.doorSlide, 0, 0] });
    const frameThick = 0.022 * S;
    const pane = makeMesh(`case_rear_door_glass_${side}`, makeRoundedBox(L.doorW - frameThick * 1.4, L.doorH - frameThick * 1.4, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    const stileL = makeMesh(`case_rear_door_stile_${side}_a`, makeRoundedBox(frameThick, L.doorH, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
    stileL.position.set(-L.doorW * 0.5 + frameThick * 0.5, 0, 0);
    const stileR = makeMesh(`case_rear_door_stile_${side}_b`, makeRoundedBox(frameThick, L.doorH, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
    stileR.position.set(L.doorW * 0.5 - frameThick * 0.5, 0, 0);
    const railT = makeMesh(`case_rear_door_rail_${side}_t`, makeRoundedBox(L.doorW, frameThick, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
    railT.position.set(0, L.doorH * 0.5 - frameThick * 0.5, 0);
    const railB = makeMesh(`case_rear_door_rail_${side}_b`, makeRoundedBox(L.doorW, frameThick, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
    railB.position.set(0, -L.doorH * 0.5 + frameThick * 0.5, 0);
    const handle = makeMesh(`case_rear_door_handle_${side}`, makeRoundedBox(0.022 * S, 0.10 * S, 0.024 * S, 0.005 * S, 1, 2.6), matDark);
    handle.position.set((isLeft ? 1 : -1) * (L.doorW * 0.5 - 0.045 * S), 0, -0.012 * S);
    doorOff.add(pane, stileL, stileR, railT, railB, handle);
  }
  buildSlidingRearDoor('l', -L.caseD * 0.5 + 0.036 * S, -1);
  buildSlidingRearDoor('r', -L.caseD * 0.5 + 0.018 * S, 1);

  // 3. Crown Cap, LED Showcase Light Bar & Optional Illuminated Menu Canopy
  const crownCap = markNamedPart(makeMesh('case_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.036 * S, L.crownH, L.caseD + 0.036 * S, 0.014 * S, 2, L.smooth)), matWood));
  crownCap.position.set(0, L.baseTopY + L.vitrineH + L.crownH * 0.5, 0);
  animGroup.add(crownCap);

  const roofVent = makeMesh('case_roof_vent_cap', makeRecessedPanel(L.caseW * 0.46, 0.018 * S, L.caseD * 0.42, 0.024 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matDark);
  roofVent.position.set(0, L.crownTopY + 0.006 * S, -0.02 * S);
  animGroup.add(roofVent);

  const ledHousing = makeMesh('case_led_housing', makeRoundedBox(L.innerW - 0.06 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.6), matDark);
  ledHousing.position.set(0, L.baseTopY + L.vitrineH - 0.014 * S, L.innerD * 0.24);
  const ledStrip = markNamedPart(makeMesh('case_led_strip', makeRoundedBox(L.innerW - 0.10 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.4), matLed, false));
  ledStrip.position.set(0, L.baseTopY + L.vitrineH - 0.024 * S, L.innerD * 0.24);
  animGroup.add(ledHousing, ledStrip);

  if (hasMenuCanopy) {
    const canopyW = L.caseW * 0.88;
    const canopyD = 0.16 * S;
    const canopyY = L.crownTopY + 0.025 * S + L.canopyH * 0.5;
    for (const sgn of [-1, 1]) {
      const riser = makeMesh(`case_canopy_riser_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.042 * S, 0.08 * S, 0.008 * S, 1, 2.6), matTrim);
      riser.position.set(sgn * (canopyW * 0.36), L.crownTopY + 0.014 * S, L.caseD * 0.18);
      animGroup.add(riser);
    }
    const canopyBox = markNamedPart(makeMesh('case_menu_canopy', bakeConvexEdgeHighlight(makeRoundedBox(canopyW, L.canopyH, canopyD, 0.018 * S, 2, L.smooth)), matWood));
    canopyBox.position.set(0, canopyY, L.caseD * 0.18);
    animGroup.add(canopyBox);
    mountSurfaceDecal('case_menu_canopy_decal', canopyBox, matCanopyDecal, [canopyW * 0.90, L.canopyH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    const canopyAccentCap = makeMesh('case_canopy_crest', makeRoundedBox(canopyW + 0.024 * S, 0.028 * S, canopyD + 0.024 * S, 0.008 * S, 1, 2.5), matAccent);
    canopyAccentCap.position.set(0, canopyY + L.canopyH * 0.5 + 0.008 * S, L.caseD * 0.18);
    animGroup.add(canopyAccentCap);
  }

  // 4. Interior Glass Shelves & Sculpted Food Replicas (Shokuhin Sampuru)
  const shelfBracketGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.042 * S, 0.004 * S, 1, 2.6);
  for (let si = 1; si <= shelfTiers; si++) {
    const sy = L.deckY + si * L.tierH;
    const shelfMesh = markNamedPart(makeMesh(`case_glass_shelf_${si}`, makeRoundedBox(L.innerW - 0.03 * S, 0.012 * S, L.innerD - 0.05 * S, 0.003 * S, 1, 2.5), matGlass, false));
    shelfMesh.position.set(0, sy, 0.01 * S);
    animGroup.add(shelfMesh);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const brk = makeMesh(`case_shelf_brk_${si}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shelfBracketGeo, matTrim);
        brk.position.set(sx * (L.innerW * 0.5 - 0.014 * S), sy - 0.012 * S, sz * (L.innerD * 0.34));
        animGroup.add(brk);
      }
    }
  }
  shelfBracketGeo.dispose();

  function addPriceTag(name, x, y, z) {
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const base = makeMesh(`${name}_base`, makeRoundedBox(0.046 * L.dishScale, 0.008 * L.dishScale, 0.026 * L.dishScale, 0.002 * L.dishScale, 1, 2.5), matDark);
    base.position.set(0, 0.004 * L.dishScale, 0);
    const card = makeMesh(`${name}_card`, makeRoundedBox(0.044 * L.dishScale, 0.032 * L.dishScale, 0.005 * L.dishScale, 0.002 * L.dishScale, 1, 2.5), matTagPaper);
    card.position.set(0, 0.018 * L.dishScale, 0);
    card.rotation.x = -0.34;
    g.add(base, card);
    animGroup.add(g);
  }

  function buildRamenBowl(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const rBowl = 0.095 * ds;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.52, 0], [rBowl * 0.56, 0.016 * ds],
      [rBowl * 0.88, 0.048 * ds], [rBowl, 0.088 * ds],
      [rBowl * 0.90, 0.088 * ds], [rBowl * 0.72, 0.042 * ds], [0, 0.036 * ds]
    ], 14);
    const bowl = markNamedPart(makeMesh(`${name}_bowl`, bowlGeo, matAccent));
    bowlGeo.dispose();
    const brothGeo = makeLatheProfile([[0, 0.056 * ds], [rBowl * 0.86, 0.056 * ds], [rBowl * 0.86, 0.068 * ds], [0, 0.068 * ds]], 12);
    const broth = makeMesh(`${name}_broth`, brothGeo, matBroth);
    brothGeo.dispose();
    const noodles = makeMesh(`${name}_noodles`, makeSmoothBlob(0.056 * ds, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.5, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.05, seed: 11 }), matNoodle);
    noodles.position.set(0, 0.072 * ds, 0.006 * ds);
    const eggWhite = makeMesh(`${name}_egg`, makeSmoothBlob(0.022 * ds, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.95, scaleY: 0.55, scaleZ: 1.25, seed: 3 }), matRice);
    eggWhite.position.set(-0.032 * ds, 0.084 * ds, 0.022 * ds);
    const eggYolk = makeMesh(`${name}_yolk`, new THREE.SphereGeometry(0.011 * ds, 8, 6), matNoodle);
    eggYolk.position.set(-0.032 * ds, 0.092 * ds, 0.022 * ds);
    const chashu = makeMesh(`${name}_chashu`, makeRoundedBox(0.042 * ds, 0.010 * ds, 0.036 * ds, 0.004 * ds, 1, 2.4), matSalmon);
    chashu.position.set(0.032 * ds, 0.084 * ds, 0.016 * ds);
    chashu.rotation.set(0.18, 0.35, -0.15);
    const nori = makeMesh(`${name}_nori`, makeRoundedBox(0.044 * ds, 0.048 * ds, 0.005 * ds, 0.002 * ds, 1, 2.5), matNori);
    nori.position.set(-0.01 * ds, 0.095 * ds, -0.058 * ds);
    nori.rotation.x = -0.22;
    const scallions = makeMesh(`${name}_scallions`, makeSmoothBlob(0.020 * ds, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 4.0, scaleX: 1.1, scaleY: 0.5, scaleZ: 1.1, seed: 5 }), matGreens);
    scallions.position.set(0.006 * ds, 0.088 * ds, -0.016 * ds);
    g.add(bowl, broth, noodles, eggWhite, eggYolk, chashu, nori, scallions);
    animGroup.add(g);
  }

  function buildSushiPlatter(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const board = markNamedPart(makeMesh(`${name}_geta`, makeRoundedBox(0.20 * ds, 0.016 * ds, 0.115 * ds, 0.005 * ds, 1, 2.5), matWood));
    board.position.set(0, 0.024 * ds, 0);
    for (const sx of [-1, 1]) {
      const foot = makeMesh(`${name}_foot_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * ds, 0.020 * ds, 0.098 * ds, 0.004 * ds, 1, 2.5), matWood);
      foot.position.set(sx * 0.068 * ds, 0.010 * ds, 0);
      g.add(foot);
    }
    const topMats = [matSalmon, matNoodle, matSalmon];
    for (let ni = 0; ni < 3; ni++) {
      const nx = (ni - 1) * 0.056 * ds;
      const rice = makeMesh(`${name}_rice_${ni + 1}`, makeRoundedBox(0.036 * ds, 0.020 * ds, 0.056 * ds, 0.008 * ds, 1, 2.3), matRice);
      rice.position.set(nx, 0.040 * ds, 0.004 * ds);
      const topping = makeMesh(`${name}_top_${ni + 1}`, makeRoundedBox(0.040 * ds, 0.012 * ds, 0.066 * ds, 0.005 * ds, 1, 2.3), topMats[ni]);
      topping.position.set(nx, 0.052 * ds, 0.004 * ds);
      g.add(rice, topping);
      if (ni === 1) {
        const band = makeMesh(`${name}_nori_band`, makeRoundedBox(0.043 * ds, 0.028 * ds, 0.014 * ds, 0.002 * ds, 1, 2.5), matNori);
        band.position.set(nx, 0.045 * ds, 0.004 * ds);
        g.add(band);
      }
    }
    const wasabi = makeMesh(`${name}_wasabi`, makeSmoothBlob(0.012 * ds, { wSeg: 7, hSeg: 5, amp: 0.1, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0, seed: 9 }), matGreens);
    wasabi.position.set(0.075 * ds, 0.038 * ds, -0.034 * ds);
    g.add(board, wasabi);
    animGroup.add(g);
  }

  function buildCurryPlate(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const rPlate = 0.105 * ds;
    const plateGeo = makeLatheProfile([
      [0, 0], [rPlate * 0.65, 0], [rPlate, 0.022 * ds],
      [rPlate * 0.92, 0.026 * ds], [rPlate * 0.62, 0.010 * ds], [0, 0.010 * ds]
    ], 14, [1.18, 1.0, 0.84]);
    const plate = markNamedPart(makeMesh(`${name}_plate`, plateGeo, matCeramic));
    plateGeo.dispose();
    const riceDome = makeMesh(`${name}_rice`, makeSmoothBlob(0.056 * ds, { wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 0.95, scaleY: 0.56, scaleZ: 0.92, seed: 2 }), matRice);
    riceDome.position.set(-0.042 * ds, 0.028 * ds, 0);
    const sauce = makeMesh(`${name}_sauce`, makeSmoothBlob(0.062 * ds, { wSeg: 10, hSeg: 6, amp: 0.05, scaleX: 1.05, scaleY: 0.24, scaleZ: 0.95, seed: 4 }), matBroth);
    sauce.position.set(0.034 * ds, 0.018 * ds, 0);
    for (let ki = 0; ki < 4; ki++) {
      const strip = makeMesh(`${name}_katsu_${ki + 1}`, makeRoundedBox(0.018 * ds, 0.018 * ds, 0.062 * ds, 0.005 * ds, 1, 2.4), matNoodle);
      strip.position.set(-0.008 * ds + ki * 0.020 * ds, 0.032 * ds, 0.005 * ds);
      strip.rotation.y = 0.14;
      g.add(strip);
    }
    const garnish = makeMesh(`${name}_garnish`, makeSmoothBlob(0.015 * ds, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.1, scaleY: 0.55, scaleZ: 0.9, seed: 6 }), matGreens);
    garnish.position.set(-0.052 * ds, 0.036 * ds, 0.038 * ds);
    g.add(plate, riceDome, sauce, garnish);
    animGroup.add(g);
  }

  function buildParfaitGlass(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const rCup = 0.048 * ds;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCup * 0.72, 0], [rCup * 0.72, 0.010 * ds],
      [rCup * 0.24, 0.022 * ds], [rCup * 0.24, 0.055 * ds],
      [rCup * 0.85, 0.085 * ds], [rCup, 0.145 * ds],
      [rCup * 0.88, 0.145 * ds], [rCup * 0.72, 0.085 * ds], [0, 0.068 * ds]
    ], 12);
    const cup = markNamedPart(makeMesh(`${name}_glass`, cupGeo, matGlass, false));
    cupGeo.dispose();
    const coreGeo = makeLatheProfile([
      [0, 0.072 * ds], [rCup * 0.68, 0.088 * ds], [rCup * 0.82, 0.138 * ds], [0, 0.138 * ds]
    ], 10);
    const core = makeMesh(`${name}_core`, coreGeo, matSalmon);
    coreGeo.dispose();
    const cream = makeMesh(`${name}_cream`, makeSmoothBlob(0.036 * ds, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 12 }), matRice);
    cream.position.set(0, 0.158 * ds, 0);
    const berry = makeMesh(`${name}_berry`, makeSmoothBlob(0.016 * ds, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.15, scaleZ: 0.9, seed: 14 }), matAccent);
    berry.position.set(0.008 * ds, 0.194 * ds, 0.006 * ds);
    const wafer = makeMesh(`${name}_wafer`, makeRoundedBox(0.010 * ds, 0.068 * ds, 0.010 * ds, 0.003 * ds, 1, 2.5), matNoodle);
    wafer.position.set(-0.022 * ds, 0.184 * ds, -0.008 * ds);
    wafer.rotation.z = 0.28;
    g.add(cup, core, cream, berry, wafer);
    animGroup.add(g);
  }

  function buildBentoBox(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const box = markNamedPart(makeMesh(`${name}_box`, makeRecessedPanel(0.18 * ds, 0.044 * ds, 0.13 * ds, 0.012 * ds, 0.032 * ds, 0.004 * ds, { upAxis: '+y' }), matNori));
    box.position.set(0, 0.022 * ds, 0);
    const rice = makeMesh(`${name}_rice`, makeRoundedBox(0.072 * ds, 0.024 * ds, 0.095 * ds, 0.007 * ds, 1, 2.4), matRice);
    rice.position.set(-0.038 * ds, 0.026 * ds, 0);
    const plum = makeMesh(`${name}_plum`, new THREE.SphereGeometry(0.010 * ds, 8, 6), matAccent);
    plum.position.set(-0.038 * ds, 0.040 * ds, 0);
    const tempura = makeMesh(`${name}_tempura`, makeTaperedTube([
      [0.016 * ds, 0.030 * ds, -0.028 * ds],
      [0.042 * ds, 0.040 * ds, 0.004 * ds],
      [0.056 * ds, 0.032 * ds, 0.034 * ds]
    ], [0.014 * ds, 0.016 * ds, 0.008 * ds], 8, 7), matNoodle);
    const salad = makeMesh(`${name}_salad`, makeSmoothBlob(0.022 * ds, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 8 }), matGreens);
    salad.position.set(0.042 * ds, 0.028 * ds, -0.028 * ds);
    g.add(box, rice, plum, tempura, salad);
    animGroup.add(g);
  }

  function buildOmuricePlate(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const plate = makeMesh(`${name}_plate`, makeRoundedBox(0.185 * ds, 0.016 * ds, 0.125 * ds, 0.008 * ds, 1, 2.4), matCeramic);
    plate.position.set(0, 0.008 * ds, 0);
    const omelet = makeMesh(`${name}_omelet`, makeSmoothBlob(0.058 * ds, { wSeg: 10, hSeg: 7, amp: 0.05, scaleX: 1.28, scaleY: 0.56, scaleZ: 0.78, seed: 16 }), matNoodle);
    omelet.position.set(0, 0.034 * ds, 0);
    const sauce = makeMesh(`${name}_sauce`, makeRoundedBox(0.092 * ds, 0.008 * ds, 0.022 * ds, 0.004 * ds, 1, 2.4), matAccent);
    sauce.position.set(0, 0.064 * ds, 0);
    g.add(plate, omelet, sauce);
    animGroup.add(g);
  }

  function buildShortcakePlate(name, x, y, z) {
    const ds = L.dishScale;
    const g = makeGroup(name);
    g.position.set(x, y, z);
    const rSaucer = 0.072 * ds;
    const saucerGeo = makeLatheProfile([[0, 0], [rSaucer * 0.68, 0], [rSaucer, 0.014 * ds], [0, 0.010 * ds]], 12);
    const saucer = makeMesh(`${name}_saucer`, saucerGeo, matCeramic);
    saucerGeo.dispose();
    const cakeGeo = makeBeveledExtrude([
      [-0.044 * ds, -0.032 * ds], [0.044 * ds, -0.032 * ds], [0, 0.048 * ds]
    ], 0.052 * ds, 0.004 * ds, { axis: 'y', cornerRadius: 0.004 * ds, bevelSegments: 1 });
    const cake = makeMesh(`${name}_cake`, cakeGeo, matRice);
    cake.position.set(0, 0.036 * ds, 0);
    cakeGeo.dispose();
    const layer = makeMesh(`${name}_layer`, makeRoundedBox(0.056 * ds, 0.010 * ds, 0.042 * ds, 0.002 * ds, 1, 2.5), matGreens);
    layer.position.set(0, 0.036 * ds, -0.006 * ds);
    const berry = makeMesh(`${name}_berry`, makeSmoothBlob(0.014 * ds, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.9, scaleY: 1.1, scaleZ: 0.9, seed: 19 }), matAccent);
    berry.position.set(0, 0.072 * ds, -0.004 * ds);
    g.add(saucer, cake, layer, berry);
    animGroup.add(g);
  }

  // Bottom Deck (always populated)
  const colSpread = L.innerW * 0.30;
  buildRamenBowl('replica_ramen', -colSpread, L.deckY, -0.015 * S);
  buildSushiPlatter('replica_sushi', 0, L.deckY, 0.005 * S);
  buildCurryPlate('replica_curry', colSpread, L.deckY, -0.012 * S);
  addPriceTag('tag_deck_l', -colSpread, L.deckY, L.innerD * 0.34);
  addPriceTag('tag_deck_c', 0, L.deckY, L.innerD * 0.34);
  addPriceTag('tag_deck_r', colSpread, L.deckY, L.innerD * 0.34);

  // Upper Glass Shelves (dynamic by shelfTiers)
  if (shelfTiers >= 1) {
    const sy1 = L.deckY + L.tierH + 0.006 * S;
    buildOmuricePlate('replica_omurice', -colSpread, sy1, -0.01 * S);
    buildParfaitGlass('replica_parfait', 0, sy1, 0.004 * S);
    buildBentoBox('replica_bento', colSpread, sy1, -0.008 * S);
    addPriceTag('tag_s1_l', -colSpread, sy1, L.innerD * 0.30);
    addPriceTag('tag_s1_r', colSpread, sy1, L.innerD * 0.30);
  }
  if (shelfTiers >= 2) {
    const sy2 = L.deckY + L.tierH * 2 + 0.006 * S;
    buildShortcakePlate('replica_cake_l', -colSpread, sy2, 0.005 * S);
    buildRamenBowl('replica_udon_c', 0, sy2, -0.01 * S);
    buildShortcakePlate('replica_cake_r', colSpread, sy2, 0.005 * S);
    addPriceTag('tag_s2_c', 0, sy2, L.innerD * 0.30);
  }
  if (shelfTiers >= 3) {
    const sy3 = L.deckY + L.tierH * 3 + 0.006 * S;
    buildSushiPlatter('replica_top_sushi', -colSpread * 0.88, sy3, 0);
    buildBentoBox('replica_top_bento', colSpread * 0.88, sy3, 0);
    addPriceTag('tag_s3_c', 0, sy3, L.innerD * 0.28);
  }

  // Subtle organic micro-yaw on display dishes for handcrafted arrangement
  for (const child of animGroup.children) {
    if (child.name.startsWith('replica_')) {
      child.rotation.y = (rand() - 0.5) * 0.09;
    }
  }

  // 5. Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + L.tierH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_display_case_main',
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