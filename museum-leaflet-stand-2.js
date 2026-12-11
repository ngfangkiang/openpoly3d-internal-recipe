// Asset: museum_leaflet_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator museum leaflet & exhibition guide stand with tiered acrylic pockets,
// sliding lower restock drawer, 512px header signage, and optional gallery picture-light.

export const meta = {
  id: 'museum_leaflet_stand',
  name: 'Museum Leaflet Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'brochure_dispenser',
    'openable_drawer',
    'museum_signage',
    'customizable_colorway'
  ],
  sceneTags: ['museum', 'gallery', 'leaflet', 'brochure', 'stand', 'display', 'signage', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top-left brochure pocket for museum maps or exhibition guides',
    slot_2: 'Top-right brochure pocket for audio tour or event pamphlets',
    interior_socket: 'Inside lower restock drawer for spare bundled leaflets',
    top_stack: 'Top header crown center for small gallery indicator or directional topper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'gallery_ivory', 'obsidian_slate']
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    pocketTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeaderLamp: {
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
      label: 'Mahogany Curator Stand',
      values: { colorway: 'mahogany_brass', widthSpan: 0.68, pocketTiers: 3, hasHeaderLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Gallery Rack',
      values: { colorway: 'gallery_ivory', widthSpan: 0.52, pocketTiers: 2, hasHeaderLamp: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Exhibition Kiosk',
      values: { colorway: 'mahogany_brass', widthSpan: 0.88, pocketTiers: 4, hasHeaderLamp: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Gallery Glow',
      values: { colorway: 'obsidian_slate', widthSpan: 0.72, pocketTiers: 3, hasHeaderLamp: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Daylight Ivory Rack',
      values: { colorway: 'gallery_ivory', widthSpan: 0.80, pocketTiers: 4, hasHeaderLamp: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_glass_vitrine',
    'museum_bench_tufted',
    'exhibition_wall_plaque'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'gallery_ivory', 'obsidian_slate'], 'mahogany_brass');
  const widthSpan = clamp(options.widthSpan, 0.52, 0.88, 0.68);
  const pocketTiers = clampInt(options.pocketTiers, 2, 4, 3);
  const hasHeaderLamp = options.hasHeaderLamp !== undefined ? Boolean(options.hasHeaderLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, widthSpan, pocketTiers, hasHeaderLamp, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mahogany_brass: {
      wood: '#6B3A26', plinth: '#3E424B', brass: '#D4A24C', darkMetal: '#2D323A',
      velvet: '#7A2332', paperA: '#2F6FD6', paperB: '#C93B4B', paperC: '#3B8C5A',
      paperD: '#E2A84B', glow: '#FF9E2C', headerBg: '#2A1914', headerText: '#FFF6E5'
    },
    gallery_ivory: {
      wood: '#DFD6C7', plinth: '#7A828E', brass: '#C8A458', darkMetal: '#464D57',
      velvet: '#334E68', paperA: '#2F6FD6', paperB: '#D95D39', paperC: '#3B8C5A',
      paperD: '#7C5295', glow: '#FFF0B8', headerBg: '#2E3A48', headerText: '#FFF8EC'
    },
    obsidian_slate: {
      wood: '#333944', plinth: '#23272F', brass: '#B8C4D0', darkMetal: '#1F232A',
      velvet: '#1E4E5F', paperA: '#00A8CC', paperB: '#E05A47', paperC: '#48A9A6',
      paperD: '#E4B363', glow: '#00E5FF', headerBg: '#191D24', headerText: '#EEF5FB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

  const cols = widthSpan >= 0.76 ? 3 : 2;
  const bodyW = widthSpan * S;
  const plinthW = bodyW + 0.08 * S;
  const plinthD = 0.44 * S;
  const footH = 0.024 * S;
  const plinthH = 0.056 * S;
  const collarH = 0.018 * S;
  const pedestalBotY = footH + plinthH + collarH;
  const pedestalH = 0.40 * S;
  const pedestalTopY = pedestalBotY + pedestalH;
  const pedestalD = 0.36 * S;
  const wallT = 0.036 * S;
  const capH = 0.028 * S;
  const pedestalInnerH = pedestalH - capH;
  const drawerW = bodyW - wallT * 2 - 0.022 * S;
  const drawerH = pedestalInnerH - 0.028 * S;
  const drawerD = pedestalD - wallT - 0.030 * S;
  const drawerY = pedestalBotY + pedestalInnerH * 0.5;
  const drawerStroke = Math.min(0.24 * S, drawerD * 0.72);

  const rackBotY = pedestalTopY;
  const tierStepY = (pocketTiers >= 4 ? 0.195 : 0.225) * S;
  const rackH = tierStepY * pocketTiers + 0.08 * S;
  const rackTopY = rackBotY + rackH;
  const rackTiltRad = 0.19;
  const rackBotZ = 0.075 * S;
  const rackTopZ = rackBotZ - Math.sin(rackTiltRad) * rackH;
  const headerH = 0.18 * S;
  const headerY = rackTopY + headerH * 0.5 + 0.015 * S;
  const headerZ = rackTopZ - 0.012 * S;
  const sideThick = 0.034 * S;
  const rFoot = 0.024 * S;
  const rPin = 0.007 * S;
  const rLamp = 0.020 * S;

  const L = strictLayout({
    S, cols, pocketTiers, bodyW, plinthW, plinthD, footH, plinthH, collarH,
    pedestalBotY, pedestalH, pedestalTopY, pedestalD, wallT, capH, pedestalInnerH,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    rackBotY, tierStepY, rackH, rackTopY, rackTiltRad, rackBotZ, rackTopZ,
    headerH, headerY, headerZ, sideThick, rFoot, rPin, rLamp
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matPlinth = makeMat('mat_stand_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.86, metalness: 0.02 });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matDarkMetal = makeMat('mat_stand_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matPaperA = makeMat('mat_leaflet_a', 'primary_surface', { color: pal.paperA, roughness: 0.62, metalness: 0.0 });
  const matPaperB = makeMat('mat_leaflet_b', 'secondary_trim', { color: pal.paperB, roughness: 0.62, metalness: 0.0 });
  const matPaperC = makeMat('mat_leaflet_c', 'cloth_accent', { color: pal.paperC, roughness: 0.62, metalness: 0.0 });
  const matPaperD = makeMat('mat_leaflet_d', 'primary_surface', { color: pal.paperD, roughness: 0.62, metalness: 0.0 });
  const matPaperCream = makeMat('mat_leaflet_cream', 'secondary_trim', { color: '#F6F1E6', roughness: 0.66, metalness: 0.0 });
  const matAcrylic = makeMat('mat_pocket_acrylic', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_header_lamp_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_dark_metal) matByName.mat_stand_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_leaflet_a) matByName.mat_leaflet_a.color.set(p.paperA);
    if (matByName.mat_leaflet_b) matByName.mat_leaflet_b.color.set(p.paperB);
    if (matByName.mat_leaflet_c) matByName.mat_leaflet_c.color.set(p.paperC);
    if (matByName.mat_leaflet_d) matByName.mat_leaflet_d.color.set(p.paperD);
    if (matByName.mat_header_lamp_glow) {
      matByName.mat_header_lamp_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_header_lamp_glow, p.glow, 0.16);
      setNightEmissive(matByName.mat_header_lamp_glow, p.glow, 1.55);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.72, L.footH], [L.rFoot * 0.65, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLower = markNamedPart(makeMesh(
    'stand_plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smooth),
    matPlinth
  ));
  plinthLower.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthLower);

  const plinthCollar = makeMesh(
    'stand_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.026 * S, L.collarH + 0.008 * S, L.pedestalD + 0.026 * S, 0.006 * S, 2, smooth)),
    matBrass
  );
  plinthCollar.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthCollar);

  const sideWallGeoL = makeRecessedPanel(L.wallT, L.pedestalInnerH + 0.008 * S, L.pedestalD - 0.016 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
  const sideWallL = markNamedPart(makeMesh('pedestal_wall_l', sideWallGeoL, matWood));
  sideWallL.position.set(L.bodyW * 0.5 - L.wallT * 0.5, L.pedestalBotY + L.pedestalInnerH * 0.5, 0);
  const sideWallGeoR = makeRecessedPanel(L.wallT, L.pedestalInnerH + 0.008 * S, L.pedestalD - 0.016 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-x' });
  const sideWallR = markNamedPart(makeMesh('pedestal_wall_r', sideWallGeoR, matWood));
  sideWallR.position.set(-(L.bodyW * 0.5 - L.wallT * 0.5), L.pedestalBotY + L.pedestalInnerH * 0.5, 0);
  const rearWallGeo = makeRecessedPanel(L.bodyW - L.wallT * 2 + 0.006 * S, L.pedestalInnerH + 0.008 * S, L.wallT, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const rearWall = markNamedPart(makeMesh('pedestal_wall_back', rearWallGeo, matWood));
  rearWall.position.set(0, L.pedestalBotY + L.pedestalInnerH * 0.5, -(L.pedestalD * 0.5 - L.wallT * 0.5));
  animGroup.add(sideWallL, sideWallR, rearWall);
  sideWallGeoL.dispose(); sideWallGeoR.dispose(); rearWallGeo.dispose();

  const rearPlate = makeMesh(
    'pedestal_rear_service_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.34, 0.065 * S, 0.010 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  rearPlate.position.set(0, L.pedestalBotY + L.pedestalInnerH * 0.52, -L.pedestalD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);

  const pedestalCap = markNamedPart(makeMesh(
    'pedestal_top_cap',
    makeRoundedBox(L.bodyW + 0.032 * S, L.capH, L.pedestalD + 0.032 * S, 0.010 * S, 2, smooth),
    matWood
  ));
  pedestalCap.position.set(0, L.pedestalTopY - L.capH * 0.5, 0);
  const capTrim = makeMesh(
    'pedestal_cap_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.038 * S, 0.009 * S, L.pedestalD + 0.038 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  capTrim.position.set(0, L.pedestalTopY - L.capH + 0.006 * S, 0);
  animGroup.add(pedestalCap, capTrim);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.pedestalD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_supply_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFelt = makeMesh(
    'drawer_felt_liner',
    makeRoundedBox(L.drawerW - 0.042 * S, 0.008 * S, L.drawerD - 0.042 * S, 0.003 * S, 1, 2.4),
    matVelvet
  );
  drawerFelt.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5);

  const drawerFront = markNamedPart(makeMesh(
    'drawer_supply_front',
    makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smooth),
    matWood
  ));
  drawerFront.position.set(0, 0, 0.009 * S);

  const drawerLabelFrame = makeMesh(
    'drawer_label_holder',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  drawerLabelFrame.position.set(0, 0.056 * S, 0.022 * S);

  const drawerPull = makeMesh(
    'drawer_brass_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, -0.014 * S, 0.028 * S);
  drawerOff.add(drawerBox, drawerFelt, drawerFront, drawerLabelFrame, drawerPull);

  const spareMats = [matPaperA, matPaperB, matPaperC, matPaperD];
  const spareW = Math.min(0.13 * S, (L.drawerW - 0.08 * S) * 0.44);
  const spareD = Math.min(0.18 * S, L.drawerD - 0.07 * S);
  const spareGeo = makeRoundedBox(spareW, 0.018 * S, spareD, 0.003 * S, 1, 2.4);
  for (let sIdx = 0; sIdx < 2; sIdx++) {
    const sx = (sIdx === 0 ? -1 : 1) * (spareW * 0.60);
    for (let layer = 0; layer < 3; layer++) {
      const bundle = makeMesh(`drawer_spare_stack_${sIdx + 1}_${layer + 1}`, spareGeo, spareMats[(sIdx * 2 + layer) % spareMats.length]);
      bundle.position.set(sx + (rand() - 0.5) * 0.008 * S, -L.drawerH * 0.24 + layer * 0.020 * S, -L.drawerD * 0.52 + (rand() - 0.5) * 0.008 * S);
      bundle.rotation.y = (rand() - 0.5) * 0.09;
      drawerOff.add(bundle);
    }
  }
  spareGeo.dispose();

  const sidePts = [
    [L.rackBotZ + 0.068 * S, L.rackBotY - 0.02 * S],
    [L.rackTopZ + 0.058 * S, L.rackTopY + 0.01 * S],
    [L.rackTopZ - 0.062 * S, L.rackTopY + 0.01 * S],
    [L.rackBotZ - 0.145 * S, L.rackBotY - 0.02 * S]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, L.sideThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`rack_side_upright_${tag}`, sideGeo, matWood));
    rail.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5 - 0.008 * S), 0, 0);
    animGroup.add(rail);

    const railTrim = makeMesh(
      `rack_side_brass_strip_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.rackH - 0.04 * S, 0.014 * S, 0.003 * S, 1, 2.6)),
      matBrass
    );
    railTrim.position.set(
      sgn * (L.bodyW * 0.5 - 0.006 * S),
      L.rackBotY + L.rackH * 0.5,
      (L.rackBotZ + L.rackTopZ) * 0.5 + 0.042 * S
    );
    railTrim.rotation.x = -L.rackTiltRad;
    animGroup.add(railTrim);
  }
  sideGeo.dispose();

  const rackBackW = L.bodyW - L.sideThick * 2 - 0.012 * S;
  const rackBackGeo = makeRecessedPanel(rackBackW, L.rackH + 0.02 * S, 0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rackBack = markNamedPart(makeMesh('rack_backboard', rackBackGeo, matWood));
  rackBack.position.set(0, L.rackBotY + L.rackH * 0.5, (L.rackBotZ + L.rackTopZ) * 0.5 - 0.020 * S);
  rackBack.rotation.x = -L.rackTiltRad;
  animGroup.add(rackBack);
  rackBackGeo.dispose();

  const rackVelvetBack = makeMesh(
    'rack_velvet_backing',
    makeRoundedBox(rackBackW - 0.016 * S, L.rackH - 0.02 * S, 0.008 * S, 0.003 * S, 1, 2.4),
    matVelvet
  );
  rackVelvetBack.position.set(0, L.rackBotY + L.rackH * 0.5, (L.rackBotZ + L.rackTopZ) * 0.5 - 0.003 * S);
  rackVelvetBack.rotation.x = -L.rackTiltRad;
  animGroup.add(rackVelvetBack);

  for (const frac of [0.28, 0.72]) {
    const by = L.rackBotY + L.rackH * frac;
    const bz = L.rackBotZ - Math.sin(L.rackTiltRad) * (L.rackH * frac) - 0.048 * S;
    makeStrutBetween(
      `rack_rear_brace_${frac > 0.5 ? 'top' : 'low'}`,
      [-(L.bodyW * 0.5 - 0.024 * S), by, bz],
      [L.bodyW * 0.5 - 0.024 * S, by, bz],
      0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S }
    );
  }

  const leafletDecalMat = makeCanvasDecal('mat_leaflet_cover_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(10, 10, w - 20, h * 0.34);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MUSEUM', w * 0.5, h * 0.20, w - 32);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('MAP & GUIDE', w * 0.5, h * 0.34, w - 32);
    ctx2d.fillStyle = pal.paperA;
    ctx2d.fillRect(20, h * 0.48, w - 40, h * 0.24);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(20, h * 0.78, w * 0.62, 7);
    ctx2d.fillRect(20, h * 0.85, w * 0.46, 7);
  }, { width: 160, height: 256, roughness: 0.54, metalness: 0.04, transparent: false });

  const innerSpanW = L.bodyW - L.sideThick * 2 - 0.032 * S;
  const colW = innerSpanW / L.cols;
  const leafletW = colW * 0.78;
  const leafletH = Math.min(0.195 * S, L.tierStepY * 0.88);
  const shelfGeo = makeRoundedBox(innerSpanW + 0.012 * S, 0.016 * S, 0.058 * S, 0.004 * S, 1, 2.5);
  const acrylicGeo = makeRoundedBox(innerSpanW + 0.006 * S, 0.072 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const dividerGeo = makeRoundedBox(0.008 * S, 0.076 * S, 0.048 * S, 0.002 * S, 1, 2.4);
  const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin, 0.022 * S], [0, 0.022 * S]], 8);
  const leafletGeo = makeRoundedBox(leafletW, leafletH, 0.006 * S, 0.002 * S, 1, 2.4);

  let topLeftPocketPos = [-colW * 0.5, L.rackTopY - 0.10 * S, L.rackTopZ + 0.04 * S];
  let topRightPocketPos = [colW * 0.5, L.rackTopY - 0.10 * S, L.rackTopZ + 0.04 * S];

  for (let t = 0; t < L.pocketTiers; t++) {
    const tierY = L.rackBotY + 0.055 * S + t * L.tierStepY;
    const tierZ = L.rackBotZ - Math.sin(L.rackTiltRad) * (tierY - L.rackBotY);
    const tierGroup = new THREE.Group();
    tierGroup.name = `pocket_tier_${t + 1}`;
    tierGroup.position.set(0, tierY, tierZ);
    tierGroup.rotation.x = -L.rackTiltRad;
    animGroup.add(tierGroup);

    const shelf = markNamedPart(makeMesh(`pocket_shelf_${t + 1}`, shelfGeo, matWood));
    shelf.position.set(0, 0, 0.022 * S);
    tierGroup.add(shelf);

    const acrylicBar = markNamedPart(makeMesh(`pocket_acrylic_${t + 1}`, acrylicGeo, matAcrylic, false));
    acrylicBar.position.set(0, 0.044 * S, 0.048 * S);
    tierGroup.add(acrylicBar);

    for (const sgn of [-1, 1]) {
      const pin = makeMesh(`pocket_pin_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(sgn * (innerSpanW * 0.5 - 0.012 * S), 0.048 * S, 0.036 * S);
      tierGroup.add(pin);
    }

    for (let d = 1; d < L.cols; d++) {
      const dx = -innerSpanW * 0.5 + d * colW;
      const div = makeMesh(`pocket_divider_${t + 1}_${d}`, dividerGeo, matBrass);
      div.position.set(dx, 0.044 * S, 0.024 * S);
      tierGroup.add(div);
    }

    for (let c = 0; c < L.cols; c++) {
      const cx = -innerSpanW * 0.5 + (c + 0.5) * colW;
      const matLeaf = spareMats[(t * L.cols + c) % spareMats.length];
      for (let st = 0; st < 2; st++) {
        const leaf = makeMesh(
          `leaflet_t${t + 1}_c${c + 1}_s${st + 1}`,
          leafletGeo,
          st === 1 ? matLeaf : matPaperCream
        );
        leaf.position.set(cx + (rand() - 0.5) * 0.004 * S, 0.008 * S + leafletH * 0.5, 0.012 * S + st * 0.011 * S);
        leaf.rotation.z = (rand() - 0.5) * 0.045;
        tierGroup.add(leaf);

        if (t === L.pocketTiers - 1 && st === 1 && (c === 0 || c === L.cols - 1)) {
          mountSurfaceDecal(`leaflet_decal_t${t + 1}_c${c + 1}`, leaf, leafletDecalMat, [leafletW * 0.90, leafletH * 0.90], {
            face: '+z', surfaceOffset: 0.003 * S, parent: tierGroup
          });
        }
      }
      if (t === L.pocketTiers - 1 && c === 0) {
        topLeftPocketPos = [cx, tierY + 0.09 * S, tierZ + 0.038 * S];
      }
      if (t === L.pocketTiers - 1 && c === L.cols - 1) {
        topRightPocketPos = [cx, tierY + 0.09 * S, tierZ + 0.038 * S];
      }
    }
  }
  shelfGeo.dispose(); acrylicGeo.dispose(); dividerGeo.dispose(); pinGeo.dispose(); leafletGeo.dispose();

  const headerFrame = markNamedPart(makeMesh(
    'header_sign_frame',
    makeRoundedBox(L.bodyW + 0.016 * S, L.headerH, 0.044 * S, 0.010 * S, 2, smooth),
    matWood
  ));
  headerFrame.position.set(0, L.headerY, L.headerZ);
  animGroup.add(headerFrame);

  const headerCrown = makeMesh(
    'header_crown_molding',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.044 * S, 0.022 * S, 0.064 * S, 0.007 * S, 2, smooth)),
    matBrass
  );
  headerCrown.position.set(0, L.headerY + L.headerH * 0.5 + 0.007 * S, L.headerZ);
  animGroup.add(headerCrown);

  const headerPlaque = markNamedPart(makeMesh(
    'header_title_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.048 * S, L.headerH - 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
    matBrass
  ));
  mountOnBounds(headerPlaque, headerFrame, '+z', 0.003 * S, [0, 0, 0], animGroup);

  const headerDecalMat = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(255,246,229,0.28)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = pal.headerText;
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VISITOR GUIDES', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FREE MAPS  •  EXHIBITIONS', w * 0.5, h * 0.72, w - 64);
  }, {
    width: 512, height: 192, roughness: 0.34, metalness: 0.12, transparent: false,
    dayEmissive: pal.headerBg, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.glow, nightEmissiveIntensity: 0.22
  });
  mountSurfaceDecal('header_sign_face', headerPlaque, headerDecalMat, [L.bodyW - 0.068 * S, L.headerH - 0.060 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearHeaderEmblem = makeMesh(
    'header_rear_emblem',
    bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.42, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6)),
    matBrass
  );
  mountOnBounds(rearHeaderEmblem, headerFrame, '-z', 0.003 * S, [0, 0, 0], animGroup);

  if (hasHeaderLamp) {
    const crownTopY = L.headerY + L.headerH * 0.5 + 0.016 * S;
    const lampY = crownTopY + 0.072 * S;
    const lampZ = L.headerZ + 0.135 * S;
    const lampW = Math.min(0.42 * S, L.bodyW * 0.64);

    for (const sgn of [-1, 1]) {
      const bx = sgn * (lampW * 0.34);
      makeStrutBetween(
        `header_lamp_arm_up_${sgn > 0 ? 'l' : 'r'}`,
        [bx, crownTopY - 0.004 * S, L.headerZ],
        [bx, lampY + 0.018 * S, L.headerZ + 0.045 * S],
        0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
      );
      makeStrutBetween(
        `header_lamp_arm_fwd_${sgn > 0 ? 'l' : 'r'}`,
        [bx, lampY + 0.018 * S, L.headerZ + 0.045 * S],
        [bx, lampY, lampZ],
        0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const hoodGeo = makeLatheProfile([
      [0, -lampW * 0.5], [L.rLamp, -lampW * 0.5], [L.rLamp * 1.12, -lampW * 0.42],
      [L.rLamp * 1.12, lampW * 0.42], [L.rLamp, lampW * 0.5], [0, lampW * 0.5]
    ], 12);
    const lampHood = markNamedPart(makeMesh('header_lamp_hood', hoodGeo, matBrass));
    lampHood.rotation.z = -Math.PI * 0.5;
    lampHood.position.set(0, lampY, lampZ);
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const diffuser = markNamedPart(makeMesh(
      'header_lamp_diffuser',
      makeRoundedBox(lampW * 0.86, 0.010 * S, L.rLamp * 1.15, 0.003 * S, 1, 2.4),
      matLampGlow,
      false
    ));
    diffuser.position.set(0, lampY - L.rLamp * 0.92, lampZ - 0.004 * S);
    diffuser.rotation.x = 0.25;
    animGroup.add(diffuser);
  }

  addSocket('slot_1', animGroup, topLeftPocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
  addSocket('slot_2', animGroup, topRightPocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.14, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.5 + 0.018 * S, L.headerZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_main',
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