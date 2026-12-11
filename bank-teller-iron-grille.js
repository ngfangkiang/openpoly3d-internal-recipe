// Asset: bank_teller_iron_grille | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m bank teller counter with wrought-iron grille, hinged wicket gate, sliding deal tray, and banker's lamp.
// Align: locked (2.0m gridSnap) | Rig: hinge_mechanism (door_l_pivot + drawer_tray_pivot)

export const meta = {
  id: 'bank_teller_iron_grille',
  name: 'Bank Teller Iron Grille',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_wicket', 'sliding_deal_tray', 'customizable_colorway'],
  sceneTags: ['bank', 'teller', 'grille', 'iron', 'brass', 'counter', 'modular', 'architecture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap edge for seamless bank teller row tiling',
    snap_right: 'Right 2.0m modular snap edge for seamless bank teller row tiling',
    tabletop_center: 'Sliding brass cash deal tray center for banknotes, coins, or ledgers',
    top_stack: 'Upper cornice crown for decorative bank plaques or urns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_walnut',
      options: ['gilded_walnut', 'marble_vault', 'obsidian_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grilleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.2,
      max: 2.8,
      step: 0.2
    },
    hasBankerLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    barDensity: {
      type: 'select',
      group: 'structure',
      default: 'ornate',
      options: ['standard', 'ornate']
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
      label: 'Gilded Walnut Teller',
      values: { colorway: 'gilded_walnut', accentColor: '', grilleHeight: 2.4, hasBankerLamp: true, barDensity: 'ornate', openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Minimal Grille',
      values: { colorway: 'obsidian_iron', accentColor: '', grilleHeight: 2.2, hasBankerLamp: false, barDensity: 'standard', openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Marble Teller',
      values: { colorway: 'marble_vault', accentColor: '', grilleHeight: 2.8, hasBankerLamp: true, barDensity: 'ornate', openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Lit Teller',
      values: { colorway: 'gilded_walnut', accentColor: '#3FB950', grilleHeight: 2.4, hasBankerLamp: true, barDensity: 'standard', openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Vault Partition',
      values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', grilleHeight: 2.6, hasBankerLamp: false, barDensity: 'ornate', openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_bank_vault_door',
    'brass_banker_desk_lamp',
    'teller_cash_register',
    'velvet_stanchion_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_walnut', 'marble_vault', 'obsidian_iron'], 'gilded_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grilleHeight = clamp(options.grilleHeight, 2.2, 2.8, 2.4);
  const hasBankerLamp = options.hasBankerLamp !== undefined ? Boolean(options.hasBankerLamp) : true;
  const barDensity = pick(options.barDensity, ['standard', 'ornate'], 'ornate');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, grilleHeight, hasBankerLamp, barDensity, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gilded_walnut: { wood: '#6E4726', woodTrim: '#4E3119', marble: '#E6DFD3', iron: '#2F353E', brass: '#D4A24C', shade: '#2A7B4F', glow: '#FFCC66', cash: '#4C8B55' },
    marble_vault:  { wood: '#C9C2B6', woodTrim: '#9E9689', marble: '#F0ECE4', iron: '#353C46', brass: '#DFB158', shade: '#2E6F40', glow: '#FFE08A', cash: '#53945C' },
    obsidian_iron: { wood: '#434954', woodTrim: '#2D323A', marble: '#6A717D', iron: '#232830', brass: '#B8C4D0', shade: '#2D6A7B', glow: '#FF9E2C', cash: '#4A8252' }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_walnut;
  const shadeHex = resolveHex(accentColor, pal.shade);
  const glowHex = resolveHex(accentColor, pal.glow);

  const counterH = 0.96;
  const topH = 0.072;
  const topY = counterH + topH;
  const corniceH = 0.11;
  const corniceBotY = grilleHeight - corniceH;
  const wicketW = 0.56;
  const wicketH = Math.min(0.74, (corniceBotY - topY) * 0.64);
  const wicketTopY = topY + wicketH;
  const L = strictLayout({
    wallW: 2.0,
    totalH: grilleHeight,
    counterH,
    counterD: 0.54,
    plinthH: 0.11,
    topH,
    topD: 0.62,
    topY,
    corniceH,
    corniceBotY,
    colX: 0.92,
    colW: 0.14,
    colD: 0.12,
    wicketW,
    wicketH,
    wicketTopY,
    jambX: wicketW * 0.5 + 0.036,
    jambW: 0.064,
    rBar: 0.013,
    isOrnate: barDensity === 'ornate',
    hasBankerLamp
  });

  const smooth = roleProfile.smoothness || 2.55;
  const matWood = makeMat('mat_teller_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matWoodTrim = makeMat('mat_teller_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.70, metalness: 0.03, aoYRange: [0, L.totalH]
  });
  const matMarble = makeMat('mat_teller_marble', 'stone_mineral', {
    color: pal.marble, roughness: 0.42, metalness: 0.04, microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
  });
  const matIron = makeMat('mat_teller_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.totalH]
  });
  const matBrass = makeMat('mat_teller_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCash = makeMat('mat_teller_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.84, metalness: 0.0
  });
  const matLampShade = makeMat('mat_lamp_shade', 'glass_clear', {
    color: shadeHex, roughness: 0.16, metalness: 0.12,
    emissive: shadeHex, emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: shadeHex, dayEmissiveIntensity: 0.06,
    nightEmissive: shadeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_walnut;
    const sHex = rHex(applied.accentColor, p.shade);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_teller_wood) matByName.mat_teller_wood.color.set(p.wood);
    if (matByName.mat_teller_wood_trim) matByName.mat_teller_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_teller_marble) matByName.mat_teller_marble.color.set(p.marble);
    if (matByName.mat_teller_iron) matByName.mat_teller_iron.color.set(p.iron);
    if (matByName.mat_teller_brass) matByName.mat_teller_brass.color.set(p.brass);
    if (matByName.mat_lamp_shade) {
      matByName.mat_lamp_shade.color.set(sHex);
      setDayEmissive(matByName.mat_lamp_shade, sHex, 0.06);
      setNightEmissive(matByName.mat_lamp_shade, sHex, 0.65);
    }
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  // --- 1. Counter Base (Exact 2.000m flush mating slabs) ---
  const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.counterD + 0.04, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const plinthMesh = markNamedPart(makeMesh('counter_plinth', plinthGeo, matWoodTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyH = L.counterH - L.plinthH;
  const bodyGeo = makeRoundedBox(L.wallW, bodyH, L.counterD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
  const bodyMesh = markNamedPart(makeMesh('counter_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.plinthH + bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topSlabGeo = makeRoundedBox(L.wallW, L.topH, L.topD, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
  const topSlabMesh = markNamedPart(makeMesh('counter_marble_top', topSlabGeo, matMarble));
  topSlabMesh.position.set(0, L.counterH + L.topH * 0.5, 0);
  animGroup.add(topSlabMesh);
  topSlabGeo.dispose();

  // Front wainscoting recessed panels (+Z) & rear teller under-counter service drawers (-Z)
  const frontPanelGeo = makeRecessedPanel(0.56, 0.62, 0.042, 0.052, 0.022, 0.008, { upAxis: '+z' });
  const frontCenterGeo = makeRecessedPanel(0.58, 0.62, 0.042, 0.052, 0.022, 0.008, { upAxis: '+z' });
  const rearDrawerGeo = makeRecessedPanel(0.52, 0.19, 0.038, 0.036, 0.018, 0.007, { upAxis: '-z' });
  const rearBayGeo = makeRecessedPanel(0.52, 0.42, 0.038, 0.036, 0.018, 0.007, { upAxis: '-z' });
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.022, 0.024, 0.006, 1, 2.8));

  for (const [idx, px] of [[-0.64, -0.64], [0.64, 0.64]].entries()) {
    const tag = idx === 0 ? 'r' : 'l';
    const fp = makeMesh(`wainscot_front_${tag}`, frontPanelGeo, matWoodTrim);
    fp.position.set(px[0], L.plinthH + bodyH * 0.5, L.counterD * 0.5 + 0.018);
    animGroup.add(fp);

    const rd = makeMesh(`teller_drawer_${tag}`, rearDrawerGeo, matWoodTrim);
    rd.position.set(px[0], L.counterH - 0.14, -L.counterD * 0.5 - 0.016);
    animGroup.add(rd);

    const pull = makeMesh(`teller_drawer_pull_${tag}`, pullGeo, matBrass);
    pull.position.set(px[0], L.counterH - 0.14, -L.counterD * 0.5 - 0.042);
    animGroup.add(pull);

    const rb = makeMesh(`teller_cabinet_${tag}`, rearBayGeo, matWoodTrim);
    rb.position.set(px[0], L.plinthH + 0.25, -L.counterD * 0.5 - 0.016);
    animGroup.add(rb);
  }
  const frontCenter = markNamedPart(makeMesh('wainscot_front_center', frontCenterGeo, matWoodTrim));
  frontCenter.position.set(0, L.plinthH + bodyH * 0.5, L.counterD * 0.5 + 0.018);
  animGroup.add(frontCenter);

  // Brass customer foot rail along +Z plinth & rear teller knee alcove trim
  const footRailGeo = new THREE.CylinderGeometry(0.016, 0.016, 1.88, 10);
  footRailGeo.rotateZ(Math.PI * 0.5);
  const footRail = markNamedPart(makeMesh('customer_foot_rail', footRailGeo, matBrass));
  footRail.position.set(0, 0.13, L.counterD * 0.5 + 0.075);
  animGroup.add(footRail);
  footRailGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.042, 0.078, 0.006, 1, 2.8));
  for (const bx of [-0.72, 0, 0.72]) {
    const brk = makeMesh(`foot_rail_bracket_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
    brk.position.set(bx, 0.13, L.counterD * 0.5 + 0.036);
    animGroup.add(brk);
  }
  frontPanelGeo.dispose(); frontCenterGeo.dispose(); rearDrawerGeo.dispose(); rearBayGeo.dispose(); pullGeo.dispose(); bracketGeo.dispose();

  // --- 2. Grille Structural Columns, Jambs, Sill & Crown Cornice ---
  const colH = L.corniceBotY - L.topY;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH + 0.02, L.colD, 0.014, 1, smooth));
  const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.024, 0.07, L.colD + 0.028, 0.010, 1, smooth));
  const colCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.026, 0.064, L.colD + 0.030, 0.010, 1, smooth));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const col = markNamedPart(makeMesh(`grille_column_${tag}`, colGeo, matIron));
    col.position.set(sgn * L.colX, L.topY + colH * 0.5, 0);
    animGroup.add(col);

    const cBase = makeMesh(`grille_col_base_${tag}`, colBaseGeo, matBrass);
    cBase.position.set(sgn * L.colX, L.topY + 0.032, 0);
    animGroup.add(cBase);

    const cCap = makeMesh(`grille_col_cap_${tag}`, colCapGeo, matBrass);
    cCap.position.set(sgn * L.colX, L.corniceBotY - 0.030, 0);
    animGroup.add(cCap);
  }
  colGeo.dispose(); colBaseGeo.dispose(); colCapGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, 0.16, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }));
  const corniceMesh = markNamedPart(makeMesh('grille_cornice', corniceGeo, matIron));
  corniceMesh.position.set(0, L.totalH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const corniceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.028, 0.178, 0.006, { segments: 1, smoothness: smooth, flatAxes: ['x'] }));
  const corniceTrim = makeMesh('grille_cornice_trim', corniceTrimGeo, matBrass);
  corniceTrim.position.set(0, L.corniceBotY + 0.012, 0);
  animGroup.add(corniceTrim);
  corniceTrimGeo.dispose();

  // Inner wicket jamb posts & side lower sills (leaving center open for deal tray)
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambW, colH + 0.02, 0.082, 0.010, 1, smooth));
  const sideBayW = (L.colX - L.colW * 0.5) - (L.jambX + L.jambW * 0.5) + 0.02;
  const sideBayCenterX = ((L.colX - L.colW * 0.5) + (L.jambX + L.jambW * 0.5)) * 0.5;
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBayW, 0.052, 0.068, 0.008, 1, smooth));
  const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBayW, 0.042, 0.046, 0.007, 1, smooth));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jamb = markNamedPart(makeMesh(`wicket_jamb_${tag}`, jambGeo, matIron));
    jamb.position.set(sgn * L.jambX, L.topY + colH * 0.5, 0);
    animGroup.add(jamb);

    const sill = makeMesh(`grille_sill_${tag}`, sillGeo, matBrass);
    sill.position.set(sgn * sideBayCenterX, L.topY + 0.024, 0);
    animGroup.add(sill);

    const midRail = makeMesh(`grille_mid_rail_${tag}`, midRailGeo, matIron);
    midRail.position.set(sgn * sideBayCenterX, L.wicketTopY, 0);
    animGroup.add(midRail);
  }
  jambGeo.dispose(); sillGeo.dispose(); midRailGeo.dispose();

  // Wicket transom header beam
  const transomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wicketW + L.jambW * 2 + 0.02, 0.058, 0.072, 0.010, 1, smooth));
  const transomMesh = markNamedPart(makeMesh('wicket_transom', transomGeo, matIron));
  transomMesh.position.set(0, L.wicketTopY, 0);
  animGroup.add(transomMesh);
  transomGeo.dispose();

  // --- 3. Wrought-Iron Vertical Bars & Ornate Frieze Scrolls ---
  const barH = colH + 0.02;
  const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barH, 8);
  const collarGeo = new THREE.CylinderGeometry(L.rBar * 1.65, L.rBar * 1.65, 0.032, 8);
  const sideBarOffsets = [-0.18, -0.06, 0.06, 0.18];

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    for (let i = 0; i < sideBarOffsets.length; i++) {
      const bx = sgn * sideBayCenterX + sideBarOffsets[i];
      const bar = makeMesh(`grille_bar_${sideTag}_${i + 1}`, barGeo, matIron);
      bar.position.set(bx, L.topY + colH * 0.5, 0);
      animGroup.add(bar);

      if (L.isOrnate) {
        const cBot = makeMesh(`bar_collar_bot_${sideTag}_${i + 1}`, collarGeo, matBrass);
        cBot.position.set(bx, L.topY + 0.18, 0);
        const cMid = makeMesh(`bar_collar_mid_${sideTag}_${i + 1}`, collarGeo, matBrass);
        cMid.position.set(bx, L.wicketTopY - 0.16, 0);
        animGroup.add(cBot, cMid);
      }
    }
  }
  barGeo.dispose(); collarGeo.dispose();

  // Upper transom bars above wicket
  const upperH = Math.max(0.16, L.corniceBotY - L.wicketTopY);
  const upperBarGeo = new THREE.CylinderGeometry(L.rBar * 0.92, L.rBar * 0.92, upperH + 0.02, 8);
  for (const [ui, ux] of [-0.20, -0.10, 0.0, 0.10, 0.20].entries()) {
    const uBar = makeMesh(`transom_bar_${ui + 1}`, upperBarGeo, matIron);
    uBar.position.set(ux, L.wicketTopY + upperH * 0.5, 0);
    animGroup.add(uBar);
  }
  upperBarGeo.dispose();

  if (L.isOrnate) {
    const rRing = Math.min(0.062, upperH * 0.28);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 6, 14);
    const friezeY = L.wicketTopY + upperH * 0.5;
    for (const [ri, rx] of [-0.69, -0.49, 0.49, 0.69, -0.15, 0.15].entries()) {
      const scroll = makeMesh(`frieze_scroll_${ri + 1}`, ringGeo, matBrass);
      scroll.position.set(rx, friezeY, 0);
      animGroup.add(scroll);
    }
    ringGeo.dispose();
  }

  // --- 4. Brass Teller Nameplate & Canvas Decal ---
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22, 0.056], [0.22, 0.056], [0.25, 0.0], [0.22, -0.056], [-0.22, -0.056], [-0.25, 0.0]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('teller_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.wicketTopY + 0.01, 0.048);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_teller_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELLER  NO. 1', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('teller_plaque_text', plaqueMesh, matPlaqueDecal, [0.40, 0.088], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- 5. Hinged Wrought-Iron Wicket Gate (door_l_pivot) ---
  const wicketLeafW = L.wicketW - 0.024;
  const wicketLeafH = L.wicketH - 0.14;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.wicketW * 0.5 + 0.012, L.topY + 0.11, 0], {
    role: 'wicket_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'wicket_open_offset', { rot: [0, -openAmount * 1.35, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, wicketLeafH, 0.032, 0.006, 1, 2.8));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(wicketLeafW, 0.028, 0.032, 0.006, 1, 2.8));
  const stileL = makeMesh('wicket_stile_hinge', stileGeo, matIron);
  stileL.position.set(0.013, wicketLeafH * 0.5, 0);
  const stileR = makeMesh('wicket_stile_latch', stileGeo, matIron);
  stileR.position.set(wicketLeafW - 0.013, wicketLeafH * 0.5, 0);
  const railBot = makeMesh('wicket_rail_bot', railGeo, matIron);
  railBot.position.set(wicketLeafW * 0.5, 0.014, 0);
  const railTop = makeMesh('wicket_rail_top', railGeo, matIron);
  railTop.position.set(wicketLeafW * 0.5, wicketLeafH - 0.014, 0);
  doorOff.add(stileL, stileR, railBot, railTop);
  stileGeo.dispose(); railGeo.dispose();

  const wBarGeo = new THREE.CylinderGeometry(0.010, 0.010, wicketLeafH - 0.02, 8);
  for (let i = 1; i <= 3; i++) {
    const wb = makeMesh(`wicket_bar_${i}`, wBarGeo, matIron);
    wb.position.set((wicketLeafW * i) / 4, wicketLeafH * 0.5, 0);
    doorOff.add(wb);
  }
  wBarGeo.dispose();

  const wicketCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(wicketLeafW - 0.04, 0.024, 0.036, 0.006, 1, 2.8));
  const wicketCrest = makeMesh('wicket_brass_bar', wicketCrestGeo, matBrass);
  wicketCrest.position.set(wicketLeafW * 0.5, wicketLeafH * 0.52, 0);
  doorOff.add(wicketCrest);
  wicketCrestGeo.dispose();

  const handleGeo = new THREE.TorusGeometry(0.024, 0.007, 6, 12);
  const wicketHandle = markNamedPart(makeMesh('wicket_latch_handle', handleGeo, matBrass));
  wicketHandle.position.set(wicketLeafW - 0.042, wicketLeafH * 0.44, 0.024);
  doorOff.add(wicketHandle);
  handleGeo.dispose();

  // --- 6. Sliding Brass Cash Deal Tray (drawer_tray_pivot) ---
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.topY, 0], {
    role: 'deal_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.08, 0.14] },
    defaultOpenRatio: openAmount
  }));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.12] });

  const trayGeo = makeRecessedPanel(0.42, 0.034, 0.24, 0.032, 0.020, 0.007, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('brass_deal_tray', trayGeo, matBrass));
  trayMesh.position.set(0, 0.015, 0);
  trayOff.add(trayMesh);
  trayGeo.dispose();

  const cashGeo = makeRoundedBox(0.13, 0.014, 0.068, 0.003, 1, 2.6);
  const cashStack = makeMesh('deal_tray_banknotes', cashGeo, matCash);
  cashStack.position.set(-0.06, 0.019, 0.01);
  cashStack.rotation.y = 0.08;
  trayOff.add(cashStack);
  cashGeo.dispose();

  const bandGeo = makeRoundedBox(0.026, 0.017, 0.072, 0.002, 1, 2.6);
  const cashBand = makeMesh('deal_tray_cash_band', bandGeo, matMarble);
  cashBand.position.set(-0.06, 0.019, 0.01);
  cashBand.rotation.y = 0.08;
  trayOff.add(cashBand);
  bandGeo.dispose();

  const coinGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.006, 10);
  for (const [ci, cx, cz] of [[1, 0.07, -0.02], [2, 0.10, 0.03]]) {
    const coin = makeMesh(`deal_tray_coin_${ci}`, coinGeo, matBrass);
    coin.position.set(cx, 0.015, cz);
    trayOff.add(coin);
  }
  coinGeo.dispose();

  // --- 7. Optional Banker's Desk Lamp (Teller Side -Z) & Service Bell (+Z) ---
  if (L.hasBankerLamp) {
    const lampX = 0.58;
    const lampZ = -0.17;
    const lampBaseGeo = makeLatheProfile([
      [0, 0], [0.068, 0], [0.064, 0.016], [0.048, 0.028], [0.024, 0.046], [0.014, 0.056], [0, 0.056]
    ], 14);
    const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.topY - 0.006, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const neckGeo = makeTaperedTube(
      [[lampX, L.topY + 0.042, lampZ], [lampX, L.topY + 0.17, lampZ - 0.018], [lampX, L.topY + 0.25, lampZ + 0.015]],
      [0.011, 0.009, 0.008], 10, 8
    );
    const lampNeck = makeMesh('banker_lamp_neck', neckGeo, matBrass);
    animGroup.add(lampNeck);
    neckGeo.dispose();

    const shadeGeo = makeRoundedBox(0.19, 0.072, 0.11, 0.022, { segments: 2, smoothness: 2.3, taper: 0.72 });
    const lampShade = markNamedPart(makeMesh('banker_lamp_shade', shadeGeo, matLampShade));
    lampShade.position.set(lampX, L.topY + 0.262, lampZ + 0.024);
    lampShade.rotation.x = 0.18;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.026, 10, 8);
    const lampBulb = makeMesh('banker_lamp_bulb', bulbGeo, matLampGlow, false);
    lampBulb.position.set(lampX, L.topY + 0.232, lampZ + 0.022);
    animGroup.add(lampBulb);
    bulbGeo.dispose();

    // Small brass teller service bell on customer side (-X asymmetric accent)
    const bellGeo = makeLatheProfile([
      [0, 0], [0.046, 0], [0.046, 0.010], [0.038, 0.016], [0.036, 0.034], [0.022, 0.048], [0.008, 0.056], [0, 0.056]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('teller_service_bell', bellGeo, matBrass));
    bellMesh.position.set(-0.56, L.topY - 0.006, 0.17);
    animGroup.add(bellMesh);
    bellGeo.dispose();
  }

  // --- 8. Modular Sockets & Analytical Colliders ---
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('tabletop_center', trayOff, [0, 0.024, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addCollider({
    name: 'col_counter_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topY * 0.5, 0],
    halfExtents: [1.0, L.topY * 0.5, L.topD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_grille_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.topY + (L.totalH - L.topY) * 0.5, 0],
    halfExtents: [1.0, (L.totalH - L.topY) * 0.5, 0.08],
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}