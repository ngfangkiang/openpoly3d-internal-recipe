// Asset: jeweler_velvet_display_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique glass-and-mahogany jeweler display vitrine with plush velvet risers, hinged glass lid, and sliding velvet drawer.
export const meta = {
  id: 'jeweler_velvet_display_case',
  name: 'Jeweler Velvet Display Case',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'storage_display_case', 'openable_container', 'customizable_colorway'],
  sceneTags: ['jewelry', 'velvet', 'display_case', 'vitrine', 'retail', 'boutique', 'luxury', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of hinged glass display lid for boutique signage or small props',
    interior_socket: 'Center velvet display riser inside vitrine for hero jewelry or relic pickups',
    slot_1: 'Left velvet display pad inside vitrine for rings, brooches, or small pickups',
    slot_2: 'Right velvet display pad inside vitrine for watches, bracelets, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_mahogany',
      options: ['crimson_mahogany', 'sapphire_walnut', 'emerald_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.94,
      max: 1.54,
      step: 0.10
    },
    hasJewelryCollection: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Boutique Vitrine',
      values: { colorway: 'crimson_mahogany', accentColor: '', caseWidth: 1.24, hasJewelryCollection: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'sapphire_walnut', accentColor: '', caseWidth: 0.94, hasJewelryCollection: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Showcase',
      values: { colorway: 'emerald_ebony', accentColor: '', caseWidth: 1.54, hasJewelryCollection: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Gallery Glow',
      values: { colorway: 'crimson_mahogany', accentColor: '#FF9E2C', caseWidth: 1.34, hasJewelryCollection: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Stock Counter',
      values: { colorway: 'sapphire_walnut', accentColor: '#00E5FF', caseWidth: 1.44, hasJewelryCollection: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boutique_ring_pedestal',
    'velvet_jewelry_tray',
    'brass_counter_magnifying_lamp',
    'luxury_store_mirror_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_mahogany', 'sapphire_walnut', 'emerald_ebony'], 'crimson_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.94, 1.54, 1.24);
  const hasJewelryCollection = options.hasJewelryCollection !== undefined ? Boolean(options.hasJewelryCollection) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasJewelryCollection, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_mahogany: { wood: '#6B3424', velvet: '#7C1A29', velvetTrim: '#EFE4D2', brass: '#D4A24C', silver: '#C4CED8', gem: '#FF3B6B', led: '#FFE1A8' },
    sapphire_walnut:  { wood: '#6E4C30', velvet: '#1D3566', velvetTrim: '#EDE6DA', brass: '#CFA458', silver: '#CFD8E2', gem: '#00E5FF', led: '#FFF2CC' },
    emerald_ebony:    { wood: '#353238', velvet: '#18543B', velvetTrim: '#F2E7D3', brass: '#E0B454', silver: '#D2DCE6', gem: '#3FB950', led: '#FFE8B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const caseW = caseWidth * S;
  const caseD = 0.62 * S;
  const legH = 0.22 * S;
  const basePlinthH = 0.044 * S;
  const lowerBodyH = 0.26 * S;
  const drawerBayH = 0.146 * S;
  const topCorniceH = 0.052 * S;
  const cabinetH = basePlinthH + lowerBodyH + drawerBayH + topCorniceH;
  const deckY = legH + cabinetH;
  const vitrineW = caseW - 0.04 * S;
  const vitrineD = caseD - 0.04 * S;
  const vitrineH = 0.31 * S;
  const vitrineTopY = deckY + vitrineH;
  const drawerW = caseW * 0.68;
  const drawerH = 0.128 * S;
  const drawerD = caseD - 0.11 * S;
  const drawerCenterY = legH + basePlinthH + lowerBodyH + drawerBayH * 0.5;
  const drawerStroke = 0.26 * S;
  const wallThick = 0.036 * S;

  const L = strictLayout({
    S, smooth, caseW, caseD, legH, basePlinthH, lowerBodyH, drawerBayH, topCorniceH,
    cabinetH, deckY, vitrineW, vitrineD, vitrineH, vitrineTopY,
    drawerW, drawerH, drawerD, drawerCenterY, drawerStroke, wallThick
  });

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matVelvetTrim = makeMat('mat_case_velvet_trim', 'cloth_accent', {
    color: pal.velvetTrim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSilver = makeMat('mat_case_silver', 'metal_hardware', {
    color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_case_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_velvet_trim) matByName.mat_case_velvet_trim.color.set(p.velvetTrim);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_silver) matByName.mat_case_silver.color.set(p.silver);
    if (matByName.mat_case_gem) {
      matByName.mat_case_gem.color.set(gHex);
      setDayEmissive(matByName.mat_case_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_case_gem, gHex, 1.05);
    }
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(lHex);
      setDayEmissive(matByName.mat_case_led, lHex, 0.18);
      setNightEmissive(matByName.mat_case_led, lHex, 1.55);
    }
  });

  // --- Primary Structure: Turned Legs, Brass Stretchers & Stepped Pedestal ---
  const legProfile = [
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.045 * S], [0.017 * S, 0.07 * S],
    [0.032 * S, 0.14 * S], [0.036 * S, L.legH + 0.014 * S], [0, L.legH + 0.014 * S]
  ];
  const legGeo = makeLatheProfile(legProfile, 12);
  const ferruleGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.024 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const legOffX = L.caseW * 0.5 - 0.085 * S;
  const legOffZ = L.caseD * 0.5 - 0.085 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legOffX;
      const lz = sz * legOffZ;
      const leg = markNamedPart(makeMesh(`case_leg_${tag}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`case_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      animGroup.add(leg, ferrule);
    }
    makeStrutBetween(
      `case_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
      [sx * legOffX, 0.095 * S, -legOffZ],
      [sx * legOffX, 0.095 * S, legOffZ],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
    );
  }
  makeStrutBetween('case_rear_stretcher', [-legOffX, 0.095 * S, -legOffZ], [legOffX, 0.095 * S, -legOffZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
  legGeo.dispose();
  ferruleGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.028 * S, L.basePlinthH, L.caseD + 0.028 * S, 0.012 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('case_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.legH + L.basePlinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerBodyY = L.legH + L.basePlinthH + L.lowerBodyH * 0.5;
  const lowerBodyGeo = makeRoundedBox(L.caseW - 0.008 * S, L.lowerBodyH, L.caseD - 0.008 * S, 0.012 * S, 2, L.smooth);
  const lowerBodyMesh = markNamedPart(makeMesh('case_lower_body', lowerBodyGeo, matWood));
  lowerBodyMesh.position.set(0, lowerBodyY, 0);
  animGroup.add(lowerBodyMesh);
  lowerBodyGeo.dispose();

  // Front Wainscoting Recessed Panels & Brass Boutique Plaque
  const wainscotPanelW = L.caseW * 0.28;
  const wainscotPanelH = L.lowerBodyH * 0.72;
  const wainscotGeo = makeRecessedPanel(wainscotPanelW, wainscotPanelH, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S);
  for (const sgn of [-1, 1]) {
    const wp = makeMesh(`case_front_wainscot_${sgn > 0 ? 'l' : 'r'}`, wainscotGeo, matWood);
    wp.position.set(sgn * (L.caseW * 0.32), lowerBodyY, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(wp);
  }
  wainscotGeo.dispose();

  const plaqueW = 0.28 * S;
  const plaqueH = 0.11 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, 2.5));
  const plaqueFrame = markNamedPart(makeMesh('case_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(plaqueFrame, lowerBodyMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_jeweler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1418';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BD63';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#B88936';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F7DF9E';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAISON OR', w * 0.5, h * 0.42, w - 76);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '24px Georgia, serif';
    ctx2d.fillText('FINE JEWELRY', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.32 });

  mountSurfaceDecal('case_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Upper Drawer Bay Shell (True Hollow Cavity Around Sliding Drawer)
  const sidePillarW = (L.caseW - L.drawerW - 0.024 * S) * 0.5;
  const sidePillarGeo = makeRoundedBox(sidePillarW, L.drawerBayH + 0.008 * S, L.caseD - 0.008 * S, 0.008 * S, 2, L.smooth);
  for (const sgn of [-1, 1]) {
    const pillar = makeMesh(`case_drawer_pillar_${sgn > 0 ? 'l' : 'r'}`, sidePillarGeo, matWood);
    pillar.position.set(sgn * (L.caseW * 0.5 - sidePillarW * 0.5 - 0.004 * S), L.drawerCenterY, 0);
    animGroup.add(pillar);
  }
  sidePillarGeo.dispose();

  const rearWallGeo = makeRoundedBox(L.drawerW + 0.04 * S, L.drawerBayH + 0.008 * S, L.wallThick, 0.006 * S, 1, L.smooth);
  const rearBayWall = makeMesh('case_drawer_rear_wall', rearWallGeo, matWood);
  rearBayWall.position.set(0, L.drawerCenterY, -L.caseD * 0.5 + L.wallThick * 0.5 + 0.004 * S);
  animGroup.add(rearBayWall);
  rearWallGeo.dispose();

  // Rear Service Panel & Brass Hardware (BACK 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.caseW * 0.76, L.lowerBodyH + L.drawerBayH * 0.55, 0.022 * S, 0.032 * S, 0.012 * S, 0.006 * S);
  const rearPanel = markNamedPart(makeMesh('case_rear_service_panel', rearPanelGeo, matWood));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.legH + L.basePlinthH + (L.lowerBodyH + L.drawerBayH) * 0.45, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const rh = makeMesh(`case_rear_handle_${sgn > 0 ? 'l' : 'r'}`, rearHandleGeo, matBrass);
    rh.position.set(sgn * 0.075 * S, L.legH + L.basePlinthH + L.lowerBodyH * 0.65, -L.caseD * 0.5 - 0.020 * S);
    animGroup.add(rh);
  }
  rearHandleGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 12);
  const rearGrommet = makeMesh('case_rear_power_grommet', grommetGeo, matBrass);
  rearGrommet.rotation.x = -Math.PI * 0.5;
  rearGrommet.position.set(-L.caseW * 0.30, L.legH + L.basePlinthH + 0.07 * S, -L.caseD * 0.5 - 0.008 * S);
  animGroup.add(rearGrommet);
  grommetGeo.dispose();

  // Top Counter Cornice & Brass Trim Molding
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.032 * S, L.topCorniceH, L.caseD + 0.032 * S, 0.014 * S, 2, L.smooth));
  const corniceMesh = markNamedPart(makeMesh('case_counter_cornice', corniceGeo, matWood));
  corniceMesh.position.set(0, L.deckY - L.topCorniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const brassBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.040 * S, 0.012 * S, L.caseD + 0.040 * S, 0.004 * S, 1, 2.6));
  const brassBand = makeMesh('case_cornice_brass_trim', brassBandGeo, matBrass);
  brassBand.position.set(0, L.deckY - L.topCorniceH + 0.010 * S, 0);
  animGroup.add(brassBand);
  brassBandGeo.dispose();

  // --- Sliding Velvet Accessory Drawer (prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_velvet_pivot', animGroup, [0, L.drawerCenterY, L.caseD * 0.5 - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('case_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.044 * S, 0.016 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.4);
  const drawerLiner = makeMesh('case_drawer_velvet_liner', drawerLinerGeo, matVelvet);
  drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
  drawerOff.add(drawerLiner);
  drawerLinerGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smooth));
  const drawerFront = makeMesh('case_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.006 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('case_drawer_brass_pull', pullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerPull);
  pullGeo.dispose();

  // Velvet ring rolls inside drawer
  const rollGeo = makeRoundedBox(L.drawerW * 0.24, 0.028 * S, L.drawerD * 0.62, 0.012 * S, 2, 2.2);
  for (const sgn of [-1, 0, 1]) {
    const roll = makeMesh(`drawer_velvet_roll_${sgn + 2}`, rollGeo, sgn === 0 ? matVelvetTrim : matVelvet);
    roll.position.set(sgn * (L.drawerW * 0.27), -L.drawerH * 0.14, -L.drawerD * 0.48);
    drawerOff.add(roll);
  }
  rollGeo.dispose();

  // --- Interior Velvet Display Deck & Stepped Risers ---
  const trayGeo = makeRecessedPanel(L.vitrineW - 0.022 * S, 0.036 * S, L.vitrineD - 0.022 * S, 0.022 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
  const velvetDeck = markNamedPart(makeMesh('vitrine_velvet_deck', trayGeo, matVelvet));
  velvetDeck.position.set(0, L.deckY + 0.014 * S, 0);
  animGroup.add(velvetDeck);
  trayGeo.dispose();

  const riserRearW = L.vitrineW * 0.78;
  const riserRearD = L.vitrineD * 0.34;
  const riserRearH = 0.048 * S;
  const riserRearGeo = makeRoundedBox(riserRearW, riserRearH, riserRearD, 0.010 * S, 2, 2.25);
  const riserRear = markNamedPart(makeMesh('vitrine_velvet_riser_rear', riserRearGeo, matVelvet));
  riserRear.position.set(0, L.deckY + 0.016 * S + riserRearH * 0.5, -L.vitrineD * 0.18);
  animGroup.add(riserRear);
  riserRearGeo.dispose();

  const riserTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(riserRearW + 0.012 * S, 0.008 * S, riserRearD + 0.012 * S, 0.003 * S, 1, 2.6));
  const riserTrim = makeMesh('vitrine_riser_brass_trim', riserTrimGeo, matBrass);
  riserTrim.position.set(0, L.deckY + 0.022 * S, -L.vitrineD * 0.18);
  animGroup.add(riserTrim);
  riserTrimGeo.dispose();

  // --- Brass Vitrine Mullions & Stationary Glass Walls ---
  const mullionW = 0.022 * S;
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(mullionW, L.vitrineH, mullionW, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const m = makeMesh(`vitrine_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matBrass);
      m.position.set(sx * (L.vitrineW * 0.5 - mullionW * 0.5), L.deckY + L.vitrineH * 0.5, sz * (L.vitrineD * 0.5 - mullionW * 0.5));
      animGroup.add(m);
    }
  }
  mullionGeo.dispose();

  const glassThick = 0.006 * S;
  const glassFrontGeo = makeRoundedBox(L.vitrineW - mullionW * 2.1, L.vitrineH - 0.018 * S, glassThick, 0.002 * S, 1, 2.8);
  const glassFront = markNamedPart(makeMesh('vitrine_glass_front', glassFrontGeo, matGlass, false));
  glassFront.position.set(0, L.deckY + L.vitrineH * 0.5, L.vitrineD * 0.5 - mullionW * 0.5);
  const glassRear = makeMesh('vitrine_glass_rear', glassFrontGeo, matGlass, false);
  glassRear.position.set(0, L.deckY + L.vitrineH * 0.5, -L.vitrineD * 0.5 + mullionW * 0.5);
  animGroup.add(glassFront, glassRear);
  glassFrontGeo.dispose();

  const glassSideGeo = makeRoundedBox(glassThick, L.vitrineH - 0.018 * S, L.vitrineD - mullionW * 2.1, 0.002 * S, 1, 2.8);
  for (const sgn of [-1, 1]) {
    const gs = makeMesh(`vitrine_glass_side_${sgn > 0 ? 'l' : 'r'}`, glassSideGeo, matGlass, false);
    gs.position.set(sgn * (L.vitrineW * 0.5 - mullionW * 0.5), L.deckY + L.vitrineH * 0.5, 0);
    animGroup.add(gs);
  }
  glassSideGeo.dispose();

  // --- Hinged Top Glass Lid (lid_pivot at Upper-Rear Rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vitrineTopY, -L.vitrineD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const frameThick = 0.024 * S;
  const frameH = 0.022 * S;
  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.012 * S, frameH, frameThick, 0.005 * S, 1, 2.6));
  const lidFrontRail = markNamedPart(makeMesh('vitrine_lid_front_rail', railFBGeo, matBrass));
  lidFrontRail.position.set(0, frameH * 0.5, L.vitrineD - frameThick * 0.5 + 0.004 * S);
  const lidRearRail = makeMesh('vitrine_lid_rear_rail', railFBGeo, matBrass);
  lidRearRail.position.set(0, frameH * 0.5, frameThick * 0.5 - 0.004 * S);
  lidOffset.add(lidFrontRail, lidRearRail);
  railFBGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, frameH, L.vitrineD - frameThick * 1.9, 0.005 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const sr = makeMesh(`vitrine_lid_side_rail_${sgn > 0 ? 'l' : 'r'}`, railSideGeo, matBrass);
    sr.position.set(sgn * (L.vitrineW * 0.5 - frameThick * 0.5 + 0.004 * S), frameH * 0.5, L.vitrineD * 0.5);
    lidOffset.add(sr);
  }
  railSideGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.vitrineW - frameThick * 1.8, glassThick, L.vitrineD - frameThick * 1.8, 0.002 * S, 1, 2.8);
  const lidGlass = markNamedPart(makeMesh('vitrine_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, frameH * 0.55, L.vitrineD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  // Localized Warm Gallery LED Strip Under Front Lid Rail
  const ledStripGeo = makeRoundedBox(L.vitrineW * 0.72, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('vitrine_gallery_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, 0.004 * S, L.vitrineD - frameThick - 0.008 * S);
  lidOffset.add(ledStrip);
  ledStripGeo.dispose();

  // Rear Hinges & Front Lift Clasp
  const hingeGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.056 * S], [0, 0.056 * S]], 10);
  for (const sgn of [-1, 1]) {
    const hinge = makeMesh(`vitrine_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sgn * (L.vitrineW * 0.30) + 0.028 * S, 0.004 * S, -0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const lidClasp = makeMesh('vitrine_lid_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, frameH * 0.45, L.vitrineD + 0.012 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // --- Structure Knob: Curated Jewelry Collection Inside Vitrine ---
  if (hasJewelryCollection) {
    const riserTopY = L.deckY + 0.016 * S + riserRearH;
    const deckFloorY = L.deckY + 0.020 * S;

    // 1. Centerpiece Velvet Necklace Bust
    const bustGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.018 * S], [0.024 * S, 0.045 * S],
      [0.068 * S, 0.115 * S], [0.062 * S, 0.145 * S], [0.032 * S, 0.175 * S],
      [0.028 * S, 0.205 * S], [0, 0.210 * S]
    ], 14, [1.15, 1.0, 0.68]);
    const necklaceBust = markNamedPart(makeMesh('jewelry_necklace_bust', bustGeo, matVelvetTrim));
    necklaceBust.position.set(0, riserTopY - 0.004 * S, -L.vitrineD * 0.18);
    animGroup.add(necklaceBust);
    bustGeo.dispose();

    const chainPts = [
      [-0.036 * S, riserTopY + 0.165 * S, -L.vitrineD * 0.18 + 0.012 * S],
      [-0.042 * S, riserTopY + 0.125 * S, -L.vitrineD * 0.18 + 0.042 * S],
      [0,          riserTopY + 0.095 * S, -L.vitrineD * 0.18 + 0.052 * S],
      [0.042 * S,  riserTopY + 0.125 * S, -L.vitrineD * 0.18 + 0.042 * S],
      [0.036 * S,  riserTopY + 0.165 * S, -L.vitrineD * 0.18 + 0.012 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0055 * S, 16, 8);
    const necklaceChain = makeMesh('jewelry_gold_necklace', chainGeo, matBrass);
    animGroup.add(necklaceChain);
    chainGeo.dispose();

    const pendantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const pendant = markNamedPart(makeMesh('jewelry_pendant_gem', pendantGeo, matGem, false));
    pendant.scale.set(0.85, 1.25, 0.65);
    pendant.position.set(0, riserTopY + 0.082 * S, -L.vitrineD * 0.18 + 0.055 * S);
    animGroup.add(pendant);
    pendantGeo.dispose();

    // 2. Side Velvet Cushions with Gold & Silver Rings
    const pillowGeo = makeRoundedBox(0.14 * S, 0.042 * S, 0.12 * S, 0.018 * S, 2, 2.2);
    const ringBandGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
    const smallGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0)));

    for (const [idx, sx] of [[-1, -1], [1, 1]].entries()) {
      const px = sx * (L.vitrineW * 0.28);
      const pz = -L.vitrineD * 0.16;
      const tiltY = (rand() - 0.5) * 0.10;
      const pillow = makeMesh(`jewelry_velvet_pillow_${idx + 1}`, pillowGeo, matVelvetTrim);
      pillow.position.set(px, riserTopY + 0.016 * S, pz);
      pillow.rotation.set(0.18, tiltY, 0);
      animGroup.add(pillow);

      const band = makeMesh(`jewelry_ring_band_${idx + 1}`, ringBandGeo, idx === 0 ? matBrass : matSilver);
      band.position.set(px, riserTopY + 0.044 * S, pz + 0.006 * S);
      band.rotation.set(0.18, tiltY + 0.25, 0);
      animGroup.add(band);

      const rGem = makeMesh(`jewelry_ring_gem_${idx + 1}`, smallGemGeo, matGem, false);
      rGem.position.set(px, riserTopY + 0.062 * S, pz + 0.009 * S);
      animGroup.add(rGem);
    }
    pillowGeo.dispose();
    ringBandGeo.dispose();

    // 3. Front Velvet Ring Tray & Watch Cushion
    const frontTrayGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.13 * S, 0.008 * S, 2, 2.3);
    const frontTray = makeMesh('jewelry_front_ring_tray', frontTrayGeo, matVelvetTrim);
    frontTray.position.set(-L.vitrineW * 0.22, deckFloorY + 0.014 * S, L.vitrineD * 0.20);
    frontTray.rotation.set(0.10, 0.08, 0);
    animGroup.add(frontTray);
    frontTrayGeo.dispose();

    for (const [ri, rx] of [[-0.06, -0.06], [0, 0], [0.06, 0.06]].entries()) {
      const gem = makeMesh(`jewelry_tray_gem_${ri + 1}`, smallGemGeo, ri === 1 ? matGem : matSilver, false);
      gem.position.set(-L.vitrineW * 0.22 + rx * S, deckFloorY + 0.032 * S, L.vitrineD * 0.20);
      animGroup.add(gem);
    }
    smallGemGeo.dispose();

    const watchCushionGeo = makeRoundedBox(0.13 * S, 0.048 * S, 0.095 * S, 0.020 * S, 2, 2.2);
    const watchCushion = makeMesh('jewelry_watch_cushion', watchCushionGeo, matVelvetTrim);
    watchCushion.position.set(L.vitrineW * 0.22, deckFloorY + 0.022 * S, L.vitrineD * 0.20);
    watchCushion.rotation.set(0.14, -0.12, 0);
    animGroup.add(watchCushion);
    watchCushionGeo.dispose();

    const watchBezelGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const watchBezel = makeMesh('jewelry_boutique_watch', watchBezelGeo, matBrass);
    watchBezel.position.set(L.vitrineW * 0.22, deckFloorY + 0.044 * S, L.vitrineD * 0.205);
    watchBezel.rotation.set(0.14, -0.12, 0);
    animGroup.add(watchBezel);
    watchBezelGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('tabletop_center', lidOffset, [0, frameH, L.vitrineD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.075 * S, -L.vitrineD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.vitrineW * 0.28, L.deckY + 0.055 * S, L.vitrineD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.vitrineW * 0.28, L.deckY + 0.055 * S, L.vitrineD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_jeweler_display_case',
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