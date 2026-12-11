// Asset: oak_index_card_file | Pack: interior | OpenPoly3D V1.0 Recipe
// Classic oak library & study index card file cabinet with prismatic sliding drawers, A-Z brass label holders, fanned index cards, and optional turned-leg stand.

export const meta = {
  id: 'oak_index_card_file',
  name: 'Oak Index Card File',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['library', 'study', 'office', 'cabinet', 'oak', 'index_card', 'vintage', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top crown surface of the oak index card cabinet for books, trays, or desk props',
    interior_socket: 'Inside the top-left sliding card drawer for keys, notes, or small archival pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_oak',
      options: ['honey_oak', 'fumed_walnut', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drawerRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasLibraryStand: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Honey Oak Library Catalog',
      values: { colorway: 'honey_oak', accentColor: '', drawerRows: 3, hasLibraryStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Desktop 4-Drawer Card Box',
      values: { colorway: 'nordic_ash', accentColor: '', drawerRows: 2, hasLibraryStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Fumed Walnut Archive',
      values: { colorway: 'fumed_walnut', accentColor: '', drawerRows: 3, hasLibraryStand: true, openAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Late-Night Archive Study',
      values: { colorway: 'honey_oak', accentColor: '#FF9E2C', drawerRows: 3, hasLibraryStand: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Tabletop 6-Drawer File',
      values: { colorway: 'fumed_walnut', accentColor: '#00E5FF', drawerRows: 3, hasLibraryStand: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_bankers_desk_lamp',
    'oak_library_reading_table',
    'brass_rotary_card_index',
    'wooden_archival_bookcase'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_oak', 'fumed_walnut', 'nordic_ash'], 'honey_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drawerRows = clampInt(options.drawerRows, 2, 3, 3);
  const hasLibraryStand = options.hasLibraryStand !== undefined ? Boolean(options.hasLibraryStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, drawerRows, hasLibraryStand, openAmount, nightMode, scale: S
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
    honey_oak:    { wood: '#9C6B3F', trimWood: '#7A4F2B', brass: '#D4A24C', iron: '#3A414A', shade: '#2E6F40', book: '#7A2E3A', glow: '#FF9E2C' },
    fumed_walnut: { wood: '#6A462A', trimWood: '#4E321D', brass: '#C89844', iron: '#2D323A', shade: '#24584A', book: '#3A4F6B', glow: '#FFB84D' },
    nordic_ash:   { wood: '#C8A87E', trimWood: '#A28058', brass: '#C4B696', iron: '#4B535E', shade: '#2F6FD6', book: '#3B6E52', glow: '#FFF0A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cols = 2;
  const drawerW = 0.27 * S;
  const drawerH = 0.145 * S;
  const drawerD = 0.41 * S;
  const frameThick = 0.036 * S;
  const divThick = 0.022 * S;
  const slotGap = 0.008 * S;
  const cabW = cols * drawerW + (cols - 1) * divThick + cols * 2 * slotGap + 2 * frameThick;
  const cabH = drawerRows * drawerH + (drawerRows - 1) * divThick + drawerRows * 2 * slotGap + 2 * frameThick;
  const cabD = 0.48 * S;
  const backThick = 0.028 * S;
  const plinthH = 0.042 * S;
  const crownH = 0.048 * S;
  const standH = hasLibraryStand ? 0.62 * S : 0.038 * S;
  const cabBotY = standH + plinthH;
  const cabTopY = cabBotY + cabH;
  const topSurfaceY = cabTopY + crownH;
  const drawerStroke = 0.28 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cols, drawerRows, hasLibraryStand, drawerW, drawerH, drawerD,
    frameThick, divThick, slotGap, cabW, cabH, cabD, backThick,
    plinthH, crownH, standH, cabBotY, cabTopY, topSurfaceY, drawerStroke, smooth
  });

  const matWood = makeMat('mat_oak_body', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrimWood = makeMat('mat_oak_trim', 'wood_natural', {
    color: pal.trimWood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matCard = makeMat('mat_index_card', 'primary_surface', {
    color: '#F6EEDB', roughness: 0.86, metalness: 0.0
  });
  const matTabRed = makeMat('mat_tab_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.78, metalness: 0.02 });
  const matTabTeal = makeMat('mat_tab_teal', 'cloth_accent', { color: '#2F8A7E', roughness: 0.78, metalness: 0.02 });
  const matTabGold = makeMat('mat_tab_gold', 'cloth_accent', { color: '#D99B2B', roughness: 0.76, metalness: 0.02 });
  const matBook = makeMat('mat_book_leather', 'secondary_trim', {
    color: pal.book, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matShade = makeMat('mat_lamp_shade', 'secondary_trim', {
    color: pal.shade, roughness: 0.14, metalness: 0.08, clearcoat: 0.75, clearcoatRoughness: 0.12,
    emissive: pal.shade, emissiveIntensity: nightMode ? 0.35 : 0.0,
    dayEmissive: pal.shade, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.shade, nightEmissiveIntensity: 0.35
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oak_body) matByName.mat_oak_body.color.set(p.wood);
    if (matByName.mat_oak_trim) matByName.mat_oak_trim.color.set(p.trimWood);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.book);
    if (matByName.mat_lamp_shade) {
      matByName.mat_lamp_shade.color.set(p.shade);
      setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.0);
      setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.35);
    }
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.55);
    }
  });

  // 1. Primary Oak Cabinet Carcass (Hollow +Z Recessed Bays)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameThick, L.cabD - L.backThick, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Interior vertical & horizontal oak dividers (stepped in Z to prevent coplanar Z-fighting)
  const divVGeo = makeRoundedBox(L.divThick, L.cabH - 2 * L.frameThick + 0.012 * S, L.cabD - L.backThick - 0.014 * S, 0.004 * S, 1, 2.6);
  const divV = makeMesh('cabinet_divider_center', divVGeo, matTrimWood);
  divV.position.set(0, L.cabBotY + L.cabH * 0.5, L.backThick * 0.5 - 0.006 * S);
  animGroup.add(divV);
  divVGeo.dispose();

  const innerBotY = L.cabBotY + L.frameThick;
  const slotStepY = L.drawerH + 2 * L.slotGap + L.divThick;
  const divHGeo = makeRoundedBox(L.cabW - 2 * L.frameThick + 0.012 * S, L.divThick, L.cabD - L.backThick - 0.020 * S, 0.004 * S, 1, 2.6);
  for (let r = 1; r < L.drawerRows; r++) {
    const divH = makeMesh(`cabinet_divider_row_${r}`, divHGeo, matTrimWood);
    divH.position.set(0, innerBotY + r * slotStepY - L.divThick * 0.5, L.backThick * 0.5 - 0.009 * S);
    animGroup.add(divH);
  }
  divHGeo.dispose();

  // Base Plinth & Stepped Crown Cornice
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.plinthH, L.cabD + 0.036 * S, 0.010 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('cabinet_base_plinth', plinthGeo, matTrimWood));
  plinthMesh.position.set(0, L.standH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const coveGeo = makeRoundedBox(L.cabW + 0.026 * S, 0.018 * S, L.cabD + 0.026 * S, 0.006 * S, 2, 2.5);
  const coveMesh = makeMesh('cabinet_crown_cove', coveGeo, matTrimWood);
  coveMesh.position.set(0, L.cabTopY + 0.009 * S, 0);
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, 0.030 * S, L.cabD + 0.056 * S, 0.010 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_top', crownGeo, matWood));
  crownMesh.position.set(0, L.cabTopY + 0.033 * S, 0);
  animGroup.add(coveMesh, crownMesh);
  coveGeo.dispose();
  crownGeo.dispose();

  // Side recessed decorative oak panels & rear wainscoting panel (back-3/4 craftsmanship)
  const sidePanelGeo = makeRecessedPanel(0.020 * S, L.cabH - 0.072 * S, L.cabD - 0.088 * S, 0.032 * S, 0.009 * S, 0.005 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('cabinet_side_panel_l', sidePanelGeo, matTrimWood);
  sidePanelL.position.set(L.cabW * 0.5 + 0.008 * S, L.cabBotY + L.cabH * 0.5, 0);
  const sidePanelRGeo = makeRecessedPanel(0.020 * S, L.cabH - 0.072 * S, L.cabD - 0.088 * S, 0.032 * S, 0.009 * S, 0.005 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('cabinet_side_panel_r', sidePanelRGeo, matTrimWood);
  sidePanelR.position.set(-L.cabW * 0.5 - 0.008 * S, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(sidePanelL, sidePanelR);
  sidePanelGeo.dispose();
  sidePanelRGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(L.cabW - 0.072 * S, L.cabH - 0.072 * S, 0.022 * S, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_wainscot', rearPanelGeo, matTrimWood));
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Rear Brass Maker's Plaque
  const plaqueMesh = makeMesh('cabinet_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.8)), matBrass);
  plaqueMesh.position.set(0, L.cabBotY + L.cabH * 0.64, -L.cabD * 0.5 - 0.016 * S);
  animGroup.add(plaqueMesh);

  const matMakerDecal = makeCanvasDecal('mat_rear_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5DF9F';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OAK ARCHIVE CO.', w * 0.5, h * 0.38, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('NO. 1924 · PAT. PEND.', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('cabinet_rear_plaque_decal', plaqueMesh, matMakerDecal, [0.145 * S, 0.056 * S], {
    face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // Brass corner reinforcement brackets on top-front & bottom-front corners
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [L.cabBotY + 0.018 * S, L.cabTopY - 0.018 * S]) {
      const br = makeMesh(`cabinet_corner_brass_${sx > 0 ? 'l' : 'r'}_${sy > L.cabBotY + 0.1 * S ? 't' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.cabW * 0.5 - 0.008 * S), sy, L.cabD * 0.5 - 0.008 * S);
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  // 2. Stand (Turned Library Legs + Apron + Stretchers + Slatted Shelf) OR Desktop Bun Feet
  if (L.hasLibraryStand) {
    const apronH = 0.088 * S;
    const apronY = L.standH - apronH * 0.5 + 0.010 * S;
    const legInsetX = L.cabW * 0.5 - 0.048 * S;
    const legInsetZ = L.cabD * 0.5 - 0.048 * S;

    const apronFBGeo = makeRoundedBox(L.cabW - 0.072 * S, apronH, 0.028 * S, 0.006 * S, 1, 2.6);
    const apronF = markNamedPart(makeMesh('stand_apron_front', apronFBGeo, matWood));
    apronF.position.set(0, apronY, legInsetZ);
    const apronB = makeMesh('stand_apron_back', apronFBGeo, matWood);
    apronB.position.set(0, apronY, -legInsetZ);
    apronFBGeo.dispose();

    const apronSGeo = makeRoundedBox(0.028 * S, apronH, L.cabD - 0.072 * S, 0.006 * S, 1, 2.6);
    const apronL = makeMesh('stand_apron_left', apronSGeo, matWood);
    apronL.position.set(legInsetX, apronY, 0);
    const apronR = makeMesh('stand_apron_right', apronSGeo, matWood);
    apronR.position.set(-legInsetX, apronY, 0);
    apronSGeo.dispose();
    animGroup.add(apronF, apronB, apronL, apronR);

    const legGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.021 * S, 0.06 * S], [0.026 * S, 0.22 * S],
      [0.022 * S, 0.44 * S], [0.031 * S, 0.50 * S], [0.030 * S, L.standH + 0.014 * S], [0, L.standH + 0.014 * S]
    ], 12);
    const ferGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.024 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const lx = sx * legInsetX;
        const lz = sz * legInsetZ;
        const leg = markNamedPart(makeMesh(`stand_leg_${tag}`, legGeo, matWood));
        leg.position.set(lx, 0, lz);
        const fer = makeMesh(`stand_ferrule_${tag}`, ferGeo, matBrass);
        fer.position.set(lx, 0, lz);
        animGroup.add(leg, fer);
      }
    }
    legGeo.dispose();
    ferGeo.dispose();

    const strY = 0.175 * S;
    makeStrutBetween('stand_stretcher_l', [legInsetX, strY, -legInsetZ], [legInsetX, strY, legInsetZ], 0.015 * S, matTrimWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('stand_stretcher_r', [-legInsetX, strY, -legInsetZ], [-legInsetX, strY, legInsetZ], 0.015 * S, matTrimWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('stand_stretcher_back', [-legInsetX, strY, -legInsetZ], [legInsetX, strY, -legInsetZ], 0.014 * S, matTrimWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('stand_stretcher_front', [-legInsetX, strY, legInsetZ], [legInsetX, strY, legInsetZ], 0.014 * S, matTrimWood, { parent: animGroup, embed: 0.016 * S });

    // Lower slatted oak ledger shelf resting cleanly atop stretcher rails
    const slatGeo = makeRoundedBox(L.cabW - 0.13 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.6);
    for (const [si, szOff] of [-0.115 * S, 0, 0.115 * S].entries()) {
      const slat = makeMesh(`stand_shelf_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, strY + 0.020 * S, szOff);
      animGroup.add(slat);
    }
    slatGeo.dispose();
  } else {
    const bunGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.032 * S, 0.016 * S], [0.026 * S, L.standH + 0.012 * S], [0, L.standH + 0.012 * S]
    ], 12);
    const padGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0, 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const fx = sx * (L.cabW * 0.5 - 0.048 * S);
        const fz = sz * (L.cabD * 0.5 - 0.048 * S);
        const bun = markNamedPart(makeMesh(`desktop_foot_${tag}`, bunGeo, matBrass));
        bun.position.set(fx, 0, fz);
        const pad = makeMesh(`desktop_foot_pad_${tag}`, padGeo, matIron);
        pad.position.set(fx, 0, fz);
        animGroup.add(bun, pad);
      }
    }
    bunGeo.dispose();
    padGeo.dispose();
  }

  // 3. Drawers (2 Articulated Prismatic-Slide Hero Drawers + Remaining Closed Drawers)
  const LABELS = ['A – D', 'E – H', 'I – M', 'N – R', 'S – V', 'W – Z'];
  const zFront = L.cabD * 0.5;
  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.006 * S, 0.022 * S, 0.006 * S, 2, L.smooth));
  const labelFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.102 * S, 0.046 * S, 0.012 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }));
  const labelCardGeo = makeRoundedBox(0.080 * S, 0.026 * S, 0.004 * S, 0.001 * S, 1, 2.8);
  const pullTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const rodKnobGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S], [0.013 * S, 0.016 * S], [0.011 * S, 0.024 * S], [0, 0.026 * S]
  ], 10);
  rodKnobGeo.rotateX(Math.PI * 0.5);
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.014 * S, L.drawerD, 0.014 * S, (L.drawerH - 0.014 * S) * 0.78, 0.004 * S, { upAxis: '+y' });
  const cardPackGeo = makeRoundedBox(L.drawerW - 0.046 * S, L.drawerH * 0.74, L.drawerD * 0.28, 0.004 * S, 1, 2.8);
  const singleCardGeo = makeRoundedBox(L.drawerW - 0.050 * S, L.drawerH * 0.76, 0.004 * S, 0.001 * S, 1, 2.8);
  const tabGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.004 * S, 0.002 * S, 1, 2.8);
  const followerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.044 * S, L.drawerH * 0.72, 0.012 * S, 0.003 * S, 1, 2.8));

  let topDrawerOffset = animGroup;
  let drawerIdx = 0;

  for (let r = 0; r < L.drawerRows; r++) {
    for (let c = 0; c < L.cols; c++) {
      const labelText = LABELS[drawerIdx % LABELS.length];
      const dTag = `r${r + 1}_${c === 0 ? 'l' : 'r'}`;
      const dx = (c === 0 ? 1 : -1) * (L.divThick * 0.5 + L.slotGap + L.drawerW * 0.5);
      const dy = innerBotY + (L.drawerRows - 1 - r) * slotStepY + L.slotGap + L.drawerH * 0.5;

      const isTopHero = (r === 0 && c === 0);
      const isBotHero = (r === L.drawerRows - 1 && c === 1);
      const isArticulated = isTopHero || isBotHero;

      let hostGroup = animGroup;
      let baseX = dx;
      let baseY = dy;
      let baseZ = zFront;

      if (isArticulated) {
        const pivotName = isTopHero ? 'drawer_top_l_pivot' : 'drawer_bot_r_pivot';
        const openScale = isTopHero ? 1.0 : 0.62;
        const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [dx, dy, zFront], {
          role: 'drawer_slide',
          kind: 'prismatic_slide',
          axes: ['z'],
          limitsMeters: { z: [0, L.drawerStroke] },
          defaultOpenRatio: openAmount * openScale
        }));
        const dOff = makeOffsetGroup(dPivot, `${pivotName}_offset`, { pos: [0, 0, openAmount * openScale * L.drawerStroke] });
        if (isTopHero) topDrawerOffset = dOff;
        hostGroup = dOff;
        baseX = 0;
        baseY = 0;
        baseZ = 0;

        // Hollow upward-opening oak drawer box
        const dBox = markNamedPart(makeMesh(`drawer_box_${dTag}`, drawerBoxGeo, matWood));
        dBox.position.set(0, -0.004 * S, -L.drawerD * 0.5);
        dOff.add(dBox);

        // Stacked & fanned index cards + colored alphabetical divider tabs + metal follower block
        const packF = makeMesh(`drawer_cards_front_${dTag}`, cardPackGeo, matCard);
        packF.position.set(0, 0.004 * S, -L.drawerD * 0.24);
        const packM = makeMesh(`drawer_cards_mid_${dTag}`, cardPackGeo, matCard);
        packM.position.set(0, 0.004 * S, -L.drawerD * 0.58);
        dOff.add(packF, packM);

        const tabMats = [matTabRed, matTabTeal, matTabGold];
        for (const [ti, tzFrac] of [0.16, 0.42, 0.68].entries()) {
          const card = makeMesh(`drawer_card_fan_${dTag}_${ti + 1}`, singleCardGeo, matCard);
          card.position.set(0, 0.008 * S, -L.drawerD * tzFrac);
          card.rotation.x = (-0.12 + ti * 0.09) + (rand() - 0.5) * 0.04;
          const tab = makeMesh(`drawer_tab_${dTag}_${ti + 1}`, tabGeo, tabMats[ti]);
          tab.position.set((-0.055 + ti * 0.055) * S, L.drawerH * 0.42, -L.drawerD * tzFrac + 0.003 * S);
          tab.rotation.x = card.rotation.x;
          dOff.add(card, tab);
        }

        const follower = makeMesh(`drawer_follower_${dTag}`, followerGeo, matIron);
        follower.position.set(0, 0.002 * S, -L.drawerD * 0.80);
        dOff.add(follower);
      }

      // Drawer Front Faceplate
      const dFront = markNamedPart(makeMesh(`drawer_front_${dTag}`, frontGeo, matWood));
      dFront.position.set(baseX, baseY, baseZ + 0.011 * S);
      hostGroup.add(dFront);

      // Brass Label Holder Frame + Ivory A-Z Card Decal
      const lFrame = makeMesh(`drawer_label_frame_${dTag}`, labelFrameGeo, matBrass);
      lFrame.position.set(baseX, baseY + 0.032 * S, baseZ + 0.025 * S);
      const lCard = makeMesh(`drawer_label_card_${dTag}`, labelCardGeo, matCard);
      lCard.position.set(baseX, baseY + 0.032 * S, baseZ + 0.027 * S);
      hostGroup.add(lFrame, lCard);

      const matLabelDecal = makeCanvasDecal(`mat_label_${dTag}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F0DE';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B89A6A';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        ctx2d.fillStyle = '#2B2118';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 20);
      }, { width: 160, height: 64, roughness: 0.82, metalness: 0.0 });
      mountSurfaceDecal(`drawer_label_decal_${dTag}`, lCard, matLabelDecal, [0.074 * S, 0.022 * S], {
        face: '+z', surfaceOffset: 0.0028 * S, parent: hostGroup
      });

      // Brass Cup Pull Handle + Twin Rivets + Lower Brass Locking Rod Knob
      const pull = makeMesh(`drawer_pull_${dTag}`, pullTopGeo, matBrass);
      pull.position.set(baseX, baseY - 0.018 * S, baseZ + 0.029 * S);
      hostGroup.add(pull);

      for (const rsx of [-1, 1]) {
        const riv = makeMesh(`drawer_rivet_${dTag}_${rsx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(baseX + rsx * 0.048 * S, baseY - 0.018 * S, baseZ + 0.024 * S);
        hostGroup.add(riv);
      }

      const rodKnob = makeMesh(`drawer_rod_knob_${dTag}`, rodKnobGeo, matBrass);
      rodKnob.position.set(baseX, baseY - 0.052 * S, baseZ + 0.020 * S);
      hostGroup.add(rodKnob);

      drawerIdx++;
    }
  }

  frontGeo.dispose();
  labelFrameGeo.dispose();
  labelCardGeo.dispose();
  pullTopGeo.dispose();
  rodKnobGeo.dispose();
  rivetGeo.dispose();
  drawerBoxGeo.dispose();
  cardPackGeo.dispose();
  singleCardGeo.dispose();
  tabGeo.dispose();
  followerGeo.dispose();

  // 4. Asymmetric Top-of-Cabinet Hero Accents: Brass Banker's Reading Lamp & Reference Ledgers
  const lampX = -L.cabW * 0.27;
  const lampZ = -L.cabD * 0.14;
  const lampBaseGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.060 * S, 0.016 * S], [0.044 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const lampBase = markNamedPart(makeMesh('cabinet_lamp_base', lampBaseGeo, matBrass));
  lampBase.position.set(lampX, L.topSurfaceY - 0.004 * S, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const lampStemGeo = makeTaperedTube([
    [lampX, L.topSurfaceY + 0.024 * S, lampZ],
    [lampX - 0.018 * S, L.topSurfaceY + 0.14 * S, lampZ - 0.024 * S],
    [lampX + 0.012 * S, L.topSurfaceY + 0.23 * S, lampZ + 0.018 * S]
  ], [0.010 * S, 0.008 * S, 0.007 * S], 10, 8);
  const lampStem = makeMesh('cabinet_lamp_stem', lampStemGeo, matBrass);
  animGroup.add(lampStem);
  lampStemGeo.dispose();

  const shadeX = lampX + 0.024 * S;
  const shadeY = L.topSurfaceY + 0.215 * S;
  const shadeZ = lampZ + 0.038 * S;
  const shadeGeo = makeRoundedBox(0.145 * S, 0.056 * S, 0.082 * S, 0.024 * S, 2, 2.2);
  const lampShade = markNamedPart(makeMesh('cabinet_lamp_shade', shadeGeo, matShade));
  lampShade.position.set(shadeX, shadeY, shadeZ);
  lampShade.rotation.set(0.24, 0.18, 0);
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const lampBulb = makeMesh('cabinet_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
  lampBulb.position.set(shadeX, shadeY - 0.022 * S, shadeZ + 0.008 * S);
  animGroup.add(lampBulb);

  // Stacked Reference Ledgers (right-rear corner with subtle organic yaw micro-tilts)
  const bookX = L.cabW * 0.24;
  const bookZ = -L.cabD * 0.12;
  const book1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.034 * S, 0.215 * S, 0.006 * S, 1, 2.6));
  const book1 = makeMesh('cabinet_top_ledger_1', book1Geo, matBook);
  book1.position.set(bookX, L.topSurfaceY + 0.015 * S, bookZ);
  book1.rotation.y = -0.11 + (rand() - 0.5) * 0.04;
  const book1Pages = makeMesh('cabinet_top_ledger_pages_1', makeRoundedBox(0.154 * S, 0.024 * S, 0.204 * S, 0.003 * S, 1, 2.8), matCard);
  book1Pages.position.set(bookX + 0.004 * S, L.topSurfaceY + 0.015 * S, bookZ);
  book1Pages.rotation.y = book1.rotation.y;

  const book2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.028 * S, 0.185 * S, 0.005 * S, 1, 2.6));
  const book2 = makeMesh('cabinet_top_ledger_2', book2Geo, matTrimWood);
  book2.position.set(bookX - 0.008 * S, L.topSurfaceY + 0.046 * S, bookZ + 0.006 * S);
  book2.rotation.y = 0.09 + (rand() - 0.5) * 0.04;
  animGroup.add(book1, book1Pages, book2);
  book1Geo.dispose();
  book2Geo.dispose();

  // 5. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0.07 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('interior_socket', topDrawerOffset, [0, 0.012 * S, -L.drawerD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_oak_card_file',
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