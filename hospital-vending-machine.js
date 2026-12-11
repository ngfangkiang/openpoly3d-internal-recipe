// Asset: hospital_vending_machine | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hospital_vending_machine',
  name: 'Hospital Vending Machine',
  pack: 'hospital_clinic',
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
  affordances: ['placeable_floor', 'openable_dispenser', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'vending_machine', 'medical', 'pharmacy', 'kiosk', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup bin cavity for dispensed medical kits or drinks',
    top_stack: 'Top center of cabinet roof for small signage or clinic decor',
    slot_1: 'Inside lower-right pull-out restock and maintenance drawer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'mint_pharmacy', 'emergency_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.90,
      max: 1.26,
      step: 0.06
    },
    shelfTiers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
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
      label: 'Clinical White Medi-Vend',
      values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.08, shelfTiers: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Dispenser',
      values: { colorway: 'mint_pharmacy', accentColor: '', widthSpan: 0.90, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Wide ER Supply Kiosk',
      values: { colorway: 'emergency_slate', accentColor: '', widthSpan: 1.26, shelfTiers: 5, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Shift Illuminated Kiosk',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 1.14, shelfTiers: 5, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mint Pharmacy Wide Unit',
      values: { colorway: 'mint_pharmacy', accentColor: '#2EC4B6', widthSpan: 1.20, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hospital_waiting_chair',
    'clinic_hand_sanitizer_stand',
    'hospital_reception_desk',
    'medical_supply_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'mint_pharmacy', 'emergency_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.90, 1.26, 1.08);
  const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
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
    clinical_white:  { body: '#EFF4F8', trim: '#2B9EB3', steel: '#B8C4D0', cavity: '#2A333E', rubber: '#252A32', cross: '#D93848', glow: '#00E5FF', itemA: '#3A9BDC', itemB: '#48B884', itemC: '#F29F3D' },
    mint_pharmacy:   { body: '#DCEFE8', trim: '#2D7D63', steel: '#BCC8D4', cavity: '#263336', rubber: '#222A2C', cross: '#E04556', glow: '#3BF0C5', itemA: '#2F6FD6', itemB: '#E86A78', itemC: '#F2B83B' },
    emergency_slate: { body: '#404A56', trim: '#2F6FD6', steel: '#B4C0CC', cavity: '#20262E', rubber: '#1C2028', cross: '#E63946', glow: '#FF9E2C', itemA: '#38B6FF', itemB: '#56A846', itemC: '#FF7B54' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan * S;
  const cabH = 1.88 * S;
  const cabD = 0.76 * S;
  const footH = 0.045 * S;
  const plinthH = 0.075 * S;
  const bodyBotY = footH + plinthH;
  const headerH = 0.18 * S;
  const mainBodyH = cabH - bodyBotY - headerH;
  const ctrlW = Math.max(0.28 * S, cabW * 0.27);
  const bayW = cabW - ctrlW;
  const bayX = -ctrlW * 0.5;
  const ctrlX = bayW * 0.5;
  const binH = 0.34 * S;
  const showH = mainBodyH - binH;
  const binCenterY = bodyBotY + binH * 0.5;
  const showCenterY = bodyBotY + binH + showH * 0.5;
  const showRecessD = 0.42 * S;
  const binRecessD = 0.26 * S;
  const drawerW = ctrlW - 0.06 * S;
  const drawerH = 0.16 * S;
  const drawerD = 0.44 * S;
  const drawerStroke = 0.24 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, plinthH, bodyBotY, headerH, mainBodyH,
    ctrlW, bayW, bayX, ctrlX, binH, showH, binCenterY, showCenterY,
    showRecessD, binRecessD, drawerW, drawerH, drawerD, drawerStroke,
    shelfTiers, smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_vend_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_vend_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.12
  });
  const matSteel = makeMat('mat_vend_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCavity = makeMat('mat_vend_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_vend_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCross = makeMat('mat_vend_cross', 'cloth_accent', {
    color: pal.cross, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_vend_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_vend_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matItemA = makeMat('mat_vend_item_a', 'cloth_accent', { color: pal.itemA, roughness: 0.34, metalness: 0.04 });
  const matItemB = makeMat('mat_vend_item_b', 'cloth_accent', { color: pal.itemB, roughness: 0.44, metalness: 0.04 });
  const matItemC = makeMat('mat_vend_item_c', 'cloth_accent', { color: pal.itemC, roughness: 0.38, metalness: 0.04 });
  const matItemWhite = makeMat('mat_vend_item_white', 'primary_surface', { color: '#F7FAFC', roughness: 0.48, metalness: 0.02 });

  const matHeaderDecal = makeCanvasDecal('mat_vend_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B9EB3';
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.roundRect(22, 18, 88, 88, 16);
    ctx2d.fill();
    ctx2d.fillStyle = '#D93848';
    ctx2d.fillRect(54, 30, 24, 64);
    ctx2d.fillRect(34, 50, 64, 24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEDI-VEND 24/7', 132, 50, w - 156);
    ctx2d.fillStyle = '#9FE4F5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CLINIC CARE & REFRESHMENTS', 132, 92, w - 156);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#DDF7FF', nightEmissiveIntensity: 0.65
  });

  const matScreenDecal = makeCanvasDecal('mat_vend_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F7A8C';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOUCH TO SELECT', w * 0.5, 32, w - 32);
    const cols = ['#3A9BDC', '#48B884', '#F29F3D', '#E04556'];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const bx = 18 + c * 114;
        const by = 68 + r * 92;
        ctx2d.fillStyle = '#1B2D3D';
        ctx2d.fillRect(bx, by, 104, 80);
        ctx2d.fillStyle = cols[r * 2 + c];
        ctx2d.fillRect(bx + 8, by + 8, 88, 36);
        ctx2d.fillStyle = '#D6EEF8';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText(`A${r * 2 + c + 1}`, bx + 52, by + 62, 88);
      }
    }
    ctx2d.fillStyle = '#143140';
    ctx2d.fillRect(18, 260, w - 36, 44);
    ctx2d.fillStyle = '#3BF0C5';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TAP CARD / PAY', w * 0.5, 282, w - 48);
  }, {
    width: 256, height: 320, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#B8F0FF', emissiveIntensity: nightMode ? 0.72 : 0.18,
    dayEmissive: '#B8F0FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#B8F0FF', nightEmissiveIntensity: 0.72
  });

  const matFlapDecal = makeCanvasDecal('mat_vend_flap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#25323E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FE4F5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH TO COLLECT', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vend_body) matByName.mat_vend_body.color.set(p.body);
    if (matByName.mat_vend_trim) matByName.mat_vend_trim.color.set(p.trim);
    if (matByName.mat_vend_steel) matByName.mat_vend_steel.color.set(p.steel);
    if (matByName.mat_vend_cavity) matByName.mat_vend_cavity.color.set(p.cavity);
    if (matByName.mat_vend_rubber) matByName.mat_vend_rubber.color.set(p.rubber);
    if (matByName.mat_vend_cross) matByName.mat_vend_cross.color.set(p.cross);
    if (matByName.mat_vend_item_a) matByName.mat_vend_item_a.color.set(p.itemA);
    if (matByName.mat_vend_item_b) matByName.mat_vend_item_b.color.set(p.itemB);
    if (matByName.mat_vend_item_c) matByName.mat_vend_item_c.color.set(p.itemC);
    if (matByName.mat_vend_glow) {
      matByName.mat_vend_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vend_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vend_glow, gHex, 1.45);
    }
    if (matByName.mat_vend_header_decal) {
      setDayEmissive(matByName.mat_vend_header_decal, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_vend_header_decal, '#DDF7FF', 0.65);
    }
    if (matByName.mat_vend_screen_decal) {
      setDayEmissive(matByName.mat_vend_screen_decal, '#B8F0FF', 0.18);
      setNightEmissive(matByName.mat_vend_screen_decal, '#B8F0FF', 0.72);
    }
  });

  // 1. Leveling feet & rubber plinth base
  const footGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.040 * S, 0.018 * S], [0.024 * S, 0.028 * S], [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vend_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), 0, sz * (L.cabD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh('vend_plinth_base', makeRoundedBox(L.cabW - 0.024 * S, L.plinthH + 0.012 * S, L.cabD - 0.024 * S, 0.014 * S, 2, L.smoothness), matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  // 2. Left showcase recessed bay & lower recessed pickup bin
  const showcaseGeo = makeRecessedPanel(L.bayW, L.showH, L.cabD, 0.058 * S, L.showRecessD, 0.018 * S, { upAxis: '+z' });
  const showcaseMesh = markNamedPart(makeMesh('vend_showcase_shell', showcaseGeo, matBody));
  showcaseMesh.position.set(L.bayX, L.showCenterY, 0);
  animGroup.add(showcaseMesh);
  showcaseGeo.dispose();

  const binGeo = makeRecessedPanel(L.bayW, L.binH, L.cabD, 0.056 * S, L.binRecessD, 0.016 * S, { upAxis: '+z' });
  const binMesh = markNamedPart(makeMesh('vend_pickup_bin', binGeo, matCavity));
  binMesh.position.set(L.bayX, L.binCenterY, 0);
  animGroup.add(binMesh);
  binGeo.dispose();

  const binTrimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW - 0.04 * S, L.binH - 0.04 * S, 0.026 * S, 0.028 * S, 0.020 * S, 0.008 * S, { upAxis: '+z', omitBack: true }));
  const binTrim = makeMesh('vend_bin_bezel', binTrimGeo, matSteel);
  binTrim.position.set(L.bayX, L.binCenterY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(binTrim);
  binTrimGeo.dispose();

  // 3. Right control column housing
  const ctrlCol = markNamedPart(makeMesh('vend_control_column', makeRoundedBox(L.ctrlW, L.mainBodyH, L.cabD, 0.018 * S, 2, L.smoothness), matBody));
  ctrlCol.position.set(L.ctrlX, L.bodyBotY + L.mainBodyH * 0.5, 0);
  animGroup.add(ctrlCol);

  const ctrlStripe = makeMesh('vend_control_accent_strip', makeRoundedBox(L.ctrlW - 0.036 * S, L.mainBodyH - 0.04 * S, 0.016 * S, 0.006 * S, 1, 2.4), matTrim);
  ctrlStripe.position.set(L.ctrlX, L.bodyBotY + L.mainBodyH * 0.5, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(ctrlStripe);

  // 4. Top header canopy & illuminated medical lightbox
  const headerGeo = makeRoundedBox(L.cabW + 0.016 * S, L.headerH, L.cabD + 0.018 * S, 0.022 * S, 2, L.smoothness);
  const headerMesh = markNamedPart(makeMesh('vend_header_canopy', headerGeo, matTrim));
  headerMesh.position.set(0, L.cabH - L.headerH * 0.5, 0.004 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const headerFace = makeMesh('vend_header_lightbox', makeRoundedBox(L.cabW - 0.08 * S, L.headerH - 0.042 * S, 0.020 * S, 0.008 * S, 1, 2.6), matCavity);
  headerFace.position.set(0, L.cabH - L.headerH * 0.5, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(headerFace);
  mountSurfaceDecal('vend_header_sign_decal', headerFace, matHeaderDecal, [L.cabW - 0.10 * S, L.headerH - 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Interior shelves, spiral coils, LED accent bars, and stocked medical items
  const innerBayW = L.bayW - 0.14 * S;
  const innerShowBot = L.bodyBotY + L.binH + 0.08 * S;
  const innerShowTop = L.cabH - L.headerH - 0.09 * S;
  const shelfGap = (innerShowTop - innerShowBot) / L.shelfTiers;
  const shelfD = L.showRecessD - 0.06 * S;
  const shelfZ = L.cabD * 0.5 - L.showRecessD * 0.5 - 0.01 * S;

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerBayW, 0.022 * S, shelfD, 0.005 * S, 1, 2.5));
  const railGeo = makeRoundedBox(innerBayW, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const coilGeo = new THREE.TorusGeometry(0.028 * S, 0.005 * S, 6, 10);
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.068 * S], [0.012 * S, 0.094 * S], [0.013 * S, 0.110 * S], [0, 0.110 * S]
  ], 10);
  const medBoxGeo = makeRoundedBox(0.068 * S, 0.096 * S, 0.054 * S, 0.008 * S, 1, 2.4);
  const kitGeo = makeRoundedBox(0.078 * S, 0.082 * S, 0.048 * S, 0.010 * S, 1, 2.3);
  const itemMats = [matItemA, matItemB, matItemC, matItemWhite];
  const colsPerShelf = Math.max(3, Math.min(5, Math.floor(innerBayW / (0.145 * S))));

  for (let t = 0; t < L.shelfTiers; t++) {
    const sy = innerShowBot + t * shelfGap;
    const shelf = markNamedPart(makeMesh(`vend_shelf_${t + 1}`, shelfGeo, matSteel));
    shelf.position.set(L.bayX, sy, shelfZ);
    const rail = makeMesh(`vend_shelf_rail_${t + 1}`, railGeo, matTrim);
    rail.position.set(L.bayX, sy + 0.004 * S, shelfZ + shelfD * 0.5 + 0.004 * S);
    animGroup.add(shelf, rail);

    const colSpan = innerBayW - 0.08 * S;
    for (let c = 0; c < colsPerShelf; c++) {
      const u = colsPerShelf > 1 ? c / (colsPerShelf - 1) - 0.5 : 0;
      const ix = L.bayX + u * colSpan;
      const coil = makeMesh(`vend_coil_${t + 1}_${c + 1}`, coilGeo, matSteel, false);
      coil.position.set(ix, sy + 0.036 * S, shelfZ + shelfD * 0.34);
      animGroup.add(coil);

      const mIdx = (t * 2 + c) % itemMats.length;
      const yawJitter = (rand() - 0.5) * 0.12;
      if (t === 0 || (t === 2 && c % 2 === 0)) {
        const btl = makeMesh(`vend_bottle_${t + 1}_${c + 1}`, bottleGeo, itemMats[mIdx]);
        btl.position.set(ix, sy + 0.011 * S, shelfZ + shelfD * 0.12);
        btl.rotation.y = yawJitter;
        animGroup.add(btl);
      } else if ((t + c) % 3 === 0) {
        const kit = makeMesh(`vend_medkit_${t + 1}_${c + 1}`, kitGeo, matItemWhite);
        kit.position.set(ix, sy + 0.052 * S, shelfZ + shelfD * 0.12);
        kit.rotation.y = yawJitter;
        const badge = makeMesh(`vend_medkit_cross_${t + 1}_${c + 1}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.4), matCross, false);
        badge.position.set(ix, sy + 0.052 * S, shelfZ + shelfD * 0.12 + 0.026 * S);
        animGroup.add(kit, badge);
      } else {
        const box = makeMesh(`vend_pack_${t + 1}_${c + 1}`, medBoxGeo, itemMats[mIdx]);
        box.position.set(ix, sy + 0.059 * S, shelfZ + shelfD * 0.12);
        box.rotation.y = yawJitter;
        animGroup.add(box);
      }
    }
  }
  shelfGeo.dispose(); railGeo.dispose(); coilGeo.dispose();
  bottleGeo.dispose(); medBoxGeo.dispose(); kitGeo.dispose();

  // Interior localized vertical LED light strips (left & right inside showcase)
  const ledStripGeo = makeRoundedBox(0.014 * S, L.showH - 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ledStrip = makeMesh(`vend_interior_led_${sx > 0 ? 'l' : 'r'}`, ledStripGeo, matGlow, false);
    ledStrip.position.set(L.bayX + sx * (L.bayW * 0.5 - 0.068 * S), L.showCenterY, L.cabD * 0.5 - 0.045 * S);
    animGroup.add(ledStrip);
  }
  ledStripGeo.dispose();

  // Front showcase glass bezel + clear FrontSide glass pane
  const glassFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW - 0.024 * S, L.showH - 0.024 * S, 0.028 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+z', omitBack: true }));
  const glassFrame = markNamedPart(makeMesh('vend_glass_frame', glassFrameGeo, matSteel));
  glassFrame.position.set(L.bayX, L.showCenterY, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(glassFrame);
  glassFrameGeo.dispose();

  const glassPane = markNamedPart(makeMesh('vend_glass_pane', makeRoundedBox(L.bayW - 0.10 * S, L.showH - 0.10 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlass, false));
  glassPane.position.set(L.bayX, L.showCenterY, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(glassPane);

  // 6. Control column interactive modules: touchscreen, NFC tap pad, keypad, coin return
  const screenW = L.ctrlW - 0.072 * S;
  const screenH = 0.28 * S;
  const screenY = L.bodyBotY + L.mainBodyH * 0.74;
  const screenBezel = markNamedPart(makeMesh('vend_touchscreen_bezel', makeRecessedPanel(screenW, screenH, 0.028 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matCavity));
  screenBezel.position.set(L.ctrlX, screenY, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(screenBezel);

  const screenPlate = makeMesh('vend_touchscreen_plate', makeRoundedBox(screenW - 0.036 * S, screenH - 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matCavity, false);
  screenPlate.position.set(L.ctrlX, screenY, L.cabD * 0.5 + 0.022 * S);
  animGroup.add(screenPlate);
  mountSurfaceDecal('vend_screen_ui_decal', screenPlate, matScreenDecal, [screenW - 0.040 * S, screenH - 0.040 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Contactless NFC card reader + status LED bar
  const nfcY = screenY - screenH * 0.5 - 0.11 * S;
  const nfcReader = markNamedPart(makeMesh('vend_nfc_reader', makeRoundedBox(screenW * 0.86, 0.11 * S, 0.026 * S, 0.008 * S, 2, 2.4), matCavity));
  nfcReader.position.set(L.ctrlX, nfcY, L.cabD * 0.5 + 0.022 * S);
  const nfcLed = makeMesh('vend_nfc_status_led', makeRoundedBox(screenW * 0.52, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlow, false);
  nfcLed.position.set(L.ctrlX, nfcY + 0.034 * S, L.cabD * 0.5 + 0.035 * S);
  animGroup.add(nfcReader, nfcLed);

  // Tactile numeric keypad & coin slot
  const padY = nfcY - 0.16 * S;
  const keypadHousing = markNamedPart(makeMesh('vend_keypad_housing', makeRoundedBox(screenW * 0.86, 0.15 * S, 0.022 * S, 0.007 * S, 1, 2.5), matSteel));
  keypadHousing.position.set(L.ctrlX, padY, L.cabD * 0.5 + 0.020 * S);
  animGroup.add(keypadHousing);
  const btnGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const btn = makeMesh(`vend_key_${r + 1}_${c + 1}`, btnGeo, matCavity, false);
      btn.position.set(L.ctrlX + (c - 1) * 0.036 * S, padY + (1 - r) * 0.032 * S, L.cabD * 0.5 + 0.033 * S);
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // 7. Hinged pickup bin flap (Zeroed Rest Pose, swings inward +X into deep hollow bin)
  const flapW = L.bayW - 0.13 * S;
  const flapH = L.binH - 0.13 * S;
  const flapHingeY = L.binCenterY + flapH * 0.5;
  const flapHingeZ = L.cabD * 0.5 - 0.024 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('door_flap_pivot', animGroup, [L.bayX, flapHingeY, flapHingeZ], {
    role: 'dispenser_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 1.05, 0, 0] });

  const flapPlate = markNamedPart(makeMesh('vend_pickup_flap', bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.018 * S, 0.006 * S, 2, 2.4)), matSteel));
  flapPlate.position.set(0, -flapH * 0.5, 0);
  const flapHandle = makeMesh('vend_flap_pushbar', makeRoundedBox(flapW * 0.62, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
  flapHandle.position.set(0, -flapH * 0.78, 0.012 * S);
  flapOffset.add(flapPlate, flapHandle);
  mountSurfaceDecal('vend_flap_label', flapPlate, matFlapDecal, [flapW * 0.70, flapH * 0.34], {
    face: '+z', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045 * S, parent: flapOffset
  });

  // 8. Prismatic lower-right restock & maintenance service drawer
  const drawerY = L.bodyBotY + L.binH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [L.ctrlX, drawerY, L.cabD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh('vend_service_drawer_box', makeRecessedPanel(L.drawerW - 0.02 * S, L.drawerH - 0.016 * S, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matCavity));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('vend_service_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, 2.4)), matSteel);
  drawerFace.position.set(0, 0, 0.016 * S);
  const drawerPull = makeMesh('vend_service_drawer_pull', makeRoundedBox(L.drawerW * 0.50, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matCavity);
  drawerPull.position.set(0, 0, 0.032 * S);
  drawerOffset.add(drawerBox, drawerFace, drawerPull);

  // 9. Side wall clinical details: right-side hand sanitizer pod + dual rubber bumper rails
  const podX = L.cabW * 0.5 + 0.052 * S;
  const podY = L.bodyBotY + L.mainBodyH * 0.62;
  const sanPod = markNamedPart(makeMesh('vend_sanitizer_pod', makeRoundedBox(0.095 * S, 0.24 * S, 0.13 * S, 0.016 * S, 2, 2.3), matBody));
  sanPod.position.set(podX, podY, 0.12 * S);
  const sanWindow = makeMesh('vend_sanitizer_window', makeRoundedBox(0.012 * S, 0.09 * S, 0.038 * S, 0.004 * S, 1, 2.4), matTrim);
  sanWindow.position.set(podX + 0.046 * S, podY + 0.01 * S, 0.12 * S);
  const sanTray = makeMesh('vend_sanitizer_drip_tray', makeRoundedBox(0.11 * S, 0.022 * S, 0.13 * S, 0.006 * S, 1, 2.5), matCavity);
  sanTray.position.set(podX + 0.006 * S, podY - 0.17 * S, 0.12 * S);
  const sanBack = makeMesh('vend_sanitizer_mount', makeRoundedBox(0.024 * S, 0.34 * S, 0.14 * S, 0.006 * S, 1, 2.5), matSteel);
  sanBack.position.set(L.cabW * 0.5 + 0.006 * S, podY - 0.04 * S, 0.12 * S);
  animGroup.add(sanPod, sanWindow, sanTray, sanBack);

  const bumperGeo = makeRoundedBox(0.020 * S, 0.044 * S, L.cabD - 0.08 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const bumpLow = makeMesh(`vend_side_bumper_low_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumpLow.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.bodyBotY + 0.18 * S, 0);
    animGroup.add(bumpLow);
  }
  bumperGeo.dispose();

  // 10. Back 3/4 & Top-Down mechanical polish (condenser louvers, power conduit, handles, chiller vent)
  const rearPanel = markNamedPart(makeMesh('vend_rear_service_panel', makeRecessedPanel(L.cabW - 0.14 * S, L.mainBodyH * 0.58, 0.036 * S, 0.042 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matCavity));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.bodyBotY + L.mainBodyH * 0.36, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.cabW - 0.28 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`vend_rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.bodyBotY + 0.16 * S + i * 0.056 * S, -L.cabD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const powerBox = makeMesh('vend_rear_power_box', makeRoundedBox(0.14 * S, 0.12 * S, 0.048 * S, 0.008 * S, 1, 2.5), matSteel);
  powerBox.position.set(-L.cabW * 0.28, L.bodyBotY + L.mainBodyH * 0.76, -L.cabD * 0.5 - 0.018 * S);
  const cordGeo = makeTaperedTube([
    [-L.cabW * 0.28, L.bodyBotY + L.mainBodyH * 0.70, -L.cabD * 0.5 - 0.025 * S],
    [-L.cabW * 0.34, L.bodyBotY + L.mainBodyH * 0.42, -L.cabD * 0.5 - 0.048 * S],
    [-L.cabW * 0.24, L.bodyBotY + 0.08 * S, -L.cabD * 0.5 - 0.024 * S]
  ], 0.011 * S, 10, 6);
  const powerCord = makeMesh('vend_rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerBox, powerCord);
  cordGeo.dispose();

  for (const sx of [-1, 1]) {
    const hx = sx * (L.cabW * 0.5 - 0.10 * S);
    const hz = -L.cabD * 0.5 - 0.036 * S;
    makeStrutBetween(`vend_rear_handle_${sx > 0 ? 'l' : 'r'}`, [hx, L.bodyBotY + L.mainBodyH * 0.72, hz], [hx, L.bodyBotY + L.mainBodyH * 0.88, hz], 0.011 * S, matSteel, { parent: animGroup });
    makeStrutBetween(`vend_rear_handle_top_${sx > 0 ? 'l' : 'r'}`, [hx, L.bodyBotY + L.mainBodyH * 0.88, -L.cabD * 0.5 + 0.01 * S], [hx, L.bodyBotY + L.mainBodyH * 0.88, hz], 0.010 * S, matSteel, { parent: animGroup });
    makeStrutBetween(`vend_rear_handle_bot_${sx > 0 ? 'l' : 'r'}`, [hx, L.bodyBotY + L.mainBodyH * 0.72, -L.cabD * 0.5 + 0.01 * S], [hx, L.bodyBotY + L.mainBodyH * 0.72, hz], 0.010 * S, matSteel, { parent: animGroup });
  }

  // Rooftop HVAC chiller vent hood for top-down polish
  const roofUnit = markNamedPart(makeMesh('vend_roof_chiller_unit', makeRecessedPanel(L.cabW * 0.54, 0.056 * S, L.cabD * 0.46, 0.036 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
  roofUnit.position.set(-L.cabW * 0.08, L.cabH + 0.022 * S, -L.cabD * 0.10);
  animGroup.add(roofUnit);

  // 11. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.bayX, L.binCenterY - 0.05 * S, L.cabD * 0.5 - L.binRecessD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabH + 0.050 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOffset, [0, 0, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_vending_body',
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