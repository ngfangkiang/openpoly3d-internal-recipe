// Asset: glass_museum_case | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Hinged brass-framed glass vitrine hood + sliding curator archive drawer + stepped velvet plinth

export const meta = {
  id: 'glass_museum_case',
  name: 'Glass Museum Display Case',
  pack: 'museum_gallery',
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
  affordances: ['placeable_floor', 'openable_container', 'display_vitrine', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'vitrine', 'display_case', 'glass', 'plinth', 'curator', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top center of stepped velvet display riser inside the glass vitrine',
    tabletop_center: 'Top center of hinged glass canopy lid when closed',
    slot_1: 'Interior tray of the sliding curator archive drawer',
    slot_2: 'Center of the upper tempered glass shelf when dual-tier mode is active'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'gallery_obsidian', 'ivory_marble']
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
      min: 0.76,
      max: 1.28,
      step: 0.08
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasExhibitRelic: {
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
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 0.96, shelfTiers: 1, hasExhibitRelic: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Pedestal',
      values: { colorway: 'gallery_obsidian', accentColor: '', widthSpan: 0.76, shelfTiers: 1, hasExhibitRelic: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Dual-Tier Gallery Case',
      values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.28, shelfTiers: 2, hasExhibitRelic: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Spotlight Case',
      values: { colorway: 'gallery_obsidian', accentColor: '#FF9E2C', widthSpan: 1.04, shelfTiers: 1, hasExhibitRelic: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ivory Collector Cabinet',
      values: { colorway: 'ivory_marble', accentColor: '#00E5FF', widthSpan: 1.12, shelfTiers: 2, hasExhibitRelic: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'velvet_rope_stanchion',
    'museum_gallery_bench',
    'framed_oil_painting',
    'curator_info_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'gallery_obsidian', 'ivory_marble'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.76, 1.28, 0.96);
  const shelfTiers = clampInt(options.shelfTiers, 1, 2, 1);
  const hasExhibitRelic = options.hasExhibitRelic !== undefined ? Boolean(options.hasExhibitRelic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, widthSpan, shelfTiers, hasExhibitRelic, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany:   { plinth: '#6B3824', velvet: '#7A1F2B', brass: '#D4A24C', dark: '#2E333C', relic: '#E8B84B', gem: '#C93B4B', glass: '#B8E4F8', glow: '#FF9E2C' },
    gallery_obsidian: { plinth: '#2F343D', velvet: '#1F3A52', brass: '#C6B07B', dark: '#1F2329', relic: '#D4DCE6', gem: '#00E5FF', glass: '#A8DCFA', glow: '#FFF0B8' },
    ivory_marble:     { plinth: '#E6DFD3', velvet: '#2E5C4A', brass: '#CFA152', dark: '#4A505A', relic: '#E2B44F', gem: '#3B8C5A', glass: '#C4EAF8', glow: '#FFE29E' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);
  const gemHex = resolveHex(accentColor, pal.gem);

  const smooth = roleProfile.smoothness || 2.5;
  const footH = 0.046;
  const baseTrimH = 0.048;
  const lowerBayH = 0.236;
  const upperCoreH = 0.466;
  const corniceH = 0.044;
  const plinthW = widthSpan;
  const plinthD = 0.64;
  const plinthTopY = footH + baseTrimH + lowerBayH + upperCoreH + corniceH;
  const vitrineW = plinthW - 0.084;
  const vitrineD = plinthD - 0.084;
  const vitrineH = 0.72;
  const vitrineTopY = plinthTopY + vitrineH;
  const lowerCenterY = footH + baseTrimH + lowerBayH * 0.5;
  const upperCenterY = footH + baseTrimH + lowerBayH + upperCoreH * 0.5;
  const drawerW = plinthW - 0.132;
  const drawerH = lowerBayH - 0.044;
  const drawerD = plinthD * 0.72;
  const drawerStroke = 0.26;
  const deckTopY = plinthTopY + 0.020;
  const riserLowerH = 0.064;
  const riserUpperH = 0.056;
  const riserTopY = deckTopY + riserLowerH + riserUpperH;
  const midShelfY = plinthTopY + vitrineH * 0.54;

  const L = strictLayout({
    smooth, footH, baseTrimH, lowerBayH, upperCoreH, corniceH,
    plinthW, plinthD, plinthTopY, vitrineW, vitrineD, vitrineH, vitrineTopY,
    lowerCenterY, upperCenterY, drawerW, drawerH, drawerD, drawerStroke,
    deckTopY, riserLowerH, riserUpperH, riserTopY, midShelfY,
    shelfTiers, hasExhibitRelic
  });

  const matPlinth = makeMat('mat_case_plinth', colorway === 'ivory_marble' ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth, roughness: colorway === 'ivory_marble' ? 0.58 : 0.74, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matVelvet = makeMat('mat_case_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_case_dark_metal', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRelic = makeMat('mat_case_relic', 'metal_hardware', {
    color: pal.relic, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_case_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6, transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_case_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_case_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_case_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.32,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.32,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });
  const matPaper = makeMat('mat_case_paper', 'primary_surface', {
    color: '#F5EFE2', roughness: 0.84, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    const rGem = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_plinth) matByName.mat_case_plinth.color.set(p.plinth);
    if (matByName.mat_case_velvet) matByName.mat_case_velvet.color.set(p.velvet);
    if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
    if (matByName.mat_case_dark_metal) matByName.mat_case_dark_metal.color.set(p.dark);
    if (matByName.mat_case_relic) matByName.mat_case_relic.color.set(p.relic);
    if (matByName.mat_case_glass) matByName.mat_case_glass.color.set(p.glass);
    if (matByName.mat_case_glow) {
      matByName.mat_case_glow.color.set(gHex);
      setDayEmissive(matByName.mat_case_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_case_glow, gHex, 1.55);
    }
    if (matByName.mat_case_gem) {
      matByName.mat_case_gem.color.set(rGem);
      setDayEmissive(matByName.mat_case_gem, rGem, 0.18);
      setNightEmissive(matByName.mat_case_gem, rGem, 1.15);
    }
    if (matByName.mat_case_status_led) {
      setDayEmissive(matByName.mat_case_status_led, '#3FB950', 0.32);
      setNightEmissive(matByName.mat_case_status_led, '#3FB950', 1.25);
    }
  });

  // 1. Turned Feet & Baseboard Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.026, 0.012], [0.036, L.footH], [0.036, L.footH + 0.010], [0, L.footH + 0.010]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.023, 0], [0.028, 0.014], [0.030, 0.022], [0, 0.022]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.068);
      const fz = sz * (L.plinthD * 0.5 - 0.068);
      const foot = markNamedPart(makeMesh(`case_foot_${tag}`, footGeo, matPlinth));
      foot.position.set(fx, 0, fz);
      const ferrule = makeMesh(`case_ferrule_${tag}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, 0, fz);
      animGroup.add(foot, ferrule);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  const baseboard = markNamedPart(makeMesh(
    'case_plinth_baseboard',
    makeRoundedBox(L.plinthW + 0.036, L.baseTrimH, L.plinthD + 0.036, 0.010, 2, L.smooth),
    matPlinth
  ));
  baseboard.position.set(0, L.footH + L.baseTrimH * 0.5, 0);
  animGroup.add(baseboard);

  // 2. Lower Plinth Drawer Bay (True +Z Recessed Cavity)
  const lowerBay = markNamedPart(makeMesh(
    'case_plinth_lower_bay',
    makeRecessedPanel(L.plinthW, L.lowerBayH, L.plinthD, 0.056, L.plinthD * 0.78, 0.008, { upAxis: '+z' }),
    matPlinth
  ));
  lowerBay.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerBay);

  // 3. Upper Plinth Core, Wainscoting Panels & Stepped Cornice
  const upperCore = markNamedPart(makeMesh(
    'case_plinth_upper_core',
    makeRoundedBox(L.plinthW, L.upperCoreH, L.plinthD, 0.012, 2, L.smooth),
    matPlinth
  ));
  upperCore.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperCore);

  const wainscotThick = 0.028;
  const wainscotRecess = 0.012;
  const frontWainscot = markNamedPart(makeMesh(
    'case_wainscot_front',
    makeRecessedPanel(L.plinthW - 0.10, L.upperCoreH - 0.08, wainscotThick, 0.034, wainscotRecess, 0.006, { upAxis: '+z' }),
    matPlinth
  ));
  frontWainscot.position.set(0, L.upperCenterY, L.plinthD * 0.5 + wainscotThick * 0.5 - 0.005);
  animGroup.add(frontWainscot);

  const rearWainscot = markNamedPart(makeMesh(
    'case_wainscot_rear',
    makeRecessedPanel(L.plinthW - 0.10, L.upperCoreH - 0.08, wainscotThick, 0.034, wainscotRecess, 0.006, { upAxis: '-z' }),
    matPlinth
  ));
  rearWainscot.position.set(0, L.upperCenterY, -(L.plinthD * 0.5 + wainscotThick * 0.5 - 0.005));
  animGroup.add(rearWainscot);

  for (const sgn of [-1, 1]) {
    const sideWainscot = makeMesh(
      `case_wainscot_${sgn > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(wainscotThick, L.upperCoreH - 0.08, L.plinthD - 0.10, 0.034, wainscotRecess, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matPlinth
    );
    sideWainscot.position.set(sgn * (L.plinthW * 0.5 + wainscotThick * 0.5 - 0.005), L.upperCenterY, 0);
    animGroup.add(sideWainscot);
  }

  const cornice = markNamedPart(makeMesh(
    'case_plinth_cornice',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.044, L.corniceH, L.plinthD + 0.044, 0.011, 2, L.smooth)),
    matPlinth
  ));
  cornice.position.set(0, L.plinthTopY - L.corniceH * 0.5, 0);
  animGroup.add(cornice);

  const brassCollar = makeMesh(
    'case_cornice_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.028, 0.014, L.vitrineD + 0.028, 0.005, 1, 2.8)),
    matBrass
  );
  brassCollar.position.set(0, L.plinthTopY + 0.005, 0);
  animGroup.add(brassCollar);

  // 4. Front Brass Exhibit Plaque & 512px Museum Decal (Mounted Proud of Wainscoting)
  const plaqueW = Math.min(0.32, L.plinthW * 0.36);
  const plaqueH = 0.135;
  const plaqueFrame = markNamedPart(makeMesh(
    'case_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018, 0.005, 1, 2.8)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002, [0, 0.010, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_case_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#221C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8F6B32';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.fillText('IMPERIAL ARCHIVE', w * 0.5, h * 0.42, w - 84);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.25, h * 0.52, w * 0.50, 3);
    ctx2d.fillStyle = '#E6DEC8';
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('GALLERY IV · CURATED RELIC', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.28 });

  mountSurfaceDecal('case_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Rear Service Details (Louvers, Security Control Box & Status LED)
  const louverW = L.plinthW * 0.44;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW, 0.014, 0.016, 0.004, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`case_rear_louver_${i + 1}`, louverGeo, matDark);
    louver.position.set(0, L.upperCenterY + 0.075 - i * 0.032, -(L.plinthD * 0.5 + 0.014));
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const secBox = markNamedPart(makeMesh(
    'case_rear_security_box',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.10, 0.026, 0.006, 1, 2.8)),
    matDark
  ));
  secBox.position.set(0, L.lowerCenterY, -(L.plinthD * 0.5 + 0.008));
  const secLock = makeMesh('case_rear_key_cyl', new THREE.CylinderGeometry(0.012, 0.012, 0.014, 8), matBrass);
  secLock.rotation.x = Math.PI * 0.5;
  secLock.position.set(-0.042, L.lowerCenterY, -(L.plinthD * 0.5 + 0.022));
  const secLed = makeMesh('case_rear_status_led', new THREE.SphereGeometry(0.010, 8, 6), matLed, false);
  secLed.position.set(0.046, L.lowerCenterY, -(L.plinthD * 0.5 + 0.022));
  animGroup.add(secBox, secLock, secLed);

  // 6. Sliding Curator Archive Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.lowerCenterY, L.plinthD * 0.5 - 0.018], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'case_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }),
    matPlinth
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerLiner = makeMesh(
    'case_drawer_liner',
    makeRoundedBox(L.drawerW - 0.044, 0.010, L.drawerD - 0.044, 0.003, 1, 2.6),
    matVelvet
  );
  drawerLiner.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
  const archiveFolder = makeMesh(
    'case_drawer_catalog',
    makeRoundedBox(L.drawerW * 0.42, 0.018, L.drawerD * 0.52, 0.004, 1, 2.6),
    matPaper
  );
  archiveFolder.position.set(-L.drawerW * 0.14, -L.drawerH * 0.14, -L.drawerD * 0.52);
  archiveFolder.rotation.y = 0.06;

  const drawerFront = markNamedPart(makeMesh(
    'case_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022, L.drawerH + 0.016, 0.022, 0.007, 2, L.smooth)),
    matPlinth
  ));
  drawerFront.position.set(0, 0, 0.008);
  const drawerPull = makeMesh(
    'case_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.022, 0.024, 0.006, 1, 2.8)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.026);
  drawerOff.add(drawerBox, drawerLiner, archiveFolder, drawerFront, drawerPull);

  // 7. Upper Glass Vitrine Frame & Panes
  const postW = 0.026;
  const railThick = 0.018;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.vitrineH + 0.014, postW, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = markNamedPart(makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass));
      post.position.set(sx * (L.vitrineW * 0.5 - postW * 0.5), L.plinthTopY + L.vitrineH * 0.5 - 0.004, sz * (L.vitrineD * 0.5 - postW * 0.5));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const spanX = L.vitrineW - postW * 2 + 0.008;
  const spanZ = L.vitrineD - postW * 2 + 0.008;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanX, railThick, railThick, 0.004, 1, 2.8));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railThick, spanZ, 0.004, 1, 2.8));
  for (const [ryTag, ry] of [['bot', L.plinthTopY + railThick * 0.5 + 0.006], ['top', L.vitrineTopY - railThick * 0.5]]) {
    for (const sz of [-1, 1]) {
      const rX = makeMesh(`vitrine_rail_x_${ryTag}_${sz > 0 ? 'f' : 'b'}`, railXGeo, matBrass);
      rX.position.set(0, ry, sz * (L.vitrineD * 0.5 - postW * 0.5));
      animGroup.add(rX);
    }
    for (const sx of [-1, 1]) {
      const rZ = makeMesh(`vitrine_rail_z_${ryTag}_${sx > 0 ? 'l' : 'r'}`, railZGeo, matBrass);
      rZ.position.set(sx * (L.vitrineW * 0.5 - postW * 0.5), ry, 0);
      animGroup.add(rZ);
    }
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const paneH = L.vitrineH - railThick * 2 - 0.012;
  const paneY = L.plinthTopY + L.vitrineH * 0.5 + 0.003;
  const paneFBGeo = makeRoundedBox(spanX - 0.008, paneH, 0.006, 0.002, 1, 2.8);
  const paneLRGeo = makeRoundedBox(0.006, paneH, spanZ - 0.008, 0.002, 1, 2.8);
  for (const sz of [-1, 1]) {
    const pane = markNamedPart(makeMesh(`vitrine_glass_${sz > 0 ? 'front' : 'back'}`, paneFBGeo, matGlass, false));
    pane.position.set(0, paneY, sz * (L.vitrineD * 0.5 - postW * 0.5));
    animGroup.add(pane);
  }
  for (const sx of [-1, 1]) {
    const pane = markNamedPart(makeMesh(`vitrine_glass_${sx > 0 ? 'left' : 'right'}`, paneLRGeo, matGlass, false));
    pane.position.set(sx * (L.vitrineW * 0.5 - postW * 0.5), paneY, 0);
    animGroup.add(pane);
  }
  paneFBGeo.dispose();
  paneLRGeo.dispose();

  // 8. Hinged Top Glass Canopy Lid + Integrated Museum Spotlights
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vitrineTopY, -L.vitrineD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const lidFrameH = 0.034;
  const lidRim = 0.030;
  const lidFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.022, lidFrameH, lidRim, 0.006, 1, 2.8));
  const lidLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidRim, lidFrameH - 0.004, L.vitrineD - lidRim * 2 + 0.022, 0.005, 1, 2.8));
  const lidRear = makeMesh('lid_frame_rear', lidFBGeo, matBrass);
  lidRear.position.set(0, lidFrameH * 0.5, lidRim * 0.5 - 0.008);
  const lidFront = makeMesh('lid_frame_front', lidFBGeo, matBrass);
  lidFront.position.set(0, lidFrameH * 0.5, L.vitrineD - lidRim * 0.5 + 0.008);
  lidOff.add(lidRear, lidFront);
  for (const sx of [-1, 1]) {
    const lidSide = makeMesh(`lid_frame_${sx > 0 ? 'l' : 'r'}`, lidLRGeo, matBrass);
    lidSide.position.set(sx * (L.vitrineW * 0.5 + 0.011 - lidRim * 0.5), lidFrameH * 0.5, L.vitrineD * 0.5);
    lidOff.add(lidSide);
  }
  lidFBGeo.dispose();
  lidLRGeo.dispose();

  const lidGlass = markNamedPart(makeMesh(
    'lid_top_glass',
    makeRoundedBox(L.vitrineW - lidRim * 2 + 0.018, 0.008, L.vitrineD - lidRim * 2 + 0.018, 0.002, 1, 2.8),
    matGlass, false
  ));
  lidGlass.position.set(0, lidFrameH * 0.62, L.vitrineD * 0.5);
  lidOff.add(lidGlass);

  const hingeGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.048, 8);
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matDark);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * (L.vitrineW * 0.30), 0.004, -0.010);
    lidOff.add(hinge);
  }
  hingeGeo.dispose();

  const lidClasp = makeMesh(
    'lid_front_clasp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.032, 0.016, 0.004, 1, 2.8)),
    matBrass
  );
  lidClasp.position.set(0, 0.002, L.vitrineD + 0.012);
  lidOff.add(lidClasp);

  const spotBodyGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.022, 0.034], [0.018, 0.044], [0, 0.044]], 10);
  const spotLensGeo = new THREE.SphereGeometry(0.015, 8, 6);
  for (const sx of [-1, 1]) {
    const spotX = sx * (L.vitrineW * 0.26);
    const spotZ = L.vitrineD - 0.052;
    const spotHousing = makeMesh(`lid_spotlight_${sx > 0 ? 'l' : 'r'}`, spotBodyGeo, matDark);
    spotHousing.position.set(spotX, -0.016, spotZ);
    spotHousing.rotation.set(0.42, 0, -sx * 0.18);
    const spotLens = makeMesh(`lid_spotlight_lens_${sx > 0 ? 'l' : 'r'}`, spotLensGeo, matGlow, false);
    spotLens.position.set(spotX - sx * 0.004, -0.018, spotZ - 0.006);
    lidOff.add(spotHousing, spotLens);
  }
  spotBodyGeo.dispose();
  spotLensGeo.dispose();

  // 9. Interior Velvet Deck, Stepped Riser & Optional Dual-Tier Glass Shelf
  const velvetDeck = markNamedPart(makeMesh(
    'vitrine_velvet_deck',
    makeRoundedBox(L.vitrineW - 0.048, 0.020, L.vitrineD - 0.048, 0.006, 1, 2.4),
    matVelvet
  ));
  velvetDeck.position.set(0, L.plinthTopY + 0.010, 0);
  animGroup.add(velvetDeck);

  const riserW1 = L.vitrineW * 0.56;
  const riserD1 = L.vitrineD * 0.56;
  const riserLower = markNamedPart(makeMesh(
    'vitrine_riser_lower',
    makeRoundedBox(riserW1, L.riserLowerH, riserD1, 0.010, 2, 2.4),
    matVelvet
  ));
  riserLower.position.set(0, L.deckTopY + L.riserLowerH * 0.5 - 0.004, 0);

  const riserTrim = makeMesh(
    'vitrine_riser_brass_band',
    bakeConvexEdgeHighlight(makeRoundedBox(riserW1 * 0.80, 0.014, riserD1 * 0.80, 0.004, 1, 2.8)),
    matBrass
  );
  riserTrim.position.set(0, L.deckTopY + L.riserLowerH + 0.002, 0);

  const riserUpper = markNamedPart(makeMesh(
    'vitrine_riser_upper',
    makeRoundedBox(riserW1 * 0.74, L.riserUpperH, riserD1 * 0.74, 0.010, 2, 2.4),
    matVelvet
  ));
  riserUpper.position.set(0, L.deckTopY + L.riserLowerH + L.riserUpperH * 0.5, 0);
  animGroup.add(riserLower, riserTrim, riserUpper);

  if (L.shelfTiers === 2) {
    const midShelf = markNamedPart(makeMesh(
      'vitrine_mid_shelf',
      makeRoundedBox(L.vitrineW - 0.068, 0.010, L.vitrineD - 0.068, 0.003, 1, 2.8),
      matGlass, false
    ));
    midShelf.position.set(0, L.midShelfY, 0);
    animGroup.add(midShelf);

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.018, 0.032, 0.004, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const brk = makeMesh(`vitrine_shelf_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, brkGeo, matBrass);
        brk.position.set(sx * (L.vitrineW * 0.5 - 0.034), L.midShelfY - 0.012, sz * (L.vitrineD * 0.5 - 0.034));
        animGroup.add(brk);
      }
    }
    brkGeo.dispose();
  }

  // 10. Optional Curated Exhibit Relics (Hero Chalice + Caption Card + Upper Relic)
  if (L.hasExhibitRelic) {
    const urnScale = L.shelfTiers === 2 ? 0.72 : 1.0;
    const urnGeo = makeLatheProfile([
      [0, 0],
      [0.068 * urnScale, 0],
      [0.072 * urnScale, 0.018 * urnScale],
      [0.032 * urnScale, 0.042 * urnScale],
      [0.026 * urnScale, 0.095 * urnScale],
      [0.044 * urnScale, 0.118 * urnScale],
      [0.092 * urnScale, 0.185 * urnScale],
      [0.088 * urnScale, 0.255 * urnScale],
      [0.056 * urnScale, 0.295 * urnScale],
      [0.072 * urnScale, 0.325 * urnScale],
      [0.054 * urnScale, 0.335 * urnScale],
      [0.036 * urnScale, 0.290 * urnScale],
      [0, 0.275 * urnScale]
    ], 16);
    const urnMesh = markNamedPart(makeMesh('relic_imperial_urn', urnGeo, matRelic));
    urnMesh.position.set(0, L.riserTopY - 0.004, 0);
    animGroup.add(urnMesh);
    urnGeo.dispose();

    for (const sx of [-1, 1]) {
      const hPts = [
        [sx * 0.070 * urnScale, L.riserTopY + 0.165 * urnScale, 0],
        [sx * 0.125 * urnScale, L.riserTopY + 0.205 * urnScale, 0],
        [sx * 0.118 * urnScale, L.riserTopY + 0.268 * urnScale, 0],
        [sx * 0.064 * urnScale, L.riserTopY + 0.282 * urnScale, 0]
      ];
      const handle = makeMesh(
        `relic_urn_handle_${sx > 0 ? 'l' : 'r'}`,
        makeTaperedTube(hPts, [0.010 * urnScale, 0.012 * urnScale, 0.011 * urnScale, 0.009 * urnScale], 10, 8),
        matBrass
      );
      animGroup.add(handle);
    }

    const urnGem = makeMesh(
      'relic_urn_gem',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * urnScale, 0))),
      matGem, false
    );
    urnGem.position.set(0, L.riserTopY + 0.215 * urnScale, 0.088 * urnScale);
    animGroup.add(urnGem);

    const cardStand = makeMesh('relic_caption_stand', makeRoundedBox(0.095, 0.010, 0.052, 0.003, 1, 2.8), matBrass);
    cardStand.position.set(riserW1 * 0.36, L.deckTopY + 0.005, riserD1 * 0.44);
    cardStand.rotation.y = -0.22;
    const cardPlate = makeMesh('relic_caption_card', makeRoundedBox(0.088, 0.056, 0.006, 0.002, 1, 2.6), matPaper);
    cardPlate.position.set(riserW1 * 0.36, L.deckTopY + 0.028, riserD1 * 0.44);
    cardPlate.rotation.set(-0.48, -0.22, 0);
    animGroup.add(cardStand, cardPlate);

    if (L.shelfTiers === 2) {
      const rOrb = 0.068;
      const standRing = makeMesh('relic_upper_stand', new THREE.TorusGeometry(0.044, 0.010, 8, 16), matBrass);
      standRing.rotation.x = Math.PI * 0.5;
      standRing.position.set(0, L.midShelfY + 0.014, 0);
      const crystalOrb = markNamedPart(makeMesh(
        'relic_upper_orb',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rOrb, 1))),
        matGem, false
      ));
      crystalOrb.position.set(0, L.midShelfY + 0.018 + rOrb * 0.86, 0);
      animGroup.add(standRing, crystalOrb);
    }
  }

  // 11. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.riserTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', lidOff, [0, lidFrameH, L.vitrineD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOff, [0, -L.drawerH * 0.16, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (L.shelfTiers === 2) {
    addSocket('slot_2', animGroup, [0, L.midShelfY + 0.006, 0], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }

  addAutoCollider([baseboard, lowerBay, upperCore, cornice], {
    name: 'col_case_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([velvetDeck, lidGlass], {
    name: 'col_case_vitrine',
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