// Asset: steampunk_patisserie_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Glass-Domed Steampunk Patisserie Display — hinged bell cloche, rotating tiered stand, sliding pastry tray, brass gearwork.

export const meta = {
  id: 'steampunk_patisserie_display',
  name: 'Glass-Domed Steampunk Patisserie Display',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['storage_display_case', 'openable_dome', 'openable_drawer', 'rotating_carousel', 'customizable_colorway'],
  sceneTags: ['steampunk', 'patisserie', 'bakery', 'display_case', 'glass_dome', 'brass', 'retail', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of lower rotating patisserie platter inside the glass dome for cakes or plated pastries',
    interior_socket: 'Inside sliding front pastry tray drawer for extra treats or serving tongs',
    top_stack: 'Crown finial apex of the hinged glass dome for small price tags or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'verdigris_copper', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.16,
      step: 0.04
    },
    hasUpperTier: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Brass Patisserie',
      values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 0.96, hasUpperTier: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Tier Cloche',
      values: { colorway: 'verdigris_copper', accentColor: '', widthSpan: 0.80, hasUpperTier: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase',
      values: { colorway: 'obsidian_gold', accentColor: '', widthSpan: 1.16, hasUpperTier: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Edison Glow',
      values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.00, hasUpperTier: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Verdigris Counter',
      values: { colorway: 'verdigris_copper', accentColor: '#00E5FF', widthSpan: 1.08, hasUpperTier: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'steampunk_espresso_boiler',
    'brass_patisserie_cash_register',
    'victorian_bistro_table_set',
    'clockwork_bakery_signboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'verdigris_copper', 'obsidian_gold'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.80, 1.16, 0.96);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasUpperTier, openAmount, nightMode, scale: scaleVal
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
    mahogany_brass:   { wood: '#6B3622', marble: '#F3ECE0', brass: '#D4A24C', copper: '#B86538', iron: '#343A42', glass: '#A8DFF5', frosting: '#FFF4E6', berry: '#C93B4B', glow: '#FF9E2C' },
    verdigris_copper: { wood: '#355A56', marble: '#EDEAE2', brass: '#C99A4E', copper: '#C47347', iron: '#2C343A', glass: '#9CE0E8', frosting: '#FCE9F1', berry: '#D6456B', glow: '#FFD166' },
    obsidian_gold:    { wood: '#2E313A', marble: '#E4E0D8', brass: '#E2B44F', copper: '#9F6442', iron: '#1E2229', glass: '#B5D8F2', frosting: '#F5E6CA', berry: '#B82E42', glow: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = widthSpan * S;
  const baseD = Math.max(0.66, widthSpan * 0.74) * S;
  const footH = 0.075 * S;
  const plinthH = 0.065 * S;
  const cabH = 0.59 * S;
  const topThick = 0.050 * S;
  const counterY = footH + plinthH + cabH + topThick;
  const collarH = 0.036 * S;
  const domeBaseY = counterY + collarH;
  const rDome = Math.min(baseW * 0.39, baseD * 0.41);
  const domeH = (hasUpperTier ? 0.58 : 0.44) * S;
  const finialH = 0.095 * S;
  const rPlatter1 = rDome * 0.76;
  const rPlatter2 = rDome * 0.50;
  const tier1Y = counterY + 0.075 * S;
  const tier2Y = counterY + 0.275 * S;
  const drawerW = baseW * 0.56;
  const drawerH = 0.135 * S;
  const drawerD = baseD * 0.62;
  const drawerY = footH + plinthH + cabH - drawerH * 0.5 - 0.055 * S;
  const drawerStroke = 0.26 * S;
  const plaqueW = baseW * 0.46;
  const plaqueH = 0.145 * S;
  const rGearMain = 0.115 * S;
  const rGearPinion = 0.062 * S;
  const gearY = footH + plinthH + cabH * 0.48;
  const rGauge = 0.064 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, cabH, topThick, counterY,
    collarH, domeBaseY, rDome, domeH, finialH,
    rPlatter1, rPlatter2, tier1Y, tier2Y,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    plaqueW, plaqueH, rGearMain, rGearPinion, gearY, rGauge
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_patisserie_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matMarble = makeMat('mat_patisserie_marble', 'stone_mineral', {
    color: pal.marble, roughness: 0.36, metalness: 0.04, microKind: 'stone'
  });
  const matBrass = makeMat('mat_patisserie_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_patisserie_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_patisserie_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_patisserie_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
    clearcoat: 0.85, clearcoatRoughness: 0.08, renderOrder: 6
  });
  const matPastry = makeMat('mat_patisserie_pastry', 'primary_surface', {
    color: '#D99B52', roughness: 0.78, metalness: 0.0, microKind: 'cork'
  });
  const matFrosting = makeMat('mat_patisserie_frosting', 'secondary_trim', {
    color: pal.frosting, roughness: 0.44, metalness: 0.02
  });
  const matBerry = makeMat('mat_patisserie_berry', 'cloth_accent', {
    color: pal.berry, roughness: 0.20, metalness: 0.04
  });
  const matPistachio = makeMat('mat_patisserie_pistachio', 'organic_skin', {
    color: '#93C47D', roughness: 0.52, metalness: 0.0
  });
  const matBulb = makeMat('mat_patisserie_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_patisserie_wood) matByName.mat_patisserie_wood.color.set(p.wood);
    if (matByName.mat_patisserie_marble) matByName.mat_patisserie_marble.color.set(p.marble);
    if (matByName.mat_patisserie_brass) matByName.mat_patisserie_brass.color.set(p.brass);
    if (matByName.mat_patisserie_copper) matByName.mat_patisserie_copper.color.set(p.copper);
    if (matByName.mat_patisserie_iron) matByName.mat_patisserie_iron.color.set(p.iron);
    if (matByName.mat_patisserie_glass) matByName.mat_patisserie_glass.color.set(p.glass);
    if (matByName.mat_patisserie_frosting) matByName.mat_patisserie_frosting.color.set(p.frosting);
    if (matByName.mat_patisserie_berry) matByName.mat_patisserie_berry.color.set(p.berry);
    if (matByName.mat_patisserie_bulb) {
      matByName.mat_patisserie_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_patisserie_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_patisserie_bulb, gHex, 1.55);
    }
  });

  // 1. Turned Feet, Plinth & Cabinet Core
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.036 * S, 0.022 * S], [0.024 * S, 0.048 * S],
    [0.038 * S, L.footH], [0, L.footH]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.042 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.085 * S);
      const fz = sz * (L.baseD * 0.5 - 0.085 * S);
      const foot = makeMesh(`display_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, 0, fz);
      const fCollar = makeMesh(`display_foot_collar_${tag}`, footCollarGeo, matBrass);
      fCollar.position.set(fx, L.footH - 0.014 * S, fz);
      animGroup.add(foot, fCollar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW + 0.036 * S, L.plinthH, L.baseD + 0.036 * S, 0.014 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('display_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cabGeo = makeRoundedBox(L.baseW, L.cabH, L.baseD, 0.018 * S, 2, smoothVal);
  const cabMesh = markNamedPart(makeMesh('display_cabinet_body', cabGeo, matWood));
  cabMesh.position.set(0, L.footH + L.plinthH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Corner brass pilasters + chunky rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.cabH + 0.012 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.baseW * 0.5 - 0.014 * S);
      const pz = sz * (L.baseD * 0.5 - 0.014 * S);
      const pil = makeMesh(`display_pilaster_${tag}`, pilasterGeo, matBrass);
      pil.position.set(px, L.footH + L.plinthH + L.cabH * 0.5, pz);
      animGroup.add(pil);
      for (const [ri, ry] of [L.footH + L.plinthH + 0.08 * S, L.footH + L.plinthH + L.cabH - 0.08 * S].entries()) {
        const riv = makeMesh(`display_rivet_${tag}_${ri}`, rivetGeo, matCopper);
        riv.position.set(px + sx * 0.018 * S, ry, pz + sz * 0.024 * S);
        animGroup.add(riv);
      }
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Front recessed wainscoting panel & brass patisserie plaque
  const frontWainscotH = L.cabH - L.drawerH - 0.13 * S;
  const frontWainscotY = L.footH + L.plinthH + frontWainscotH * 0.5 + 0.035 * S;
  const frontPanelGeo = makeRecessedPanel(L.baseW - 0.15 * S, frontWainscotH, 0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('display_front_wainscot', frontPanelGeo, matWood));
  frontPanel.position.set(0, frontWainscotY, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('display_front_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_patisserie_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#B86538';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#F7D774';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#E8C49A';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('AETHER & STEAM', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('display_plaque_text', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sliding Front Pastry Tray Drawer (Prismatic Slide)
  const drawerRecessGeo = makeRecessedPanel(L.drawerW + 0.024 * S, L.drawerH + 0.020 * S, 0.040 * S, 0.016 * S, 0.026 * S, 0.005 * S, { upAxis: '+z' });
  const drawerRecess = makeMesh('display_drawer_bezel', drawerRecessGeo, matIron);
  drawerRecess.position.set(0, L.drawerY, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(drawerRecess);
  drawerRecessGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.drawerY, L.baseD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH - 0.012 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('display_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH, 0.022 * S, 0.007 * S, 2, 2.6));
  const drawerFront = makeMesh('display_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('display_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose();
  drawerFrontGeo.dispose();
  drawerPullGeo.dispose();

  // 3. Marble Countertop Slab & Sculpted Brass Dome Collar
  const marbleGeo = makeRoundedBox(L.baseW + 0.060 * S, L.topThick, L.baseD + 0.060 * S, 0.016 * S, 2, smoothVal);
  const marbleTop = markNamedPart(makeMesh('display_marble_top', marbleGeo, matMarble));
  marbleTop.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(marbleTop);
  marbleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rDome + 0.036 * S, 0], [L.rDome + 0.038 * S, L.collarH * 0.45],
    [L.rDome + 0.022 * S, L.collarH], [L.rDome - 0.012 * S, L.collarH],
    [L.rDome - 0.016 * S, 0.008 * S], [0, 0.008 * S]
  ], 24);
  const domeCollar = markNamedPart(makeMesh('display_dome_collar', collarGeo, matBrass));
  domeCollar.position.set(0, L.counterY - 0.004 * S, 0);
  animGroup.add(domeCollar);
  collarGeo.dispose();

  // 4. Steampunk Side Gear Train (+X), Pressure Gauge & Valve (-X), and Rear Boiler (-Z)
  const gearMainPivot = markNamedPart(mountPivotAtLocal('gear_main_pivot', animGroup, [L.baseW * 0.5 + 0.022 * S, L.gearY, 0.02 * S], {
    role: 'gear_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'x' }
  }));
  const gearMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGearMain, L.rGearMain * 0.78, 0.46),
    0.026 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const gearMainMesh = markNamedPart(makeMesh('display_gear_main', gearMainGeo, matBrass));
  const gearHubMesh = makeMesh('display_gear_hub', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.044 * S, 10), matIron);
  gearHubMesh.rotation.z = Math.PI * 0.5;
  gearMainPivot.add(gearMainMesh, gearHubMesh);
  gearMainGeo.dispose();

  const gearPinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, L.rGearPinion, L.rGearPinion * 0.72, 0.48),
    0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const gearPinion = makeMesh('display_gear_pinion', gearPinionGeo, matCopper);
  gearPinion.position.set(L.baseW * 0.5 + 0.020 * S, L.gearY + L.rGearMain + L.rGearPinion * 0.74, -0.08 * S);
  animGroup.add(gearPinion);
  gearPinionGeo.dispose();

  // Copper steam pipe bridge along +X
  const sidePipePts = [
    [L.baseW * 0.5 + 0.028 * S, L.footH + L.plinthH + 0.08 * S, -L.baseD * 0.30],
    [L.baseW * 0.5 + 0.036 * S, L.footH + L.plinthH + 0.08 * S, L.baseD * 0.24],
    [L.baseW * 0.5 + 0.036 * S, L.counterY - 0.12 * S, L.baseD * 0.24],
    [L.baseW * 0.5 - 0.02 * S, L.counterY - 0.12 * S, L.baseD * 0.24]
  ];
  const sidePipe = makeMesh('display_side_pipe_l', makeTaperedTube(sidePipePts, 0.015 * S, 14, 8), matCopper);
  animGroup.add(sidePipe);

  // Pressure gauge + brass valve on -X side
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.016 * S],
    [L.rGauge * 0.94, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('display_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = Math.PI * 0.5;
  gaugeBezel.position.set(-L.baseW * 0.5 - 0.004 * S, L.gearY + 0.06 * S, 0.06 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_patisserie_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#343A42';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2B2F36';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.70, cy + Math.sin(a) * rad * 0.70);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
  mountSurfaceDecal('display_gauge_face', gaugeBezel, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const valveStem = makeStrutBetween(
    'display_valve_stem',
    [-L.baseW * 0.5 + 0.015 * S, L.gearY - 0.11 * S, -0.08 * S],
    [-L.baseW * 0.5 - 0.055 * S, L.gearY - 0.11 * S, -0.08 * S],
    0.012 * S, matCopper, { parent: animGroup }
  );
  const valveWheel = makeMesh('display_valve_wheel', new THREE.TorusGeometry(0.052 * S, 0.009 * S, 8, 14), matBerry);
  valveWheel.rotation.y = Math.PI * 0.5;
  valveWheel.position.set(-L.baseW * 0.5 - 0.058 * S, L.gearY - 0.11 * S, -0.08 * S);
  animGroup.add(valveWheel);

  // Rear (-Z) recessed louver service panel, horizontal copper boiler & side-offset steam stack (clear of lid sweep!)
  const rearPanelGeo = makeRecessedPanel(L.baseW - 0.18 * S, L.cabH - 0.14 * S, 0.036 * S, 0.030 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('display_rear_service_panel', rearPanelGeo, matIron));
  rearPanel.position.set(0, L.footH + L.plinthH + L.cabH * 0.5, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const boilerGeo = makeLatheProfile([
    [0, -0.18 * S], [0.068 * S, -0.17 * S], [0.076 * S, -0.13 * S],
    [0.076 * S, 0.13 * S], [0.068 * S, 0.17 * S], [0, 0.18 * S]
  ], 14);
  const rearBoiler = markNamedPart(makeMesh('display_rear_boiler', boilerGeo, matCopper));
  rearBoiler.rotation.z = Math.PI * 0.5;
  rearBoiler.position.set(0, L.footH + L.plinthH + 0.16 * S, -L.baseD * 0.5 - 0.055 * S);
  animGroup.add(rearBoiler);
  boilerGeo.dispose();

  for (const bx of [-0.11 * S, 0.11 * S]) {
    makeStrutBetween(
      `display_boiler_bracket_${bx > 0 ? 'l' : 'r'}`,
      [bx, L.footH + L.plinthH + 0.16 * S, -L.baseD * 0.5 + 0.015 * S],
      [bx, L.footH + L.plinthH + 0.16 * S, -L.baseD * 0.5 - 0.062 * S],
      0.014 * S, matBrass, { parent: animGroup }
    );
  }

  // Side-offset vertical copper steam flue on -X rear corner (strictly outside ±rDome hinge corridor)
  const flueX = -L.baseW * 0.44;
  const flueZ = -L.baseD * 0.36;
  const flueBaseY = L.counterY - 0.01 * S;
  const flueH = 0.34 * S;
  const flueGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.026 * S, 0.04 * S], [0.024 * S, flueH - 0.05 * S],
    [0.040 * S, flueH - 0.02 * S], [0.032 * S, flueH], [0, flueH]
  ], 12);
  const steamFlue = markNamedPart(makeMesh('display_steam_flue', flueGeo, matCopper));
  steamFlue.position.set(flueX, flueBaseY, flueZ);
  animGroup.add(steamFlue);
  flueGeo.dispose();

  // Twin Front-Corner Brass Edison Sconces (strictly outside ±rDome)
  const sconceBaseGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.034 * S, 0.028 * S], [0.018 * S, 0.055 * S], [0, 0.055 * S]
  ], 10);
  const bulbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const cageGeo = new THREE.TorusGeometry(0.034 * S, 0.005 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.baseW * 0.44);
    const lz = L.baseD * 0.34;
    const sBase = makeMesh(`display_sconce_base_${tag}`, sconceBaseGeo, matBrass);
    sBase.position.set(lx, L.counterY - 0.006 * S, lz);
    const sBulb = makeMesh(`display_sconce_bulb_${tag}`, bulbGeo, matBulb, false);
    sBulb.position.set(lx, L.counterY + 0.072 * S, lz);
    const sCage = makeMesh(`display_sconce_cage_${tag}`, cageGeo, matIron);
    sCage.position.set(lx, L.counterY + 0.072 * S, lz);
    animGroup.add(sBase, sBulb, sCage);
  }
  sconceBaseGeo.dispose();
  bulbGeo.dispose();
  cageGeo.dispose();

  // 5. Rotating Patisserie Carousel & Sculpted Pastries
  const carouselPivot = markNamedPart(mountPivotAtLocal('carousel_pivot', animGroup, [0, L.counterY, 0], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y' }
  }));

  const stemH = hasUpperTier ? (L.tier2Y - L.counterY) : (L.tier1Y - L.counterY);
  const stemGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.048 * S, 0.035 * S], [0.022 * S, 0.065 * S],
    [0.030 * S, stemH * 0.55], [0.020 * S, stemH], [0, stemH]
  ], 14);
  const carouselStem = markNamedPart(makeMesh('carousel_brass_stem', stemGeo, matBrass));
  carouselPivot.add(carouselStem);
  stemGeo.dispose();

  const platter1Geo = makeLatheProfile([
    [0, 0], [L.rPlatter1 * 0.72, 0], [L.rPlatter1, 0.018 * S],
    [L.rPlatter1 * 0.96, 0.026 * S], [0, 0.020 * S]
  ], 20);
  const platter1 = markNamedPart(makeMesh('carousel_platter_lower', platter1Geo, matMarble));
  platter1.position.set(0, L.tier1Y - L.counterY - 0.016 * S, 0);
  carouselPivot.add(platter1);
  platter1Geo.dispose();

  // Lower tier pastries: Macarons + Golden Croissants arranged radially
  const macGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0.004 * S], [0.034 * S, 0.014 * S],
    [0.028 * S, 0.020 * S], [0.034 * S, 0.026 * S], [0.030 * S, 0.036 * S], [0, 0.038 * S]
  ], 10);
  const pastryBaseY = L.tier1Y - L.counterY + 0.004 * S;
  const rOrbit = L.rPlatter1 * 0.62;
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + 0.35;
    const mMat = i % 2 === 0 ? matBerry : matPistachio;
    const mac = makeMesh(`pastry_macaron_${i + 1}`, macGeo, mMat);
    mac.position.set(Math.cos(ang) * rOrbit, pastryBaseY, Math.sin(ang) * rOrbit);
    carouselPivot.add(mac);
  }
  macGeo.dispose();

  const croissantPts = [
    [-0.044 * S, 0.014 * S, 0.018 * S],
    [-0.022 * S, 0.024 * S, -0.010 * S],
    [0, 0.028 * S, -0.018 * S],
    [0.022 * S, 0.024 * S, -0.010 * S],
    [0.044 * S, 0.014 * S, 0.018 * S]
  ];
  const croissantGeo = makeTaperedTube(croissantPts, [0.009 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.009 * S], 10, 7);
  for (let i = 0; i < 2; i++) {
    const ang = i * Math.PI + 1.15;
    const cr = makeMesh(`pastry_croissant_${i + 1}`, croissantGeo, matPastry);
    cr.position.set(Math.cos(ang) * rOrbit * 0.92, pastryBaseY, Math.sin(ang) * rOrbit * 0.92);
    cr.rotation.y = -ang + Math.PI * 0.5;
    carouselPivot.add(cr);
  }
  croissantGeo.dispose();

  // Centerpiece Layer Cake (placed on upper tier if hasUpperTier, otherwise on lower platter center)
  const cakeHostY = hasUpperTier ? (L.tier2Y - L.counterY + 0.004 * S) : pastryBaseY;
  if (hasUpperTier) {
    const platter2Geo = makeLatheProfile([
      [0, 0], [L.rPlatter2 * 0.72, 0], [L.rPlatter2, 0.016 * S],
      [L.rPlatter2 * 0.96, 0.022 * S], [0, 0.018 * S]
    ], 18);
    const platter2 = markNamedPart(makeMesh('carousel_platter_upper', platter2Geo, matBrass));
    platter2.position.set(0, L.tier2Y - L.counterY - 0.014 * S, 0);
    carouselPivot.add(platter2);
    platter2Geo.dispose();
  }

  const rCake = (hasUpperTier ? L.rPlatter2 : L.rPlatter1 * 0.56) * 0.74;
  const cakeH = 0.095 * S;
  const cakeSpongeGeo = makeLatheProfile([
    [0, 0], [rCake, 0], [rCake * 1.02, cakeH * 0.45], [rCake, cakeH], [0, cakeH]
  ], 16);
  const cakeSponge = markNamedPart(makeMesh('pastry_hero_cake', cakeSpongeGeo, matPastry));
  cakeSponge.position.set(0, cakeHostY, 0);
  const cakeFrostGeo = makeLatheProfile([
    [0, cakeH * 0.72], [rCake * 1.05, cakeH * 0.72], [rCake * 1.06, cakeH * 0.98],
    [rCake * 0.94, cakeH * 1.12], [0, cakeH * 1.14]
  ], 16);
  const cakeFrost = makeMesh('pastry_cake_frosting', cakeFrostGeo, matFrosting);
  cakeFrost.position.set(0, cakeHostY, 0);
  const swirlGeo = makeSmoothBlob(rCake * 0.28, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleY: 0.85, seed: 11 });
  const cakeSwirl = makeMesh('pastry_cake_swirl', swirlGeo, matFrosting);
  cakeSwirl.position.set(0, cakeHostY + cakeH * 1.24, 0);
  const berryGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const cakeTopBerry = makeMesh('pastry_cake_cherry', berryGeo, matBerry);
  cakeTopBerry.position.set(0, cakeHostY + cakeH * 1.46, 0);
  carouselPivot.add(cakeSponge, cakeFrost, cakeSwirl, cakeTopBerry);
  cakeSpongeGeo.dispose();
  cakeFrostGeo.dispose();
  swirlGeo.dispose();
  berryGeo.dispose();

  // 6. Hinged Glass Dome Cloche (lid_pivot at upper-rear rim z = -rDome, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.domeBaseY, -L.rDome], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  // Rear brass hinge knuckles bridging collar to lid_pivot
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.088 * S, 10);
  const hingeKnuckle = makeMesh('dome_hinge_knuckle', knuckleGeo, matBrass);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.domeBaseY, -L.rDome - 0.012 * S);
  animGroup.add(hingeKnuckle);
  knuckleGeo.dispose();

  // Watertight hollow bell-shaped glass dome (inner wall down -> bottom lip -> outer wall up)
  const wallT = 0.010 * S;
  const domePts = [];
  const domeSteps = 10;
  for (let i = 0; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    const r = Math.max(0, (L.rDome - wallT) * Math.sin(ang));
    const y = (L.domeH - wallT) * Math.pow(Math.cos(ang), 0.72);
    domePts.push([r, y]);
  }
  for (let i = domeSteps; i >= 0; i--) {
    const t = i / domeSteps;
    const ang = t * Math.PI * 0.5;
    const r = i === 0 ? 0 : L.rDome * Math.sin(ang);
    const y = L.domeH * Math.pow(Math.cos(ang), 0.72);
    domePts.push([r, y]);
  }
  const domeGeo = makeLatheProfile(domePts, 24);
  const domeGlass = markNamedPart(makeMesh('display_glass_dome', domeGeo, matGlass, false));
  domeGlass.position.set(0, 0, L.rDome);
  lidOffset.add(domeGlass);
  domeGeo.dispose();

  // Brass lower rim band on moving dome
  const rimBandGeo = new THREE.TorusGeometry(L.rDome + 0.004 * S, 0.012 * S, 8, 24);
  const domeRimBand = makeMesh('dome_brass_rim', rimBandGeo, matBrass);
  domeRimBand.rotation.x = Math.PI * 0.5;
  domeRimBand.position.set(0, 0.006 * S, L.rDome);
  lidOffset.add(domeRimBand);
  rimBandGeo.dispose();

  // 4 Sculpted brass meridian ribs arching up the glass dome
  for (let ri = 0; ri < 4; ri++) {
    const az = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
    const ribPts = [];
    for (let s = 0; s <= 8; s++) {
      const ang = (1 - s / 8) * Math.PI * 0.5;
      const r = (L.rDome + 0.006 * S) * Math.sin(ang);
      const y = (L.domeH + 0.004 * S) * Math.pow(Math.cos(ang), 0.72);
      ribPts.push([Math.cos(az) * r, y, L.rDome + Math.sin(az) * r]);
    }
    const ribMesh = makeMesh(`dome_brass_rib_${ri + 1}`, makeTaperedTube(ribPts, 0.009 * S, 10, 6), matBrass);
    lidOffset.add(ribMesh);
  }

  // Victorian brass crown finial at dome apex
  const finialGeo = makeLatheProfile([
    [0, -0.008 * S], [0.044 * S, -0.004 * S], [0.022 * S, 0.026 * S],
    [0.032 * S, 0.056 * S], [0.014 * S, 0.078 * S], [0, L.finialH]
  ], 12);
  const domeFinial = markNamedPart(makeMesh('dome_crown_finial', finialGeo, matBrass));
  domeFinial.position.set(0, L.domeH - 0.004 * S, L.rDome);
  lidOffset.add(domeFinial);
  finialGeo.dispose();

  // Front brass lift handle at +Z dome lip
  const handlePts = [
    [-0.048 * S, 0.018 * S, L.rDome * 2 - 0.004 * S],
    [-0.038 * S, 0.018 * S, L.rDome * 2 + 0.042 * S],
    [0.038 * S, 0.018 * S, L.rDome * 2 + 0.042 * S],
    [0.048 * S, 0.018 * S, L.rDome * 2 - 0.004 * S]
  ];
  const domeHandle = markNamedPart(makeMesh('dome_front_handle', makeTaperedTube(handlePts, 0.009 * S, 10, 6), matCopper));
  lidOffset.add(domeHandle);

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', carouselPivot, [0, L.tier1Y - L.counterY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + L.finialH, L.rDome], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, marbleTop], {
    name: 'col_display_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(domeGlass, {
    name: 'col_glass_dome',
    type: 'sphere',
    parentNode: lidOffset,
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