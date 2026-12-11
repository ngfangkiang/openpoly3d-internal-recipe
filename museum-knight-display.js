// Asset: museum_knight_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator knight armor showcase with wainscot plinth, archive drawer, articulated visor & optional vitrine.

export const meta = {
  id: 'museum_knight_display',
  name: 'Museum Knight Display',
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
  affordances: ['museum_display', 'openable_drawer', 'articulated_visor', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'knight', 'armor', 'vitrine', 'display', 'plinth', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Plinth deck center under the velvet riser for alternate museum exhibits',
    interior_socket: 'Inside the sliding curator archive drawer for scrolls, keys, or catalog books',
    top_stack: 'Top center of the display canopy or riser for signage or gallery accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'imperial_ebony', 'alabaster_gallery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.14,
      step: 0.06
    },
    hasVitrineCase: {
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
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthWidth: 0.96, hasVitrineCase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Pedestal',
      values: { colorway: 'alabaster_gallery', accentColor: '', plinthWidth: 0.78, hasVitrineCase: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Exhibition',
      values: { colorway: 'imperial_ebony', accentColor: '', plinthWidth: 1.14, hasVitrineCase: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', plinthWidth: 0.96, hasVitrineCase: true, openAmount: 0.4, nightMode: true, scale: 1.04 }
    },
    alt_silhouette: {
      label: 'Wide Uncased Armor Stand',
      values: { colorway: 'imperial_ebony', accentColor: '#00E5FF', plinthWidth: 1.08, hasVitrineCase: false, openAmount: 0.6, nightMode: false, scale: 0.96 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_artifact_vitrine',
    'museum_audio_kiosk',
    'medieval_heraldic_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeStrutBetween,
    buildSculptedWeaponGrip, buildHeroBlade, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'imperial_ebony', 'alabaster_gallery'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.78, 1.14, 0.96);
  const hasVitrineCase = options.hasVitrineCase !== undefined ? Boolean(options.hasVitrineCase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasVitrineCase, openAmount, nightMode, scale: S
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
    royal_mahogany:    { wood: '#6E3B26', steel: '#BCC8D4', brass: '#D4A24C', iron: '#3A414C', velvet: '#9E2638', leather: '#523420', glow: '#FFAD42' },
    imperial_ebony:    { wood: '#2E3138', steel: '#A8B6C6', brass: '#E2B654', iron: '#282D36', velvet: '#274E8E', leather: '#3F2A1E', glow: '#FFE29A' },
    alabaster_gallery: { wood: '#DDD4C6', steel: '#C6D0DA', brass: '#C9963E', iron: '#48505C', velvet: '#2E6B4E', leather: '#6B482E', glow: '#FFF0B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = plinthWidth * S;
  const plinthD = 0.70 * S;
  const plinthBaseH = 0.072 * S;
  const plinthBodyH = 0.56 * S;
  const plinthCapH = 0.048 * S;
  const plinthTopY = plinthBaseH + plinthBodyH + plinthCapH;
  const riserH = 0.062 * S;
  const riserTopY = plinthTopY + riserH;
  const vitrineH = 1.30 * S;
  const canopyH = 0.072 * S;
  const vitrineTopY = plinthTopY + vitrineH;
  const drawerW = plinthW * 0.56;
  const drawerH = 0.125 * S;
  const drawerD = plinthD * 0.62;
  const drawerStroke = 0.24 * S;
  const drawerY = plinthBaseH + plinthBodyH - 0.115 * S;
  const armorBaseY = riserTopY;
  const rPost = 0.018 * S;
  const rHelm = 0.112 * S;

  const L = strictLayout({
    S, hasVitrineCase, openAmount,
    plinthW, plinthD, plinthBaseH, plinthBodyH, plinthCapH, plinthTopY,
    riserH, riserTopY, vitrineH, canopyH, vitrineTopY,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    armorBaseY, rPost, rHelm
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matSteel = makeMat('mat_knight_steel', 'primary_surface', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal' });
  const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
  const matVelvet = makeMat('mat_curator_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
  const matParchment = makeMat('mat_archive_scroll', 'secondary_trim', { color: '#F3E5C8', roughness: 0.84, metalness: 0.01 });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gallery_lamp', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_knight_steel) matByName.mat_knight_steel.color.set(p.steel);
    if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_curator_velvet) matByName.mat_curator_velvet.color.set(p.velvet);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_gallery_lamp) {
      matByName.mat_gallery_lamp.color.set(g);
      setDayEmissive(matByName.mat_gallery_lamp, g, 0.22);
      setNightEmissive(matByName.mat_gallery_lamp, g, 1.55);
    }
  });

  // --- 1. Wainscoted Museum Plinth & Base ---
  const plinthBase = markNamedPart(makeMesh(
    'plinth_base_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.056 * S, L.plinthBaseH, L.plinthD + 0.056 * S, 0.014 * S, 2, smoothVal)),
    matWood
  ));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);

  const plinthBody = markNamedPart(makeMesh(
    'plinth_cabinet_body',
    makeRoundedBox(L.plinthW, L.plinthBodyH, L.plinthD, 0.016 * S, 2, smoothVal),
    matWood
  ));
  plinthBody.position.set(0, L.plinthBaseH + L.plinthBodyH * 0.5, 0);
  animGroup.add(plinthBody);

  const plinthCap = markNamedPart(makeMesh(
    'plinth_top_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.048 * S, L.plinthCapH, L.plinthD + 0.048 * S, 0.014 * S, 2, smoothVal)),
    matWood
  ));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthBodyH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);

  const brassTrimBand = makeMesh(
    'plinth_brass_frieze',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.022 * S, 0.018 * S, L.plinthD + 0.022 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  brassTrimBand.position.set(0, L.plinthBaseH + L.plinthBodyH - 0.012 * S, 0);
  animGroup.add(brassTrimBand);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.plinthBodyH - 0.016 * S, 0.046 * S, 0.009 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pil = makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matWood);
      pil.position.set(sx * (L.plinthW * 0.5 - 0.010 * S), L.plinthBaseH + L.plinthBodyH * 0.5, sz * (L.plinthD * 0.5 - 0.010 * S));
      animGroup.add(pil);

      const stud = makeMesh(`plinth_brass_stud_${tag}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.plinthW * 0.5 - 0.004 * S), L.plinthBaseH + L.plinthBodyH * 0.82, sz * (L.plinthD * 0.5 + 0.012 * S));
      animGroup.add(stud);
    }
    const sideWainscot = makeMesh(
      `plinth_side_wainscot_${sx > 0 ? 'l' : 'r'}`,
      makeRecessedPanel(0.028 * S, L.plinthBodyH * 0.68, L.plinthD * 0.66, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matWood
    );
    sideWainscot.position.set(sx * (L.plinthW * 0.5 + 0.002 * S), L.plinthBaseH + L.plinthBodyH * 0.48, 0);
    animGroup.add(sideWainscot);
  }
  pilasterGeo.dispose();

  // Front lower wainscoting & mounted curator brass plaque
  const frontWainscot = makeMesh(
    'plinth_front_wainscot',
    makeRecessedPanel(L.plinthW * 0.72, L.plinthBodyH * 0.46, 0.026 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
    matWood
  );
  frontWainscot.position.set(0, L.plinthBaseH + L.plinthBodyH * 0.30, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(frontWainscot);

  const plaqueFrame = markNamedPart(makeMesh(
    'museum_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.145 * S, 0.018 * S, 0.006 * S, 1, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B654';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROYAL PLATE ARMOR', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#D4B578';
    ctx2d.font = '24px Georgia, serif';
    ctx2d.fillText('CIRCA 1485 · GALLERY IV', w * 0.5, h * 0.74, w - 64);
  }, { width: 512, height: 224, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('museum_plaque_text', plaqueFrame, matPlaqueDecal, [0.28 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear (-Z) curator service panel, climate louvers & brass inspection plate
  const rearServicePanel = markNamedPart(makeMesh(
    'plinth_rear_service_panel',
    makeRecessedPanel(L.plinthW * 0.74, L.plinthBodyH * 0.72, 0.028 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
    matWood
  ));
  rearServicePanel.position.set(0, L.plinthBaseH + L.plinthBodyH * 0.48, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearServicePanel);

  const louverGeo = makeRoundedBox(L.plinthW * 0.44, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`plinth_rear_louver_${i + 1}`, louverGeo, matIron);
    slat.position.set(0, L.plinthBaseH + 0.14 * S + i * 0.036 * S, -L.plinthD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const rearPlate = makeMesh(
    'plinth_rear_access_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.10 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  rearPlate.position.set(0, L.plinthBaseH + L.plinthBodyH * 0.68, -L.plinthD * 0.5 - 0.007 * S);
  animGroup.add(rearPlate);

  // --- 2. Sliding Curator Archive Drawer (Prismatic Slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.drawerY, L.plinthD * 0.5 + 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'curator_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matWood
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'curator_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smoothVal)),
    matWood
  );
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh(
    'curator_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.025 * S);
  const scrollGeo = makeLatheProfile([[0, -0.10 * S], [0.020 * S, -0.10 * S], [0.020 * S, 0.10 * S], [0, 0.10 * S]], 10);
  const archiveScroll = makeMesh('curator_archive_scroll', scrollGeo, matParchment);
  archiveScroll.rotation.z = Math.PI * 0.5;
  archiveScroll.rotation.y = 0.14;
  archiveScroll.position.set(-0.04 * S, -0.016 * S, -L.drawerD * 0.34);
  const scrollBand = makeMesh('curator_scroll_ribbon', makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.4), matVelvet);
  scrollBand.position.set(-0.04 * S, -0.016 * S, -L.drawerD * 0.34);
  drawerOff.add(drawerBox, drawerFace, drawerPull, archiveScroll, scrollBand);
  scrollGeo.dispose();

  // --- 3. Velvet Stepped Riser & Armor Stand Pole ---
  const velvetRiser = markNamedPart(makeMesh(
    'velvet_display_riser',
    makeRoundedBox(L.plinthW * 0.80, L.riserH, L.plinthD * 0.78, 0.016 * S, 2, 2.2),
    matVelvet
  ));
  velvetRiser.position.set(0, L.plinthTopY + L.riserH * 0.5, 0);
  animGroup.add(velvetRiser);

  const riserTrim = makeMesh(
    'velvet_riser_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.80 + 0.014 * S, 0.014 * S, L.plinthD * 0.78 + 0.014 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  riserTrim.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(riserTrim);

  const standPostGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.056 * S, 0.028 * S], [L.rPost * 1.2, 0.055 * S],
    [L.rPost, 0.90 * S], [L.rPost * 1.4, 0.94 * S], [0, 0.95 * S]
  ], 10);
  const standPost = markNamedPart(makeMesh('armor_stand_post', standPostGeo, matIron));
  standPost.position.set(0, L.armorBaseY - 0.01 * S, -0.01 * S);
  animGroup.add(standPost);
  standPostGeo.dispose();

  makeStrutBetween('armor_stand_crossbar', [-0.24 * S, L.armorBaseY + 0.76 * S, -0.01 * S], [0.24 * S, L.armorBaseY + 0.76 * S, -0.01 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.01 * S });

  // --- 4. Medieval Knight Suit of Armor ---
  const armorGroup = makeGroup('knight_armor_assembly');
  armorGroup.position.set(0, L.armorBaseY, 0);
  animGroup.add(armorGroup);

  const greaveGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.10 * S], [0.060 * S, 0.30 * S], [0.052 * S, 0.36 * S], [0, 0.36 * S]
  ], 10);
  const cuisseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.068 * S, 0.16 * S], [0.064 * S, 0.22 * S], [0, 0.22 * S]
  ], 10);
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.058 * S, 0.165 * S, 0.022 * S, 2, 2.2));
  const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.082 * S, 0.095 * S, 0.026 * S, 2, 2.2));
  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.145 * S, 0.14 * S, 0.016 * S, 0.32, 0.10, { segX: 8, segY: 5 }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * 0.105 * S;

    const sabaton = makeMesh(`knight_sabaton_${tag}`, sabatonGeo, matSteel);
    sabaton.position.set(lx, 0.024 * S, 0.032 * S);
    sabaton.rotation.y = sgn * 0.14;
    armorGroup.add(sabaton);

    const greave = makeMesh(`knight_greave_${tag}`, greaveGeo, matSteel);
    greave.position.set(lx, 0.04 * S, 0);
    armorGroup.add(greave);

    const poleyn = makeMesh(`knight_poleyn_${tag}`, poleynGeo, matSteel);
    poleyn.position.set(lx, 0.37 * S, 0.018 * S);
    armorGroup.add(poleyn);

    const kneeTrim = makeMesh(`knight_knee_rivet_${tag}`, rivetGeo, matBrass);
    kneeTrim.position.set(lx, 0.37 * S, 0.068 * S);
    armorGroup.add(kneeTrim);

    const cuisse = makeMesh(`knight_cuisse_${tag}`, cuisseGeo, matSteel);
    cuisse.position.set(lx, 0.39 * S, 0);
    armorGroup.add(cuisse);

    const tasset = makeMesh(`knight_tasset_${tag}`, tassetGeo, matSteel);
    tasset.position.set(lx * 1.05, 0.51 * S, 0.088 * S);
    tasset.rotation.set(-0.18, sgn * 0.24, 0);
    armorGroup.add(tasset);
  }
  greaveGeo.dispose(); cuisseGeo.dispose(); sabatonGeo.dispose(); poleynGeo.dispose(); tassetGeo.dispose();

  // Cuirass, keel ridge, waist belt, tabard & backplate
  const cuirass = markNamedPart(makeMesh(
    'knight_cuirass',
    bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.32 * S, 0.21 * S, 0.055 * S, 2, 2.25, 1.18)),
    matSteel
  ));
  cuirass.position.set(0, 0.71 * S, 0);
  armorGroup.add(cuirass);

  const chestKeelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.12 * S], [0.055 * S, 0.04 * S], [0.022 * S, -0.12 * S], [-0.022 * S, -0.12 * S], [-0.055 * S, 0.04 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const chestKeel = makeMesh('knight_cuirass_keel', chestKeelGeo, matBrass);
  chestKeel.position.set(0, 0.72 * S, 0.098 * S);
  armorGroup.add(chestKeel);
  chestKeelGeo.dispose();

  const waistBelt = makeMesh(
    'knight_waist_belt',
    bakeConvexEdgeHighlight(makeRoundedBox(0.325 * S, 0.046 * S, 0.235 * S, 0.014 * S, 2, 2.4)),
    matLeather
  );
  waistBelt.position.set(0, 0.565 * S, 0);
  const beltBuckle = makeMesh(
    'knight_belt_buckle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.026 * S, 0.008 * S, 1, 2.6)),
    matBrass
  );
  beltBuckle.position.set(0, 0.565 * S, 0.120 * S);
  armorGroup.add(waistBelt, beltBuckle);

  const tabard = makeMesh(
    'knight_front_tabard',
    makeSubdividedSheet(0.115 * S, 0.30 * S, 0.012 * S, {
      segX: 6, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.15, curveZ: 0.025 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    }),
    matVelvet
  );
  tabard.position.set(0, 0.545 * S, 0.108 * S);
  armorGroup.add(tabard);

  const backCape = markNamedPart(makeMesh(
    'knight_rear_mantle',
    makeSubdividedSheet(0.34 * S, 0.68 * S, 0.014 * S, {
      segX: 8, segY: 10, topWidthRatio: 0.78, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    }),
    matVelvet
  ));
  backCape.position.set(0, 0.82 * S, -0.112 * S);
  armorGroup.add(backCape);

  const gorgetGeo = makeLatheProfile([
    [0, 0], [0.118 * S, 0], [0.095 * S, 0.052 * S], [0.072 * S, 0.076 * S], [0, 0.076 * S]
  ], 12);
  const gorget = makeMesh('knight_gorget', gorgetGeo, matSteel);
  gorget.position.set(0, 0.845 * S, 0);
  armorGroup.add(gorget);
  gorgetGeo.dispose();

  // Pauldrons, arms & gauntlets
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.175 * S, 0.155 * S, 0.018 * S, 0.55, 0.42, { segX: 8, segY: 6, oval: 0.65 }));
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.076 * S, 0.020 * S, 2, 2.2));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pauldron = markNamedPart(makeMesh(`knight_pauldron_${tag}`, pauldronGeo, matSteel));
    pauldron.position.set(sgn * 0.21 * S, 0.81 * S, 0);
    pauldron.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.22);
    armorGroup.add(pauldron);

    const armPts = sgn > 0
      ? [[0.20 * S, 0.76 * S, 0], [0.245 * S, 0.59 * S, 0.02 * S], [0.22 * S, 0.44 * S, 0.08 * S]]
      : [[-0.20 * S, 0.76 * S, 0], [-0.24 * S, 0.60 * S, 0.03 * S], [-0.21 * S, 0.47 * S, 0.10 * S]];
    const armGeo = makeTaperedTube(armPts, [0.050 * S, 0.044 * S, 0.038 * S], 10, 8, { capEnds: true });
    const armMesh = makeMesh(`knight_arm_plate_${tag}`, armGeo, matSteel);
    armorGroup.add(armMesh);
    armGeo.dispose();

    const handPt = armPts[2];
    const gauntlet = makeMesh(`knight_gauntlet_${tag}`, gauntletGeo, matSteel);
    gauntlet.position.set(handPt[0], handPt[1] - 0.02 * S, handPt[2] + 0.01 * S);
    armorGroup.add(gauntlet);
  }
  pauldronGeo.dispose(); gauntletGeo.dispose();

  // Helmet, crest comb, crimson plume & articulated visor_pivot
  const helmY = 0.995 * S;
  const helmGeo = makeLatheProfile([
    [0, -0.095 * S], [0.082 * S, -0.095 * S], [L.rHelm, -0.015 * S],
    [L.rHelm * 0.96, 0.065 * S], [0.068 * S, 0.118 * S], [0, 0.132 * S]
  ], 14, [0.94, 1.0, 1.08]);
  const helmMesh = markNamedPart(makeMesh('knight_helmet_dome', helmGeo, matSteel));
  helmMesh.position.set(0, helmY, 0);
  armorGroup.add(helmMesh);
  helmGeo.dispose();

  const crestCombGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.02 * S], [-0.04 * S, 0.145 * S], [0.055 * S, 0.155 * S], [0.105 * S, 0.07 * S], [0.06 * S, 0.02 * S]],
    0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crestComb = makeMesh('knight_helmet_crest', crestCombGeo, matBrass);
  crestComb.position.set(0, helmY + 0.01 * S, 0);
  armorGroup.add(crestComb);
  crestCombGeo.dispose();

  const plumeGeo = makeTaperedTube(
    [[0, helmY + 0.13 * S, -0.02 * S], [0, helmY + 0.175 * S, -0.10 * S], [0, helmY + 0.11 * S, -0.19 * S], [0, helmY + 0.01 * S, -0.22 * S]],
    [0.016 * S, 0.032 * S, 0.026 * S, 0.010 * S],
    12, 8, { capEnds: true }
  );
  const plume = markNamedPart(makeMesh('knight_helmet_plume', plumeGeo, matVelvet));
  armorGroup.add(plume);
  plumeGeo.dispose();

  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', armorGroup, [0, helmY + 0.008 * S, 0.012 * S], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 0] },
    defaultOpenRatio: openAmount
  }));
  const visorOff = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.048 * S], [0.095 * S, 0.048 * S], [0.088 * S, -0.055 * S], [0, -0.082 * S], [-0.088 * S, -0.055 * S]],
    0.046 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const visorPlate = markNamedPart(makeMesh('knight_helmet_visor', visorGeo, matSteel));
  visorPlate.position.set(0, -0.012 * S, 0.092 * S);
  const visorSlit = makeMesh('knight_visor_slit', makeRoundedBox(0.132 * S, 0.015 * S, 0.018 * S, 0.003 * S, 1, 2.5), matIron);
  visorSlit.position.set(0, 0.012 * S, 0.116 * S);
  const visorTrim = makeMesh('knight_visor_trim', makeRoundedBox(0.145 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matBrass);
  visorTrim.position.set(0, 0.032 * S, 0.114 * S);
  visorOff.add(visorPlate, visorSlit, visorTrim);
  visorGeo.dispose();

  for (const sx of [-1, 1]) {
    const hingePin = makeMesh(`knight_visor_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    hingePin.position.set(sx * (L.rHelm * 0.94), helmY + 0.008 * S, 0.012 * S);
    armorGroup.add(hingePin);
  }
  rivetGeo.dispose();

  // --- 5. Hero Asymmetry: Heraldic Kite Shield (+X) & Ceremonial Greatsword (-X) ---
  const shieldGroup = makeGroup('knight_heraldic_shield_group');
  shieldGroup.position.set(0.245 * S, 0.255 * S, 0.115 * S);
  shieldGroup.rotation.set(-0.10, 0.28, -0.06);
  armorGroup.add(shieldGroup);

  const shieldPts = [
    [-0.145 * S, 0.23 * S], [0.145 * S, 0.23 * S], [0.152 * S, 0.06 * S],
    [0.095 * S, -0.14 * S], [0, -0.26 * S], [-0.095 * S, -0.14 * S], [-0.152 * S, 0.06 * S]
  ];
  const shieldMesh = markNamedPart(makeMesh(
    'knight_kite_shield',
    bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 })),
    matSteel
  ));
  shieldGroup.add(shieldMesh);

  const shieldBoss = makeMesh('knight_shield_boss', new THREE.SphereGeometry(0.032 * S, 10, 8), matBrass);
  shieldBoss.scale.set(1, 1, 0.55);
  shieldBoss.position.set(0, 0.04 * S, 0.020 * S);
  shieldGroup.add(shieldBoss);

  const matHeraldryDecal = makeCanvasDecal('mat_shield_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.velvet,
      primaryColor: '#E2B654',
      accentColor: '#F5EFE0',
      transparentBg: false
    });
  }, { width: 256, height: 320, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('knight_shield_crest', shieldMesh, matHeraldryDecal, [0.21 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: shieldGroup
  });

  // Ceremonial sword standing in a brass riser cup on the right (-X)
  const swordCupGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.045 * S], [0, 0.045 * S]], 10);
  const swordCup = makeMesh('sword_stand_cup', swordCupGeo, matBrass);
  swordCup.position.set(-0.23 * S, -0.005 * S, 0.10 * S);
  armorGroup.add(swordCup);
  swordCupGeo.dispose();

  const swordGroup = makeGroup('knight_ceremonial_sword');
  swordGroup.position.set(-0.23 * S, 0.02 * S, 0.10 * S);
  swordGroup.rotation.set(0.06, -0.18, 0.05);
  armorGroup.add(swordGroup);

  const heroBlade = buildHeroBlade({ blade: matSteel, core: matBrass }, {
    scale: S, length: 0.64 * S, widthBase: 0.046 * S, widthShoulder: 0.054 * S, thickX: 0.014 * S, hasFuller: true, name: 'display_sword_blade'
  });
  heroBlade.group.rotation.z = Math.PI;
  heroBlade.group.position.set(0, 0.65 * S, 0);
  swordGroup.add(heroBlade.group);

  const crossguard = makeMesh(
    'display_sword_crossguard',
    bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.6)),
    matBrass
  );
  crossguard.position.set(0, 0.66 * S, 0);
  swordGroup.add(crossguard);

  const swordGrip = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass }, {
    scale: S, length: 0.16 * S, radius: 0.017 * S, wrapStyle: 'leather_spiral', name: 'display_sword_grip'
  });
  swordGrip.group.position.set(0, 0.675 * S, 0);
  swordGroup.add(swordGrip.group);

  // --- 6. Optional Glass Vitrine Hood & Overhead Museum Spotlights ---
  if (hasVitrineCase) {
    const mullionW = 0.026 * S;
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(mullionW, L.vitrineH, mullionW, 0.005 * S, 1, 2.6));
    const vx = L.plinthW * 0.5 - 0.016 * S;
    const vz = L.plinthD * 0.5 - 0.016 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mullion = makeMesh(`vitrine_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matBrass);
        mullion.position.set(sx * vx, L.plinthTopY + L.vitrineH * 0.5 - 0.004 * S, sz * vz);
        animGroup.add(mullion);
      }
    }
    mullionGeo.dispose();

    const glassH = L.vitrineH - 0.024 * S;
    const glassFrontBackGeo = makeRoundedBox(L.plinthW - 0.068 * S, glassH, 0.008 * S, 0.002 * S, 1, 2.6);
    const glassSideGeo = makeRoundedBox(0.008 * S, glassH, L.plinthD - 0.068 * S, 0.002 * S, 1, 2.6);

    for (const sz of [-1, 1]) {
      const pane = makeMesh(`vitrine_glass_${sz > 0 ? 'front' : 'back'}`, glassFrontBackGeo, matGlass, false);
      pane.position.set(0, L.plinthTopY + L.vitrineH * 0.5, sz * vz);
      animGroup.add(pane);
    }
    for (const sx of [-1, 1]) {
      const pane = makeMesh(`vitrine_glass_${sx > 0 ? 'l' : 'r'}`, glassSideGeo, matGlass, false);
      pane.position.set(sx * vx, L.plinthTopY + L.vitrineH * 0.5, 0);
      animGroup.add(pane);
    }
    glassFrontBackGeo.dispose(); glassSideGeo.dispose();

    const canopy = markNamedPart(makeMesh(
      'vitrine_crown_canopy',
      makeRecessedPanel(L.plinthW + 0.056 * S, L.canopyH, L.plinthD + 0.056 * S, 0.055 * S, L.canopyH * 0.55, 0.012 * S, { upAxis: '-y' }),
      matWood
    ));
    canopy.position.set(0, L.vitrineTopY + L.canopyH * 0.5 - 0.006 * S, 0);
    animGroup.add(canopy);

    const canopyRim = makeMesh(
      'vitrine_canopy_brass_rim',
      bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.024 * S, 0.018 * S, L.plinthD + 0.024 * S, 0.005 * S, 1, 2.6)),
      matBrass
    );
    canopyRim.position.set(0, L.vitrineTopY - 0.004 * S, 0);
    animGroup.add(canopyRim);

    const spotGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const lensGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const spotX = sx * (L.plinthW * 0.28);
      const spotZ = L.plinthD * 0.24;
      const spot = makeMesh(`vitrine_spotlight_${tag}`, spotGeo, matIron);
      spot.position.set(spotX, L.vitrineTopY - 0.026 * S, spotZ);
      spot.rotation.set(0.32, 0, sx * 0.22);
      const lens = makeMesh(`vitrine_spot_lens_${tag}`, lensGeo, matGlow, false);
      lens.position.set(spotX - sx * 0.006 * S, L.vitrineTopY - 0.034 * S, spotZ - 0.010 * S);
      animGroup.add(spot, lens);
    }
    spotGeo.dispose(); lensGeo.dispose();
  } else {
    const sconceGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.048 * S], [0, 0.048 * S]], 10);
    const bulbGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ux = sx * (L.plinthW * 0.42);
      const uz = L.plinthD * 0.38;
      const sconce = makeMesh(`plinth_uplight_${tag}`, sconceGeo, matBrass);
      sconce.position.set(ux, L.plinthTopY - 0.004 * S, uz);
      sconce.rotation.set(-0.35, 0, sx * 0.25);
      const bulb = makeMesh(`plinth_uplight_lens_${tag}`, bulbGeo, matGlow, false);
      bulb.position.set(ux - sx * 0.012 * S, L.plinthTopY + 0.040 * S, uz - 0.016 * S);
      animGroup.add(sconce, bulb);
    }
    sconceGeo.dispose(); bulbGeo.dispose();
  }

  // --- 7. Sockets, Colliders & Finalization ---
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', animGroup, [0, hasVitrineCase ? L.vitrineTopY + L.canopyH : L.riserTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthBody, plinthCap], {
    name: 'col_display_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(armorGroup, {
    name: 'col_display_armor',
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