// Asset: mirrored_medicine_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized bathroom medicine cabinet with twin hinged mirrored doors, hollow glass-shelf cavity, curated toiletries, and optional overhead LED vanity bar.

export const meta = {
  id: 'mirrored_medicine_cabinet',
  name: 'Mirrored Medicine Cabinet',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'reflective_mirror', 'vanity_light', 'customizable_colorway'],
  sceneTags: ['bathroom', 'cabinet', 'mirror', 'medicine', 'vanity', 'interior', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center glass shelf inside cabinet cavity for medicine bottles or toiletries',
    top_stack: 'Top crown molding ledge for small plants, candles, or bathroom decor',
    slot_1: 'Lower open vanity tray ledge for soap dispensers or daily essentials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_oak',
      options: ['ceramic_oak', 'matte_slate', 'sage_enamel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.92,
      step: 0.05
    },
    hasVanityLight: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Oak Vanity',
      values: { colorway: 'ceramic_oak', accentColor: '', cabinetWidth: 0.68, hasVanityLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Cabinet',
      values: { colorway: 'sage_enamel', accentColor: '', cabinetWidth: 0.52, hasVanityLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Slate Vanity',
      values: { colorway: 'matte_slate', accentColor: '', cabinetWidth: 0.92, hasVanityLight: true, openAmount: 0.65, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Glow Vanity',
      values: { colorway: 'matte_slate', accentColor: '#FFF0C2', cabinetWidth: 0.72, hasVanityLight: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Wide Enamel',
      values: { colorway: 'sage_enamel', accentColor: '#00E5FF', cabinetWidth: 0.82, hasVanityLight: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_pedestal_sink',
    'wall_mounted_towel_warmer',
    'stylized_bathroom_stool',
    'apothecary_toiletries_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_oak', 'matte_slate', 'sage_enamel'], 'ceramic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.52, 0.92, 0.68);
  const hasVanityLight = options.hasVanityLight !== undefined ? Boolean(options.hasVanityLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasVanityLight, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ceramic_oak: { body: '#9B6F46', trim: '#D4A24C', frame: '#F3EEE4', back: '#7B5534', ceramic: '#F6F3EC', cloth: '#D8E3DC', amber: '#B85D19', pill: '#2F6FD6', glow: '#FFE7B3' },
    matte_slate: { body: '#3F4752', trim: '#C2CDD8', frame: '#2E343E', back: '#2C313A', ceramic: '#E8EDF2', cloth: '#9AB0C1', amber: '#C46822', pill: '#3B8C5A', glow: '#E6F7FF' },
    sage_enamel: { body: '#6E8B7A', trim: '#D8B268', frame: '#EFF2EC', back: '#566E60', ceramic: '#FAF7F0', cloth: '#E5D9C3', amber: '#B85D19', pill: '#C93B4B', glow: '#FFF0C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth * S;
  const cabH = 0.74 * S;
  const cabD = 0.19 * S;
  const frameBorder = 0.030 * S;
  const cavityDepth = cabD - 0.026 * S;
  const towelDropH = 0.095 * S;
  const baseLedgeH = 0.032 * S;
  const crownH = 0.032 * S;
  const cabCenterY = towelDropH + baseLedgeH + cabH * 0.5;
  const cabBottomY = towelDropH + baseLedgeH;
  const cabTopY = cabBottomY + cabH;
  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;
  const innerW = cabW - frameBorder * 2;
  const innerH = cabH - frameBorder * 2;
  const doorGap = 0.008 * S;
  const doorW = (cabW - doorGap) * 0.5;
  const doorH = cabH - 0.008 * S;
  const doorThick = 0.024 * S;
  const shelf1Y = cabBottomY + frameBorder + innerH * 0.34;
  const shelf2Y = cabBottomY + frameBorder + innerH * 0.67;
  const floorInnerY = cabBottomY + frameBorder;

  const L = strictLayout({
    S, cabW, cabH, cabD, frameBorder, cavityDepth, towelDropH, baseLedgeH, crownH,
    cabCenterY, cabBottomY, cabTopY, frontZ, backZ, innerW, innerH,
    doorGap, doorW, doorH, doorThick, shelf1Y, shelf2Y, floorInnerY
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_cab_body', colorway === 'ceramic_oak' ? 'wood_natural' : 'primary_surface', {
    color: pal.body, roughness: colorway === 'ceramic_oak' ? 0.72 : 0.48, metalness: 0.03
  });
  const matFrame = makeMat('mat_cab_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.04
  });
  const matBack = makeMat('mat_cab_back', 'secondary_trim', {
    color: pal.back, roughness: 0.78, metalness: 0.02
  });
  const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMirror = makeMat('mat_cab_mirror', 'metal_hardware', {
    color: '#D6EBF7', roughness: 0.08, metalness: 0.58, hdrMetalness: 0.94, surfaceFinish: 'glossy'
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matCeramic = makeMat('mat_prop_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.03
  });
  const matCloth = makeMat('mat_prop_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAmber = makeMat('mat_prop_amber', 'secondary_trim', {
    color: pal.amber, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matPill = makeMat('mat_prop_pill', 'secondary_trim', {
    color: pal.pill, roughness: 0.34, metalness: 0.04
  });
  const matGlow = makeMat('mat_vanity_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_oak;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) {
      matByName.mat_cab_body.color.set(p.body);
      matByName.mat_cab_body.roughness = applied.colorway === 'ceramic_oak' ? 0.72 : 0.48;
    }
    if (matByName.mat_cab_frame) matByName.mat_cab_frame.color.set(p.frame);
    if (matByName.mat_cab_back) matByName.mat_cab_back.color.set(p.back);
    if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.trim);
    if (matByName.mat_prop_ceramic) matByName.mat_prop_ceramic.color.set(p.ceramic);
    if (matByName.mat_prop_cloth) matByName.mat_prop_cloth.color.set(p.cloth);
    if (matByName.mat_prop_amber) matByName.mat_prop_amber.color.set(p.amber);
    if (matByName.mat_prop_pill) matByName.mat_prop_pill.color.set(p.pill);
    if (matByName.mat_vanity_glow) {
      matByName.mat_vanity_glow.color.set(g);
      setDayEmissive(matByName.mat_vanity_glow, g, 0.22);
      setNightEmissive(matByName.mat_vanity_glow, g, 1.55);
    }
  });

  // 1. Hollow Cabinet Carcass (+Z cavity)
  const carcassGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.cavityDepth, 0.010 * S, { upAxis: '+z' });
  const carcassMesh = markNamedPart(makeMesh('cabinet_carcass', carcassGeo, matBody));
  carcassMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(carcassMesh);
  carcassGeo.dispose();

  // Crown molding & lower vanity ledge (stepped overhang >= 0.012*S)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.crownH, L.cabD + 0.028 * S, 0.010 * S, 2, smooth));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_molding', crownGeo, matBody));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.004 * S, 0.010 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.baseLedgeH, L.cabD + 0.042 * S, 0.010 * S, 2, smooth));
  const ledgeMesh = markNamedPart(makeMesh('cabinet_bottom_ledge', ledgeGeo, matBody));
  ledgeMesh.position.set(0, L.cabBottomY - L.baseLedgeH * 0.5 + 0.004 * S, 0.018 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  // Subtle under-cabinet ambient LED strip
  const underStripGeo = makeRoundedBox(L.cabW * 0.72, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const underStrip = makeMesh('cabinet_under_led_strip', underStripGeo, matGlow, false);
  underStrip.position.set(0, L.cabBottomY - L.baseLedgeH - 0.003 * S, 0.006 * S);
  animGroup.add(underStrip);
  underStripGeo.dispose();

  // Lower towel rail beneath cabinet ledge
  const railSpanX = L.cabW * 0.38;
  const railY = 0.022 * S;
  const railZ = 0.018 * S;
  const flangeGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.012 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const flange = makeMesh(`towel_rail_flange_${tag}`, flangeGeo, matHardware);
    flange.rotation.x = Math.PI;
    flange.position.set(sgn * railSpanX, L.cabBottomY - L.baseLedgeH + 0.006 * S, railZ);
    animGroup.add(flange);
    makeStrutBetween(`towel_rail_post_${tag}`, [sgn * railSpanX, L.cabBottomY - L.baseLedgeH + 0.004 * S, railZ], [sgn * railSpanX, railY, railZ], 0.008 * S, matHardware, { parent: animGroup, embed: 0.010 * S });
  }
  flangeGeo.dispose();
  makeStrutBetween('towel_rail_bar', [-railSpanX - 0.016 * S, railY, railZ], [railSpanX + 0.016 * S, railY, railZ], 0.009 * S, matHardware, { parent: animGroup, embed: 0.004 * S });

  // 2. Back 3/4 Polish: Recessed rear service plate & twin French-cleat wall mounting rails
  const backPanelGeo = makeRoundedBox(L.cabW - 0.07 * S, L.cabH - 0.08 * S, 0.012 * S, 0.006 * S, 1, 2.5);
  const backPanel = markNamedPart(makeMesh('cabinet_rear_service_panel', backPanelGeo, matBack));
  backPanel.position.set(0, L.cabCenterY, L.backZ - 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
  screwGeo.rotateX(Math.PI * 0.5);
  for (const [ci, cy] of [[1, L.cabTopY - 0.10 * S], [2, L.cabBottomY + 0.11 * S]]) {
    const cleat = makeMesh(`cabinet_wall_cleat_${ci}`, cleatGeo, matHardware);
    cleat.position.set(0, cy, L.backZ - 0.011 * S);
    animGroup.add(cleat);
    for (const sx of [-1, 1]) {
      const screw = makeMesh(`cabinet_cleat_screw_${ci}_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBack);
      screw.position.set(sx * L.cabW * 0.30, cy, L.backZ - 0.018 * S);
      animGroup.add(screw);
    }
  }
  cleatGeo.dispose();
  screwGeo.dispose();

  // 3. Interior Glass Shelves & Pins
  const shelfW = L.innerW - 0.008 * S;
  const shelfD = L.cavityDepth - 0.026 * S;
  const shelfThick = 0.010 * S;
  const shelfZ = L.frontZ - L.cavityDepth + shelfD * 0.5 + 0.006 * S;
  const shelfGeo = makeRoundedBox(shelfW, shelfThick, shelfD, 0.003 * S, 1, 2.4);
  const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.016 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);

  for (const [si, sy] of [[1, L.shelf1Y], [2, L.shelf2Y]]) {
    const shelf = markNamedPart(makeMesh(`cabinet_glass_shelf_${si}`, shelfGeo, matGlass, false));
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pin = makeMesh(`shelf_pin_${si}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matHardware);
        pin.position.set(sx * (L.innerW * 0.5 - 0.004 * S), sy - shelfThick * 0.5 - 0.004 * S, shelfZ + sz * (shelfD * 0.32));
        animGroup.add(pin);
      }
    }
  }
  shelfGeo.dispose();
  pinGeo.dispose();

  // 4. Curated Interior Medicine & Toiletries Props (strictly inside hollow cavity)
  const propZ = shelfZ + 0.004 * S;

  // Lower cavity: First-Aid Tin Box with Canvas Decal + Ceramic Tumbler
  const aidW = Math.min(0.16 * S, L.innerW * 0.34);
  const aidH = 0.115 * S;
  const aidD = 0.085 * S;
  const aidX = -L.innerW * 0.24;
  const aidGeo = bakeConvexEdgeHighlight(makeRoundedBox(aidW, aidH, aidD, 0.012 * S, 2, 2.4));
  const aidBox = markNamedPart(makeMesh('prop_first_aid_tin', aidGeo, matCeramic));
  aidBox.position.set(aidX, L.floorInnerY + aidH * 0.5, propZ);
  aidBox.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(aidBox);
  aidGeo.dispose();

  const matAidDecal = makeCanvasDecal('mat_first_aid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F3EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
    ctx2d.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.05 });
  mountSurfaceDecal('prop_first_aid_cross', aidBox, matAidDecal, [aidW * 0.62, aidH * 0.66], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const cupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.034 * S, 0.088 * S], [0.029 * S, 0.092 * S],
    [0.024 * S, 0.086 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const cupMesh = makeMesh('prop_ceramic_tumbler', cupGeo, matCeramic);
  cupMesh.position.set(L.innerW * 0.24, L.floorInnerY, propZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // Toothbrush leaning inside tumbler
  makeStrutBetween('prop_toothbrush', [L.innerW * 0.24 - 0.008 * S, L.floorInnerY + 0.018 * S, propZ], [L.innerW * 0.24 + 0.020 * S, L.floorInnerY + 0.135 * S, propZ + 0.006 * S], [0.004 * S, 0.005 * S], matPill, { parent: animGroup, embed: 0.004 * S });

  // Middle Shelf (shelf_1): Amber Apothecary Bottle + Prescription Pill Bottle + Cream Jar
  const shelf1TopY = L.shelf1Y + shelfThick * 0.5;
  const amberGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.082 * S], [0.022 * S, 0.105 * S],
    [0.014 * S, 0.118 * S], [0.014 * S, 0.132 * S], [0, 0.132 * S]
  ], 14);
  const amberBottle = markNamedPart(makeMesh('prop_amber_apothecary_bottle', amberGeo, matAmber));
  amberBottle.position.set(-L.innerW * 0.28, shelf1TopY, propZ);
  animGroup.add(amberBottle);
  amberGeo.dispose();

  const amberCapGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.022 * S], [0, 0.022 * S]], 12);
  const amberCap = makeMesh('prop_amber_bottle_cap', amberCapGeo, matHardware);
  amberCap.position.set(-L.innerW * 0.28, shelf1TopY + 0.130 * S, propZ);
  animGroup.add(amberCap);
  amberCapGeo.dispose();

  const pillBottleGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.026 * S, 0.082 * S], [0.022 * S, 0.088 * S], [0, 0.088 * S]
  ], 14);
  const pillBottle = markNamedPart(makeMesh('prop_rx_pill_bottle', pillBottleGeo, matPill));
  pillBottle.position.set(0.0, shelf1TopY, propZ + 0.004 * S);
  animGroup.add(pillBottle);
  pillBottleGeo.dispose();

  const pillCapGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.027 * S, 0.018 * S], [0, 0.018 * S]], 14);
  const pillCap = makeMesh('prop_rx_bottle_cap', pillCapGeo, matCeramic);
  pillCap.position.set(0.0, shelf1TopY + 0.086 * S, propZ + 0.004 * S);
  animGroup.add(pillCap);
  pillCapGeo.dispose();

  const matRxDecal = makeCanvasDecal('mat_rx_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RX CARE', w * 0.5, h * 0.21, w - 16);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(16, h * 0.44, w - 32, 8);
    ctx2d.fillRect(16, h * 0.62, w * 0.65, 8);
    ctx2d.fillRect(16, h * 0.78, w * 0.48, 8);
  }, { width: 128, height: 128, roughness: 0.55, metalness: 0.0 });
  mountSurfaceDecal('prop_rx_label', pillBottle, matRxDecal, [0.036 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: animGroup
  });

  const creamJarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.042 * S], [0.030 * S, 0.046 * S], [0, 0.046 * S]], 14);
  const creamJar = makeMesh('prop_cream_jar', creamJarGeo, matCeramic);
  creamJar.position.set(L.innerW * 0.28, shelf1TopY, propZ);
  animGroup.add(creamJar);
  creamJarGeo.dispose();

  const creamLidGeo = makeLatheProfile([[0, 0], [0.033 * S, 0], [0.033 * S, 0.016 * S], [0, 0.016 * S]], 14);
  const creamLid = makeMesh('prop_cream_jar_lid', creamLidGeo, matHardware);
  creamLid.position.set(L.innerW * 0.28, shelf1TopY + 0.044 * S, propZ);
  animGroup.add(creamLid);
  creamLidGeo.dispose();

  // Upper Shelf (shelf_2): Folded Hand Towels + Skincare Pump Dispenser
  const shelf2TopY = L.shelf2Y + shelfThick * 0.5;
  const towelW = Math.min(0.18 * S, L.innerW * 0.38);
  const towelH = 0.036 * S;
  const towelD = 0.095 * S;
  const towelGeo = makeRoundedBox(towelW, towelH, towelD, 0.014 * S, 2, 2.2);
  for (let ti = 0; ti < 2; ti++) {
    const towel = makeMesh(`prop_folded_towel_${ti + 1}`, towelGeo, matCloth);
    towel.position.set(-L.innerW * 0.20, shelf2TopY + towelH * (0.5 + ti) - ti * 0.003 * S, propZ);
    towel.rotation.y = (ti === 1 ? 0.06 : -0.03);
    animGroup.add(towel);
  }
  towelGeo.dispose();

  const pumpGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.098 * S], [0.016 * S, 0.114 * S],
    [0.012 * S, 0.130 * S], [0, 0.130 * S]
  ], 14);
  const pumpBottle = makeMesh('prop_skincare_pump', pumpGeo, matCeramic);
  pumpBottle.position.set(L.innerW * 0.25, shelf2TopY, propZ);
  animGroup.add(pumpBottle);
  pumpGeo.dispose();

  makeStrutBetween('prop_pump_nozzle', [L.innerW * 0.25, shelf2TopY + 0.132 * S, propZ], [L.innerW * 0.25 - 0.026 * S, shelf2TopY + 0.136 * S, propZ + 0.010 * S], 0.005 * S, matHardware, { parent: animGroup, embed: 0.004 * S });

  // 5. Twin Articulated Mirrored Doors (door_l_pivot at +X swings +Y outward; door_r_pivot at -X swings -Y outward)
  const matMirrorSheen = makeCanvasDecal('mat_mirror_sheen_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.24, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.32, 'rgba(255,255,255,0.38)');
    grad.addColorStop(0.38, 'rgba(255,255,255,0.0)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.50, 'rgba(255,255,255,0.0)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
  }, { width: 256, height: 512, roughness: 0.08, metalness: 0.20, transparent: true });

  const openAngleRad = openAmount * 1.65;
  const doorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, smooth));
  const mirrorInset = 0.022 * S;
  const mirrorPaneW = L.doorW - mirrorInset * 2;
  const mirrorPaneH = L.doorH - mirrorInset * 2;
  const mirrorGeo = makeRoundedBox(mirrorPaneW, mirrorPaneH, 0.008 * S, 0.004 * S, 1, 2.5);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.12 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.044 * S, 10);
  const catchGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.4);

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * (L.cabW * 0.5 - 0.004 * S);
    const hingeZ = L.frontZ + 0.004 * S;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 105] : [-105, 0];

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.cabCenterY, hingeZ], {
      role: `cabinet_door_${tag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));

    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAngleRad, 0]
    });

    const leafCenterX = -sgn * (L.doorW * 0.5);
    const leafCenterZ = L.doorThick * 0.5;

    const doorFrame = markNamedPart(makeMesh(`cabinet_door_frame_${tag}`, doorFrameGeo, matFrame));
    doorFrame.position.set(leafCenterX, 0, leafCenterZ);
    doorOffset.add(doorFrame);

    const mirrorPane = markNamedPart(makeMesh(`cabinet_mirror_pane_${tag}`, mirrorGeo, matMirror));
    mirrorPane.position.set(leafCenterX, 0, L.doorThick + 0.002 * S);
    doorOffset.add(mirrorPane);

    mountSurfaceDecal(`cabinet_mirror_sheen_${tag}`, mirrorPane, matMirrorSheen, [mirrorPaneW * 0.92, mirrorPaneH * 0.92], {
      face: '+z', surfaceOffset: 0.003 * S, parent: doorOffset
    });

    // Sculpted vertical door handle on inner meeting edge
    const handleX = -sgn * (L.doorW - 0.026 * S);
    const handleY = -L.doorH * 0.14;
    const handleBar = makeMesh(`cabinet_door_handle_${tag}`, handleBarGeo, matHardware);
    handleBar.position.set(handleX, handleY, L.doorThick + 0.026 * S);
    doorOffset.add(handleBar);
    for (const sy of [-0.042 * S, 0.042 * S]) {
      makeStrutBetween(`cabinet_handle_post_${tag}_${sy > 0 ? 't' : 'b'}`, [handleX, handleY + sy, L.doorThick - 0.004 * S], [handleX, handleY + sy, L.doorThick + 0.024 * S], 0.005 * S, matHardware, { parent: doorOffset, embed: 0.004 * S });
    }

    // Inner magnetic catch plate on door back
    const catchPlate = makeMesh(`cabinet_door_catch_${tag}`, catchGeo, matHardware);
    catchPlate.position.set(handleX, -L.doorH * 0.42, -0.002 * S);
    doorOffset.add(catchPlate);

    // Twin visible barrel hinges bridging cabinet carcass to door edge
    for (const [hi, hy] of [[1, L.cabH * 0.30], [2, -L.cabH * 0.30]]) {
      const hinge = makeMesh(`cabinet_hinge_${tag}_${hi}`, hingeBarrelGeo, matHardware);
      hinge.position.set(hingeX + sgn * 0.004 * S, L.cabCenterY + hy, hingeZ + 0.002 * S);
      animGroup.add(hinge);
    }
  }
  doorFrameGeo.dispose();
  mirrorGeo.dispose();
  handleBarGeo.dispose();
  hingeBarrelGeo.dispose();
  catchGeo.dispose();

  // 6. Optional Overhead LED Vanity Light Bar (structure knob)
  if (hasVanityLight) {
    const barW = L.cabW * 0.84;
    const barY = L.cabTopY + L.crownH + 0.068 * S;
    const barZ = L.frontZ + 0.055 * S;
    const wallMountZ = L.backZ + 0.018 * S;

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.032 * S, 0.042 * S, 0.010 * S, 2, 2.5));
    const housing = markNamedPart(makeMesh('vanity_light_housing', housingGeo, matHardware));
    housing.position.set(0, barY, barZ);
    animGroup.add(housing);
    housingGeo.dispose();

    const diffuserGeo = makeRoundedBox(barW - 0.032 * S, 0.014 * S, 0.030 * S, 0.006 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('vanity_light_diffuser', diffuserGeo, matGlow, false));
    diffuser.position.set(0, barY - 0.015 * S, barZ + 0.002 * S);
    animGroup.add(diffuser);
    diffuserGeo.dispose();

    const mountPadGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * (barW * 0.36);
      const pad = makeMesh(`vanity_light_base_${tag}`, mountPadGeo, matHardware);
      pad.position.set(ax, L.cabTopY + L.crownH - 0.002 * S, wallMountZ + 0.04 * S);
      animGroup.add(pad);
      makeStrutBetween(`vanity_light_stem_${tag}`, [ax, L.cabTopY + L.crownH - 0.006 * S, wallMountZ + 0.04 * S], [ax, barY, wallMountZ + 0.04 * S], 0.009 * S, matHardware, { parent: animGroup, embed: 0.008 * S });
      makeStrutBetween(`vanity_light_arm_${tag}`, [ax, barY, wallMountZ + 0.04 * S], [ax, barY, barZ - 0.010 * S], 0.009 * S, matHardware, { parent: animGroup, embed: 0.010 * S });
    }
    mountPadGeo.dispose();

    // Rear power conduit grommet on back panel
    const grommetGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 10);
    grommetGeo.rotateX(Math.PI * 0.5);
    const grommet = makeMesh('cabinet_rear_power_grommet', grommetGeo, matHardware);
    grommet.position.set(0, L.cabTopY - 0.048 * S, L.backZ - 0.010 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, shelf1TopY, propZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabTopY + L.crownH - 0.004 * S, 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.cabBottomY + 0.004 * S, L.frontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cabinet_body',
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