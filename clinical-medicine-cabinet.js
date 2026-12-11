// Asset: clinical_medicine_cabinet | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical glass-front medicine cabinet with double hinged doors, interior stocked shelves, and sliding supply drawer.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, drawer_main_pivot) | Align: bottom-only

export const meta = {
  id: 'clinical_medicine_cabinet',
  name: 'Clinical Medicine Cabinet',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'medical_supply', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medicine', 'cabinet', 'pharmacy', 'medical', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper medicine cabinet lower deck for placing extra medical kits or vials',
    slot_1: 'Inside lower pull-out supply drawer for sterile bandages or small pickups',
    top_stack: 'Top crown deck inside safety rail for stacking clipboards, trays, or monitors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'apothecary_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.08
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
      label: 'Clinical White Cabinet',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 0.88, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Unit',
      values: { colorway: 'surgical_mint', accentColor: '', widthSpan: 0.72, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Apothecary Case',
      values: { colorway: 'apothecary_navy', accentColor: '', widthSpan: 1.12, shelfTiers: 4, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Pharmacy',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 0.92, shelfTiers: 3, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Surgical Display',
      values: { colorway: 'surgical_mint', accentColor: '#3FB950', widthSpan: 1.04, shelfTiers: 2, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hospital_examination_table',
    'clinic_rolling_med_cart',
    'wall_mounted_first_aid_kit',
    'sterile_iv_drip_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'apothecary_navy'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.72, 1.12, 0.88);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S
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
    clinical_white:  { shell: '#EEF3F7', trim: '#525E6B', steel: '#C2CDD8', dark: '#363E47', kit: '#C93B4B', glow: '#00E5FF' },
    surgical_mint:   { shell: '#CDE3DC', trim: '#3B645C', steel: '#BDC9D4', dark: '#2E3B39', kit: '#D94B4B', glow: '#3FB950' },
    apothecary_navy: { shell: '#324863', trim: '#D4A24C', steel: '#B8C4D0', dark: '#242D38', kit: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan * S;
  const cabD = 0.42 * S;
  const legH = 0.14 * S;
  const pedH = 0.34 * S;
  const upperH = 1.04 * S;
  const crownH = 0.10 * S;
  const wallT = 0.036 * S;
  const backT = 0.044 * S;
  const pedW = cabW - 0.012 * S;
  const pedD = cabD - 0.012 * S;
  const upperBotY = legH + pedH;
  const upperTopY = upperBotY + upperH;
  const totalH = upperTopY + crownH;
  const doorGap = 0.008 * S;
  const doorW = (cabW - 0.024 * S - doorGap) * 0.5;
  const doorH = upperH - 0.028 * S;
  const doorT = 0.026 * S;
  const stileW = 0.042 * S;
  const drawerW = pedW - wallT * 2.1;
  const drawerH = pedH - wallT * 1.9;
  const drawerD = pedD - backT - 0.028 * S;
  const drawerStroke = Math.min(0.24 * S, drawerD * 0.68);
  const L = strictLayout({
    S, cabW, cabD, legH, pedH, upperH, crownH, wallT, backT,
    pedW, pedD, upperBotY, upperTopY, totalH,
    doorGap, doorW, doorH, doorT, stileW,
    drawerW, drawerH, drawerD, drawerStroke,
    shelfTiers
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_cab_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06, clearcoat: 0.22, clearcoatRoughness: 0.30
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cab_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#A9DFF7', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBottleAmber = makeMat('mat_bottle_amber', 'secondary_trim', {
    color: '#C86D28', roughness: 0.14, metalness: 0.08
  });
  const matBottleBlue = makeMat('mat_bottle_blue', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.16, metalness: 0.06
  });
  const matKitRed = makeMat('mat_firstaid_red', 'cloth_accent', {
    color: pal.kit, roughness: 0.46, metalness: 0.04
  });
  const matGauze = makeMat('mat_gauze_white', 'cloth_accent', {
    color: '#F5F7FA', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_shell) matByName.mat_cab_shell.color.set(p.shell);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_cab_dark) matByName.mat_cab_dark.color.set(p.dark);
    if (matByName.mat_firstaid_red) matByName.mat_firstaid_red.color.set(p.kit);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(gHex);
      setDayEmissive(matByName.mat_cab_led, gHex, 0.20);
      setNightEmissive(matByName.mat_cab_led, gHex, 1.45);
    }
  });

  // 1. Primary Upper Recessed Medicine Cavity & Lower Pedestal Housing
  const upperGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.cabD - L.backT, 0.012 * S, { upAxis: '+z' });
  const upperBody = markNamedPart(makeMesh('cabinet_upper_body', upperGeo, matShell));
  upperBody.position.set(0, L.upperBotY + L.upperH * 0.5, 0);
  animGroup.add(upperBody);
  upperGeo.dispose();

  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, L.wallT * 0.85, L.pedD - L.backT, 0.010 * S, { upAxis: '+z' });
  const pedBody = markNamedPart(makeMesh('cabinet_lower_pedestal', pedGeo, matShell));
  pedBody.position.set(0, L.legH + L.pedH * 0.5, 0);
  animGroup.add(pedBody);
  pedGeo.dispose();

  // Mid accent divider trim strip recessed cleanly between pedestal & upper body
  const midTrimGeo = makeRoundedBox(L.cabW - 0.004 * S, 0.016 * S, L.cabD - 0.004 * S, 0.004 * S, 1, smoothVal);
  const midTrim = makeMesh('cabinet_mid_divider', midTrimGeo, matTrim);
  midTrim.position.set(0, L.upperBotY, 0);
  animGroup.add(midTrim);
  midTrimGeo.dispose();

  // Crown header & top safety rail
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018 * S, L.crownH, L.cabD + 0.014 * S, 0.014 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_header', crownGeo, matShell));
  crownMesh.position.set(0, L.upperTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const railY = L.totalH + 0.045 * S;
  const railInsetX = L.cabW * 0.5 - 0.04 * S;
  const railInsetZ = L.cabD * 0.5 - 0.04 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`top_rail_post_f_${tag}`, [sx * railInsetX, L.totalH - 0.012 * S, railInsetZ], [sx * railInsetX, railY, railInsetZ], 0.008 * S, matSteel, { parent: animGroup });
    makeStrutBetween(`top_rail_post_b_${tag}`, [sx * railInsetX, L.totalH - 0.012 * S, -railInsetZ], [sx * railInsetX, railY, -railInsetZ], 0.008 * S, matSteel, { parent: animGroup });
    makeStrutBetween(`top_rail_side_${tag}`, [sx * railInsetX, railY, -railInsetZ], [sx * railInsetX, railY, railInsetZ], 0.007 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  }
  makeStrutBetween('top_rail_back', [-railInsetX, railY, -railInsetZ], [railInsetX, railY, -railInsetZ], 0.007 * S, matSteel, { parent: animGroup, embed: 0.008 * S });

  // Asymmetric top-right status beacon housing
  const beaconBase = makeMesh('top_status_beacon_base', makeRoundedBox(0.088 * S, 0.026 * S, 0.068 * S, 0.008 * S, 2, smoothVal), matDark);
  beaconBase.position.set(L.cabW * 0.34, L.totalH + 0.011 * S, 0.04 * S);
  const beaconLens = makeMesh('top_status_beacon_lens', makeRoundedBox(0.056 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.2), matLed, false);
  beaconLens.position.set(L.cabW * 0.34, L.totalH + 0.028 * S, 0.04 * S);
  animGroup.add(beaconBase, beaconLens);

  // Front Crown Clinical Plaque & 256px Header Decal
  const plaqueW = Math.min(0.42 * S, L.cabW * 0.54);
  const plaqueH = L.crownH * 0.68;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('cabinet_header_plaque', plaqueGeo, matDark));
  mountOnBounds(plaqueMesh, crownMesh, '+z', 0.003 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_cab_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6CE5F5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    // Medical cross badge on left
    ctx2d.fillStyle = '#E03E4F';
    ctx2d.fillRect(26, 12, 14, 40);
    ctx2d.fillRect(13, 25, 40, 14);
    // Label text with explicit maxWidth
    ctx2d.fillStyle = '#F2F7FA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEDICINE', 66, 26, 118);
    ctx2d.fillStyle = '#6CE5F5';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('RX  4.0C', 66, 46, 118);
  }, {
    width: 256, height: 64, roughness: 0.24, metalness: 0.12, transparent: false,
    dayEmissive: '#35A8C4', dayEmissiveIntensity: 0.12,
    nightEmissive: '#6CE5F5', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('cabinet_header_decal', plaqueMesh, matHeaderDecal, [plaqueW * 0.92, plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Turned Clinical Steel Feet, Rubber Pads & Side Stretchers
  const rFootTop = 0.026 * S;
  const rFootBot = 0.018 * S;
  const footGeo = makeLatheProfile([
    [0, 0.014 * S], [rFootBot, 0.014 * S], [rFootBot * 1.15, 0.036 * S],
    [rFootTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
  ], 10);
  const padGeo = makeLatheProfile([
    [0, 0], [rFootBot * 1.25, 0], [rFootBot * 1.20, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const footX = L.pedW * 0.5 - 0.075 * S;
  const footZ = L.pedD * 0.5 - 0.075 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const tag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
      const foot = markNamedPart(makeMesh(`cabinet_leg_${tag}`, footGeo, matSteel));
      foot.position.set(sx * footX, 0, sz * footZ);
      const pad = makeMesh(`cabinet_foot_pad_${tag}`, padGeo, matTrim);
      pad.position.set(sx * footX, 0, sz * footZ);
      animGroup.add(foot, pad);
    }
    makeStrutBetween(`cabinet_leg_stretcher_${sideTag}`, [sx * footX, L.legH * 0.48, -footZ], [sx * footX, L.legH * 0.48, footZ], 0.011 * S, matDark, { parent: animGroup, embed: 0.014 * S });
  }
  footGeo.dispose();
  padGeo.dispose();

  // 3. Rear Service Panel, Louvers, Wall Brackets & Conduit Box (BACK 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.76, 0.022 * S, 0.028 * S, 0.012 * S, 0.005 * S);
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.upperBotY + L.upperH * 0.50, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.48, 0.016 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const lv = makeMesh(`cabinet_rear_louver_${i + 1}`, louverGeo, matSteel);
    lv.position.set(0, L.upperBotY + L.upperH * 0.78 - i * 0.036 * S, -L.cabD * 0.5 - 0.014 * S);
    lv.rotation.x = 0.28;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`cabinet_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
    br.position.set(sx * (L.cabW * 0.5 - 0.08 * S), L.upperTopY - 0.09 * S, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const conduitBox = makeMesh('cabinet_rear_conduit_box', makeRoundedBox(0.11 * S, 0.09 * S, 0.036 * S, 0.006 * S, 1, 2.5), matTrim);
  conduitBox.position.set(-L.cabW * 0.24, L.legH + L.pedH * 0.52, -L.pedD * 0.5 - 0.014 * S);
  animGroup.add(conduitBox);

  // 4. Interior LED Strip, Glass Shelves & Stocked Medicine Bottles / First-Aid Kit
  const innerW = L.cabW - L.wallT * 2.0 - 0.014 * S;
  const innerD = L.cabD - L.backT - 0.036 * S;
  const innerZ = (L.backT - 0.012 * S) * 0.5;
  const ledStrip = makeMesh('cabinet_interior_led', makeRoundedBox(innerW * 0.84, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.2), matLed, false);
  ledStrip.position.set(0, L.upperTopY - L.wallT - 0.009 * S, innerZ + innerD * 0.22);
  animGroup.add(ledStrip);

  const cavityBotY = L.upperBotY + L.wallT;
  const cavityH = L.upperH - L.wallT * 2.0;
  const shelfThick = 0.012 * S;
  const shelfGeo = makeRoundedBox(innerW, shelfThick, innerD, 0.003 * S, 1, 2.4);
  const clipGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.4);

  const rAmber = 0.028 * S;
  const amberBottleGeo = makeLatheProfile([
    [0, 0], [rAmber, 0], [rAmber, 0.072 * S], [rAmber * 0.55, 0.092 * S],
    [rAmber * 0.52, 0.112 * S], [0, 0.112 * S]
  ], 10);
  const amberCapGeo = makeLatheProfile([
    [0, 0.106 * S], [rAmber * 0.62, 0.106 * S], [rAmber * 0.62, 0.128 * S], [0, 0.128 * S]
  ], 10);

  const rVial = 0.020 * S;
  const vialGeo = makeLatheProfile([
    [0, 0], [rVial, 0], [rVial, 0.068 * S], [rVial * 0.72, 0.082 * S], [0, 0.082 * S]
  ], 8);
  const vialCapGeo = makeLatheProfile([
    [0, 0.078 * S], [rVial * 0.82, 0.078 * S], [rVial * 0.82, 0.096 * S], [0, 0.096 * S]
  ], 8);

  // Lower deck first-aid kit box + cross badge
  const kitW = Math.min(0.24 * S, innerW * 0.34);
  const kitH = 0.14 * S;
  const kitD = Math.min(0.14 * S, innerD * 0.52);
  const firstAidKit = markNamedPart(makeMesh('cabinet_first_aid_kit', bakeConvexEdgeHighlight(makeRoundedBox(kitW, kitH, kitD, 0.010 * S, 2, smoothVal)), matKitRed));
  firstAidKit.position.set(-innerW * 0.26, cavityBotY + kitH * 0.5, innerZ + 0.01 * S);
  firstAidKit.rotation.y = 0.08;
  const kitHandle = makeMesh('cabinet_first_aid_handle', makeRoundedBox(kitW * 0.38, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matGauze);
  kitHandle.position.set(-innerW * 0.26, cavityBotY + kitH + 0.006 * S, innerZ + 0.01 * S);
  kitHandle.rotation.y = 0.08;
  const kitCrossV = makeMesh('cabinet_first_aid_cross_v', makeRoundedBox(0.016 * S, 0.056 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGauze);
  const kitCrossH = makeMesh('cabinet_first_aid_cross_h', makeRoundedBox(0.056 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGauze);
  kitCrossV.position.set(0, 0, kitD * 0.5 + 0.003 * S);
  kitCrossH.position.set(0, 0, kitD * 0.5 + 0.004 * S);
  firstAidKit.add(kitCrossV, kitCrossH);
  animGroup.add(firstAidKit, kitHandle);

  // Populate dynamic shelves & rows of medicine bottles based on shelfTiers (2..4)
  for (let t = 0; t < L.shelfTiers; t++) {
    const frac = (t + 1) / (L.shelfTiers + 1);
    const shelfY = cavityBotY + cavityH * frac;
    const shelf = markNamedPart(makeMesh(`cabinet_shelf_${t + 1}`, shelfGeo, matGlass, false));
    shelf.position.set(0, shelfY, innerZ);
    animGroup.add(shelf);

    for (const sx of [-1, 1]) {
      const clip = makeMesh(`cabinet_shelf_clip_${t + 1}_${sx > 0 ? 'l' : 'r'}`, clipGeo, matSteel);
      clip.position.set(sx * (innerW * 0.5 - 0.004 * S), shelfY - shelfThick * 0.85, innerZ);
      animGroup.add(clip);
    }

    const rowY = shelfY + shelfThick * 0.5;
    const bottleCount = widthSpan >= 1.0 ? 4 : 3;
    const spanX = innerW * 0.72;
    for (let b = 0; b < bottleCount; b++) {
      const u = bottleCount > 1 ? b / (bottleCount - 1) - 0.5 : 0;
      const bx = u * spanX + (rand() - 0.5) * 0.016 * S;
      const bz = innerZ + ((b + t) % 2 === 0 ? 0.025 * S : -0.028 * S);
      const isAmber = (b + t) % 2 === 0;
      const bMesh = makeMesh(`med_bottle_${t + 1}_${b + 1}`, isAmber ? amberBottleGeo : vialGeo, isAmber ? matBottleAmber : matBottleBlue);
      bMesh.position.set(bx, rowY, bz);
      const cMesh = makeMesh(`med_cap_${t + 1}_${b + 1}`, isAmber ? amberCapGeo : vialCapGeo, isAmber ? matGauze : matKitRed);
      cMesh.position.set(bx, rowY, bz);
      animGroup.add(bMesh, cMesh);
    }
  }
  shelfGeo.dispose();
  clipGeo.dispose();
  amberBottleGeo.dispose();
  amberCapGeo.dispose();
  vialGeo.dispose();
  vialCapGeo.dispose();

  // 5. Double Hinged Glass Doors (door_l_pivot at +X swings +Y outward; door_r_pivot at -X swings -Y outward)
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.doorH, L.doorT, 0.006 * S, 1, smoothVal));
  const railW = L.doorW - L.stileW * 2.0;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.stileW, L.doorT - 0.004 * S, 0.005 * S, 1, smoothVal));
  const paneGeo = makeRoundedBox(railW + 0.010 * S, L.doorH - L.stileW * 2.0 + 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.18 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const standoffGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.028 * S, 0.003 * S, 1, 2.5);
  const rHinge = 0.009 * S;
  const hingeGeo = makeLatheProfile([[0, -0.026 * S], [rHinge, -0.026 * S], [rHinge, 0.026 * S], [0, 0.026 * S]], 8);

  const doorCenterY = L.upperBotY + L.upperH * 0.5;
  const doorHingeZ = L.cabD * 0.5 + L.doorT * 0.5 - 0.002 * S;
  const doorHingeX = L.cabW * 0.5 - 0.012 * S;
  const openRad = openAmount * 1.65;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 115] : [-115, 0];
    const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * doorHingeX, doorCenterY, doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });

    // Door leaf extends inward toward center (-sgn * doorW)
    const leafMidX = -sgn * (L.doorW * 0.5);
    const outerStile = markNamedPart(makeMesh(`door_${tag}_stile_outer`, stileGeo, matShell));
    outerStile.position.set(-sgn * (L.stileW * 0.5), 0, 0);
    const innerStile = makeMesh(`door_${tag}_stile_inner`, stileGeo, matShell);
    innerStile.position.set(-sgn * (L.doorW - L.stileW * 0.5), 0, 0);
    const topRail = makeMesh(`door_${tag}_rail_top`, railGeo, matShell);
    topRail.position.set(leafMidX, L.doorH * 0.5 - L.stileW * 0.5, 0);
    const botRail = makeMesh(`door_${tag}_rail_bot`, railGeo, matShell);
    botRail.position.set(leafMidX, -L.doorH * 0.5 + L.stileW * 0.5, 0);
    const glassPane = makeMesh(`door_${tag}_glass_pane`, paneGeo, matGlass, false);
    glassPane.position.set(leafMidX, 0, 0);
    dOff.add(outerStile, innerStile, topRail, botRail, glassPane);

    // Stainless vertical bar handle on inner stile
    const hx = -sgn * (L.doorW - L.stileW * 0.55);
    const hy = -0.06 * S;
    const hBar = makeMesh(`door_${tag}_handle_bar`, handleBarGeo, matSteel);
    hBar.position.set(hx, hy, L.doorT * 0.5 + 0.026 * S);
    const hTop = makeMesh(`door_${tag}_handle_top`, standoffGeo, matSteel);
    hTop.position.set(hx, hy + 0.072 * S, L.doorT * 0.5 + 0.012 * S);
    const hBot = makeMesh(`door_${tag}_handle_bot`, standoffGeo, matSteel);
    hBot.position.set(hx, hy - 0.072 * S, L.doorT * 0.5 + 0.012 * S);
    dOff.add(hBar, hTop, hBot);

    // Pair of brass/steel hinge knuckles right on pivot axis
    for (const [hi, ky] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
      const kn = makeMesh(`door_${tag}_hinge_${hi}`, hingeGeo, matSteel);
      kn.position.set(0, ky, -0.004 * S);
      dOff.add(kn);
    }

    // Cam lock on left door inner stile
    if (sgn > 0) {
      const rLock = 0.013 * S;
      const lockCyl = makeMesh('door_cam_lock', makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.012 * S], [0, 0.012 * S]], 10), matSteel);
      lockCyl.rotation.x = Math.PI * 0.5;
      lockCyl.position.set(hx, hy + 0.16 * S, L.doorT * 0.5);
      dOff.add(lockCyl);
    }
  }
  stileGeo.dispose();
  railGeo.dispose();
  paneGeo.dispose();
  handleBarGeo.dispose();
  standoffGeo.dispose();
  hingeGeo.dispose();

  // 6. Lower Prismatic-Slide Supply Drawer (drawer_main_pivot)
  const drawerY = L.legH + L.pedH * 0.5;
  const drawerZ = L.pedD * 0.5 + 0.008 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerY, drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const dBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const dBox = markNamedPart(makeMesh('cabinet_drawer_box', dBoxGeo, matDark));
  dBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
  const dFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.026 * S, L.pedH - 0.032 * S, 0.024 * S, 0.007 * S, 2, smoothVal));
  const dFront = makeMesh('cabinet_drawer_front', dFrontGeo, matShell);
  dFront.position.set(0, 0, 0);
  const dPull = makeMesh('cabinet_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matSteel);
  dPull.position.set(0, 0.024 * S, 0.034 * S);
  const dStandoffGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const ds = makeMesh(`cabinet_drawer_standoff_${sx > 0 ? 'l' : 'r'}`, dStandoffGeo, matSteel);
    ds.position.set(sx * 0.09 * S, 0.024 * S, 0.020 * S);
    drawerOff.add(ds);
  }
  const dLabelSlot = makeMesh('cabinet_drawer_label_slot', makeRoundedBox(0.11 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.4), matTrim);
  dLabelSlot.position.set(0, -0.042 * S, 0.013 * S);
  drawerOff.add(dBox, dFront, dPull, dLabelSlot);
  dBoxGeo.dispose();
  dFrontGeo.dispose();
  dStandoffGeo.dispose();

  // Sterile gauze packs neatly tucked inside the openable drawer cavity
  const packGeo = makeRoundedBox(0.14 * S, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.3);
  for (const [pi, px] of [[1, -0.10 * S], [2, 0.09 * S]]) {
    const pk = makeMesh(`drawer_gauze_pack_${pi}`, packGeo, matGauze);
    pk.position.set(px, -L.drawerH * 0.12, -L.drawerD * 0.5);
    pk.rotation.y = pi === 1 ? 0.06 : -0.05;
    drawerOff.add(pk);
  }
  packGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityBotY + 0.01 * S, innerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_medicine_cabinet',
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