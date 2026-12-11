// Asset: newspaper_display_stand | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Multi-tier slanted retail newspaper display stand with pull-out reserve stock drawer,
// illuminated marquee header, printed broadsheet stacks, rear louver panel, and side magazine pocket.

export const meta = {
  id: 'newspaper_display_stand',
  name: 'Newspaper Display Stand',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['retail_display', 'openable_drawer', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['newspaper', 'newsstand', 'display_stand', 'retail', 'shop', 'magazine_rack', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pull-out reserve stock drawer for extra bundles or supplies',
    top_stack: 'Top center of header marquee for small decorative signage or props',
    slot_1: 'Front display shelf slot for featured publication or small retail item'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_newsstand',
      options: ['crimson_newsstand', 'emerald_metro', 'walnut_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Crimson Street Newsstand',
      values: { colorway: 'crimson_newsstand', accentColor: '', standWidth: 0.88, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro 2-Tier',
      values: { colorway: 'emerald_metro', accentColor: '', standWidth: 0.72, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Bistro 4-Tier Open',
      values: { colorway: 'walnut_bistro', accentColor: '', standWidth: 1.12, shelfTiers: 4, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Evening Illuminated Rack',
      values: { colorway: 'emerald_metro', accentColor: '#FF9E2C', standWidth: 0.92, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low Café Stand',
      values: { colorway: 'walnut_bistro', accentColor: '#00E5FF', standWidth: 1.04, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_sign',
    'retro_cash_register',
    'corner_cafe_coffee_cart',
    'retail_magazine_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_newsstand', 'emerald_metro', 'walnut_bistro'], 'crimson_newsstand');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.72, 1.12, 0.88);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, shelfTiers, openAmount, nightMode, scale: S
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
    crimson_newsstand: { body: '#C23846', trim: '#2E343E', metal: '#D4A24C', paper: '#F3EBD9', paperAlt: '#EBD4C0', ink: '#1E242B', glow: '#FFF1C2' },
    emerald_metro:     { body: '#2B6E53', trim: '#262C34', metal: '#C0CAD4', paper: '#F2EEE2', paperAlt: '#D9E5EC', ink: '#182228', glow: '#FFE59E' },
    walnut_bistro:     { body: '#7C4E2C', trim: '#3A2A20', metal: '#D8A64A', paper: '#F5ECDA', paperAlt: '#EED8C3', ink: '#2B1F16', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_newsstand;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = standWidth * S;
  const standD = 0.50 * S;
  const footH = 0.044 * S;
  const plinthH = 0.34 * S;
  const capH = 0.030 * S;
  const sideThick = 0.036 * S;
  const tierPitchY = 0.275 * S;
  const rackH = shelfTiers * tierPitchY + 0.09 * S;
  const plinthTopY = footH + plinthH + capH;
  const rackTopY = plinthTopY + rackH;
  const headerGapY = 0.045 * S;
  const headerH = 0.19 * S;
  const headerD = 0.088 * S;
  const drawerW = standW - 0.11 * S;
  const drawerH = plinthH - 0.095 * S;
  const drawerD = standD - 0.09 * S;
  const drawerStroke = 0.28 * S;
  const colsPerTier = standWidth >= 0.96 ? 3 : 2;

  const L = strictLayout({
    S, standW, standD, footH, plinthH, capH, sideThick,
    tierPitchY, rackH, plinthTopY, rackTopY, headerGapY, headerH, headerD,
    drawerW, drawerH, drawerD, drawerStroke, colsPerTier, shelfTiers,
    smoothness: roleProfile.smoothness || 2.45
  });

  const isWood = colorway === 'walnut_bistro';
  const matBody = makeMat('mat_stand_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.70 : 0.46,
    metalness: isWood ? 0.02 : 0.08,
    microKind: isWood ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.12
  });
  const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'stone_mineral', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matPaper = makeMat('mat_newsprint_cream', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matPaperAlt = makeMat('mat_newsprint_tint', 'cloth_accent', {
    color: pal.paperAlt,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_marquee_glass', 'glass_clear', {
    color: '#CFEAF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#222830';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#C23846';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY NEWS', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#C23846';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MORNING & EVENING EDITIONS', w * 0.5, h * 0.74, w - 72);
  }, {
    width: 512,
    height: 160,
    roughness: 0.30,
    metalness: 0.04,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const makeNewspaperDecal = (decalName, masthead, accentHex, headline) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EEDC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(masthead, w * 0.5, 28, w - 32);
    ctx2d.fillStyle = '#1F242A';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText(headline, w * 0.5, 64, w - 28);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.fillRect(14, 82, w * 0.44, 62);
    ctx2d.fillStyle = '#9BA4B0';
    for (let li = 0; li < 6; li++) {
      ctx2d.fillRect(w * 0.54, 84 + li * 10, w * 0.36, 4);
    }
    for (let li = 0; li < 6; li++) {
      ctx2d.fillRect(14, 156 + li * 13, w - 28, 5);
    }
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

  const matPageA = makeNewspaperDecal('mat_page_chronicle', 'CHRONICLE', '#C23846', 'CITY TRANSIT EXPANDS');
  const matPageB = makeNewspaperDecal('mat_page_metro', 'METRO POST', '#2F6FD6', 'MARKET REACHES PEAK');
  const matPageC = makeNewspaperDecal('mat_page_gazette', 'THE GAZETTE', '#2B6E53', 'AUTUMN HARVEST FAIR');
  const pageMats = [matPageA, matPageB, matPageC];

  const matBadgeDecal = makeCanvasDecal('mat_price_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50¢', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HONOR BOX', w * 0.5, h * 0.74, w - 28);
  }, { width: 160, height: 128, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_newsstand;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.body);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
    if (matByName.mat_newsprint_cream) matByName.mat_newsprint_cream.color.set(p.paper);
    if (matByName.mat_newsprint_tint) matByName.mat_newsprint_tint.color.set(p.paperAlt);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(g);
      setDayEmissive(matByName.mat_stand_glow, g, 0.22);
      setNightEmissive(matByName.mat_stand_glow, g, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, g, 0.08);
      setNightEmissive(matByName.mat_marquee_decal, g, 0.95);
    }
  });

  // 1. Leveling feet + brass collars
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.016 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const footCollarGeo = makeLatheProfile([
    [0, 0.024 * S], [0.025 * S, 0.024 * S], [0.028 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.standW * 0.5 - 0.068 * S);
      const fz = sz * (L.standD * 0.5 - 0.068 * S);
      const pad = makeMesh(`stand_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      const col = makeMesh(`stand_foot_collar_${tag}`, footCollarGeo, matMetal);
      col.position.set(fx, 0, fz);
      animGroup.add(pad, col);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();

  // 2. Hollow lower cabinet plinth (true +Z cavity for pull-out reserve stock drawer)
  const plinthGeo = makeRecessedPanel(
    L.standW, L.plinthH, L.standD,
    0.044 * S, L.standD * 0.78, 0.014 * S,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_cabinet', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.standW + 0.024 * S, L.capH, L.standD + 0.024 * S, 0.010 * S, 2, L.smoothness)
  );
  const plinthCap = markNamedPart(makeMesh('stand_plinth_cap', plinthCapGeo, matBody));
  plinthCap.position.set(0, L.footH + L.plinthH + L.capH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // 3. Articulated pull-out reserve stock drawer (prismatic_slide)
  const drawerY = L.footH + L.plinthH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [0, drawerY, L.standD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD,
    0.020 * S, L.drawerH * 0.74, 0.006 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('stock_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smoothness)
  );
  const drawerFront = markNamedPart(makeMesh('stock_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.020 * S, 0.007 * S, 1, 2.6));
  const handleBar = makeMesh('stock_drawer_handle', handleBarGeo, matMetal);
  handleBar.position.set(0, 0.018 * S, 0.036 * S);
  handleBarGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stock_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.062 * S, 0.018 * S, 0.014 * S],
      [sx * 0.062 * S, 0.018 * S, 0.036 * S],
      0.008 * S, matMetal, { parent: drawerOff, embed: 0.004 * S }
    );
  }

  // Spare folded newspaper bundle inside the hollow drawer
  const spareBundleGeo = makeRoundedBox(L.drawerW * 0.72, L.drawerH * 0.44, L.drawerD * 0.62, 0.008 * S, 1, 2.5);
  const spareBundle = makeMesh('drawer_spare_bundle', spareBundleGeo, matPaper);
  spareBundle.position.set(0, -L.drawerH * 0.08, -L.drawerD * 0.5);
  spareBundle.rotation.y = 0.04;
  spareBundleGeo.dispose();
  const twineGeo = makeRoundedBox(0.016 * S, L.drawerH * 0.46, L.drawerD * 0.635, 0.003 * S, 1, 2.5);
  const twine = makeMesh('drawer_bundle_twine', twineGeo, matTrim);
  twine.position.set(0, -L.drawerH * 0.08, -L.drawerD * 0.5);
  twine.rotation.y = 0.04;
  twineGeo.dispose();
  drawerOff.add(drawerBox, drawerFront, handleBar, spareBundle, twine);

  // 4. Sculpted slanted side cheeks (makeBeveledExtrude along X: 2D (u->+Z, v->+Y))
  const halfD = L.standD * 0.5 - 0.014 * S;
  const cheekPts = [
    [-halfD, -0.016 * S],
    [halfD, -0.016 * S],
    [halfD * 0.94, L.rackH * 0.24],
    [halfD * 0.22, L.rackH],
    [-halfD, L.rackH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.sideThick, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.022 * S,
    bevelSegments: 2
  }));
  const sideInsetX = L.standW * 0.5 - L.sideThick * 0.5 - 0.008 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`stand_cheek_${tag}`, cheekGeo, matBody));
    cheek.position.set(sgn * sideInsetX, L.plinthTopY, 0);
    animGroup.add(cheek);

    // Decorative corner brass rivets along side cheek
    const rRivet = 0.010 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [ri, rz, ry] of [[1, halfD * 0.72, 0.08 * S], [2, -halfD * 0.76, 0.08 * S], [3, -halfD * 0.76, L.rackH - 0.08 * S]]) {
      const riv = makeMesh(`cheek_rivet_${tag}_${ri}`, rivetGeo, matMetal);
      riv.position.set(sgn * (sideInsetX + L.sideThick * 0.5 + 0.003 * S), L.plinthTopY + ry, rz);
      animGroup.add(riv);
    }
    rivetGeo.dispose();
  }
  cheekGeo.dispose();

  // 5. Backboard + Rear Service Panel & Ventilation Louvers (BACK 3/4 polish)
  const innerW = L.standW - L.sideThick * 2 - 0.012 * S;
  const backThick = 0.032 * S;
  const backZ = -halfD + backThick * 0.5 + 0.006 * S;
  const backboardGeo = makeRoundedBox(innerW + 0.014 * S, L.rackH + 0.012 * S, backThick, 0.008 * S, 1, 2.5);
  const backboard = markNamedPart(makeMesh('stand_backboard', backboardGeo, matBody));
  backboard.position.set(0, L.plinthTopY + L.rackH * 0.5, backZ);
  animGroup.add(backboard);
  backboardGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(
    innerW * 0.76, L.rackH * 0.62, 0.026 * S,
    0.026 * S, 0.014 * S, 0.006 * S,
    { upAxis: '-z' }
  );
  const rearPanel = markNamedPart(makeMesh('stand_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.plinthTopY + L.rackH * 0.48, backZ - backThick * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(innerW * 0.56, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.plinthTopY + L.rackH * 0.36 + li * 0.075 * S, backZ - backThick * 0.5 - 0.014 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear lower cabinet access trim plate
  const rearPlinthPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.72, L.plinthH * 0.58, 0.016 * S, 0.006 * S, 1, 2.5));
  const rearPlinthPlate = makeMesh('rear_plinth_plate', rearPlinthPlateGeo, matBody);
  rearPlinthPlate.position.set(0, L.footH + L.plinthH * 0.5, -L.standD * 0.5 - 0.005 * S);
  animGroup.add(rearPlinthPlate);
  rearPlinthPlateGeo.dispose();

  // 6. Tiered Angled Newspaper Shelves + Sculpted Broadsheet Stacks + Retaining Bars
  const shelfTiltX = -0.24;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.008 * S, 0.022 * S, 0.145 * S, 0.006 * S, 1, 2.5));
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.008 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const stackGap = 0.026 * S;
  const colW = (innerW - stackGap * (L.colsPerTier + 1)) / L.colsPerTier;
  const paperH = 0.215 * S;
  const paperD = 0.046 * S;

  for (let t = 0; t < L.shelfTiers; t++) {
    const u = L.shelfTiers > 1 ? t / (L.shelfTiers - 1) : 0.5;
    const tierY = L.plinthTopY + 0.065 * S + t * L.tierPitchY;
    const tierZ = halfD * (0.64 - u * 0.52);

    const shelf = markNamedPart(makeMesh(`display_shelf_tier_${t + 1}`, shelfGeo, matTrim));
    shelf.position.set(0, tierY, tierZ);
    shelf.rotation.x = shelfTiltX;
    animGroup.add(shelf);

    const lip = makeMesh(`display_lip_tier_${t + 1}`, lipGeo, matBody);
    lip.position.set(0, tierY + 0.024 * S, tierZ + 0.068 * S);
    lip.rotation.x = shelfTiltX;
    animGroup.add(lip);

    // Chrome/brass front retaining wire bar spanning between side cheeks
    const barY = tierY + 0.115 * S;
    const barZ = tierZ + 0.066 * S;
    makeStrutBetween(
      `retaining_bar_tier_${t + 1}`,
      [-sideInsetX, barY, barZ],
      [sideInsetX, barY, barZ],
      0.0075 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
    );

    // Folded newspaper stacks per tier
    for (let c = 0; c < L.colsPerTier; c++) {
      const cx = -innerW * 0.5 + stackGap + colW * 0.5 + c * (colW + stackGap);
      const jitterYaw = (rand() - 0.5) * 0.045;
      const jitterRoll = (rand() - 0.5) * 0.035;
      const stackMat = (t + c) % 2 === 0 ? matPaper : matPaperAlt;
      const stackGeo = makeRoundedBox(colW * 0.94, paperH, paperD, 0.005 * S, 1, 2.6);
      const stack = markNamedPart(makeMesh(`newspaper_stack_t${t + 1}_c${c + 1}`, stackGeo, stackMat));
      stack.position.set(cx, tierY + 0.012 * S + paperH * 0.48, tierZ + 0.008 * S);
      stack.rotation.set(shelfTiltX, jitterYaw, jitterRoll);
      animGroup.add(stack);
      stackGeo.dispose();

      const decalMat = pageMats[(t * 2 + c) % pageMats.length];
      mountSurfaceDecal(`newspaper_front_t${t + 1}_c${c + 1}`, stack, decalMat, [colW * 0.84, paperH * 0.86], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: stack
      });
    }
  }
  shelfGeo.dispose();
  lipGeo.dispose();

  // 7. Illuminated Overhead Header Marquee
  const headerCenterY = L.rackTopY + L.headerGapY + L.headerH * 0.5;
  const headerZ = -halfD * 0.36;
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `header_stanchion_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * sideInsetX, L.rackTopY - 0.012 * S, headerZ],
      [sgn * sideInsetX, headerCenterY - L.headerH * 0.36, headerZ],
      0.013 * S, matMetal, { parent: animGroup, embed: 0.016 * S }
    );
  }

  const marqueeW = L.standW * 0.96;
  const marqueeFrameGeo = makeRecessedPanel(
    marqueeW, L.headerH, L.headerD,
    0.020 * S, 0.036 * S, 0.010 * S,
    { upAxis: '+z' }
  );
  const marqueeFrame = markNamedPart(makeMesh('header_marquee_frame', marqueeFrameGeo, matBody));
  marqueeFrame.position.set(0, headerCenterY, headerZ);
  animGroup.add(marqueeFrame);
  marqueeFrameGeo.dispose();

  const marqueeBackingGeo = makeRoundedBox(marqueeW - 0.044 * S, L.headerH - 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const marqueeBacking = makeMesh('header_marquee_sign', marqueeBackingGeo, matTrim);
  marqueeBacking.position.set(0, headerCenterY, headerZ + L.headerD * 0.5 - 0.028 * S);
  animGroup.add(marqueeBacking);
  marqueeBackingGeo.dispose();

  mountSurfaceDecal('header_marquee_graphic', marqueeBacking, matMarqueeDecal, [marqueeW - 0.052 * S, L.headerH - 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const marqueeGlassGeo = makeRoundedBox(marqueeW - 0.042 * S, L.headerH - 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const marqueeGlass = makeMesh('header_marquee_glass', marqueeGlassGeo, matGlass, false);
  marqueeGlass.position.set(0, headerCenterY, headerZ + L.headerD * 0.5 - 0.008 * S);
  animGroup.add(marqueeGlass);
  marqueeGlassGeo.dispose();

  // Localized under-marquee LED accent strip (<= 10% emissive budget)
  const ledStripGeo = makeRoundedBox(marqueeW * 0.78, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('header_led_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, headerCenterY - L.headerH * 0.5 - 0.005 * S, headerZ + 0.014 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Rear marquee trim cap
  const marqueeRearPlateGeo = makeRoundedBox(marqueeW * 0.80, L.headerH * 0.62, 0.012 * S, 0.004 * S, 1, 2.5);
  const marqueeRearPlate = makeMesh('header_marquee_rear_plate', marqueeRearPlateGeo, matTrim);
  marqueeRearPlate.position.set(0, headerCenterY, headerZ - L.headerD * 0.5 - 0.004 * S);
  animGroup.add(marqueeRearPlate);
  marqueeRearPlateGeo.dispose();

  // 8. Asymmetric Hero Details: +X Side Brochure Pocket & -X Honor Coin Box
  const pocketX = sideInsetX + L.sideThick * 0.5 + 0.030 * S;
  const pocketY = L.plinthTopY + 0.24 * S;
  const pocketGeo = makeRecessedPanel(0.064 * S, 0.17 * S, 0.20 * S, 0.012 * S, 0.135 * S, 0.006 * S, { upAxis: '+y' });
  const sidePocket = markNamedPart(makeMesh('side_brochure_pocket', pocketGeo, matTrim));
  sidePocket.position.set(pocketX, pocketY, 0.02 * S);
  animGroup.add(sidePocket);
  pocketGeo.dispose();

  const pamphletGeo = makeRoundedBox(0.014 * S, 0.19 * S, 0.13 * S, 0.003 * S, 1, 2.5);
  for (const [pi, pxOff, pzOff, pTilt] of [[1, -0.008 * S, -0.012 * S, -0.06], [2, 0.010 * S, 0.014 * S, 0.08]]) {
    const pam = makeMesh(`side_brochure_${pi}`, pamphletGeo, pi === 1 ? matPaperAlt : matPaper);
    pam.position.set(pocketX + pxOff, pocketY + 0.048 * S, 0.02 * S + pzOff);
    pam.rotation.z = pTilt;
    animGroup.add(pam);
  }
  pamphletGeo.dispose();

  const coinBoxX = -(sideInsetX + L.sideThick * 0.5 + 0.028 * S);
  const coinBoxY = L.plinthTopY + 0.26 * S;
  const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.12 * S, 0.009 * S, 2, L.smoothness));
  const coinBox = markNamedPart(makeMesh('side_honor_coin_box', coinBoxGeo, matMetal));
  coinBox.position.set(coinBoxX, coinBoxY, 0.04 * S);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  mountSurfaceDecal('honor_box_price_badge', coinBox, matBadgeDecal, [0.095 * S, 0.082 * S], {
    face: '-x',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, 0.02 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, headerCenterY + L.headerH * 0.5, headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.065 * S, halfD * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_newspaper_stand_main',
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