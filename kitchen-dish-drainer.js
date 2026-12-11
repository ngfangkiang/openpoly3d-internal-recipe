// Asset: kitchen_dish_drainer | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Countertop dish drainer with recessed drip basin, tubular steel rack, bamboo handles,
// sliding extension tray (prismatic_slide), hinged drain spout, optional cutlery caddy & ceramic dishes.

export const meta = {
  id: 'kitchen_dish_drainer',
  name: 'Kitchen Dish Drainer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['kitchen', 'dish_drainer', 'drying_rack', 'interior', 'countertop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main dish rack basin for placing plates, bowls, or kitchenware',
    slot_1: 'Side cutlery caddy compartment for utensils and kitchen tools',
    top_stack: 'Upper drying deck ledge for cups, mugs, or small kitchen items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_bamboo',
      options: ['sage_bamboo', 'nordic_chrome', 'matte_obsidian']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasDryingDishes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCutleryCaddy: {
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
      label: 'Sage Bamboo Dish Drainer',
      values: { colorway: 'sage_bamboo', rackWidth: 0.48, hasDryingDishes: true, hasCutleryCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Chrome Rack',
      values: { colorway: 'nordic_chrome', rackWidth: 0.38, hasDryingDishes: false, hasCutleryCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Extended Obsidian Family Rack',
      values: { colorway: 'matte_obsidian', rackWidth: 0.60, hasDryingDishes: true, hasCutleryCaddy: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Extended Tray',
      values: { colorway: 'matte_obsidian', rackWidth: 0.50, hasDryingDishes: true, hasCutleryCaddy: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Nordic Rack w/ Caddy',
      values: { colorway: 'nordic_chrome', rackWidth: 0.52, hasDryingDishes: false, hasCutleryCaddy: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_plate_stack',
    'kitchen_soap_dispenser',
    'wooden_cutting_board',
    'stainless_kitchen_sink'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_bamboo', 'nordic_chrome', 'matte_obsidian'], 'sage_bamboo');
  const rackWidth = clamp(options.rackWidth, 0.38, 0.60, 0.48);
  const hasDryingDishes = options.hasDryingDishes !== undefined ? Boolean(options.hasDryingDishes) : true;
  const hasCutleryCaddy = options.hasCutleryCaddy !== undefined ? Boolean(options.hasCutleryCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, hasDryingDishes, hasCutleryCaddy, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sage_bamboo:    { tray: '#8DA696', wire: '#C8D2DC', wood: '#C49A6C', rubber: '#3A4248', ceramic: '#F7F2E8', accent: '#E07A5F', glass: '#9AD8F0', led: '#00E5FF' },
    nordic_chrome:  { tray: '#E8EDF2', wire: '#B8C4D0', wood: '#D8B98E', rubber: '#525964', ceramic: '#FFFDF7', accent: '#4A8FE7', glass: '#A8DFF5', led: '#3FB950' },
    matte_obsidian: { tray: '#343A42', wire: '#4A525E', wood: '#7A4F2B', rubber: '#22262C', ceramic: '#EFECE6', accent: '#D4A24C', glass: '#8FD3F4', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_bamboo;

  const S = scaleVal;
  const trayW = rackWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.044 * S;
  const footH = 0.016 * S;
  const wallT = 0.020 * S;
  const recessD = trayH * 0.64;
  const trayBaseY = footH - 0.003 * S;
  const trayCenterY = trayBaseY + trayH * 0.5;
  const trayTopY = trayBaseY + trayH;
  const basinFloorY = trayTopY - recessD;
  const rackH = 0.145 * S;
  const rackTopY = trayTopY + rackH;
  const rWire = 0.0065 * S;
  const rPost = 0.0085 * S;
  const rFoot = 0.014 * S;
  const frameHalfW = trayW * 0.5 - wallT * 0.65;
  const frameHalfD = trayD * 0.5 - wallT * 0.65;
  const slideStroke = 0.14 * S;
  const extTrayW = 0.18 * S;
  const extTrayD = trayD - 0.045 * S;
  const extTrayH = 0.018 * S;
  const caddyW = 0.095 * S;
  const caddyD = 0.165 * S;
  const caddyH = 0.132 * S;
  const slotCount = Math.max(4, Math.min(7, Math.round(rackWidth / 0.088)));
  const smoothVal = roleProfile ? Math.min(2.6, Math.max(2.2, roleProfile.smoothness)) : 2.4;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallT, recessD,
    trayBaseY, trayCenterY, trayTopY, basinFloorY,
    rackH, rackTopY, rWire, rPost, rFoot,
    frameHalfW, frameHalfD, slideStroke, extTrayW, extTrayD, extTrayH,
    caddyW, caddyD, caddyH, slotCount, smoothVal
  });

  const matTray = makeMat('mat_drainer_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.52, metalness: 0.06
  });
  const matWire = makeMat('mat_drainer_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_drainer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRubber = makeMat('mat_drainer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_drainer_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.30, metalness: 0.04
  });
  const matCeramicAccent = makeMat('mat_drainer_ceramic_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.28, metalness: 0.04
  });
  const matGlass = makeMat('mat_drainer_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matLed = makeMat('mat_drainer_led', 'emissive_core', {
    color: pal.led, roughness: 0.12, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_bamboo;
    if (matByName.mat_drainer_tray) matByName.mat_drainer_tray.color.set(p.tray);
    if (matByName.mat_drainer_wire) matByName.mat_drainer_wire.color.set(p.wire);
    if (matByName.mat_drainer_wood) matByName.mat_drainer_wood.color.set(p.wood);
    if (matByName.mat_drainer_rubber) matByName.mat_drainer_rubber.color.set(p.rubber);
    if (matByName.mat_drainer_ceramic) matByName.mat_drainer_ceramic.color.set(p.ceramic);
    if (matByName.mat_drainer_ceramic_accent) matByName.mat_drainer_ceramic_accent.color.set(p.accent);
    if (matByName.mat_drainer_glass) matByName.mat_drainer_glass.color.set(p.glass);
    if (matByName.mat_drainer_led) {
      matByName.mat_drainer_led.color.set(p.led);
      setDayEmissive(matByName.mat_drainer_led, p.led, 0.16);
      setNightEmissive(matByName.mat_drainer_led, p.led, 1.45);
    }
  });

  // 1. Primary Massing: Molded Recessed Drip Basin + Rubber Feet + Drainage Ribs
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drainer_base_tray', trayGeo, matTray));
  trayMesh.position.set(0, L.trayCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.85, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`drainer_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), 0, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ribCount = 5;
  const ribLen = L.trayD - L.wallT * 2.6;
  const ribGeo = makeRoundedBox(0.009 * S, 0.008 * S, ribLen, 0.003 * S, 1, L.smoothVal);
  for (let i = 0; i < ribCount; i++) {
    const t = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
    const rib = makeMesh(`drainer_basin_rib_${i + 1}`, ribGeo, matTray);
    rib.position.set(t * (L.trayW - L.wallT * 3.4), L.basinFloorY + 0.003 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Primary Tubular Steel Rack Frame, Bamboo Handles & Plate Divider Arches
  const postBaseY = L.trayTopY - 0.014 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.frameHalfW;
      const pz = sz * L.frameHalfD;
      makeStrutBetween(`drainer_post_${tag}`, [px, postBaseY, pz], [px, L.rackTopY, pz], L.rPost, matWire, { parent: animGroup, embed: 0.008 * S });
    }
  }

  // Top perimeter rails & mid stabilizer rails
  makeStrutBetween('drainer_rail_front', [-L.frameHalfW, L.rackTopY, L.frameHalfD], [L.frameHalfW, L.rackTopY, L.frameHalfD], L.rWire, matWire, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('drainer_rail_back', [-L.frameHalfW, L.rackTopY, -L.frameHalfD], [L.frameHalfW, L.rackTopY, -L.frameHalfD], L.rWire, matWire, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('drainer_rail_left', [L.frameHalfW, L.rackTopY, -L.frameHalfD], [L.frameHalfW, L.rackTopY, L.frameHalfD], L.rWire, matWire, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('drainer_rail_right', [-L.frameHalfW, L.rackTopY, -L.frameHalfD], [-L.frameHalfW, L.rackTopY, L.frameHalfD], L.rWire, matWire, { parent: animGroup, embed: 0.008 * S });

  const midRailY = L.trayTopY + L.rackH * 0.48;
  makeStrutBetween('drainer_mid_back', [-L.frameHalfW, midRailY, -L.frameHalfD], [L.frameHalfW, midRailY, -L.frameHalfD], L.rWire * 0.85, matWire, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('drainer_mid_left', [L.frameHalfW, midRailY, -L.frameHalfD], [L.frameHalfW, midRailY, L.frameHalfD], L.rWire * 0.85, matWire, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('drainer_mid_right', [-L.frameHalfW, midRailY, -L.frameHalfD], [-L.frameHalfW, midRailY, L.frameHalfD], L.rWire * 0.85, matWire, { parent: animGroup, embed: 0.006 * S });

  // Bamboo side carry handles + collars
  const handleGeo = makeRoundedBox(0.022 * S, 0.024 * S, L.trayD * 0.48, 0.009 * S, 2, L.smoothVal);
  const collarGeo = makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.frameHalfW + 0.002 * S);
    const handle = markNamedPart(makeMesh(`drainer_handle_${tag}`, handleGeo, matWood));
    handle.position.set(hx, L.rackTopY, 0);
    animGroup.add(handle);
    for (const cz of [-1, 1]) {
      const col = makeMesh(`drainer_handle_collar_${tag}_${cz > 0 ? 'f' : 'b'}`, collarGeo, matWire);
      col.position.set(hx, L.rackTopY, cz * (L.trayD * 0.24 + 0.004 * S));
      animGroup.add(col);
    }
  }
  handleGeo.dispose(); collarGeo.dispose();

  // Lower wire deck rods + plate divider arches
  const deckRodY = L.basinFloorY + 0.022 * S;
  const rodZPositions = [-L.frameHalfD * 0.56, 0, L.frameHalfD * 0.56];
  for (const [ri, rz] of rodZPositions.entries()) {
    makeStrutBetween(`drainer_deck_rod_${ri + 1}`, [-L.frameHalfW, deckRodY, rz], [L.frameHalfW, deckRodY, rz], L.rWire * 0.78, matWire, { parent: animGroup, embed: 0.008 * S });
  }

  const plateZoneStartX = -L.frameHalfW + 0.048 * S;
  const plateZoneEndX = L.frameHalfW * 0.22;
  const archSpanZ = L.frameHalfD * 0.62;
  const archH = 0.095 * S;
  const archPts = [
    [0, deckRodY - 0.004 * S, -archSpanZ],
    [0, deckRodY + archH * 0.72, -archSpanZ * 0.88],
    [0, deckRodY + archH, -archSpanZ * 0.38],
    [0, deckRodY + archH, archSpanZ * 0.38],
    [0, deckRodY + archH * 0.72, archSpanZ * 0.88],
    [0, deckRodY - 0.004 * S, archSpanZ]
  ];
  const archGeo = makeTaperedTube(archPts, L.rWire * 0.68, 12, 6);
  const slotXs = [];
  for (let i = 0; i < L.slotCount; i++) {
    const t = L.slotCount > 1 ? i / (L.slotCount - 1) : 0.5;
    const ax = plateZoneStartX + t * (plateZoneEndX - plateZoneStartX);
    slotXs.push(ax);
    const arch = makeMesh(`drainer_plate_arch_${i + 1}`, archGeo, matWire);
    arch.position.set(ax, 0, 0);
    animGroup.add(arch);
  }
  archGeo.dispose();

  // Rear cup drying pegs with rubberized tip caps (details back_34 & top_down)
  const pegCapGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  const pegXs = [L.frameHalfW * 0.44, L.frameHalfW * 0.74];
  for (const [pi, px] of pegXs.entries()) {
    const pz = -L.frameHalfD * 0.44;
    const tipPos = [px, deckRodY + 0.115 * S, pz - 0.015 * S];
    makeStrutBetween(`drainer_cup_peg_${pi + 1}`, [px, deckRodY - 0.004 * S, pz], tipPos, L.rWire * 0.68, matWire, { parent: animGroup, embed: 0.006 * S });
    const cap = makeMesh(`drainer_cup_peg_cap_${pi + 1}`, pegCapGeo, matRubber);
    cap.position.set(tipPos[0], tipPos[1], tipPos[2]);
    animGroup.add(cap);
  }
  pegCapGeo.dispose();

  // Back-face structural gusset plates & rear drainage emblem (back_34 detail)
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`drainer_back_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matRubber);
    gusset.position.set(sgn * (L.frameHalfW * 0.58), L.trayCenterY + 0.004 * S, -L.trayD * 0.5 - 0.004 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 3. Articulated Mechanism A: Expandable Side Drip-Board Tray (prismatic_slide along +X)
  const traySlidePivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [L.trayW * 0.5 - 0.014 * S, L.trayBaseY + L.extTrayH * 0.5 + 0.004 * S, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const traySlideOff = makeOffsetGroup(traySlidePivot, 'tray_slide_offset', { pos: [openAmount * L.slideStroke, 0, 0] });

  const extTrayGeo = makeRecessedPanel(L.extTrayW, L.extTrayH, L.extTrayD, 0.012 * S, L.extTrayH * 0.55, 0.004 * S, { upAxis: '+y' });
  const extTrayMesh = markNamedPart(makeMesh('drainer_ext_tray', extTrayGeo, matTray));
  extTrayMesh.position.set(-L.extTrayW * 0.5 + 0.018 * S, 0, 0);
  const extPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.extTrayH * 0.72, 0.078 * S, 0.005 * S, 1, 2.5));
  const extPull = makeMesh('drainer_ext_pull', extPullGeo, matRubber);
  extPull.position.set(0.022 * S, 0, 0);
  traySlideOff.add(extTrayMesh, extPull);
  extTrayGeo.dispose(); extPullGeo.dispose();

  // 4. Articulated Mechanism B: Hinged Front Water Drain Spout (rigid_pivot along +X pitch)
  const spoutPivot = markNamedPart(mountPivotAtLocal('spout_pivot', animGroup, [0, L.trayBaseY + L.trayH * 0.36, L.trayD * 0.5 - 0.008 * S], {
    role: 'spout_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 35] },
    defaultOpenRatio: openAmount
  }));
  const spoutOff = makeOffsetGroup(spoutPivot, 'spout_tilt_offset', { rot: [openAmount * 0.45, 0, 0] });

  const spoutGeo = makeRecessedPanel(0.068 * S, 0.020 * S, 0.072 * S, 0.009 * S, 0.013 * S, 0.004 * S, { upAxis: '+y' });
  const spoutMesh = markNamedPart(makeMesh('drainer_drain_spout', spoutGeo, matRubber));
  spoutMesh.position.set(0, 0, 0.032 * S);
  spoutOff.add(spoutMesh);
  spoutGeo.dispose();

  // 5. Front Brand Badge Bezel + Canvas Decal + Localized Night Status LED
  const badgeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const badgeBezel = markNamedPart(makeMesh('drainer_brand_bezel', badgeBezelGeo, matWire));
  badgeBezel.position.set(-L.trayW * 0.28, L.trayCenterY + 0.002 * S, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(badgeBezel);
  badgeBezelGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_drainer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7F2E8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUA DRY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('drainer_brand_decal', badgeBezel, matBadgeDecal, [0.076 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const ledGeo = makeRoundedBox(0.014 * S, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ledMesh = makeMesh('drainer_status_led', ledGeo, matLed, false);
  ledMesh.position.set(-L.trayW * 0.28 + 0.056 * S, L.trayCenterY + 0.002 * S, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 6. Optional Structure: Side-Mounted Cutlery Caddy (hasCutleryCaddy)
  const caddyX = -L.trayW * 0.5 - L.caddyW * 0.5 - 0.008 * S;
  const caddyY = L.trayTopY + L.caddyH * 0.42;
  if (hasCutleryCaddy) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.80, 0.006 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('drainer_cutlery_caddy', caddyGeo, matTray));
    caddyMesh.position.set(caddyX, caddyY, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const dividerGeo = makeRoundedBox(L.caddyW - 0.022 * S, L.caddyH * 0.72, 0.010 * S, 0.003 * S, 1, 2.4);
    const divider = makeMesh('drainer_caddy_divider', dividerGeo, matWood);
    divider.position.set(caddyX, caddyY + 0.006 * S, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    // Twin wire mounting hooks bridging caddy cleanly over the -X rack rail
    for (const sz of [-1, 1]) {
      const hz = sz * (L.caddyD * 0.30);
      makeStrutBetween(`drainer_caddy_hook_${sz > 0 ? 'f' : 'b'}`,
        [caddyX + L.caddyW * 0.42, L.rackTopY - 0.010 * S, hz],
        [-L.frameHalfW + 0.008 * S, L.rackTopY + 0.004 * S, hz],
        0.0055 * S, matWire, { parent: animGroup, embed: 0.008 * S }
      );
    }

    // Bottom drip-lip tab guiding caddy water toward main tray
    const dripTabGeo = makeRoundedBox(0.024 * S, 0.008 * S, L.caddyD * 0.65, 0.003 * S, 1, 2.4);
    const dripTab = makeMesh('drainer_caddy_drip_lip', dripTabGeo, matRubber);
    dripTab.position.set(caddyX + L.caddyW * 0.52, caddyY - L.caddyH * 0.44, 0);
    dripTab.rotation.z = -0.18;
    animGroup.add(dripTab);
    dripTabGeo.dispose();
  }

  // 7. Optional Structure: Stylized Ceramic Dishes, Bowl, Mug, Glass & Utensils (hasDryingDishes)
  if (hasDryingDishes) {
    const rPlate = 0.098 * S;
    const plateGeo = makeLatheProfile([
      [0, 0], [rPlate * 0.56, 0], [rPlate * 0.62, 0.005 * S], [rPlate, 0.022 * S],
      [rPlate * 0.96, 0.026 * S], [rPlate * 0.58, 0.011 * S], [0, 0.010 * S]
    ], 16);
    const activePlateSlots = Math.min(4, Math.max(2, slotXs.length - 1));
    for (let i = 0; i < activePlateSlots; i++) {
      const midX = (slotXs[i] + slotXs[i + 1]) * 0.5;
      const pMat = i % 2 === 0 ? matCeramic : matCeramicAccent;
      const plate = markNamedPart(makeMesh(`dish_plate_${i + 1}`, plateGeo, pMat));
      plate.position.set(midX, deckRodY + rPlate * 0.94, (rand() - 0.5) * 0.010 * S);
      plate.rotation.set((rand() - 0.5) * 0.04, 0, Math.PI * 0.5 - 0.14);
      animGroup.add(plate);
    }
    plateGeo.dispose();

    // Stylized inverted stoneware bowl on right front deck
    const rBowl = 0.068 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.45, 0], [rBowl * 0.85, 0.028 * S], [rBowl, 0.068 * S],
      [rBowl * 0.90, 0.068 * S], [rBowl * 0.72, 0.024 * S], [rBowl * 0.38, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const bowl = markNamedPart(makeMesh('dish_bowl_1', bowlGeo, matCeramic));
    bowl.position.set(L.frameHalfW * 0.58, deckRodY + 0.066 * S, L.frameHalfD * 0.34);
    bowl.rotation.set(Math.PI + 0.12, 0.25, 0.08);
    animGroup.add(bowl);
    bowlGeo.dispose();

    // Ceramic mug inverted on first rear cup peg
    const rMug = 0.038 * S;
    const mugH = 0.088 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [rMug * 0.92, 0], [rMug, mugH * 0.15], [rMug, mugH],
      [rMug * 0.84, mugH], [rMug * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const mug = markNamedPart(makeMesh('dish_mug_1', mugGeo, matCeramicAccent));
    mug.position.set(pegXs[0], deckRodY + mugH + 0.032 * S, -L.frameHalfD * 0.44 - 0.008 * S);
    mug.rotation.set(Math.PI + 0.10, 0.35, -0.05);
    animGroup.add(mug);
    mugGeo.dispose();

    const mugHandlePts = [
      [rMug * 0.92, mugH * 0.24, 0],
      [rMug * 1.48, mugH * 0.30, 0],
      [rMug * 1.52, mugH * 0.52, 0],
      [rMug * 1.44, mugH * 0.72, 0],
      [rMug * 0.92, mugH * 0.76, 0]
    ];
    const mugHandleGeo = makeTaperedTube(mugHandlePts, 0.007 * S, 10, 6);
    const mugHandle = makeMesh('dish_mug_handle', mugHandleGeo, matCeramicAccent);
    mug.add(mugHandle);
    mugHandleGeo.dispose();

    // Translucent glass tumbler on second rear cup peg
    const rGlass = 0.032 * S;
    const glassH = 0.096 * S;
    const glassGeo = makeLatheProfile([
      [0, 0], [rGlass * 0.80, 0], [rGlass, glassH],
      [rGlass * 0.90, glassH], [rGlass * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const tumbler = markNamedPart(makeMesh('dish_glass_tumbler', glassGeo, matGlass, false));
    tumbler.position.set(pegXs[1], deckRodY + glassH + 0.026 * S, -L.frameHalfD * 0.44 - 0.006 * S);
    tumbler.rotation.set(Math.PI + 0.08, 0, 0.04);
    animGroup.add(tumbler);
    glassGeo.dispose();

    // Wooden spoon & steel spatula inside cutlery caddy when both active
    if (hasCutleryCaddy) {
      const spoonBaseY = caddyY - L.caddyH * 0.34;
      makeStrutBetween('utensil_wood_spoon_handle',
        [caddyX - 0.008 * S, spoonBaseY, -0.036 * S],
        [caddyX - 0.018 * S, spoonBaseY + 0.165 * S, -0.046 * S],
        [0.005 * S, 0.0065 * S], matWood, { parent: animGroup }
      );
      const spoonHeadGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.012 * S, 0.005 * S, 2, 2.2);
      const spoonHead = makeMesh('utensil_wood_spoon_head', spoonHeadGeo, matWood);
      spoonHead.position.set(caddyX - 0.020 * S, spoonBaseY + 0.182 * S, -0.048 * S);
      spoonHead.rotation.set(-0.08, 0.35, 0.06);
      animGroup.add(spoonHead);
      spoonHeadGeo.dispose();

      makeStrutBetween('utensil_steel_spatula_handle',
        [caddyX + 0.008 * S, spoonBaseY, 0.036 * S],
        [caddyX + 0.014 * S, spoonBaseY + 0.155 * S, 0.044 * S],
        0.0055 * S, matWire, { parent: animGroup }
      );
      const spatHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.006 * S, 0.003 * S, 1, 2.5));
      const spatHead = makeMesh('utensil_steel_spatula_head', spatHeadGeo, matWire);
      spatHead.position.set(caddyX + 0.016 * S, spoonBaseY + 0.175 * S, 0.046 * S);
      spatHead.rotation.set(0.06, -0.25, -0.05);
      animGroup.add(spatHead);
      spatHeadGeo.dispose();
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasCutleryCaddy ? caddyX : -L.frameHalfW * 0.75, L.trayTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.frameHalfW * 0.55, L.rackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drainer_main',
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