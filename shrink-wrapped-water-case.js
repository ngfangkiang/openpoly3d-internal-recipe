// Asset: shrink_wrapped_water_case | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Features: 6/12/24-pack ribbed water bottles, recessed cardboard tray, translucent shrink-wrap film, side bullseye gathers, optional carry handle & night freshness badge

export const meta = {
  id: 'shrink_wrapped_water_case',
  name: 'Shrink-Wrapped Water Case',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_beverage', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['water', 'bottle', 'case', 'shrink_wrap', 'beverage', 'food', 'pickup', 'retail', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab/carry point for pickup or inventory handling',
    top_stack: 'Top surface center for stacking additional cases or small retail props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_spring',
      options: ['alpine_spring', 'sparkling_mint', 'electrolyte_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    packLayout: {
      type: 'select',
      group: 'structure',
      default: 'pack_12',
      options: ['pack_6', 'pack_12', 'pack_24']
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCardboardTray: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '12-Pack Alpine Spring',
      values: { colorway: 'alpine_spring', accentColor: '', packLayout: 'pack_12', hasCarryHandle: true, hasCardboardTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '6-Pack Grab & Go',
      values: { colorway: 'sparkling_mint', accentColor: '', packLayout: 'pack_6', hasCarryHandle: true, hasCardboardTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '24-Pack Bulk Case',
      values: { colorway: 'alpine_spring', accentColor: '', packLayout: 'pack_24', hasCarryHandle: false, hasCardboardTray: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Chilled Night Display',
      values: { colorway: 'electrolyte_gold', accentColor: '#00E5FF', packLayout: 'pack_12', hasCarryHandle: true, hasCardboardTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '12-Pack Bare Film',
      values: { colorway: 'sparkling_mint', accentColor: '#FF9E2C', packLayout: 'pack_12', hasCarryHandle: false, hasCardboardTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mineral_water_bottle',
    'grocery_shopping_basket',
    'insulated_cooler_box',
    'cardboard_shipping_carton'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_spring', 'sparkling_mint', 'electrolyte_gold'], 'alpine_spring');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const packLayout = pick(options.packLayout, ['pack_6', 'pack_12', 'pack_24'], 'pack_12');
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasCardboardTray = options.hasCardboardTray !== undefined ? Boolean(options.hasCardboardTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, packLayout, hasCarryHandle, hasCardboardTray, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    alpine_spring: {
      brand: 'ALPINE PURE',
      sub: 'NATURAL SPRING WATER',
      water: '#68CCF5',
      cap: '#2F6FD6',
      label: '#1F5FC2',
      labelBg: '#EAF6FF',
      tray: '#B98C5A',
      trayDark: '#8F673D',
      handle: '#DCE9F5',
      wrap: '#E6F7FF',
      glow: '#00E5FF'
    },
    sparkling_mint: {
      brand: 'VERDANT FIZZ',
      sub: 'SPARKLING MINERAL',
      water: '#72E0C8',
      cap: '#278764',
      label: '#1E6E52',
      labelBg: '#ECFFF8',
      tray: '#DCE6DF',
      trayDark: '#A8B9AE',
      handle: '#D4F0E5',
      wrap: '#E8FFF7',
      glow: '#32E6B8'
    },
    electrolyte_gold: {
      brand: 'SOLAR HYDRA+',
      sub: 'ELECTROLYTE WATER',
      water: '#F2C65C',
      cap: '#DE7724',
      label: '#2D415A',
      labelBg: '#FFF8EA',
      tray: '#AC7E4E',
      trayDark: '#825B34',
      handle: '#F5E5CC',
      wrap: '#FFF7E8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_spring;
  const accentHex = resolveHex(accentColor, pal.cap);
  const glowHex = resolveHex(accentColor, pal.glow);

  const GRID_MAP = {
    pack_6: { cols: 3, rows: 2, count: 6 },
    pack_12: { cols: 4, rows: 3, count: 12 },
    pack_24: { cols: 6, rows: 4, count: 24 }
  };
  const grid = GRID_MAP[packLayout] || GRID_MAP.pack_12;

  const rBottle = 0.036 * S;
  const bottleH = 0.205 * S;
  const rNeck = 0.0145 * S;
  const rCap = 0.0185 * S;
  const pitchX = rBottle * 2 + 0.004 * S;
  const pitchZ = rBottle * 2 + 0.004 * S;
  const clusterW = (grid.cols - 1) * pitchX + rBottle * 2;
  const clusterD = (grid.rows - 1) * pitchZ + rBottle * 2;
  const trayWall = hasCardboardTray ? 0.010 * S : 0.006 * S;
  const trayFloorH = hasCardboardTray ? 0.012 * S : 0.008 * S;
  const trayH = hasCardboardTray ? 0.068 * S : 0.008 * S;
  const trayW = clusterW + trayWall * 2 + 0.008 * S;
  const trayD = clusterD + trayWall * 2 + 0.008 * S;
  const wrapW = trayW + 0.012 * S;
  const wrapD = trayD + 0.012 * S;
  const wrapH = trayFloorH + bottleH + 0.010 * S;
  const handleRise = 0.052 * S;

  const L = strictLayout({
    S,
    cols: grid.cols,
    rows: grid.rows,
    bottleCount: grid.count,
    rBottle,
    bottleH,
    rNeck,
    rCap,
    pitchX,
    pitchZ,
    clusterW,
    clusterD,
    trayWall,
    trayFloorH,
    trayH,
    trayW,
    trayD,
    wrapW,
    wrapD,
    wrapH,
    handleRise
  });

  const matWater = makeMat('mat_water_body', 'primary_surface', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.72,
    clearcoatRoughness: 0.08,
    aoMode: 'cool'
  });
  const matCap = makeMat('mat_bottle_cap', 'secondary_trim', {
    color: accentHex,
    roughness: 0.36,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matLabel = makeMat('mat_bottle_label', 'cloth_accent', {
    color: pal.label,
    roughness: 0.48,
    metalness: 0.02
  });
  const matTray = makeMat('mat_tray_cardboard', 'wood_natural', {
    color: pal.tray,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matTrayTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trayDark,
    roughness: 0.80,
    metalness: 0.0
  });
  const matHandle = makeMat('mat_carry_handle', 'secondary_trim', {
    color: pal.handle,
    roughness: 0.54,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWrapSeam = makeMat('mat_wrap_seam', 'secondary_trim', {
    color: '#F2FAFF',
    roughness: 0.22,
    metalness: 0.06
  });
  const matBadgeGlow = makeMat('mat_fresh_badge', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matShrinkWrap = makeMat('mat_shrink_wrap', 'glass_clear', {
    color: pal.wrap,
    roughness: 0.09,
    metalness: 0.10,
    transparent: true,
    opacity: 0.26,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_spring;
    const capH = rHex(applied.accentColor, p.cap);
    const glH = rHex(applied.accentColor, p.glow);
    if (matByName.mat_water_body) matByName.mat_water_body.color.set(p.water);
    if (matByName.mat_bottle_cap) matByName.mat_bottle_cap.color.set(capH);
    if (matByName.mat_bottle_label) matByName.mat_bottle_label.color.set(p.label);
    if (matByName.mat_tray_cardboard) matByName.mat_tray_cardboard.color.set(p.tray);
    if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.trayDark);
    if (matByName.mat_carry_handle) matByName.mat_carry_handle.color.set(p.handle);
    if (matByName.mat_shrink_wrap) matByName.mat_shrink_wrap.color.set(p.wrap);
    if (matByName.mat_fresh_badge) {
      matByName.mat_fresh_badge.color.set(glH);
      setDayEmissive(matByName.mat_fresh_badge, glH, 0.14);
      setNightEmissive(matByName.mat_fresh_badge, glH, 1.25);
    }
  });

  // 1. Base Tray or Clear Film Pad
  let decalHostMesh = null;
  if (hasCardboardTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayH - L.trayFloorH, 0.004 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('water_case_tray', trayGeo, matTray));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();
    decalHostMesh = trayMesh;

    const cornerTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.trayH * 0.78, 0.022 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tab = makeMesh(`tray_corner_tab_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTabGeo, matTrayTrim);
        tab.position.set(
          sx * (L.trayW * 0.5 - 0.008 * S),
          L.trayH * 0.44,
          sz * (L.trayD * 0.5 - 0.008 * S)
        );
        animGroup.add(tab);
      }
    }
    cornerTabGeo.dispose();

    const sideSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.018 * S, L.trayD * 0.36, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const slot = makeMesh(`tray_grip_trim_${sx > 0 ? 'l' : 'r'}`, sideSlotGeo, matTrayTrim);
      slot.position.set(sx * (L.trayW * 0.5 + 0.001 * S), L.trayH * 0.60, 0);
      animGroup.add(slot);
    }
    sideSlotGeo.dispose();
  } else {
    const padGeo = makeRoundedBox(L.trayW, L.trayFloorH, L.trayD, 0.003 * S, 1, 2.4);
    const padMesh = markNamedPart(makeMesh('water_case_base_pad', padGeo, matWrapSeam));
    padMesh.position.set(0, L.trayFloorH * 0.5, 0);
    animGroup.add(padMesh);
    padGeo.dispose();
  }

  // 2. Sculpted Ribbed Water Bottles Grid (Opaque glossy liquid-filled PET to guarantee zero double-transparent Z-sort flicker)
  const bottleBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBottle * 0.86, 0],
    [L.rBottle * 0.98, 0.012 * S],
    [L.rBottle * 0.98, 0.048 * S],
    [L.rBottle * 0.92, 0.056 * S],
    [L.rBottle * 0.92, 0.118 * S],
    [L.rBottle * 1.00, 0.126 * S],
    [L.rBottle * 0.94, 0.136 * S],
    [L.rBottle * 0.99, 0.146 * S],
    [L.rBottle * 0.82, 0.164 * S],
    [L.rNeck * 1.04, 0.180 * S],
    [L.rNeck * 0.98, 0.194 * S],
    [0, 0.194 * S]
  ], 10);

  const bottleLabelGeo = makeLatheProfile([
    [L.rBottle * 0.96, 0.058 * S],
    [L.rBottle * 0.975, 0.062 * S],
    [L.rBottle * 0.975, 0.114 * S],
    [L.rBottle * 0.96, 0.118 * S]
  ], 10);

  const bottleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.184 * S],
    [L.rCap * 1.04, 0.184 * S],
    [L.rCap * 1.04, 0.189 * S],
    [L.rCap * 0.98, 0.190 * S],
    [L.rCap * 1.02, 0.192 * S],
    [L.rCap * 1.02, L.bottleH - 0.003 * S],
    [L.rCap * 0.88, L.bottleH],
    [0, L.bottleH]
  ], 10));

  const bottleBaseY = L.trayFloorH - 0.002 * S;
  let bIdx = 0;
  for (let r = 0; r < L.rows; r++) {
    const bz = ((r - (L.rows - 1) * 0.5) * L.pitchZ);
    for (let c = 0; c < L.cols; c++) {
      bIdx += 1;
      const bx = ((c - (L.cols - 1) * 0.5) * L.pitchX);
      const yawJitter = (rand() - 0.5) * 0.28;

      const body = makeMesh(`water_bottle_${bIdx}`, bottleBodyGeo, matWater);
      body.position.set(bx, bottleBaseY, bz);
      body.rotation.y = yawJitter;
      if (bIdx === 1) markNamedPart(body);
      animGroup.add(body);

      const lbl = makeMesh(`water_bottle_label_${bIdx}`, bottleLabelGeo, matLabel, false);
      lbl.position.set(bx, bottleBaseY, bz);
      lbl.rotation.y = yawJitter;
      animGroup.add(lbl);

      const cap = makeMesh(`water_bottle_cap_${bIdx}`, bottleCapGeo, matCap);
      cap.position.set(bx, bottleBaseY, bz);
      cap.rotation.y = yawJitter;
      if (bIdx === 1) markNamedPart(cap);
      animGroup.add(cap);
    }
  }
  bottleBodyGeo.dispose();
  bottleLabelGeo.dispose();
  bottleCapGeo.dispose();

  // 3. Outer Translucent Shrink-Wrap Shroud + Tension Creases & Side Bullseye Gathers
  const wrapGeo = makeRoundedBox(L.wrapW, L.wrapH, L.wrapD, 0.018 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.965,
    taperAnchor: 'bottom'
  });
  const wrapMesh = markNamedPart(makeMesh('shrink_wrap_film', wrapGeo, matShrinkWrap, false));
  wrapMesh.position.set(0, L.wrapH * 0.5 + 0.001 * S, 0);
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // Top perimeter tension film highlight seam
  const topSeamY = L.wrapH - 0.003 * S;
  const hw = L.wrapW * 0.455;
  const hd = L.wrapD * 0.445;
  const topLoopPts = [
    [-hw, topSeamY, hd],
    [hw, topSeamY, hd],
    [hw, topSeamY, -hd],
    [-hw, topSeamY, -hd]
  ];
  const topSeamGeo = makeTaperedTube(topLoopPts, 0.0032 * S, 16, 6, { closed: true, profile: 'ribbon' });
  const topSeam = markNamedPart(makeMesh('shrink_wrap_top_seam', topSeamGeo, matWrapSeam, false));
  animGroup.add(topSeam);
  topSeamGeo.dispose();

  // Center heat-seal weld line running front-to-back along top
  const centerWeldGeo = makeTaperedTube(
    [[0, topSeamY + 0.0015 * S, hd], [0, topSeamY + 0.002 * S, 0], [0, topSeamY + 0.0015 * S, -hd]],
    0.0028 * S, 8, 5, { profile: 'strap' }
  );
  animGroup.add(makeMesh('shrink_wrap_center_weld', centerWeldGeo, matWrapSeam, false));
  centerWeldGeo.dispose();

  // Classic shrink-tunnel oval bullseye gathers on left & right (-X / +X) faces
  const bullseyeOuterGeo = new THREE.TorusGeometry(0.036 * S, 0.0038 * S, 6, 16);
  const bullseyeInnerGeo = new THREE.TorusGeometry(0.022 * S, 0.0028 * S, 6, 14);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.wrapW * 0.492);
    const yPos = L.trayFloorH + L.bottleH * 0.56;

    const ringOuter = markNamedPart(makeMesh(`shrink_bullseye_outer_${sideTag}`, bullseyeOuterGeo, matWrapSeam, false));
    ringOuter.rotation.y = Math.PI * 0.5;
    ringOuter.scale.set(1.22, 0.88, 1.0);
    ringOuter.position.set(xPos, yPos, 0);
    animGroup.add(ringOuter);

    const ringInner = makeMesh(`shrink_bullseye_inner_${sideTag}`, bullseyeInnerGeo, matWrapSeam, false);
    ringInner.rotation.y = Math.PI * 0.5;
    ringInner.scale.set(1.15, 0.85, 1.0);
    ringInner.position.set(xPos + sx * 0.001 * S, yPos, 0);
    animGroup.add(ringInner);
  }
  bullseyeOuterGeo.dispose();
  bullseyeInnerGeo.dispose();

  // 4. Optional Top Reinforced Carry Handle
  if (hasCarryHandle) {
    const anchorX = L.wrapW * 0.34;
    const anchorY = L.wrapH - 0.002 * S;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.008 * S, 0.034 * S, 0.0025 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const pad = makeMesh(`handle_anchor_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matHandle);
      pad.position.set(sx * anchorX, anchorY, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();

    const strapPts = [
      [-anchorX, anchorY - 0.002 * S, 0],
      [-anchorX * 0.72, anchorY + L.handleRise * 0.78, 0],
      [0, anchorY + L.handleRise, 0],
      [anchorX * 0.72, anchorY + L.handleRise * 0.78, 0],
      [anchorX, anchorY - 0.002 * S, 0]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 14, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    const strapMesh = markNamedPart(makeMesh('carry_handle_strap', strapGeo, matHandle));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    const gripMesh = markNamedPart(makeMesh('carry_handle_grip', gripGeo, matCap));
    gripMesh.position.set(0, anchorY + L.handleRise, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();
  }

  // 5. Front Brand Banner, Back Nutrition/Barcode Decal & Localized Freshness Badge
  if (!decalHostMesh) {
    const frontBandGeo = makeRoundedBox(L.wrapW * 0.74, 0.062 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const frontBand = markNamedPart(makeMesh('wrap_front_label_band', frontBandGeo, matHandle, false));
    frontBand.position.set(0, L.trayFloorH + L.bottleH * 0.40, L.wrapD * 0.495);
    animGroup.add(frontBand);
    frontBandGeo.dispose();
    decalHostMesh = frontBand;
  }

  const matFrontDecal = makeCanvasDecal('mat_water_case_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
    ctx2d.strokeStyle = pal.cap;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    // Stylized water droplet icon
    ctx2d.fillStyle = pal.water;
    ctx2d.beginPath();
    ctx2d.moveTo(54, h * 0.30);
    ctx2d.bezierCurveTo(78, h * 0.56, 74, h * 0.74, 54, h * 0.74);
    ctx2d.bezierCurveTo(34, h * 0.74, 30, h * 0.56, 54, h * 0.30);
    ctx2d.fill();

    ctx2d.fillStyle = pal.label;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.brand, w * 0.56, h * 0.54, w * 0.68);
    ctx2d.fillStyle = '#3A4A5C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText(`${L.bottleCount} x 500mL · ${pal.sub}`, w * 0.56, h * 0.73, w * 0.72);
  }, { width: 512, height: 160, roughness: 0.42, metalness: 0.04 });

  const decalW = hasCardboardTray ? L.trayW * 0.78 : L.wrapW * 0.68;
  const decalH = hasCardboardTray ? L.trayH * 0.74 : 0.052 * S;
  mountSurfaceDecal('case_front_brand_decal', decalHostMesh, matFrontDecal, [decalW, decalH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasCardboardTray) {
    const matBackDecal = makeCanvasDecal('mat_water_case_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F3EA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);

      // Barcode stripes on left
      ctx2d.fillStyle = '#1F262E';
      for (let i = 0; i < 18; i++) {
        const bw = (i % 3 === 0) ? 7 : 3;
        ctx2d.fillRect(26 + i * 11, 24, bw, h - 54);
      }
      ctx2d.font = 'bold 16px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(`LOT 2026-${L.bottleCount}PK`, 26, h - 14, 210);

      // Nutrition / recycling block on right
      ctx2d.fillStyle = pal.label;
      ctx2d.fillRect(250, 22, w - 274, 28);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('100% RECYCLABLE PET', 260, 42, w - 294);
      ctx2d.fillStyle = '#2E3640';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(`NET VOL: ${(L.bottleCount * 0.5).toFixed(1)} L`, 260, 78, w - 294);
      ctx2d.fillText('STORE COOL & DRY', 260, 104, w - 294);
      ctx2d.fillText('PH 7.4 BALANCED', 260, 130, w - 294);
    }, { width: 512, height: 160, roughness: 0.46, metalness: 0.02 });

    mountSurfaceDecal('case_back_barcode_decal', decalHostMesh, matBackDecal, [decalW * 0.88, decalH], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Localized chilled-freshness emblem badge (front upper-right corner, <= 10% night emissive budget)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.022 * S, -0.008 * S], [0, -0.018 * S], [-0.022 * S, -0.008 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const badgePlate = markNamedPart(makeMesh('case_freshness_badge', badgePlateGeo, matBadgeGlow, false));
  badgePlate.position.set(L.wrapW * 0.36, L.trayFloorH + L.bottleH * 0.78, L.wrapD * 0.486);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.wrapH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.wrapH + (hasCarryHandle ? 0.008 * S : 0.002 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_water_case_body',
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