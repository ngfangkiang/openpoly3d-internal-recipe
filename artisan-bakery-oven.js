// Asset: artisan_bakery_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'artisan_bakery_oven',
  name: 'Artisan Bakery Oven',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_door', 'warm_light_source', 'customizable_colorway'],
  sceneTags: ['bakery', 'oven', 'hearth', 'crafting', 'kitchen', 'bread', 'cozy', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Sliding baking tray center inside the oven chamber for loaves, pies, or baking pans',
    top_stack: 'Front-left overhanging stone hearth ledge for flour sacks, bowls, or utensils',
    slot_1: 'Front-right overhanging stone hearth ledge for cooling loaves or spice jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_hearth',
      options: ['terracotta_hearth', 'cast_iron_bistro', 'provence_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.14,
      min: 0.90,
      max: 1.42,
      step: 0.04
    },
    hasChimneyHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBakedGoods: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Artisan Hearth',
      values: { colorway: 'terracotta_hearth', accentColor: '', ovenWidth: 1.14, hasChimneyHood: true, hasBakedGoods: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Counter Oven',
      values: { colorway: 'provence_cream', accentColor: '', ovenWidth: 0.90, hasChimneyHood: false, hasBakedGoods: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Bistro Bakehouse',
      values: { colorway: 'cast_iron_bistro', accentColor: '', ovenWidth: 1.42, hasChimneyHood: true, hasBakedGoods: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Ember Bake',
      values: { colorway: 'terracotta_hearth', accentColor: '#FF9E2C', ovenWidth: 1.18, hasChimneyHood: true, hasBakedGoods: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Provence Hearth Dome',
      values: { colorway: 'provence_cream', accentColor: '#FFB74D', ovenWidth: 1.24, hasChimneyHood: false, hasBakedGoods: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'artisan_dough_table',
    'wooden_bread_rack',
    'sack_of_flour_cluster',
    'copper_pastry_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_hearth', 'cast_iron_bistro', 'provence_cream'], 'terracotta_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.90, 1.42, 1.14);
  const hasChimneyHood = options.hasChimneyHood !== undefined ? Boolean(options.hasChimneyHood) : true;
  const hasBakedGoods = options.hasBakedGoods !== undefined ? Boolean(options.hasBakedGoods) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ovenWidth, hasChimneyHood, hasBakedGoods, openAmount, nightMode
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
    terracotta_hearth: {
      dome: '#C86442',
      stone: '#7E838A',
      plinth: '#5B6068',
      iron: '#343A42',
      brass: '#D4A24C',
      wood: '#946239',
      bark: '#5C3B22',
      bread: '#D99345',
      crust: '#F2D2A2',
      ember: '#FF8424'
    },
    cast_iron_bistro: {
      dome: '#48505B',
      stone: '#656C75',
      plinth: '#3F454E',
      iron: '#292E36',
      brass: '#E0AC4F',
      wood: '#7A4F2B',
      bark: '#4A2F1B',
      bread: '#D48A3B',
      crust: '#F0CFA0',
      ember: '#FF6B1A'
    },
    provence_cream: {
      dome: '#E8DEC8',
      stone: '#9C968B',
      plinth: '#757068',
      iron: '#3A414A',
      brass: '#C99646',
      wood: '#A6754B',
      bark: '#6A472A',
      bread: '#DC9A4B',
      crust: '#F7DFB8',
      ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_hearth;
  const emberHex = resolveHex(accentColor, pal.ember);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const wMode = roleProfile.weatheringPreset || 'subtle';

  const plinthH = 0.085;
  const baseW = ovenWidth;
  const baseH = 0.64;
  const baseD = 0.90;
  const hearthY = plinthH + baseH;
  const slabW = baseW + 0.14;
  const slabH = 0.095;
  const slabD = baseD + 0.16;
  const slabZ = 0.04;

  const domeBaseY = hearthY + slabH;
  const chamberW = baseW - 0.06;
  const chamberH = 0.44;
  const chamberD = baseD - 0.06;
  const chamberZ = -0.02;
  const wallT = 0.13;
  const openingW = chamberW - wallT * 2;
  const openingH = chamberH - wallT * 1.45;
  const chamberFrontZ = chamberZ + chamberD * 0.5;

  const domeCapH = 0.16;
  const archH = 0.24;
  const domeTopY = domeBaseY + chamberH + domeCapH + archH;
  const chimneyZ = chamberZ - chamberD * 0.16;
  const chimneyH = 0.68;

  const trayY = domeBaseY + wallT * 0.68;
  const traySlideMax = 0.24;
  const traySlide = openAmount > 0.25 ? ((openAmount - 0.25) / 0.75) * traySlideMax : 0;

  const L = strictLayout({
    plinthH, baseW, baseH, baseD, hearthY,
    slabW, slabH, slabD, slabZ,
    domeBaseY, chamberW, chamberH, chamberD, chamberZ,
    wallT, openingW, openingH, chamberFrontZ,
    domeCapH, archH, domeTopY, chimneyZ, chimneyH,
    trayY, traySlideMax, traySlide,
    hasChimneyHood, hasBakedGoods
  });

  const matDome = makeMat('mat_oven_dome', 'primary_surface', {
    color: pal.dome, roughness: 0.82, metalness: 0.02, weathering: wMode, microTexture: true, microKind: 'stone'
  });
  const matStone = makeMat('mat_oven_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: wMode, microTexture: true, microKind: 'stone'
  });
  const matPlinth = makeMat('mat_oven_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: wMode
  });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: wMode
  });
  const matBrass = makeMat('mat_oven_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_oven_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBark = makeMat('mat_oven_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'bark'
  });
  const matBread = makeMat('mat_oven_bread', 'organic_skin', {
    color: pal.bread, roughness: 0.64, metalness: 0.0
  });
  const matCrust = makeMat('mat_oven_crust', 'cloth_accent', {
    color: pal.crust, roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_oven_glass', 'glass_clear', {
    color: '#FFE0B2', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmber = makeMat('mat_oven_ember', 'emissive_core', {
    color: emberHex, roughness: 0.36, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_hearth;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_oven_dome) matByName.mat_oven_dome.color.set(p.dome);
    if (matByName.mat_oven_stone) matByName.mat_oven_stone.color.set(p.stone);
    if (matByName.mat_oven_plinth) matByName.mat_oven_plinth.color.set(p.plinth);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_brass) matByName.mat_oven_brass.color.set(p.brass);
    if (matByName.mat_oven_wood) matByName.mat_oven_wood.color.set(p.wood);
    if (matByName.mat_oven_bark) matByName.mat_oven_bark.color.set(p.bark);
    if (matByName.mat_oven_bread) matByName.mat_oven_bread.color.set(p.bread);
    if (matByName.mat_oven_crust) matByName.mat_oven_crust.color.set(p.crust);
    if (matByName.mat_oven_ember) {
      matByName.mat_oven_ember.color.set(eHex);
      setDayEmissive(matByName.mat_oven_ember, eHex, 0.48);
      setNightEmissive(matByName.mat_oven_ember, eHex, 1.65);
    }
  });

  // 1. Plinth & Recessed Firewood Storage Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.08, L.plinthH, L.baseD + 0.08, 0.018, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('oven_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cubbyBorder = 0.11;
  const cubbyDepth = L.baseD * 0.64;
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, cubbyBorder, cubbyDepth, 0.016, { face: '+z' });
  const baseMesh = markNamedPart(makeMesh('oven_stone_base', baseGeo, matStone));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.13, 0.085, 0.012, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let qi = 0; qi < 3; qi++) {
        const q = makeMesh(`base_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi + 1}`, quoinGeo, matPlinth);
        const wBump = qi % 2 === 0 ? 0.014 : 0.008;
        q.position.set(
          sx * (L.baseW * 0.5 - 0.032 + wBump),
          L.plinthH + 0.11 + qi * 0.21,
          sz * (L.baseD * 0.5 - 0.032 + wBump)
        );
        animGroup.add(q);
      }
    }
  }
  quoinGeo.dispose();

  // Rear cleanout hatch on -Z back wall for back_34 visual richness
  const cleanoutFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.22, 0.032, 0.008, 1, 2.5));
  const cleanoutFrame = markNamedPart(makeMesh('rear_cleanout_hatch', cleanoutFrameGeo, matIron));
  cleanoutFrame.position.set(0, L.plinthH + L.baseH * 0.54, -L.baseD * 0.5 - 0.012);
  animGroup.add(cleanoutFrame);
  cleanoutFrameGeo.dispose();

  const cleanoutLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.026, 0.026, 0.005, 1, 2.5));
  const cleanoutLatch = makeMesh('rear_cleanout_latch', cleanoutLatchGeo, matBrass);
  cleanoutLatch.position.set(0, L.plinthH + L.baseH * 0.54, -L.baseD * 0.5 - 0.032);
  animGroup.add(cleanoutLatch);
  cleanoutLatchGeo.dispose();

  // Stacked firewood pyramid inside recessed base cubby
  if (L.hasBakedGoods) {
    const rLog = 0.048;
    const logLen = cubbyDepth * 0.78;
    const logBodyGeo = new THREE.CylinderGeometry(rLog, rLog * 1.04, logLen, 10);
    logBodyGeo.rotateX(Math.PI * 0.5);
    const logEndGeo = new THREE.CylinderGeometry(rLog * 0.86, rLog * 0.86, 0.008, 10);
    logEndGeo.rotateX(Math.PI * 0.5);

    const cubbyFloorY = L.plinthH + cubbyBorder;
    const cubbyInnerW = L.baseW - cubbyBorder * 2 - 0.06;
    const maxCols = Math.max(3, Math.min(6, Math.floor(cubbyInnerW / (rLog * 2.15))));
    const logZ = L.baseD * 0.5 - cubbyDepth * 0.48;

    let logIdx = 0;
    for (let row = 0; row < 3; row++) {
      const cols = Math.max(1, maxCols - row);
      const yPos = cubbyFloorY + rLog + row * rLog * Math.sqrt(3) * 0.98;
      if (yPos + rLog > L.hearthY - cubbyBorder - 0.02) break;
      const span = (cols - 1) * rLog * 2.08;
      for (let c = 0; c < cols; c++) {
        logIdx++;
        const xPos = -span * 0.5 + c * rLog * 2.08;
        const jitterYaw = (rand() - 0.5) * 0.07;
        const log = makeMesh(`firewood_log_${logIdx}`, logBodyGeo, matBark);
        log.position.set(xPos, yPos, logZ + (rand() - 0.5) * 0.025);
        log.rotation.set(0, jitterYaw, (rand() - 0.5) * 0.04);
        animGroup.add(log);

        const endCap = makeMesh(`firewood_end_${logIdx}`, logEndGeo, matWood, false);
        endCap.position.set(xPos, yPos, log.position.z + logLen * 0.5 + 0.002);
        endCap.rotation.copy(log.rotation);
        animGroup.add(endCap);
      }
    }
    logBodyGeo.dispose();
    logEndGeo.dispose();
  }

  // 2. Overhanging Stone Hearth Slab & Brass Edge Rail
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.022, 2, smooth));
  const slabMesh = markNamedPart(makeMesh('oven_hearth_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.hearthY + L.slabH * 0.5, L.slabZ);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW - 0.04, 0.022, 0.022, 0.006, 1, 2.5));
  const frontTrim = makeMesh('hearth_front_trim', frontTrimGeo, matBrass);
  frontTrim.position.set(0, L.hearthY + L.slabH * 0.5, L.slabZ + L.slabD * 0.5 + 0.008);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  // 3. Hollow Baking Chamber & Vaulted Brick Oven Dome
  const chamberGeo = makeRecessedPanel(L.chamberW, L.chamberH, L.chamberD, L.wallT, L.chamberD * 0.72, 0.020, { face: '+z' });
  const chamberMesh = markNamedPart(makeMesh('oven_baking_chamber', chamberGeo, matDome));
  chamberMesh.position.set(0, L.domeBaseY + L.chamberH * 0.5, L.chamberZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const domeCapGeo = makeVaultedChestBox(
    L.chamberW - 0.024, L.chamberW - 0.14, L.domeCapH,
    L.chamberD - 0.024, L.chamberD - 0.14, L.archH
  );
  const domeCapMesh = markNamedPart(makeMesh('oven_vaulted_dome', domeCapGeo, matDome));
  domeCapMesh.position.set(0, L.domeBaseY + L.chamberH + L.domeCapH * 0.5 - 0.012, L.chamberZ);
  animGroup.add(domeCapMesh);
  domeCapGeo.dispose();

  // Masonry brick arch voussoirs framing the front oven mouth
  const archCount = 7;
  const archSpanR = L.openingW * 0.5 + 0.055;
  const archCenterY = L.domeBaseY + L.chamberH * 0.74;
  const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.068, 0.042, 0.010, 1, 2.4));
  for (let i = 0; i < archCount; i++) {
    const t = i / (archCount - 1);
    const ang = Math.PI * (0.12 + 0.76 * t);
    const isKeystone = i === Math.floor(archCount / 2);
    const vBrick = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, isKeystone ? matStone : matPlinth);
    vBrick.position.set(
      Math.cos(ang) * archSpanR,
      archCenterY + Math.sin(ang) * (L.domeCapH * 0.95),
      L.chamberFrontZ + 0.012
    );
    vBrick.rotation.z = ang - Math.PI * 0.5;
    if (isKeystone) vBrick.scale.set(1.12, 1.24, 1.16);
    animGroup.add(vBrick);
  }
  voussoirGeo.dispose();

  // Iron structural tension straps & brass rivets wrapping dome sides and rear
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.028, 0.036, L.chamberD + 0.024, 0.007, 1, 2.5));
  const domeStrap = markNamedPart(makeMesh('dome_tension_strap', strapGeo, matIron));
  domeStrap.position.set(0, L.domeBaseY + L.chamberH - 0.018, L.chamberZ);
  animGroup.add(domeStrap);
  strapGeo.dispose();

  const rRivet = 0.012;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const rz of [-0.28, 0.0, 0.28]) {
      const riv = makeMesh(`strap_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round((rz + 0.3) * 10)}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.chamberW * 0.5 + 0.016), L.domeBaseY + L.chamberH - 0.018, L.chamberZ + rz * L.chamberD);
      animGroup.add(riv);
    }
  }
  for (const rx of [-0.28, 0.0, 0.28]) {
    const rivB = makeMesh(`strap_rivet_back_${Math.round((rx + 0.3) * 10)}`, rivetGeo, matBrass);
    rivB.position.set(rx * L.chamberW, L.domeBaseY + L.chamberH - 0.018, L.chamberZ - L.chamberD * 0.5 - 0.014);
    animGroup.add(rivB);
  }
  rivetGeo.dispose();

  // Rear masonry tie-rod star plate & vent grille on -Z
  const rearStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0.08], [0.022, 0.022], [0.08, 0], [0.022, -0.022],
      [0, -0.08], [-0.022, -0.022], [-0.08, 0], [-0.022, 0.022]
    ],
    0.018, 0.004, { axis: 'z', bevelSegments: 1 }
  ));
  const rearStar = makeMesh('rear_tie_star_plate', rearStarGeo, matIron);
  rearStar.position.set(0, L.domeBaseY + L.chamberH * 0.55, L.chamberZ - L.chamberD * 0.5 - 0.010);
  animGroup.add(rearStar);
  rearStarGeo.dispose();

  // 4. Glowing Interior Firebox Embers & Prismatic Sliding Baking Tray
  const emberBedGeo = makeSmoothBlob(L.openingW * 0.26, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.45, scaleY: 0.26, scaleZ: 0.72, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('firebox_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.domeBaseY + L.wallT * 0.54, L.chamberZ - L.chamberD * 0.14);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.036, 0)));
  for (let ci = 0; ci < 5; ci++) {
    const cx = (-0.28 + ci * 0.14) * L.openingW;
    const coal = makeMesh(`firebox_ember_coal_${ci + 1}`, coalGeo, matEmber, false);
    coal.position.set(cx, L.domeBaseY + L.wallT * 0.62 + (ci % 2) * 0.012, L.chamberZ - L.chamberD * 0.18 + (ci % 2) * 0.04);
    coal.rotation.set(ci * 0.5, ci * 0.8, ci * 0.3);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // Sliding cast-iron baking tray (prismatic_slide)
  const drawerTrayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.chamberZ + 0.08], {
    role: 'baking_tray_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: openAmount > 0.25 ? (openAmount - 0.25) / 0.75 : 0
  }));
  const drawerTrayOffset = makeOffsetGroup(drawerTrayPivot, 'drawer_tray_offset', [0, 0, 0], [0, 0, L.traySlide]);

  const trayW = L.openingW - 0.06;
  const trayD = L.chamberD * 0.46;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.022, trayD, 0.006, 1, 2.5));
  const trayMesh = markNamedPart(makeMesh('baking_tray_plate', trayGeo, matIron));
  trayMesh.position.set(0, 0.011, 0);
  drawerTrayOffset.add(trayMesh);
  trayGeo.dispose();

  if (L.hasBakedGoods) {
    // Artisan scored sourdough boule on the baking tray
    const bouleGeo = makeSmoothBlob(0.115, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.6, scaleX: 1.18, scaleY: 0.68, scaleZ: 1.05, seed: 42
    });
    const bouleMesh = markNamedPart(makeMesh('sourdough_boule_hero', bouleGeo, matBread));
    bouleMesh.position.set(-trayW * 0.16, 0.085, 0.02);
    drawerTrayOffset.add(bouleMesh);
    bouleGeo.dispose();

    const flourDustGeo = makeSmoothBlob(0.085, {
      wSeg: 10, hSeg: 6, amp: 0.04, freq: 3.0, scaleX: 1.15, scaleY: 0.22, scaleZ: 1.0, seed: 43
    });
    const flourDust = makeMesh('sourdough_flour_crust', flourDustGeo, matCrust, false);
    flourDust.position.set(-trayW * 0.16, 0.146, 0.02);
    drawerTrayOffset.add(flourDust);
    flourDustGeo.dispose();

    // Second rustic loaf on the tray
    const loafGeo = makeSmoothBlob(0.082, {
      wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.8, scaleX: 0.85, scaleY: 0.66, scaleZ: 1.48, seed: 51
    });
    const loafMesh = makeMesh('rustic_batard_loaf', loafGeo, matBread);
    loafMesh.position.set(trayW * 0.20, 0.068, -0.01);
    loafMesh.rotation.y = 0.14;
    drawerTrayOffset.add(loafMesh);
    loafGeo.dispose();

    // Fresh cooling baguette resting on the front-right stone hearth ledge
    const baguetteGeo = makeSmoothBlob(0.042, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 3.2, scaleX: 3.2, scaleY: 0.72, scaleZ: 0.86, seed: 63
    });
    const baguette = makeMesh('hearth_cooling_baguette', baguetteGeo, matBread);
    baguette.position.set(L.slabW * 0.30, L.domeBaseY + 0.026, L.slabZ + L.slabD * 0.5 - 0.068);
    baguette.rotation.y = -0.18;
    animGroup.add(baguette);
    baguetteGeo.dispose();
  }

  // 5. Double Articulated Cast-Iron Oven Doors (door_l_pivot / door_r_pivot)
  const doorH = L.openingH + 0.04;
  const doorLeafW = L.openingW * 0.5 + 0.015;
  const doorT = 0.028;
  const doorCenterY = L.domeBaseY + L.chamberH * 0.5;
  const doorHingeZ = L.chamberFrontZ + 0.016;
  const openAng = openAmount * 1.65;

  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW - 0.008, doorH, doorT, 0.008, 1, 2.5));
  const doorPaneFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW * 0.56, doorH * 0.44, 0.014, 0.004, 1, 2.5));
  const doorPaneGlassGeo = makeRoundedBox(doorLeafW * 0.46, doorH * 0.34, 0.008, 0.002, 1, 2.2);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW * 0.58, 0.028, 0.012, 0.004, 1, 2.5));
  const knuckleGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.048, 8);
  const handleGripGeo = makeLatheProfile([[0, -0.045], [0.014, -0.045], [0.018, 0], [0.014, 0.045], [0, 0.045]], 10);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const hingeX = sgn * (L.openingW * 0.5 + 0.012);
    const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorCenterY, doorHingeZ], {
      role: 'oven_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: side === 'l' ? [0, 115] : [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, sgn * openAng, 0] });

    const leafCenterX = -sgn * (doorLeafW * 0.5);
    const leaf = markNamedPart(makeMesh(`oven_door_${side}_leaf`, doorLeafGeo, matIron));
    leaf.position.set(leafCenterX, 0, 0);
    doorOffset.add(leaf);

    const frame = makeMesh(`oven_door_${side}_pane_frame`, doorPaneFrameGeo, matBrass);
    frame.position.set(leafCenterX, doorH * 0.08, doorT * 0.5 + 0.004);
    doorOffset.add(frame);

    const pane = makeMesh(`oven_door_${side}_glass`, doorPaneGlassGeo, matGlass, false);
    pane.position.set(leafCenterX, doorH * 0.08, doorT * 0.5 + 0.009);
    doorOffset.add(pane);

    for (const hy of [-doorH * 0.28, doorH * 0.28]) {
      const strap = makeMesh(`oven_door_${side}_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeStrapGeo, matBrass);
      strap.position.set(-sgn * (doorLeafW * 0.28), hy, doorT * 0.5 + 0.004);
      doorOffset.add(strap);

      const knuckle = makeMesh(`oven_door_${side}_knuckle_${hy > 0 ? 'top' : 'bot'}`, knuckleGeo, matIron);
      knuckle.position.set(0, hy, 0.006);
      doorOffset.add(knuckle);
    }

    const handleX = -sgn * (doorLeafW - 0.048);
    const handleStand = makeStrutBetween(
      `oven_door_${side}_handle_stem`,
      [handleX, 0, doorT * 0.5 - 0.006],
      [handleX, 0, doorT * 0.5 + 0.044],
      0.009, matBrass, { parent: doorOffset, radialSeg: 8 }
    );
    void handleStand;

    const grip = makeMesh(`oven_door_${side}_handle_grip`, handleGripGeo, matWood);
    grip.position.set(handleX, 0, doorT * 0.5 + 0.046);
    doorOffset.add(grip);
  }
  doorLeafGeo.dispose();
  doorPaneFrameGeo.dispose();
  doorPaneGlassGeo.dispose();
  hingeStrapGeo.dispose();
  knuckleGeo.dispose();
  handleGripGeo.dispose();

  // 6. Chimney Flue, Damper Lever & Copper Rain Cap (Structure Knob)
  let chimneyTopMesh = null;
  if (L.hasChimneyHood) {
    const rPipe = 0.095;
    const collarGeo = makeLatheProfile([
      [0, 0], [rPipe * 1.62, 0], [rPipe * 1.48, 0.06], [rPipe * 1.18, 0.14], [0, 0.14]
    ], 16);
    const collar = markNamedPart(makeMesh('chimney_masonry_collar', collarGeo, matStone));
    collar.position.set(0, L.domeTopY - 0.06, L.chimneyZ);
    animGroup.add(collar);
    collarGeo.dispose();

    const pipeGeo = makeLatheProfile([
      [0, 0], [rPipe, 0], [rPipe * 0.96, L.chimneyH * 0.48],
      [rPipe * 1.08, L.chimneyH * 0.50], [rPipe * 1.08, L.chimneyH * 0.55],
      [rPipe * 0.92, L.chimneyH * 0.57], [rPipe * 0.90, L.chimneyH], [0, L.chimneyH]
    ], 16);
    const pipeMesh = markNamedPart(makeMesh('chimney_flue_pipe', pipeGeo, matIron));
    pipeMesh.position.set(0, L.domeTopY + 0.04, L.chimneyZ);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const capY = L.domeTopY + 0.04 + L.chimneyH + 0.11;
    const capGeo = makeLatheProfile([
      [0, 0], [rPipe * 1.85, 0], [rPipe * 1.78, 0.025],
      [rPipe * 0.38, 0.14], [rPipe * 0.22, 0.17], [rPipe * 0.28, 0.21], [0, 0.24]
    ], 16);
    chimneyTopMesh = markNamedPart(makeMesh('chimney_rain_cap', capGeo, matBrass));
    chimneyTopMesh.position.set(0, capY, L.chimneyZ);
    animGroup.add(chimneyTopMesh);
    capGeo.dispose();

    for (let si = 0; si < 3; si++) {
      const a = (si / 3) * Math.PI * 2 + Math.PI / 6;
      makeStrutBetween(
        `chimney_cap_strut_${si + 1}`,
        [Math.cos(a) * rPipe * 0.82, L.domeTopY + 0.04 + L.chimneyH - 0.015, L.chimneyZ + Math.sin(a) * rPipe * 0.82],
        [Math.cos(a) * rPipe * 1.25, capY + 0.018, L.chimneyZ + Math.sin(a) * rPipe * 1.25],
        0.010, matIron, { parent: animGroup, radialSeg: 6 }
      );
    }

    // Articulated Flue Damper Lever on right (-X) side of chimney pipe
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-rPipe * 0.95, L.domeTopY + 0.30, L.chimneyZ], {
      role: 'damper_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: 0.5
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.22, 0, 0] });
    makeStrutBetween('damper_lever_rod', [0.02, 0, 0], [-0.15, 0.04, 0], 0.011, matBrass, { parent: leverOffset, radialSeg: 8 });
    const rKnob = 0.028;
    const knobMesh = makeMesh('damper_lever_knob', new THREE.SphereGeometry(rKnob, 10, 8), matWood);
    knobMesh.position.set(-0.16, 0.043, 0);
    leverOffset.add(knobMesh);
  } else {
    // Compact vent crown cap when chimney hood is off
    const ventCapGeo = makeLatheProfile([[0, 0], [0.13, 0], [0.11, 0.06], [0.09, 0.08], [0, 0.08]], 16);
    const ventCap = markNamedPart(makeMesh('compact_vent_cap', ventCapGeo, matIron));
    ventCap.position.set(0, L.domeTopY - 0.03, L.chimneyZ);
    animGroup.add(ventCap);
    ventCapGeo.dispose();
  }

  // 7. Hero Asymmetry: Side Bread Peel Hook (-X) & Brass Thermometer Dial (+X)
  if (L.hasBakedGoods) {
    const peelX = -L.baseW * 0.5 - 0.055;
    const hookY = L.hearthY - 0.06;
    makeStrutBetween('peel_hook_bracket', [-L.baseW * 0.5 + 0.02, hookY, 0.08], [peelX - 0.015, hookY + 0.015, 0.08], 0.012, matIron, { parent: animGroup, radialSeg: 6 });

    const peelGroup = makeOffsetGroup(animGroup, 'bread_peel_mount', { rot: [0.08, 0, -0.06], pos: [peelX, 0.64, 0.08] });
    const peelHandleGeo = new THREE.CylinderGeometry(0.016, 0.019, 1.18, 8);
    const peelHandle = markNamedPart(makeMesh('bread_peel_handle', peelHandleGeo, matWood));
    peelHandle.position.set(0, 0, 0);
    peelGroup.add(peelHandle);
    peelHandleGeo.dispose();

    const peelPaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.09, 0], [0.09, 0], [0.11, 0.22], [0.07, 0.28], [-0.07, 0.28], [-0.11, 0.22]],
      0.018, 0.004, { axis: 'x', cornerRadius: 0.018, bevelSegments: 1 }
    ));
    const peelPaddle = markNamedPart(makeMesh('bread_peel_paddle', peelPaddleGeo, matWood));
    peelPaddle.position.set(0.009, 0.56, 0);
    peelGroup.add(peelPaddle);
    peelPaddleGeo.dispose();
  }

  // Circular brass oven thermometer gauge on left (+X) upper front cheek
  const rGauge = 0.056;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge * 1.04, 0.018], [rGauge * 0.94, 0.028], [0, 0.028]
  ], 16);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('oven_temp_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(L.chamberW * 0.5 - 0.068, L.domeBaseY + L.chamberH - 0.08, L.chamberFrontZ + 0.006);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_oven_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#343A42';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Heat zone arc
    ctx2d.strokeStyle = '#E05A2B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.25);
    ctx2d.stroke();

    // Tick marks
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 5;
    for (let ti = 0; ti <= 8; ti++) {
      const a = Math.PI * 0.75 + (ti / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('240°C', cx, cy + rad * 0.52, w * 0.62);

    // Needle
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });

  mountSurfaceDecal('oven_temp_gauge_face', gaugeBezel, matGaugeDial, [rGauge * 1.66, rGauge * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Front hearth brass bakery plaque decal
  const matPlaqueDecal = makeCanvasDecal('mat_oven_bakery_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN HEARTH', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30 });

  mountSurfaceDecal('oven_hearth_plaque', slabMesh, matPlaqueDecal, [0.34, 0.068], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerTrayOffset, [0, 0.024, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.slabW * 0.34, L.domeBaseY, L.slabZ + L.slabD * 0.5 - 0.075], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.slabW * 0.34, L.domeBaseY, L.slabZ + L.slabD * 0.5 - 0.075], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, baseMesh, slabMesh, chamberMesh, domeCapMesh], {
    name: 'col_oven_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (chimneyTopMesh) {
    addAutoCollider(chimneyTopMesh, {
      name: 'col_oven_chimney_top',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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