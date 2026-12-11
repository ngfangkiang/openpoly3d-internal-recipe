// Asset: cashier_cage_window | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cashier_cage_window',
  name: 'Cashier Cage Window',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'openable_wicket', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['cashier', 'teller', 'cage', 'window', 'bank', 'retail', 'counter', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the recessed brass deal tray on the customer counter',
    interior_socket: 'Inside the rear sliding cash drawer for coins, bills, or small keys',
    top_stack: 'Top center of the upper crown cornice for signage or small security props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_bank',
      options: ['gilded_bank', 'vintage_walnut', 'modern_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.20,
      max: 1.80,
      step: 0.10
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasBankerLamp: {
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
      label: 'Gilded Bank Teller',
      values: { colorway: 'gilded_bank', accentColor: '', widthSpan: 1.50, barCount: 6, hasBankerLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pawn Window',
      values: { colorway: 'vintage_walnut', accentColor: '', widthSpan: 1.20, barCount: 4, hasBankerLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Open Vault Desk',
      values: { colorway: 'gilded_bank', accentColor: '', widthSpan: 1.80, barCount: 8, hasBankerLamp: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Cashier',
      values: { colorway: 'vintage_walnut', accentColor: '#FF9E2C', widthSpan: 1.60, barCount: 6, hasBankerLamp: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Modern Steel Booth',
      values: { colorway: 'modern_steel', accentColor: '#00E5FF', widthSpan: 1.40, barCount: 8, hasBankerLamp: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_cash_register',
    'bank_vault_safe_door',
    'velvet_stanchion_post',
    'teller_coin_sorter_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_bank', 'vintage_walnut', 'modern_steel'], 'gilded_bank');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
  const barCount = clampInt(Math.round(clamp(options.barCount, 4, 8, 6) / 2) * 2, 4, 8, 6);
  const hasBankerLamp = options.hasBankerLamp !== undefined ? Boolean(options.hasBankerLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, widthSpan, barCount, hasBankerLamp, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    gilded_bank: {
      wood: '#6E3F24', marble: '#EAE4D8', plinth: '#2E333B', brass: '#D4A24C',
      iron: '#3A414A', felt: '#235942', shade: '#1F7A4C', glow: '#FF9E2C', signBg: '#1E242B'
    },
    vintage_walnut: {
      wood: '#8A5630', marble: '#DFD6C5', plinth: '#3B342E', brass: '#C7923E',
      iron: '#423C38', felt: '#6E2A32', shade: '#2D6E4E', glow: '#FFB84D', signBg: '#2A1F18'
    },
    modern_steel: {
      wood: '#4A5260', marble: '#D5DCE4', plinth: '#232830', brass: '#B8C4D0',
      iron: '#2F3640', felt: '#264A73', shade: '#2A6F97', glow: '#00E5FF', signBg: '#161C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_bank;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = widthSpan;
  const baseD = 0.66;
  const plinthH = 0.085;
  const counterH = 0.82;
  const topThick = 0.062;
  const bodyH = counterH - plinthH - topThick;
  const cageH = 1.12;
  const cageZ = 0.12;
  const pillarW = 0.095;
  const wicketW = 0.42;
  const dealClearH = 0.095;
  const wicketH = 0.64;
  const corniceH = 0.115;
  const corniceTopY = counterH + cageH + corniceH;
  const drawerW = Math.min(0.46, baseW * 0.34);
  const drawerH = 0.11;
  const drawerD = 0.44;
  const drawerStroke = 0.28;
  const barsPerSide = Math.max(2, Math.floor(barCount / 2));

  const L = strictLayout({
    baseW, baseD, plinthH, counterH, topThick, bodyH, cageH, cageZ,
    pillarW, wicketW, dealClearH, wicketH, corniceH, corniceTopY,
    drawerW, drawerH, drawerD, drawerStroke, barsPerSide,
    smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
  });

  const matWood = makeMat('mat_cage_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matMarble = makeMat('mat_cage_marble', 'stone_mineral', { color: pal.marble, roughness: 0.42, metalness: 0.04 });
  const matPlinth = makeMat('mat_cage_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.86, metalness: 0.02 });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_cage_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matFelt = makeMat('mat_cage_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: '#A8DCF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28,
    side: THREE.FrontSide, depthWrite: false
  });
  const matShade = makeMat('mat_cage_shade', 'secondary_trim', {
    color: pal.shade, roughness: 0.18, metalness: 0.06,
    emissive: pal.shade, emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: pal.shade, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.shade, nightEmissiveIntensity: 0.42
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPaper = makeMat('mat_cage_paper', 'primary_surface', { color: '#F2E8D2', roughness: 0.84, metalness: 0.0 });

  const matSignDecal = makeCanvasDecal('mat_cage_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASHIER', w * 0.5, h * 0.52, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26201A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WINDOW 01', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.32 });

  const matGrilleDecal = makeCanvasDecal('mat_cage_grille_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#12151A';
    for (let ring = 1; ring <= 2; ring++) {
      const rRing = ring * w * 0.13;
      const dots = ring * 8;
      for (let i = 0; i < dots; i++) {
        const a = (i / dots) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * rRing, cy + Math.sin(a) * rRing, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.42, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_bank;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_marble) matByName.mat_cage_marble.color.set(p.marble);
    if (matByName.mat_cage_plinth) matByName.mat_cage_plinth.color.set(p.plinth);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_felt) matByName.mat_cage_felt.color.set(p.felt);
    if (matByName.mat_cage_shade) {
      matByName.mat_cage_shade.color.set(p.shade);
      setDayEmissive(matByName.mat_cage_shade, p.shade, 0.04);
      setNightEmissive(matByName.mat_cage_shade, p.shade, 0.42);
    }
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.45);
    }
    if (matByName.mat_cage_sign_decal) {
      setDayEmissive(matByName.mat_cage_sign_decal, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_cage_sign_decal, gHex, 0.85);
    }
  });

  const counterGroup = animGroup;

  // Lower Plinth & Counter Cabinet
  const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.baseW + 0.04, L.plinthH, L.baseD + 0.04, 0.012, 2, L.smooth), matPlinth));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  counterGroup.add(plinth);

  const bodyMidY = L.plinthH + L.bodyH * 0.5;
  const cabinetCore = markNamedPart(makeMesh('counter_cabinet_core', makeRoundedBox(L.baseW, L.bodyH, L.baseD * 0.56, 0.014, 2, L.smooth), matWood));
  cabinetCore.position.set(0, bodyMidY, L.baseD * 0.22);
  counterGroup.add(cabinetCore);

  // Front Wainscoting Recessed Bays (Customer +Z side)
  const bayW = (L.baseW - 0.22) * 0.5;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bay = makeMesh(`counter_wainscot_${tag}`, makeRecessedPanel(bayW, L.bodyH - 0.08, 0.042, 0.038, 0.024, 0.008, { face: '+z' }), matWood);
    bay.position.set(sgn * (bayW * 0.5 + 0.048), bodyMidY, L.baseD * 0.5 - 0.004);
    counterGroup.add(bay);

    const sideWall = makeMesh(`counter_side_wall_${tag}`, makeRoundedBox(0.052, L.bodyH, L.baseD - 0.02, 0.010, 2, L.smooth), matWood);
    sideWall.position.set(sgn * (L.baseW * 0.5 - 0.026), bodyMidY, 0);
    counterGroup.add(sideWall);

    const cornerPilaster = makeMesh(`counter_corner_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.bodyH + 0.012, 0.056, 0.010, 2, L.smooth)), matWood);
    cornerPilaster.position.set(sgn * (L.baseW * 0.5 - 0.016), bodyMidY, L.baseD * 0.5 - 0.012);
    counterGroup.add(cornerPilaster);

    const kickPlate = makeMesh(`counter_kick_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.072, 0.020, 0.006, 1, 2.6)), matBrass);
    kickPlate.position.set(sgn * (L.baseW * 0.5 - 0.016), L.plinthH + 0.036, L.baseD * 0.5 + 0.014);
    counterGroup.add(kickPlate);
  }

  // Center Front Pilaster + Window Plaque
  const centerPilaster = makeMesh('counter_center_pilaster', makeRoundedBox(0.082, L.bodyH - 0.02, 0.036, 0.008, 2, L.smooth), matWood);
  centerPilaster.position.set(0, bodyMidY, L.baseD * 0.5 + 0.006);
  counterGroup.add(centerPilaster);

  const plaqueFrame = markNamedPart(makeMesh('counter_window_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.092, 0.018, 0.005, 1, 2.6)), matBrass));
  mountOnBounds(plaqueFrame, centerPilaster, '+z', 0.002, [0, L.bodyH * 0.24, 0], counterGroup);
  mountSurfaceDecal('counter_plaque_decal', plaqueFrame, matPlaqueDecal, [0.215, 0.072], {
    face: '+z', surfaceOffset: 0.0045, parent: counterGroup
  });

  // Rear (-Z) Teller Workstation Alcove, Ledger Shelf & Alarm Conduit
  const rearShelf = makeMesh('counter_rear_shelf', makeRoundedBox(L.baseW - 0.11, 0.032, L.baseD * 0.44, 0.008, 1, 2.5), matWood);
  rearShelf.position.set(0, L.plinthH + L.bodyH * 0.34, -L.baseD * 0.24);
  counterGroup.add(rearShelf);

  const rearDivider = makeMesh('counter_rear_divider', makeRoundedBox(0.032, L.bodyH - 0.02, L.baseD * 0.42, 0.006, 1, 2.5), matWood);
  rearDivider.position.set(-L.baseW * 0.5 + L.drawerW + 0.09, bodyMidY, -L.baseD * 0.24);
  counterGroup.add(rearDivider);

  const alarmBox = makeMesh('counter_rear_alarm_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.052, 0.008, 2, 2.5)), matIron);
  alarmBox.position.set(L.baseW * 0.5 - 0.12, L.plinthH + L.bodyH * 0.66, -L.baseD * 0.08);
  counterGroup.add(alarmBox);

  const alarmLed = makeMesh('counter_alarm_led', new THREE.SphereGeometry(0.012, 8, 6), matGlow, false);
  alarmLed.position.set(L.baseW * 0.5 - 0.12, L.plinthH + L.bodyH * 0.68, -L.baseD * 0.08 - 0.028);
  counterGroup.add(alarmLed);

  // Prismatic Sliding Cash Drawer (Rear -Z Teller Side)
  const drawerX = -L.baseW * 0.5 + L.drawerW * 0.5 + 0.065;
  const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.024;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', counterGroup, [drawerX, drawerY, -L.baseD * 0.5 + 0.03], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFront = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.012, 0.024, 0.006, 2, 2.5)), matWood);
  drawerFront.position.set(0, 0, -0.006);
  const drawerPull = makeMesh('cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.024, 0.006, 1, 2.5)), matBrass);
  drawerPull.position.set(0, 0, -0.024);
  const billStack = makeMesh('cash_drawer_bills', makeRoundedBox(L.drawerW * 0.36, 0.028, L.drawerD * 0.32, 0.004, 1, 2.4), matFelt);
  billStack.position.set(-L.drawerW * 0.20, -L.drawerH * 0.14, L.drawerD * 0.48);
  const coinTray = makeMesh('cash_drawer_coins', makeRoundedBox(L.drawerW * 0.34, 0.024, L.drawerD * 0.32, 0.004, 1, 2.4), matBrass);
  coinTray.position.set(L.drawerW * 0.20, -L.drawerH * 0.15, L.drawerD * 0.48);
  drawerOff.add(drawerBox, drawerFront, drawerPull, billStack, coinTray);

  // Thick Marble Countertop + Recessed Brass Deal Tray
  const countertop = markNamedPart(makeMesh('counter_marble_top', makeRoundedBox(L.baseW + 0.08, L.topThick, L.baseD + 0.08, 0.020, 2, L.smooth), matMarble));
  countertop.position.set(0, L.counterH - L.topThick * 0.5, 0.02);
  counterGroup.add(countertop);

  const dealTray = markNamedPart(makeMesh('counter_deal_tray', makeRecessedPanel(0.34, 0.028, 0.22, 0.026, 0.018, 0.005, { upAxis: '+y' }), matBrass));
  dealTray.position.set(0, L.counterH + 0.008, L.cageZ);
  counterGroup.add(dealTray);

  const deskBlotter = makeMesh('teller_desk_blotter', makeRoundedBox(L.baseW * 0.34, 0.008, 0.24, 0.004, 1, 2.5), matFelt);
  deskBlotter.position.set(L.baseW * 0.24, L.counterH + 0.004, -0.14);
  counterGroup.add(deskBlotter);

  // Upper Security Cage Frame: Side Pillars, Wicket Jambs & 2-Tier Cornice
  const cageMidY = L.counterH + L.cageH * 0.5;
  const outerPillarX = L.baseW * 0.5 - L.pillarW * 0.5;
  const wicketJambX = L.wicketW * 0.5 + 0.028;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pillar = markNamedPart(makeMesh(`cage_pillar_${tag}`, makeRoundedBox(L.pillarW, L.cageH + 0.03, 0.095, 0.014, 2, L.smooth), matWood));
    pillar.position.set(sgn * outerPillarX, cageMidY, L.cageZ);
    counterGroup.add(pillar);

    const pillarCap = makeMesh(`cage_pillar_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.024, 0.036, 0.118, 0.008, 1, 2.6)), matBrass);
    pillarCap.position.set(sgn * outerPillarX, L.counterH + 0.018, L.cageZ);
    counterGroup.add(pillarCap);

    const jamb = makeMesh(`cage_wicket_jamb_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.cageH + 0.02, 0.052, 0.008, 2, 2.6)), matBrass);
    jamb.position.set(sgn * wicketJambX, cageMidY, L.cageZ);
    counterGroup.add(jamb);

    // Side Bay Span (between outer pillar and wicket jamb)
    const innerX = wicketJambX + 0.019;
    const outerX = outerPillarX - L.pillarW * 0.5;
    const sideBayW = Math.max(0.18, outerX - innerX);
    const sideBayMidX = sgn * ((innerX + outerX) * 0.5);

    const lowerRail = makeMesh(`cage_lower_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sideBayW + 0.016, 0.032, 0.036, 0.006, 1, 2.5)), matBrass);
    lowerRail.position.set(sideBayMidX, L.counterH + 0.042, L.cageZ);
    const midRail = makeMesh(`cage_mid_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sideBayW + 0.016, 0.024, 0.026, 0.005, 1, 2.5)), matBrass);
    midRail.position.set(sideBayMidX, L.counterH + L.dealClearH + L.wicketH, L.cageZ + 0.008);
    counterGroup.add(lowerRail, midRail);

    // Tempered Glass Pane behind the brass bars (zero Z-fighting clearance)
    const sideGlass = makeMesh(`cage_side_glass_${tag}`, makeRoundedBox(sideBayW - 0.008, L.cageH - 0.08, 0.010, 0.002, 1, 2.4), matGlass, false);
    sideGlass.position.set(sideBayMidX, cageMidY, L.cageZ - 0.032);
    counterGroup.add(sideGlass);

    // Turned Vertical Brass Security Bars
    const rBar = 0.0105;
    const barH = L.cageH - 0.05;
    const barGeo = makeLatheProfile([
      [0, 0], [rBar * 1.4, 0], [rBar * 1.4, 0.022], [rBar, 0.040],
      [rBar, barH * 0.46], [rBar * 1.45, barH * 0.50], [rBar, barH * 0.54],
      [rBar, barH - 0.040], [rBar * 1.4, barH - 0.022], [rBar * 1.4, barH], [0, barH]
    ], 10);
    for (let bi = 0; bi < L.barsPerSide; bi++) {
      const frac = (bi + 1) / (L.barsPerSide + 1);
      const bx = sgn * (innerX + sideBayW * frac);
      const bar = makeMesh(`cage_bar_${tag}_${bi + 1}`, barGeo, matBrass);
      bar.position.set(bx, L.counterH + 0.035, L.cageZ);
      counterGroup.add(bar);
    }
    barGeo.dispose();
  }

  // Center Transom Bar, Transom Glass & Speak-Through Acoustic Grille
  const transomY = L.counterH + L.dealClearH + L.wicketH;
  const transomBar = makeMesh('cage_transom_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.wicketW + 0.036, 0.034, 0.044, 0.007, 1, 2.6)), matBrass);
  transomBar.position.set(0, transomY, L.cageZ);
  counterGroup.add(transomBar);

  const transomH = (L.counterH + L.cageH) - transomY - 0.02;
  const transomMidY = transomY + transomH * 0.5 + 0.01;
  const transomGlass = makeMesh('cage_transom_glass', makeRoundedBox(L.wicketW - 0.008, transomH, 0.010, 0.002, 1, 2.4), matGlass, false);
  transomGlass.position.set(0, transomMidY, L.cageZ - 0.026);
  counterGroup.add(transomGlass);

  const rGrille = 0.068;
  const grilleBezelGeo = makeLatheProfile([
    [0, 0], [rGrille, 0], [rGrille * 1.08, 0.008], [rGrille * 1.08, 0.020], [rGrille, 0.026], [0, 0.026]
  ], 16);
  const grilleBezel = markNamedPart(makeMesh('cage_speak_grille', grilleBezelGeo, matBrass));
  grilleBezel.rotation.x = Math.PI * 0.5;
  grilleBezel.position.set(0, transomMidY, L.cageZ - 0.028);
  counterGroup.add(grilleBezel);
  grilleBezelGeo.dispose();

  mountSurfaceDecal('cage_grille_decal', grilleBezel, matGrilleDecal, [rGrille * 1.72, rGrille * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: counterGroup
  });

  // Articulated Hinged Teller Wicket Door (Swings Inward -Z into Teller Space)
  const wicketHingeX = L.wicketW * 0.5;
  const wicketBaseY = L.counterH + L.dealClearH;
  const wicketPivot = markNamedPart(mountPivotAtLocal('door_wicket_pivot', counterGroup, [wicketHingeX, wicketBaseY + L.wicketH * 0.5, L.cageZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const wicketOff = makeOffsetGroup(wicketPivot, 'door_wicket_offset', { rot: [0, -openAmount * 1.45, 0] });

  const wStileThick = 0.024;
  const wFrameD = 0.026;
  const wTop = makeMesh('wicket_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.wicketW - 0.012, wStileThick, wFrameD, 0.005, 1, 2.5)), matBrass);
  wTop.position.set(-L.wicketW * 0.5, L.wicketH * 0.5 - wStileThick * 0.5 - 0.012, 0);
  const wBot = makeMesh('wicket_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.wicketW - 0.012, wStileThick, wFrameD, 0.005, 1, 2.5)), matBrass);
  wBot.position.set(-L.wicketW * 0.5, -L.wicketH * 0.5 + wStileThick * 0.5, 0);
  const wLeft = makeMesh('wicket_frame_hinge', bakeConvexEdgeHighlight(makeRoundedBox(wStileThick, L.wicketH - 0.016, wFrameD, 0.005, 1, 2.5)), matBrass);
  wLeft.position.set(-wStileThick * 0.5 - 0.004, -0.006, 0);
  const wRight = makeMesh('wicket_frame_latch', bakeConvexEdgeHighlight(makeRoundedBox(wStileThick, L.wicketH - 0.016, wFrameD, 0.005, 1, 2.5)), matBrass);
  wRight.position.set(-L.wicketW + wStileThick * 0.5 + 0.006, -0.006, 0);
  wicketOff.add(wTop, wBot, wLeft, wRight);

  const wBarGeo = new THREE.CylinderGeometry(0.008, 0.008, L.wicketH - 0.05, 8);
  for (let wi = 1; wi <= 3; wi++) {
    const wBar = makeMesh(`wicket_bar_${wi}`, wBarGeo, matBrass);
    wBar.position.set(-L.wicketW * (wi / 4), -0.006, 0);
    wicketOff.add(wBar);
  }
  wBarGeo.dispose();

  const wKnob = makeMesh('wicket_latch_knob', new THREE.SphereGeometry(0.016, 10, 8), matBrass);
  wKnob.position.set(-L.wicketW + 0.022, -0.04, -0.026);
  wicketOff.add(wKnob);

  // Upper 2-Tier Stepped Crown Cornice + Illuminated "CASHIER" Marquee Sign
  const corniceLow = markNamedPart(makeMesh('cage_cornice_lower', makeRoundedBox(L.baseW + 0.04, L.corniceH * 0.52, 0.14, 0.012, 2, L.smooth), matWood));
  corniceLow.position.set(0, L.counterH + L.cageH + L.corniceH * 0.26, L.cageZ);
  const corniceCap = markNamedPart(makeMesh('cage_cornice_cap', makeRoundedBox(L.baseW + 0.11, L.corniceH * 0.48, 0.18, 0.014, 2, L.smooth), matWood));
  corniceCap.position.set(0, L.counterH + L.cageH + L.corniceH * 0.76, L.cageZ);
  counterGroup.add(corniceLow, corniceCap);

  const signW = Math.min(0.68, L.baseW * 0.46);
  const signH = 0.165;
  const signFrame = markNamedPart(makeMesh('cage_marquee_sign', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.044, 0.010, 2, 2.5)), matBrass));
  signFrame.position.set(0, L.corniceTopY + signH * 0.46, L.cageZ + 0.012);
  counterGroup.add(signFrame);

  mountSurfaceDecal('cage_marquee_decal', signFrame, matSignDecal, [signW - 0.036, signH - 0.030], {
    face: '+z', surfaceOffset: 0.0045, parent: counterGroup
  });

  // Under-Cornice Security Accent Strip (localized night glow)
  const downlight = makeMesh('cage_downlight_strip', makeRoundedBox(L.wicketW * 0.72, 0.012, 0.018, 0.004, 1, 2.4), matGlow, false);
  downlight.position.set(0, L.counterH + L.cageH - 0.006, L.cageZ - 0.048);
  counterGroup.add(downlight);

  // Optional Emerald Banker's Lamp & Teller Ledger (Mounted outside Wicket Sweep Arc)
  if (hasBankerLamp) {
    const lx = -L.baseW * 0.36;
    const lz = -0.15;
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.064, 0.018], [0.042, 0.032], [0.018, 0.042], [0, 0.042]], 12);
    const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lx, L.counterH, lz);
    counterGroup.add(lampBase);
    lampBaseGeo.dispose();

    makeStrutBetween('banker_lamp_stem', [lx, L.counterH + 0.032, lz], [lx, L.counterH + 0.28, lz], 0.010, matBrass, { parent: counterGroup });

    const shadeProfile = [[-0.088, -0.028], [0.088, -0.028], [0.072, 0.042], [-0.072, 0.042]];
    const shadeGeo = makeBeveledExtrude(shadeProfile, 0.14, 0.008, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 });
    const lampShade = markNamedPart(makeMesh('banker_lamp_shade', shadeGeo, matShade));
    lampShade.position.set(lx, L.counterH + 0.295, lz + 0.01);
    lampShade.rotation.x = 0.18;
    counterGroup.add(lampShade);
    shadeGeo.dispose();

    const bulb = makeMesh('banker_lamp_bulb', new THREE.SphereGeometry(0.024, 8, 6), matGlow, false);
    bulb.position.set(lx, L.counterH + 0.275, lz + 0.012);
    counterGroup.add(bulb);

    const ledgerCover = makeMesh('teller_ledger_book', makeRoundedBox(0.18, 0.026, 0.24, 0.005, 1, 2.5), matIron);
    ledgerCover.position.set(L.baseW * 0.24, L.counterH + 0.018, -0.14);
    ledgerCover.rotation.y = 0.08;
    const ledgerPages = makeMesh('teller_ledger_pages', makeRoundedBox(0.165, 0.018, 0.225, 0.003, 1, 2.4), matPaper);
    ledgerPages.position.set(L.baseW * 0.24 + 0.004, L.counterH + 0.019, -0.14);
    ledgerPages.rotation.y = 0.08;
    counterGroup.add(ledgerCover, ledgerPages);
  }

  // Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterH, L.cageZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.01, L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.corniceTopY, L.cageZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinth, cabinetCore, countertop], {
    name: 'col_counter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([corniceLow, corniceCap, signFrame], {
    name: 'col_cage_cornice',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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