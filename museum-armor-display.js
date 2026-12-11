// Asset: museum_armor_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Gilded museum armor display with wainscoted plinth, sliding archive drawer,
// outward rear service doors, articulated knight helmet visor, heraldic shield, and glass vitrine.

export const meta = {
  id: 'museum_armor_display',
  name: 'Museum Armor Display',
  pack: 'museum_gallery',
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
  affordances: ['placeable_floor', 'museum_exhibit', 'openable_vitrine', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'armor', 'display', 'knight', 'vitrine', 'exhibit', 'medieval', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the velvet display riser for alternate museum artifacts',
    interior_socket: 'Inside the plinth archive drawer for catalog cards or curator keys',
    weapon_mount_r: 'Right-hand display stand cup for ceremonial swords or polearms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'obsidian_gallery', 'ivory_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.80,
      max: 1.12,
      step: 0.04
    },
    hasGlassVitrine: {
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
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthWidth: 0.94, hasGlassVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Ivory Pedestal',
      values: { colorway: 'ivory_marble', accentColor: '', plinthWidth: 0.80, hasGlassVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase',
      values: { colorway: 'obsidian_gallery', accentColor: '', plinthWidth: 1.12, hasGlassVitrine: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', plinthWidth: 0.98, hasGlassVitrine: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Curator Inspection',
      values: { colorway: 'obsidian_gallery', accentColor: '#00E5FF', plinthWidth: 1.04, hasGlassVitrine: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'glass_relic_pedestal',
    'gallery_bench_leather',
    'illuminated_painting_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec, makeConformedGarmentShell, makeHelmetShell, makeHelmetVisor,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'obsidian_gallery', 'ivory_marble'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.80, 1.12, 0.94);
  const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasGlassVitrine, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany:   { plinth: '#5C3422', velvet: '#8E2434', steel: '#BCC7D4', darkSteel: '#3A424D', brass: '#D4A24C', leather: '#4E311E', glow: '#FF9E2C' },
    obsidian_gallery: { plinth: '#2A2E36', velvet: '#1F4B7A', steel: '#C8D2DC', darkSteel: '#2E343D', brass: '#DFB256', leather: '#3B281B', glow: '#FFF0C2' },
    ivory_marble:     { plinth: '#DDD6C8', velvet: '#275E47', steel: '#B4C0CC', darkSteel: '#454E59', brass: '#C9963E', leather: '#5A3A22', glow: '#FFB84D' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = plinthWidth * S;
  const plinthD = 0.72 * S;
  const baseFootH = 0.06 * S;
  const plinthBodyH = 0.42 * S;
  const corniceH = 0.055 * S;
  const plinthTopY = baseFootH + plinthBodyH + corniceH;
  const riserH = 0.055 * S;
  const riserTopY = plinthTopY + riserH;
  const vitrineH = 1.44 * S;
  const crownH = 0.07 * S;
  const crownBaseY = plinthTopY + vitrineH;
  const drawerW = plinthW * 0.56;
  const drawerH = 0.115 * S;
  const drawerD = plinthD * 0.42;
  const drawerStroke = 0.22 * S;
  const plaqueW = Math.min(plinthW * 0.42, 0.36 * S);
  const plaqueH = 0.12 * S;
  const standBaseY = riserTopY;
  const hipY = riserTopY + 0.56 * S;
  const torsoH = 0.42 * S;
  const neckY = hipY + torsoH;
  const headH = 0.23 * S;
  const helmCenterY = neckY + headH * 0.48;
  const legSpreadX = 0.105 * S;
  const shoulderX = 0.205 * S;
  const shoulderY = hipY + torsoH * 0.84;

  const L = strictLayout({
    S, plinthW, plinthD, baseFootH, plinthBodyH, corniceH, plinthTopY,
    riserH, riserTopY, vitrineH, crownH, crownBaseY,
    drawerW, drawerH, drawerD, drawerStroke, plaqueW, plaqueH,
    standBaseY, hipY, torsoH, neckY, headH, helmCenterY, legSpreadX, shoulderX, shoulderY
  });

  const plinthIsStone = colorway === 'ivory_marble';
  const matPlinth = makeMat('mat_display_plinth', plinthIsStone ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth,
    roughness: plinthIsStone ? 0.68 : 0.72,
    metalness: 0.02,
    microKind: plinthIsStone ? 'stone' : 'wood'
  });
  const matVelvet = makeMat('mat_display_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkSteel = makeMat('mat_armor_dark', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_display_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_armor_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_gallery_spot', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB256';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#9C7332';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('ROYAL PLATE ARMOR', w * 0.5, h * 0.42, w - 84);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 26px Georgia, serif';
    ctx2d.fillText('CIRCA 1485 · GALLERY IV', w * 0.5, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.28, metalness: 0.42 });

  const matShieldDecal = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.velvet, primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_display_plinth) matByName.mat_display_plinth.color.set(p.plinth);
    if (matByName.mat_display_velvet) matByName.mat_display_velvet.color.set(p.velvet);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_armor_dark) matByName.mat_armor_dark.color.set(p.darkSteel);
    if (matByName.mat_display_brass) matByName.mat_display_brass.color.set(p.brass);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_gallery_spot) {
      matByName.mat_gallery_spot.color.set(g);
      setDayEmissive(matByName.mat_gallery_spot, g, 0.22);
      setNightEmissive(matByName.mat_gallery_spot, g, 1.55);
    }
  });

  // ---- 1. Stepped Wainscoted Museum Plinth ----
  const footMesh = markNamedPart(makeMesh(
    'plinth_base_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.06 * S, L.baseFootH, L.plinthD + 0.06 * S, 0.014 * S, 2, 2.5, 0.96)),
    matPlinth
  ));
  footMesh.position.set(0, L.baseFootH * 0.5, 0);
  animGroup.add(footMesh);

  const plinthMidY = L.baseFootH + L.plinthBodyH * 0.5;
  const frontHalfD = L.plinthD * 0.48;
  const upperBayH = L.drawerH + 0.04 * S;
  const lowerBayH = L.plinthBodyH - upperBayH - 0.008 * S;

  const frontDrawerHousing = markNamedPart(makeMesh(
    'plinth_front_drawer_bay',
    makeRecessedPanel(L.plinthW - 0.05 * S, upperBayH, frontHalfD, 0.032 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '+z' }),
    matPlinth
  ));
  frontDrawerHousing.position.set(0, L.baseFootH + L.plinthBodyH - upperBayH * 0.5, frontHalfD * 0.5 + 0.008 * S);
  animGroup.add(frontDrawerHousing);

  const frontWainscot = markNamedPart(makeMesh(
    'plinth_front_wainscot',
    makeRecessedPanel(L.plinthW - 0.05 * S, lowerBayH, frontHalfD, 0.048 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
    matPlinth
  ));
  frontWainscot.position.set(0, L.baseFootH + lowerBayH * 0.5, frontHalfD * 0.5 + 0.008 * S);
  animGroup.add(frontWainscot);

  const rearServiceBay = markNamedPart(makeMesh(
    'plinth_rear_service_bay',
    makeRecessedPanel(L.plinthW - 0.05 * S, L.plinthBodyH - 0.008 * S, frontHalfD, 0.042 * S, 0.14 * S, 0.008 * S, { upAxis: '-z' }),
    matPlinth
  ));
  rearServiceBay.position.set(0, plinthMidY, -frontHalfD * 0.5 - 0.008 * S);
  animGroup.add(rearServiceBay);

  for (let vi = 0; vi < 3; vi++) {
    const slat = makeMesh(`plinth_rear_louver_${vi + 1}`, makeRoundedBox(L.plinthW * 0.56, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matDarkSteel);
    slat.position.set(0, L.baseFootH + 0.12 * S + vi * 0.065 * S, -L.plinthD * 0.5 + 0.11 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideWainscot = markNamedPart(makeMesh(
      `plinth_side_wainscot_${tag}`,
      makeRecessedPanel(0.05 * S, L.plinthBodyH - 0.010 * S, L.plinthD - 0.024 * S, 0.045 * S, 0.020 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
      matPlinth
    ));
    sideWainscot.position.set(sgn * (L.plinthW * 0.5 - 0.025 * S), plinthMidY, 0);
    animGroup.add(sideWainscot);
  }

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.plinthBodyH + 0.008 * S, 0.046 * S, 0.009 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`plinth_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
      pil.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), plinthMidY, sz * (L.plinthD * 0.5 - 0.014 * S));
      animGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const corniceMesh = markNamedPart(makeMesh(
    'plinth_cornice_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.05 * S, L.corniceH, L.plinthD + 0.05 * S, 0.014 * S, 2, 2.5, 1.03)),
    matPlinth
  ));
  corniceMesh.position.set(0, L.baseFootH + L.plinthBodyH + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);

  const riserMesh = markNamedPart(makeMesh(
    'velvet_display_riser',
    makeRoundedBox(L.plinthW - 0.12 * S, L.riserH, L.plinthD - 0.12 * S, 0.016 * S, 2, 2.4, 0.97),
    matVelvet
  ));
  riserMesh.position.set(0, L.plinthTopY + L.riserH * 0.5, 0);
  animGroup.add(riserMesh);

  const riserTrim = makeMesh(
    'velvet_riser_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.105 * S, 0.014 * S, L.plinthD - 0.105 * S, 0.005 * S, 1, 2.8)),
    matBrass
  );
  riserTrim.position.set(0, L.plinthTopY + 0.009 * S, 0);
  animGroup.add(riserTrim);

  // Brass Museum Plaque mounted cleanly in front of lower wainscoting
  const plaqueFrame = markNamedPart(makeMesh(
    'museum_brass_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 2, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('plaque_text_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 2. Articulated Front Curator Archive Drawer (prismatic_slide) ----
  const drawerY = L.baseFootH + L.plinthBodyH - upperBayH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, drawerY, L.plinthD * 0.5 - 0.01 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = makeMesh(
    'archive_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matPlinth
  );
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'archive_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, 2.6)),
    matPlinth
  );
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh(
    'archive_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.8)),
    matBrass
  );
  drawerPull.position.set(0, 0, 0.026 * S);
  const scrollGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.18 * S], [0, 0.18 * S]], 10);
  const scrollMesh = makeMesh('archive_provenance_scroll', scrollGeo, matLeather);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.position.set(0.09 * S, -0.012 * S, -L.drawerD * 0.45);
  scrollGeo.dispose();
  drawerOff.add(drawerBox, drawerFace, drawerPull, scrollMesh);

  // ---- 3. Outward-Swinging Rear Service Doors (-Z face) ----
  const doorW = (L.plinthW - 0.14 * S) * 0.48;
  const doorH = L.plinthBodyH - 0.08 * S;
  const rearDoorZ = -L.plinthD * 0.5 - 0.006 * S;
  const rearDoorAng = openAmount * 1.45;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hingeX = sgn * doorW;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, plinthMidY, rearDoorZ], {
      role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * rearDoorAng, 0] });
    const panel = makeMesh(
      `rear_service_door_${tag}`,
      makeRecessedPanel(doorW - 0.012 * S, doorH, 0.022 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
      matPlinth
    );
    panel.position.set(-sgn * doorW * 0.5, 0, -0.008 * S);
    const knob = makeMesh(`rear_door_knob_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    knob.position.set(-sgn * (doorW - 0.036 * S), 0, -0.026 * S);
    doorOff.add(panel, knob);
  }

  // ---- 4. Turned Wooden Armor Mannequin Stand ----
  const standPostGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.062 * S, 0.028 * S], [0.030 * S, 0.055 * S],
    [0.024 * S, L.hipY - L.standBaseY + 0.06 * S], [0.020 * S, L.neckY - L.standBaseY + 0.08 * S], [0, L.neckY - L.standBaseY + 0.08 * S]
  ], 12);
  const standPost = markNamedPart(makeMesh('armor_stand_post', standPostGeo, matLeather));
  standPost.position.set(0, L.standBaseY - 0.012 * S, 0);
  animGroup.add(standPost);
  standPostGeo.dispose();

  const standFlangeGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.082 * S, 0.018 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 12);
  const standFlange = makeMesh('armor_stand_flange', standFlangeGeo, matBrass);
  standFlange.position.set(0, L.standBaseY - 0.006 * S, 0);
  animGroup.add(standFlange);
  standFlangeGeo.dispose();

  makeStrutBetween('armor_stand_crossbar', [-L.shoulderX, L.shoulderY, 0], [L.shoulderX, L.shoulderY, 0], 0.018 * S, matLeather, { parent: animGroup, embed: 0.012 * S });

  // ---- 5. Full Suit of Medieval Plate Armor ----
  const greaveGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.050 * S, 0.11 * S], [0.058 * S, 0.25 * S], [0.052 * S, 0.30 * S], [0, 0.30 * S]
  ], 12);
  const cuisseGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.068 * S, 0.14 * S], [0.074 * S, 0.23 * S], [0, 0.23 * S]
  ], 12);
  const kneeCopGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.095 * S, 0.016 * S, 0.45, 0.32, { segX: 8, segY: 6, oval: 0.85 }));
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.072 * S, 0.19 * S, 0.026 * S, 2, 2.3, 0.88));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * L.legSpreadX;

    const sabaton = markNamedPart(makeMesh(`armor_sabaton_${tag}`, sabatonGeo, matSteel));
    sabaton.position.set(lx, L.standBaseY + 0.030 * S, 0.035 * S);
    sabaton.rotation.y = sgn * 0.14;
    animGroup.add(sabaton);

    const toeCap = makeMesh(`armor_sabaton_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.055 * S, 0.008 * S, 1, 2.6)), matBrass);
    toeCap.position.set(lx + sgn * 0.008 * S, L.standBaseY + 0.026 * S, 0.105 * S);
    toeCap.rotation.y = sgn * 0.14;
    animGroup.add(toeCap);

    const greave = markNamedPart(makeMesh(`armor_greave_${tag}`, greaveGeo, matSteel));
    greave.position.set(lx, L.standBaseY + 0.055 * S, 0);
    animGroup.add(greave);

    const kneeCop = makeMesh(`armor_poleyn_${tag}`, kneeCopGeo, matSteel);
    kneeCop.position.set(lx, L.standBaseY + 0.34 * S, 0.058 * S);
    animGroup.add(kneeCop);

    const kneeWing = makeMesh(`armor_poleyn_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.058 * S, 0.008 * S, 1, 2.6)), matBrass);
    kneeWing.position.set(lx + sgn * 0.056 * S, L.standBaseY + 0.34 * S, 0.012 * S);
    animGroup.add(kneeWing);

    const cuisse = markNamedPart(makeMesh(`armor_cuisse_${tag}`, cuisseGeo, matSteel));
    cuisse.position.set(lx, L.standBaseY + 0.36 * S, 0);
    animGroup.add(cuisse);
  }
  greaveGeo.dispose(); cuisseGeo.dispose(); kneeCopGeo.dispose(); sabatonGeo.dispose();

  // Cuirass, Backplate, Faulds, Belt & Velvet Tabard
  const torsoGroup = makeGroup('armor_torso_group');
  torsoGroup.position.set(0, L.hipY, 0);
  animGroup.add(torsoGroup);

  const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth: 1.08 });
  const underMail = makeMesh('armor_chainmail_core', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18 }), matDarkSteel);
  torsoGroup.add(underMail);

  const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.14, L.torsoH * 0.94, {
    segY: 12, segA: 24, clearance: 0.012 * S, thickness: 0.016 * S, isArmorPlate: true
  }));
  const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matSteel));
  torsoGroup.add(cuirassMesh);
  cuirassGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.04, L.torsoH * 0.16, {
    segY: 4, segA: 22, clearance: 0.012 * S, thickness: 0.015 * S, overOuterGarment: true
  }));
  const beltMesh = makeMesh('armor_waist_belt', beltGeo, matLeather);
  torsoGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleMesh = makeMesh('armor_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.026 * S, 0.008 * S, 1, 2.8)), matBrass);
  const beltFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.10, 0, 0.008 * S);
  buckleMesh.position.set(beltFront[0], beltFront[1], beltFront[2]);
  torsoGroup.add(buckleMesh);

  const fauldGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, -0.09 * S, L.torsoH * 0.07, {
    segY: 6, segA: 22, clearance: 0.014 * S, thickness: 0.013 * S, hemFlare: 0.026 * S, isArmorPlate: true
  }));
  const fauldMesh = makeMesh('armor_fauld_skirt', fauldGeo, matSteel);
  torsoGroup.add(fauldMesh);
  fauldGeo.dispose();

  const chestRidgePts = [
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.22, 0, 0.006 * S),
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0, 0.012 * S),
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0, 0.006 * S)
  ];
  const chestRidge = makeMesh('armor_chest_ridge', makeTaperedTube(chestRidgePts, [0.009 * S, 0.015 * S, 0.010 * S], 10, 8, { profile: 'd_trim' }), matBrass);
  torsoGroup.add(chestRidge);

  const backSpinePts = [
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.22, Math.PI, 0.006 * S),
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.010 * S),
    torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI, 0.006 * S)
  ];
  const backSpine = makeMesh('armor_backplate_spine', makeTaperedTube(backSpinePts, [0.008 * S, 0.012 * S, 0.009 * S], 10, 8, { profile: 'd_trim' }), matBrass);
  torsoGroup.add(backSpine);

  const tabardGeo = makeSubdividedSheet(0.16 * S, 0.30 * S, 0.010 * S, {
    segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.08, curveZ: 0.022 * S, centered: false
  });
  const tabardFront = makeMesh('armor_velvet_tabard_f', tabardGeo, matVelvet);
  tabardFront.position.set(0, L.torsoH * 0.06, beltFront[2] + 0.006 * S);
  const tabardBack = makeMesh('armor_velvet_tabard_b', tabardGeo, matVelvet);
  tabardBack.position.set(0, L.torsoH * 0.06, -beltFront[2] - 0.006 * S);
  tabardBack.rotation.y = Math.PI;
  torsoGroup.add(tabardFront, tabardBack);
  tabardGeo.dispose();

  const gorgetGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.105 * S, 0.024 * S], [0.072 * S, 0.062 * S], [0.066 * S, 0.088 * S], [0, 0.088 * S]
  ], 16);
  const gorget = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matSteel));
  gorget.position.set(0, L.torsoH * 0.90, 0);
  torsoGroup.add(gorget);
  gorgetGeo.dispose();

  const gorgetRim = makeMesh('armor_gorget_trim', new THREE.TorusGeometry(0.070 * S, 0.010 * S, 8, 18), matBrass);
  gorgetRim.rotation.x = Math.PI * 0.5;
  gorgetRim.position.set(0, L.torsoH * 0.90 + 0.066 * S, 0);
  torsoGroup.add(gorgetRim);

  // Arms: Pauldrons, Rerebraces, Couters, Vambraces & Gauntlets
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.15 * S, 0.018 * S, 0.65, 0.55, { segX: 10, segY: 8, oval: 0.90 }));
  const upperArmGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.16 * S], [0.054 * S, 0.22 * S], [0, 0.22 * S]], 10);
  const forearmGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.16 * S], [0.048 * S, 0.21 * S], [0, 0.21 * S]], 10);
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.078 * S, 0.022 * S, 2, 2.4));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.shoulderX;
    const pauldron = markNamedPart(makeMesh(`armor_pauldron_${tag}`, pauldronGeo, matSteel));
    pauldron.position.set(sx + sgn * 0.022 * S, L.shoulderY + 0.018 * S, 0);
    pauldron.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.28);
    animGroup.add(pauldron);

    const pauldronTrim = makeMesh(`armor_pauldron_trim_${tag}`, new THREE.TorusGeometry(0.062 * S, 0.008 * S, 8, 14, Math.PI), matBrass);
    pauldronTrim.position.set(sx + sgn * 0.030 * S, L.shoulderY - 0.036 * S, 0);
    pauldronTrim.rotation.set(0, sgn * Math.PI * 0.5, Math.PI);
    animGroup.add(pauldronTrim);

    const upperArm = makeMesh(`armor_rerebrace_${tag}`, upperArmGeo, matSteel);
    upperArm.position.set(sx + sgn * 0.016 * S, L.shoulderY - 0.20 * S, 0);
    upperArm.rotation.z = -sgn * 0.12;
    animGroup.add(upperArm);

    const elbowX = sx + sgn * 0.042 * S;
    const elbowY = L.shoulderY - 0.21 * S;
    const couter = makeMesh(`armor_couter_${tag}`, new THREE.SphereGeometry(0.048 * S, 10, 8), matBrass);
    couter.position.set(elbowX, elbowY, -0.01 * S);
    animGroup.add(couter);

    const forearm = makeMesh(`armor_vambrace_${tag}`, forearmGeo, matSteel);
    forearm.position.set(elbowX + sgn * 0.008 * S, elbowY - 0.20 * S, 0.045 * S);
    forearm.rotation.set(-0.28, 0, sgn * 0.08);
    animGroup.add(forearm);

    const gauntlet = markNamedPart(makeMesh(`armor_gauntlet_${tag}`, gauntletGeo, matSteel));
    gauntlet.position.set(elbowX - sgn * 0.008 * S, elbowY - 0.24 * S, 0.078 * S);
    gauntlet.rotation.set(-0.22, 0, sgn * 0.10);
    animGroup.add(gauntlet);
  }
  pauldronGeo.dispose(); upperArmGeo.dispose(); forearmGeo.dispose(); gauntletGeo.dispose();

  // ---- 6. Knight's Close Helm & Hinged Visor (visor_pivot) ----
  const helmCfg = {
    style: 'combat_helm',
    expand: 0.15, crownExpand: 0.18, sideExpand: 0.14, backExpand: 0.16,
    wallThick: 0.012 * S,
    faceOpenHalfWDeg: 52, faceTopElevDeg: 32, faceBotElevDeg: -22,
    chinGuard: true, crownRidge: 0.018 * S, browPeak: 0.014 * S
  };
  const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
  const helmMesh = markNamedPart(makeMesh('armor_helmet_shell', helmGeo, matSteel));
  helmMesh.position.set(0, L.helmCenterY, 0);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  const innerMannequinHead = makeMesh('armor_helm_inner_core', new THREE.SphereGeometry(L.headH * 0.42, 12, 10), matDarkSteel);
  innerMannequinHead.position.set(0, L.helmCenterY, 0);
  animGroup.add(innerMannequinHead);

  const visorOriginRel = [0, 0.014 * S, 0.008 * S];
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.helmCenterY + visorOriginRel[1], visorOriginRel[2]], {
    role: 'helmet_visor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-58, 0] }, defaultOpenRatio: openAmount
  }));
  const visorOff = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * 0.82, 0, 0] });
  const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
    ...helmCfg, visorStyle: 'tactical_armored', keelRidge: 0.022 * S, pivotOrigin: visorOriginRel
  }));
  const visorMesh = markNamedPart(makeMesh('armor_helmet_visor', visorGeo, matSteel));
  visorOff.add(visorMesh);
  visorGeo.dispose();

  for (const sgn of [-1, 1]) {
    const pin = makeMesh(`visor_hinge_pin_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    pin.position.set(sgn * (L.headH * 0.56), L.helmCenterY + visorOriginRel[1], visorOriginRel[2]);
    animGroup.add(pin);
  }

  // Heroic Velvet Helmet Plume Crest
  const plumePts = [
    [0, L.helmCenterY + L.headH * 0.56, 0.01 * S],
    [0, L.helmCenterY + L.headH * 0.72, -0.05 * S],
    [0, L.helmCenterY + L.headH * 0.64, -0.14 * S],
    [0, L.helmCenterY + L.headH * 0.38, -0.19 * S],
    [0, L.helmCenterY + L.headH * 0.14, -0.18 * S]
  ];
  const plumeMesh = markNamedPart(makeMesh(
    'armor_helmet_plume',
    makeTaperedTube(plumePts, [0.016 * S, 0.036 * S, 0.044 * S, 0.034 * S, 0.014 * S], 14, 10, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0] }),
    matVelvet
  ));
  animGroup.add(plumeMesh);

  // ---- 7. Asymmetric Hero Props: Ceremonial Broadsword (-X) & Heraldic Shield (+X) ----
  const swordX = -L.plinthW * 0.30;
  const swordZ = 0.08 * S;
  const swordCupGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.032 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]], 10);
  const swordCup = makeMesh('sword_display_cup', swordCupGeo, matBrass);
  swordCup.position.set(swordX, L.standBaseY - 0.006 * S, swordZ);
  animGroup.add(swordCup);
  swordCupGeo.dispose();

  const swordGroup = makeGroup('display_ceremonial_sword');
  swordGroup.position.set(swordX, L.standBaseY + 0.86 * S, swordZ);
  swordGroup.rotation.set(0, 0.15, Math.PI);
  const swordGrip = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, emissive: matGlow }, { scale: 0.88 * S, length: 0.22 * S, radius: 0.018 * S, name: 'sword_grip' });
  const swordBlade = buildHeroBlade({ blade: matSteel, core: matBrass }, { scale: 0.88 * S, length: 0.82 * S, widthBase: 0.054 * S, widthShoulder: 0.042 * S, thickX: 0.012 * S, name: 'sword_blade' });
  swordBlade.group.position.set(0, swordGrip.topY, 0);
  const crossguard = makeMesh('sword_crossguard', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matBrass);
  crossguard.position.set(0, swordGrip.topY, 0);
  swordGroup.add(swordGrip.group, swordBlade.group, crossguard);
  animGroup.add(swordGroup);

  const shieldGroup = makeGroup('display_heraldic_shield_group');
  const shieldX = L.plinthW * 0.31;
  const shieldZ = 0.12 * S;
  shieldGroup.position.set(shieldX, L.standBaseY + 0.23 * S, shieldZ);
  shieldGroup.rotation.set(-0.16, -0.38, 0.04);
  animGroup.add(shieldGroup);

  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.20 * S], [0.14 * S, 0.20 * S], [0.13 * S, 0.02 * S], [0.085 * S, -0.13 * S], [0, -0.22 * S], [-0.085 * S, -0.13 * S], [-0.13 * S, 0.02 * S]],
    0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const shieldMesh = markNamedPart(makeMesh('heraldic_heater_shield', shieldGeo, matSteel));
  shieldGroup.add(shieldMesh);
  shieldGeo.dispose();

  mountSurfaceDecal('shield_crest_decal', shieldMesh, matShieldDecal, [0.19 * S, 0.23 * S], {
    face: '+z', offsetUV: [0, 0.015 * S], surfaceOffset: 0.0045 * S, parent: shieldGroup
  });
  const shieldEasel = makeStrutBetween('shield_easel_prop', [shieldX, L.standBaseY - 0.006 * S, shieldZ - 0.07 * S], [shieldX, L.standBaseY + 0.22 * S, shieldZ - 0.01 * S], 0.012 * S, matBrass, { parent: animGroup });
  shieldEasel.castShadow = true;

  // ---- 8. Glass Vitrine Hood & Crown Spotlights (Optional Structure Knob) ----
  if (hasGlassVitrine) {
    const postHalfX = L.plinthW * 0.5 - 0.022 * S;
    const postHalfZ = L.plinthD * 0.5 - 0.022 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.vitrineH + 0.02 * S, 0.028 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * postHalfX, L.plinthTopY + L.vitrineH * 0.5, sz * postHalfZ);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const paneW = postHalfX * 2 - 0.028 * S;
    const paneD = postHalfZ * 2 - 0.028 * S;
    const paneH = L.vitrineH - 0.016 * S;
    const paneY = L.plinthTopY + L.vitrineH * 0.5;
    const paneFBGeo = makeRoundedBox(paneW, paneH, 0.008 * S, 0.002 * S, 1, 2.6);
    const paneLRGeo = makeRoundedBox(0.008 * S, paneH, paneD, 0.002 * S, 1, 2.6);

    const glassF = markNamedPart(makeMesh('vitrine_glass_front', paneFBGeo, matGlass, false));
    glassF.position.set(0, paneY, postHalfZ);
    const glassB = makeMesh('vitrine_glass_back', paneFBGeo, matGlass, false);
    glassB.position.set(0, paneY, -postHalfZ);
    const glassL = makeMesh('vitrine_glass_left', paneLRGeo, matGlass, false);
    glassL.position.set(postHalfX, paneY, 0);
    const glassR = makeMesh('vitrine_glass_right', paneLRGeo, matGlass, false);
    glassR.position.set(-postHalfX, paneY, 0);
    animGroup.add(glassF, glassB, glassL, glassR);
    paneFBGeo.dispose(); paneLRGeo.dispose();

    const crownCap = markNamedPart(makeMesh(
      'vitrine_crown_canopy',
      makeRecessedPanel(L.plinthW + 0.05 * S, L.crownH, L.plinthD + 0.05 * S, 0.055 * S, 0.032 * S, 0.010 * S, { upAxis: '-y' }),
      matPlinth
    ));
    crownCap.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownCap);

    const crownFinial = makeMesh(
      'vitrine_crown_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.01 * S, 0.022 * S, L.plinthD + 0.01 * S, 0.008 * S, 1, 2.6)),
      matBrass
    );
    crownFinial.position.set(0, L.crownBaseY + L.crownH + 0.009 * S, 0);
    animGroup.add(crownFinial);

    const spotHousingGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const spotLensGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const housing = makeMesh(`vitrine_spotlight_${tag}`, spotHousingGeo, matDarkSteel);
      housing.position.set(sx * L.plinthW * 0.24, L.crownBaseY - 0.012 * S, L.plinthD * 0.22);
      housing.rotation.set(0.32, 0, sx * 0.18);
      const lens = makeMesh(`vitrine_spot_lens_${tag}`, spotLensGeo, matGlow, false);
      lens.position.set(sx * L.plinthW * 0.23, L.crownBaseY - 0.018 * S, L.plinthD * 0.205);
      animGroup.add(housing, lens);
    }
    spotHousingGeo.dispose(); spotLensGeo.dispose();
  } else {
    // Open-pedestal gallery rail accent bar with subtle uplights
    const uplightGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const pod = makeMesh(`pedestal_uplight_pod_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.008 * S, 1, 2.6)), matDarkSteel);
      pod.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.plinthTopY + 0.014 * S, L.plinthD * 0.5 - 0.055 * S);
      const bulb = makeMesh(`pedestal_uplight_lens_${sx > 0 ? 'l' : 'r'}`, uplightGeo, matGlow, false);
      bulb.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), L.plinthTopY + 0.028 * S, L.plinthD * 0.5 - 0.055 * S);
      animGroup.add(pod, bulb);
    }
    uplightGeo.dispose();
  }

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('weapon_mount_r', animGroup, [swordX, L.standBaseY + 0.04 * S, swordZ], [0, 0, 0], {
    accepts: ['weapon_melee']
  });

  addAutoCollider([footMesh, corniceMesh], {
    name: 'col_display_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_display_full',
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